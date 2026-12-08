// =====================================================================
//  BADGE ROUGE — moteur du jeu
// =====================================================================
(function () {
  'use strict';

  const SAVE_KEY = 'badge-rouge-v1';
  const START_MIN = 18 * 60 + 50;

  const state = load() || { solved: {}, susp: 0, minutes: START_MIN, zone: 'ext', lockFails: 0, ejections: 0 };
  let lockProgress = [];
  let lockMisses = 0;

  // ------------------------------------------------------------ outils
  function load() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* mode privé */ }
  }
  function norm(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '');
  }
  const $ = sel => document.querySelector(sel);
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const isSolved = id => Boolean(state.solved[id]);
  const allSolved = ids => (ids || []).every(isSolved);

  async function check(id, rawAnswer) {
    const n = norm(rawAnswer);
    const h = await sha256(`BR26:${id}:${n}`);
    if (h !== CHALLENGES[id].hash) return null;
    const f = await sha256(`FLAG:${id}:${n}`);
    return `ORSALIS{${f.slice(0, 12)}}`;
  }

  function tick(min) {
    state.minutes += min;
    renderHud();
  }
  function fmtTime(m) {
    const h = Math.floor(m / 60) % 24, mm = m % 60;
    return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  function toast(msg, kind) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = `toast ${kind || ''}`;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.add('hidden'), 3800);
  }

  function addSuspicion(n, why) {
    if (!n) return;
    state.susp = Math.min(100, state.susp + n);
    renderHud();
    const g = $('#gauge');
    g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake');
    if (state.susp >= 100) {
      ejected(why);
    }
    save();
  }

  function ejected(why) {
    state.ejections += 1;
    state.susp = 0;
    state.minutes += 25;
    lockProgress = []; lockMisses = 0;
    openModal(`
      <h2 class="red">🚨 Repéré</h2>
      <p>${esc(why || 'Ton comportement a attiré l\'attention.')}</p>
      <p>La sécurité t'escorte poliment jusqu'au parking. Tu attends que les choses se calment avant de retenter ta chance.</p>
      <p class="note">Tes drapeaux sont conservés, mais la suspicion repart de zéro et l'horloge a tourné. Expulsions : ${state.ejections}.</p>`);
    state.zone = 'ext';
    save();
    render();
  }

  // ------------------------------------------------------------ rendu HUD
  function renderHud() {
    $('#clock').textContent = fmtTime(state.minutes);
    const n = Object.keys(state.solved).length;
    $('#score').textContent = `${n} / ${TOTAL_FLAGS}`;
    $('#susp-val').textContent = `${state.susp} %`;
    const fill = $('#gauge-fill');
    fill.style.width = `${state.susp}%`;
    fill.className = 'gauge-fill' + (state.susp >= 70 ? ' hot' : state.susp >= 40 ? ' warm' : '');
    $('#gauge').setAttribute('aria-valuenow', state.susp);
  }

  // ------------------------------------------------------------ plan du bâtiment
  function zoneStatus(z) {
    if (!allSolved(z.unlock)) return 'locked';
    if (z.challenges.every(isSolved)) return 'done';
    return 'open';
  }

  function renderFloors() {
    const order = ['4e', '3e', '2e', '1er', 'RDC', 'Extérieur'];
    const box = $('#floors');
    box.innerHTML = '';
    order.forEach(fl => {
      const zones = ZONES.filter(z => z.floor === fl);
      const div = document.createElement('div');
      div.className = 'floor';
      div.innerHTML = `<div class="floor-name">${fl}</div>`;
      const row = document.createElement('div');
      row.className = 'floor-zones';
      zones.forEach(z => {
        const st = zoneStatus(z);
        const b = document.createElement('button');
        b.className = `zone-btn ${st}` + (state.zone === z.id ? ' active' : '');
        const done = z.challenges.filter(isSolved).length;
        b.innerHTML = `<span>${st === 'locked' ? '🔒 ' : ''}${esc(z.name)}</span><small>${done}/${z.challenges.length}</small>`;
        b.disabled = st === 'locked';
        b.onclick = () => {
          if (state.zone === z.id) return;
          state.zone = z.id;
          if (z.id === 'serveurs' && state.minutes < 23 * 60 + 27) state.minutes = 23 * 60 + 27;
          tick(2); save(); render();
        };
        row.appendChild(b);
      });
      div.appendChild(row);
      box.appendChild(div);
    });
  }

  // ------------------------------------------------------------ rendu de zone
  function renderZone() {
    let z = ZONES.find(x => x.id === state.zone);
    if (!z || zoneStatus(z) === 'locked') { z = ZONES[0]; state.zone = z.id; }
    const el = $('#zone');
    const docs = z.docs.map(d => {
      if (d.requires && !allSolved(d.requires)) {
        return `<div class="doc locked-doc">🔒 ${esc(d.title)} <small>— à débloquer</small></div>`;
      }
      return `<details class="doc"><summary>📄 ${esc(d.title)}</summary><div class="doc-body">${d.html}</div></details>`;
    }).join('');

    el.innerHTML = `
      <div class="zone-head">
        <span class="zone-floor">${esc(z.floor)}</span>
        <h2>${esc(z.name)}</h2>
      </div>
      <p class="intro">${z.intro}</p>
      <h3>Indices sur place</h3>
      <div class="docs">${docs}</div>
      <h3>Objectifs</h3>
      <div class="challenges" id="challenges"></div>`;

    const list = $('#challenges');
    z.challenges.forEach(id => list.appendChild(renderChallenge(id)));
  }

  function challengeShell(id) {
    const c = CHALLENGES[id];
    const card = document.createElement('article');
    card.className = 'chal' + (isSolved(id) ? ' solved' : '');
    card.innerHTML = `
      <header>
        <span class="chal-num">#${String(id).padStart(2, '0')}</span>
        <span class="chal-title">${esc(c.title)}</span>
        <span class="chal-cat">${esc(c.cat)}</span>
      </header>`;
    return card;
  }

  function renderChallenge(id) {
    const c = CHALLENGES[id];
    const card = challengeShell(id);

    if (c.requires && !allSolved(c.requires)) {
      card.classList.add('blocked');
      card.insertAdjacentHTML('beforeend', `<p class="note">🔒 Termine d'abord l'objectif précédent.</p>`);
      return card;
    }
    if (isSolved(id)) {
      card.insertAdjacentHTML('beforeend', `
        <p class="prompt">${esc(c.prompt)}</p>
        <div class="flag">🚩 <code>${esc(state.solved[id])}</code></div>`);
      return card;
    }

    card.insertAdjacentHTML('beforeend', `<p class="prompt">${esc(c.prompt)}</p>`);
    const body = document.createElement('div');
    body.className = 'chal-body';
    card.appendChild(body);

    if (c.type === 'text') renderText(id, body);
    else if (c.type === 'dialogue') renderDialogue(id, body);
    else if (c.type === 'digicode') renderDigicode(id, body);
    else if (c.type === 'lock') renderLock(id, body);
    else if (c.type === 'choice') renderChoice(id, body);

    card.insertAdjacentHTML('beforeend', `
      <details class="hint"><summary>Indice</summary><p>${esc(c.hint)}</p></details>
      ${c.penalty ? `<p class="penalty">⚠ Chaque erreur : +${c.penalty} % de suspicion</p>` : ''}`);
    return card;
  }

  async function win(id, flag, extraMsg) {
    state.solved[id] = flag;
    tick(3);
    save();
    const c = CHALLENGES[id];
    toast(`Drapeau #${id} obtenu — ${c.title}`, 'ok');
    if (extraMsg) {
      openModal(`<h2>✔ ${esc(c.title)}</h2><p>${esc(extraMsg)}</p><div class="flag">🚩 <code>${esc(flag)}</code></div>`);
    }
    const before = ZONES.filter(z => zoneStatus(z) !== 'locked').length;
    render();
    checkNewZones(before);
    if (Object.keys(state.solved).length === TOTAL_FLAGS) setTimeout(showVictory, extraMsg ? 400 : 200);
  }

  function checkNewZones(before) {
    const open = ZONES.filter(z => zoneStatus(z) !== 'locked');
    if (open.length > before) {
      const nz = open[open.length - 1];
      setTimeout(() => toast(`Nouvelle zone accessible : ${nz.floor} — ${nz.name}`, 'info'), 900);
    }
  }

  // --- texte libre
  function renderText(id, body) {
    const c = CHALLENGES[id];
    body.innerHTML = `
      <form class="answer">
        <input type="text" autocomplete="off" spellcheck="false" placeholder="${esc(c.placeholder || 'réponse')}" aria-label="Réponse">
        <button class="btn" type="submit">Valider</button>
      </form>
      <p class="feedback" aria-live="polite"></p>`;
    const form = body.querySelector('form');
    form.onsubmit = async e => {
      e.preventDefault();
      const v = form.querySelector('input').value;
      if (!v.trim()) return;
      tick(1);
      const flag = await check(id, v);
      if (flag) return win(id, flag);
      body.querySelector('.feedback').textContent = c.fail || 'Ce n\'est pas ça.';
      body.querySelector('.feedback').classList.add('bad');
      addSuspicion(c.penalty, c.fail);
      save();
    };
  }

  // --- dialogue avec l'hôtesse
  function renderDialogue(id, body) {
    const c = CHALLENGES[id];
    body.innerHTML = `
      <form class="dialogue">
        ${c.fields.map(f => `
          <label><span class="speaker">Hôtesse</span> ${esc(f.label)}
            <input type="text" name="${f.key}" autocomplete="off" spellcheck="false" placeholder="ta réponse">
          </label>`).join('')}
        <button class="btn" type="submit">Répondre avec aplomb</button>
      </form>
      <p class="feedback" aria-live="polite"></p>`;
    const form = body.querySelector('form');
    form.onsubmit = async e => {
      e.preventDefault();
      const parts = c.fields.map(f => form.elements[f.key].value.trim());
      if (parts.some(p => !p)) return;
      tick(2);
      const flag = await check(id, parts.join('|'));
      if (flag) return win(id, flag, c.win);
      const fb = body.querySelector('.feedback');
      fb.textContent = c.fail; fb.classList.add('bad');
      addSuspicion(c.penalty, 'L\'hôtesse a appelé la sécurité : ton histoire ne tenait pas debout.');
    };
  }

  // --- digicode
  function renderDigicode(id, body) {
    const c = CHALLENGES[id];
    let code = '';
    body.innerHTML = `
      <div class="digicode">
        <div class="digi-screen mono">····</div>
        <div class="digi-keys">
          ${['1','2','3','4','5','6','7','8','9','C','0','OK'].map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}
        </div>
      </div>
      <p class="feedback" aria-live="polite"></p>`;
    const screen = body.querySelector('.digi-screen');
    const fb = body.querySelector('.feedback');
    const show = () => { screen.textContent = (code + '····').slice(0, 4).replace(/\d/g, '•'); };
    body.querySelectorAll('.digi-keys button').forEach(b => {
      b.onclick = async () => {
        const k = b.dataset.k;
        if (k === 'C') { code = ''; show(); return; }
        if (k === 'OK') {
          if (code.length !== 4) return;
          tick(1);
          const flag = await check(id, code);
          code = ''; show();
          if (flag) return win(id, flag);
          fb.textContent = c.fail; fb.classList.add('bad');
          screen.classList.add('err'); setTimeout(() => screen.classList.remove('err'), 600);
          addSuspicion(c.penalty, 'L\'alerte du clavier a fait monter un agent.');
          return;
        }
        if (code.length < 4) { code += k; show(); }
      };
    });
  }

  // --- crochetage
  function renderLock(id, body) {
    const c = CHALLENGES[id];
    const n = c.order.length;
    body.innerHTML = `
      <div class="lock">
        <div class="cylinder">
          ${Array.from({ length: n }, (_, i) => `
            <button type="button" class="pin" data-i="${i}" aria-label="Goupille ${i + 1}">
              <span class="pin-top"></span><span class="pin-bot"></span><em>${i + 1}</em>
            </button>`).join('')}
        </div>
        <div class="shear">— ligne de cisaillement —</div>
      </div>
      <p class="feedback mono" aria-live="polite">Tension appliquée. Pousse une goupille.</p>
      <button type="button" class="btn ghost small" id="lock-reset">Relâcher la tension</button>`;
    const fb = body.querySelector('.feedback');
    const pins = [...body.querySelectorAll('.pin')];
    const paint = () => pins.forEach((p, i) => p.classList.toggle('set', lockProgress.includes(i)));
    paint();

    pins.forEach(p => {
      p.onclick = async () => {
        const i = Number(p.dataset.i);
        if (lockProgress.includes(i)) { fb.textContent = `Goupille ${i + 1} : déjà positionnée.`; return; }
        const expected = c.order[lockProgress.length];
        if (i === expected) {
          lockProgress.push(i); lockMisses = 0;
          fb.textContent = `*clic* — la goupille ${i + 1} se positionne. Le barillet tourne d'un cheveu.`;
          p.classList.add('click'); setTimeout(() => p.classList.remove('click'), 300);
          paint();
          if (lockProgress.length === n) {
            const flag = await check(id, 'pins:' + lockProgress.join(''));
            lockProgress = [];
            if (flag) return win(id, flag, 'Le barillet tourne. La porte du local technique s\'entrouvre sur un ronronnement de ventilateurs.');
          }
        } else {
          lockMisses += 1;
          fb.textContent = `Goupille ${i + 1} : souple, elle remonte sans résistance. Pas celle-là.`;
          addSuspicion(c.penalty, 'Quelqu\'un a entendu tes outils gratter la serrure.');
          if (lockMisses >= 3) {
            lockProgress = []; lockMisses = 0;
            fb.textContent = 'Trop de tension ! Toutes les goupilles retombent. On recommence.';
            paint();
          }
        }
      };
    });
    body.querySelector('#lock-reset').onclick = () => {
      lockProgress = []; lockMisses = 0; paint();
      fb.textContent = 'Tension relâchée. Toutes les goupilles retombent.';
    };
  }

  // --- choix d'outil
  function renderChoice(id, body) {
    const c = CHALLENGES[id];
    body.innerHTML = `<div class="choices">${c.options.map(o =>
      `<button type="button" class="btn choice" data-o="${o.id}">${esc(o.label)}</button>`).join('')}</div>
      <p class="feedback" aria-live="polite"></p>`;
    const fb = body.querySelector('.feedback');
    body.querySelectorAll('.choice').forEach(b => {
      b.onclick = async () => {
        tick(1);
        const opt = c.options.find(o => o.id === b.dataset.o);
        const flag = await check(id, 'rex:' + opt.id);
        if (flag) return win(id, flag, c.win);
        b.disabled = true;
        fb.textContent = opt.fail || 'Ça ne marche pas.'; fb.classList.add('bad');
        addSuspicion(opt.pen || 10, opt.fail);
      };
    });
  }

  // ------------------------------------------------------------ modale
  function openModal(html) {
    $('#modal-body').innerHTML = html;
    $('#modal').classList.remove('hidden');
  }
  function closeModal() { $('#modal').classList.add('hidden'); }

  // ------------------------------------------------------------ rapport d'audit
  function buildFindings() {
    const sev = { Critique: 0, Haute: 1, Moyenne: 2, Faible: 3 };
    return Object.keys(CHALLENGES).map(Number).filter(isSolved)
      .map(id => ({ id, ...CHALLENGES[id].report }))
      .sort((a, b) => sev[a.g] - sev[b.g] || a.id - b.id);
  }

  function reportMarkdown() {
    const f = buildFindings();
    let md = `# Rapport d'audit red team physique — Orsalis Biotech\n\n`;
    md += `Nuit du 8 décembre · ${f.length} constat(s) · suspicion finale ${state.susp} % · expulsions ${state.ejections}\n\n`;
    md += `| # | Constat | Gravité | Recommandation |\n|---|---|---|---|\n`;
    f.forEach((x, i) => { md += `| ${i + 1} | ${x.t} | ${x.g} | ${x.r} |\n`; });
    return md;
  }

  function showReport() {
    const f = buildFindings();
    if (!f.length) {
      openModal(`<h2>Rapport d'audit</h2><p>Aucun constat pour l'instant. Chaque drapeau obtenu ajoute une faille au rapport.</p>`);
      return;
    }
    openModal(`
      <h2>Rapport d'audit — ${f.length} constat(s)</h2>
      <p class="note">Classés par gravité. C'est le livrable que tu remettrais au client à la fin de la mission.</p>
      <table class="tbl report">
        <tr><th>Gravité</th><th>Constat</th><th>Recommandation</th></tr>
        ${f.map(x => `<tr><td><span class="sev sev-${esc(x.g)}">${esc(x.g)}</span></td><td>${esc(x.t)}</td><td>${esc(x.r)}</td></tr>`).join('')}
      </table>
      <button class="btn" id="dl-report">Télécharger (.md)</button>`);
    $('#dl-report').onclick = () => {
      const blob = new Blob([reportMarkdown()], { type: 'text/markdown' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'rapport-audit-orsalis.md';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
  }

  function showVictory() {
    openModal(`
      <h2>🟥 Mission accomplie</h2>
      <p>L'implant clignote dans la baie. Tu ressors par l'escalier B à ${fmtTime(state.minutes)}, badge visiteur rendu à l'accueil avec un sourire.</p>
      <p>Le lendemain, Hélène Vasseur, la directrice générale, reçoit ton rapport : <b>18 failles</b>, dont plusieurs critiques, et pas une seule n'a demandé de pirater un site web.</p>
      <p class="note">Suspicion finale : ${state.susp} % · Expulsions : ${state.ejections}</p>
      <button class="btn" id="v-report">Voir le rapport d'audit</button>`);
    $('#v-report').onclick = showReport;
  }

  // ------------------------------------------------------------ init
  function render() {
    renderHud();
    renderFloors();
    renderZone();
  }

  $('#modal-close').onclick = closeModal;
  $('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  $('#btn-report').onclick = showReport;
  $('#btn-reset').onclick = () => {
    if (!confirm('Effacer toute ta progression ?')) return;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* */ }
    location.reload();
  };

  render();
  if (!Object.keys(state.solved).length && state.minutes === START_MIN) {
    openModal(`
      <h2>Ordre de mission</h2>
      <p><b>Client :</b> Orsalis Biotech · <b>Type :</b> test d'intrusion physique (red team) · <b>Périmètre :</b> siège, tous étages.</p>
      <p><b>Objectif :</b> atteindre la salle serveurs du 4e étage et y poser un implant réseau, sans être repéré.</p>
      <p>18 drapeaux jalonnent le parcours. Chacun correspond à une faille qui ira dans ton rapport d'audit.</p>
      <p class="note">Surveille ta jauge de suspicion : à 100 %, la sécurité t'escorte dehors.<br>
      Tous les drapeaux sont au format <code>ORSALIS{…}</code>.</p>
      <button class="btn" id="go">Je prends la mission</button>`);
    $('#go').onclick = closeModal;
  }
})();
