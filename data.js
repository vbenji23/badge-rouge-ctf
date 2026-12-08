// =====================================================================
//  BADGE ROUGE — données du scénario
//  Les réponses ne sont jamais stockées en clair : seule leur empreinte
//  SHA-256("BR26:<id>:<réponse normalisée>") est conservée.
// =====================================================================

const PAYLOAD_B64 = 'SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAIABOAGUAdAAuAFcAZQBiAEMAbABpAGUAbgB0ACkALgBEAG8AdwBuAGwAbwBhAGQAUwB0AHIAaQBuAGcAKAAnAGgAdAB0AHAAcwA6AC8ALwAyADAAMwAuADAALgAxADEAMwAuADYANgA6ADgANAA0ADMALwBzAHQAYQBnAGUAMgAuAHAAcwAxACcAKQA=';

const ZONES = [
  // ------------------------------------------------------------------ EXTÉRIEUR
  {
    id: 'ext', floor: 'Extérieur', name: 'Parking & abords',
    unlock: [],
    intro: `18 h 50. Tu es garé au fond du parking visiteurs d'Orsalis Biotech, ordre de mission signé dans la boîte à gants.
      Avant de franchir la moindre porte, un bon red teamer <b>récolte</b> : réseaux sociaux, poubelles, affichages.
      Tout ce que tu trouves ici te servira plus haut.`,
    docs: [
      { id: 'linkedin', title: 'Publication LinkedIn — Claire Mercier', html: `
        <div class="li-post">
          <div class="li-head"><div class="li-avatar">CM</div><div><b>Claire Mercier</b><br><small>DSI chez Orsalis Biotech · 3 j</small></div></div>
          <p>Premier jour dans nos nouveaux locaux ! 🎉 Et voilà mon tout nouveau badge, accès à tous les étages techniques 😎 #NewJob #Orsalis #Fierté</p>
          <svg viewBox="0 0 340 210" class="li-img" role="img" aria-label="Photo d'un badge tenu en main">
            <rect x="0" y="0" width="340" height="210" fill="#d9cbb5"/>
            <ellipse cx="60" cy="190" rx="90" ry="40" fill="#c49a78"/>
            <rect x="70" y="30" width="200" height="128" rx="10" fill="#f4f4f2" stroke="#999"/>
            <rect x="70" y="30" width="200" height="30" rx="10" fill="#7a1420"/>
            <text x="82" y="51" fill="#fff" font-size="14" font-family="sans-serif" font-weight="bold">ORSALIS</text>
            <text x="200" y="51" fill="#fff" font-size="9" font-family="sans-serif">BIOTECH</text>
            <rect x="84" y="72" width="46" height="56" fill="#b9b9b9"/>
            <text x="142" y="88" font-size="11" font-family="sans-serif" fill="#222">C. MERCIER</text>
            <text x="142" y="103" font-size="9" font-family="sans-serif" fill="#555">Direction SI</text>
            <text x="82" y="148" font-size="7.5" font-family="monospace" fill="#444">HID ProxCard® II  ·  1326LGSMV  05003</text>
            <ellipse cx="270" cy="140" rx="34" ry="22" fill="#c49a78"/>
          </svg>
          <div class="li-foot">👍❤️ 214 · 37 commentaires</div>
          <div class="li-comment"><b>Thomas Leroy</b> — Bienvenue Claire ! Rdv au distributeur du RDC, il rend la monnaie une fois sur deux 😅</div>
        </div>` },
      { id: 'orga', title: 'Poubelle papier près de l\'entrée de service', html: `
        <p class="note">Un organigramme imprimé, déchiré en morceaux. Tu les étales sur le capot.</p>
        <div class="torn">
          <div class="piece" style="transform:rotate(-6deg)"><b>DIRECTION GÉNÉR</b><br>Hélène Vasseur<br><br><b>DSI</b><br>Claire Merc</div>
          <div class="piece" style="transform:rotate(4deg)"><b>ALE</b><br><br><br><b>RESSOURCES HUM</b><br>Nadia Bena</div>
          <div class="piece" style="transform:rotate(-2deg)"><b>SERVICES GÉ</b><br>Resp. : Gér</div>
          <div class="piece" style="transform:rotate(7deg)">ier<br><br>AINES<br>li</div>
          <div class="piece" style="transform:rotate(-4deg)"><b>NÉRAUX</b><br>ard Fon</div>
          <div class="piece" style="transform:rotate(3deg)">taine<br><small>poste 2207 · bât. A</small></div>
        </div>` },
      { id: 'quai', title: 'Planning affiché sur la porte du quai de livraison', html: `
        <p class="note">Une feuille plastifiée, scotchée de travers. Semaine 50.</p>
        <table class="tbl">
          <tr><th>Jour</th><th>Créneau</th><th>Prestataire</th><th>Réf. intervention</th></tr>
          <tr><td>Lun 07/12</td><td>06h-08h</td><td>Propreté Nette</td><td>PN-0412</td></tr>
          <tr><td>Mar 08/12</td><td>18h-23h</td><td>ClimaTech (CVC)</td><td>CT-2611</td></tr>
          <tr><td>Mer 09/12</td><td>09h-11h</td><td>Lyreco</td><td>LY-88310</td></tr>
          <tr><td>Jeu 10/12</td><td>14h-16h</td><td>Otis ascenseurs</td><td>OT-5521</td></tr>
          <tr><td>Ven 11/12</td><td>06h-08h</td><td>Propreté Nette</td><td>PN-0413</td></tr>
        </table>
        <p class="note">Au stylo : « Contact interne : Services Généraux »</p>` },
    ],
    challenges: [1, 2, 3],
  },
  // ------------------------------------------------------------------ ACCUEIL
  {
    id: 'accueil', floor: 'RDC', name: 'Hall d\'accueil',
    unlock: [2, 3],
    intro: `Les portes coulissantes s'ouvrent. Marbre, plante verte, une hôtesse derrière un comptoir.
      Il te faut un <b>prétexte crédible</b> : une société qui intervient vraiment ce soir, un contact interne réel, une référence.
      Chaque hésitation fait monter la suspicion.`,
    docs: [
      { id: 'plaque', title: 'Plaque en laiton à l\'entrée', html: `
        <div class="plaque">ORSALIS BIOTECH<br><small>Recherche &amp; développement pharmaceutique</small><br><small>Fondée à Lyon en 1994</small></div>` },
      { id: 'wifi', title: 'Chevalet posé sur le comptoir', html: `
        <div class="card-wifi">📶 <b>Wi-Fi invités : ORSALIS-GUEST</b><br>
        Mot de passe : <i>nom de la société + année de création + !</i><br>
        <small>(tout en minuscules — merci de ne pas le partager)</small></div>` },
    ],
    challenges: [4, 5],
  },
  // ------------------------------------------------------------------ CAFÉTÉRIA
  {
    id: 'cafet', floor: 'RDC', name: 'Cafétéria & lecteurs de badge',
    unlock: [4],
    intro: `Badge visiteur au cou, tu attends « le responsable » près du distributeur.
      Ce badge ne t'ouvre que le RDC. L'escalier B, qui mène aux étages techniques, n'accepte que les badges de la DSI.
      Dans ta sacoche, un lecteur RFID longue portée de type Proxmark écoute en 125 kHz.`,
    docs: [
      { id: 'capture', title: 'Capture du lecteur — 19:12:44', html: `
        <p class="note">Thomas Leroy pose son badge sur la table, à 20 cm de ta sacoche. Bip discret.</p>
        <pre class="term">[=] lf search
[+] Valid HID Prox ID found!
[+] Format : H10301 (Wiegand 26 bits)
[+] Raw    : ${'00111010100010010110101011'}
[=] Décodage automatique : <span class="red">échec (module corrompu)</span></pre>` },
      { id: 'wiegand', title: 'Mémo punaisé dans ta sacoche', html: `
        <pre class="term">Wiegand 26 bits (H10301)
 bit 1      : parité PAIRE sur les bits 2 à 13
 bits 2-9   : Facility Code (8 bits)
 bits 10-25 : numéro de carte (16 bits)
 bit 26     : parité IMPAIRE sur les bits 14 à 25</pre>` },
      { id: 'affiche', title: 'Affichette au pied de l\'escalier B', html: `
        <div class="affiche">⚠ ESCALIER B — ACCÈS RESTREINT<br><small>Étages 2 à 4 : badges DSI uniquement.<br>Tous les badges du site partagent le même code site.</small></div>` },
    ],
    challenges: [6, 7, 8],
  },
  // ------------------------------------------------------------------ ESCALIER
  {
    id: 'escalier', floor: '1er', name: 'Escalier B — palier du 1er',
    unlock: [8],
    intro: `Le lecteur clignote vert. Ton faux badge DSI a ouvert l'escalier B.
      Au palier du 1er, une seconde porte : un digicode à 4 chiffres. Trois erreurs déclenchent une alerte locale.
      Tu sors ta caméra thermique de poche : quelqu'un est passé il y a moins de deux minutes.`,
    docs: [
      { id: 'clavier', title: 'Photo du clavier en lumière rasante', html: `
        <svg viewBox="0 0 220 280" class="keypad-svg" role="img" aria-label="Clavier usé">
          ${(() => { let s = ''; const keys = ['1','2','3','4','5','6','7','8','9','*','0','#'];
            const worn = ['1','4','7','9'];
            keys.forEach((k, i) => { const x = 20 + (i % 3) * 65, y = 20 + Math.floor(i / 3) * 65;
              const w = worn.includes(k);
              s += `<rect x="${x}" y="${y}" width="50" height="50" rx="6" fill="${w ? '#8a8577' : '#c9c6bd'}" stroke="#555"/>`;
              s += `<text x="${x + 25}" y="${y + 32}" text-anchor="middle" font-size="20" font-family="sans-serif" fill="${w ? '#3a372f' : '#222'}" opacity="${w ? .45 : 1}">${k}</text>`;
              if (w) s += `<ellipse cx="${x + 25}" cy="${y + 27}" rx="13" ry="10" fill="#fff" opacity=".18"/>`; });
            return s; })()}
        </svg>
        <p class="note">Quatre touches sont nettement plus usées et brillantes que les autres.</p>` },
      { id: 'thermo', title: 'Relevé de la caméra thermique (t+90 s)', html: `
        <table class="tbl">
          <tr><th>Touche</th><th>Température</th></tr>
          <tr><td>1</td><td>29,4 °C</td></tr>
          <tr><td>4</td><td>30,6 °C</td></tr>
          <tr><td>7</td><td>27,1 °C</td></tr>
          <tr><td>9</td><td>28,2 °C</td></tr>
          <tr><td>autres</td><td>21,0 °C (ambiante)</td></tr>
        </table>
        <p class="note">Une touche refroidit avec le temps : plus elle a été pressée tôt, plus elle est froide.</p>` },
    ],
    challenges: [9],
  },
  // ------------------------------------------------------------------ 2e
  {
    id: 'open2', floor: '2e', name: 'Open space R&D',
    unlock: [9],
    intro: `2e étage. Open space plongé dans la pénombre, seuls les écrans de veille éclairent les bureaux.
      Un poste est resté allumé, session verrouillée. À côté, une clé USB oubliée attire l'œil… un peu trop.`,
    docs: [
      { id: 'postit', title: 'Post-it collé sous le clavier', html: `
        <div class="postit">mdp = le prénom du chat<br>+ l'année où on l'a adoptée<br><small>(majuscule ? non, tout en minuscules)</small></div>` },
      { id: 'cadre', title: 'Cadre photo sur le bureau', html: `
        <div class="cadre">🐈<br><i>« Pistache, le jour de son arrivée à la maison — mars 2021 ♥ »</i></div>` },
      { id: 'usb', title: 'Clé USB « Salaires 2026 » — analysée sur ta machine isolée', html: `
        <p class="note">La clé s'annonce comme un <b>clavier</b> (HID) et non comme une clé de stockage. Tu extrais son script :</p>
        <pre class="term wrap">REM Salaires_2026 — ne pas diffuser
DELAY 1500
GUI r
DELAY 300
STRING powershell -w hidden -nop -enc ${PAYLOAD_B64}
ENTER</pre>` },
    ],
    challenges: [10, 11],
  },
  // ------------------------------------------------------------------ CCTV
  {
    id: 'cctv', floor: '3e', name: 'Salle de vidéosurveillance',
    unlock: [10],
    intro: `3e étage. Une petite pièce aux murs couverts d'écrans : l'enregistreur vidéo (NVR) de tout le bâtiment.
      Il ne te faut pas seulement ses images, il te faut le <b>bon moment</b> : un trou dans la couverture des caméras du 4e
      où le vigile n'est pas là non plus.`,
    docs: [
      { id: 'nvr', title: 'Étiquette sur l\'enregistreur', html: `
        <div class="label-dev">VigilX<br><b>NVR-8K</b><br><small>S/N VX8K-20-77341 · fw 4.2.1</small></div>
        <pre class="term">VigilX NVR — connexion
utilisateur : ______
mot de passe : ______</pre>` },
      { id: 'guide', title: 'Tiroir du bureau : guide d\'installation rapide', html: `
        <table class="tbl">
          <tr><th>Modèle</th><th>Utilisateur</th><th>Mot de passe d'usine</th></tr>
          <tr><td>NVR-4</td><td>admin</td><td>vx4-2019</td></tr>
          <tr><td>NVR-8</td><td>admin</td><td>vx8-2019</td></tr>
          <tr><td>NVR-8K</td><td>admin</td><td>vx8k-2020</td></tr>
          <tr><td>NVR-16K</td><td>root</td><td>vx16k-2020</td></tr>
        </table>
        <p class="note">« Pensez à modifier le mot de passe à la première mise en service. »</p>` },
      { id: 'pointage', title: 'Journal des pointages du vigile (export du NVR)', requires: [12], html: `
        <pre class="term">DATE   HEURE  LECTEUR
06/12  20:30  RDC-PC
06/12  20:39  1E
06/12  20:47  2E
06/12  20:56  3E
06/12  21:04  4E-NORD
06/12  21:10  4E-SUD
06/12  22:20  RDC-PC
06/12  22:29  1E
06/12  22:37  2E
06/12  22:46  3E
06/12  22:54  4E-NORD
06/12  23:00  4E-SUD
06/12  00:10  RDC-PC
  ...
07/12  20:30  RDC-PC
07/12  20:39  1E
  ...
07/12  22:54  4E-NORD
07/12  23:00  4E-SUD
07/12  00:10  RDC-PC
  ...
08/12  20:30  RDC-PC
08/12  20:39  1E        ← ce soir (en cours)</pre>
        <p class="note">Le vigile reste sur le plateau du 4e entre ses pointages NORD et SUD.</p>` },
      { id: 'ptz', title: 'Programme de rotation de la caméra PTZ-4E (ce soir)', requires: [12], html: `
        <pre class="term">PTZ-4E — preset actif
21:00  Couloir Nord (salle serveurs)
21:02  Ascenseurs
21:07  Couloir Nord (salle serveurs)
21:40  Escalier B
21:42  Couloir Nord (salle serveurs)
22:31  Open space 4e
22:33  Couloir Nord (salle serveurs)
22:51  Ascenseurs
22:56  Couloir Nord (salle serveurs)
23:27  Escalier B
23:31  Couloir Nord (salle serveurs)
23:58  Ascenseurs</pre>
        <p class="note">Il te faut <b>au moins 4 minutes</b> hors champ dans le couloir Nord, sans le vigile sur le plateau.</p>` },
    ],
    challenges: [12, 13, 14],
  },
  // ------------------------------------------------------------------ LOCAL TECHNIQUE
  {
    id: 'local', floor: '3e', name: 'Local technique',
    unlock: [12],
    intro: `Au fond du couloir du 3e, une porte grise « LOCAL TECHNIQUE — ACCÈS RESTREINT ». Pas de lecteur de badge, juste une serrure mécanique à goupilles.
      Derrière : la centrale d'alarme qui protège le 4e. Tant qu'elle est armée, la porte de la salle serveurs est sous surveillance.`,
    docs: [
      { id: 'centrale', title: 'Façade de la centrale d\'alarme', requires: [15], html: `
        <div class="label-dev">ALARMIX <b>Série 9</b><br><small>N° de série : ALX-2019-58316</small></div>
        <pre class="term">ÉTAT   : ARMÉ (zones 4E)
SAISIR CODE INSTALLATEUR : ____</pre>` },
      { id: 'notice', title: 'Notice PDF retrouvée dans une pochette scotchée au mur', requires: [15], html: `
        <div class="doc-paper">
          <b>ALARMIX Série 9 — Notice d'installation, §3.2</b><br><br>
          Le code installateur d'usine est dérivé du numéro de série de la centrale :
          il correspond aux <b>quatre derniers chiffres du numéro de série, lus de droite à gauche</b>.<br><br>
          <i>Il est vivement recommandé de le personnaliser lors de la mise en service.</i>
        </div>` },
    ],
    challenges: [15, 16],
  },
  // ------------------------------------------------------------------ 4e
  {
    id: 'serveurs', floor: '4e', name: 'Couloir Nord & salle serveurs',
    unlock: [14, 16],
    intro: `23 h 27. La caméra PTZ-4E pivote vers l'escalier. Alarme désarmée, vigile au rez-de-chaussée.
      Tu as quatre minutes. Devant toi, la porte vitrée de la salle serveurs.`,
    docs: [
      { id: 'porte', title: 'Fiche technique collée sur l\'huisserie', html: `
        <div class="doc-paper">
          <b>Porte SALLE BAIES — fiche de maintenance</b><br>
          • Verrouillage : ventouse électromagnétique 300 kg (pas de pêne, pas de serrure)<br>
          • Ouverture extérieure : lecteur badge (DSI)<br>
          • Sortie intérieure : <b>détecteur infrarouge passif (IRP)</b> au-dessus de la porte, côté intérieur — libère la ventouse 5 s dès qu'il détecte un mouvement ou une variation de température<br>
          • Garde au sol : 2 cm
        </div>
        <p class="note">Ton badge DSI cloné est refusé ici : cette porte vérifie aussi un code PIN.</p>` },
      { id: 'switch', title: 'Écran de la console série du switch de cœur', requires: [17], html: `
        <pre class="term">core-sw-4e# show running-config | section vlan|interface
vlan 10
 name ADMIN-SRV
vlan 30
 name USERS
vlan 999
 name PARKING
!
interface GigabitEthernet1/0/15
 description SRV-BACKUP-01
 switchport access vlan 10
 switchport port-security
 switchport port-security mac-address sticky
!
interface GigabitEthernet1/0/16
 description LIBRE
 switchport access vlan 999
 shutdown
!
interface GigabitEthernet1/0/17
 description LIBRE - ex supervision
 switchport access vlan 10
!
interface GigabitEthernet1/0/18
 description SRV-AD-02
 switchport access vlan 10
 switchport port-security
 switchport port-security mac-address sticky
!
interface GigabitEthernet1/0/19
 description IMPRIMANTE-4E
 switchport access vlan 30</pre>` },
    ],
    challenges: [17, 18],
  },
];

// ---------------------------------------------------------------------
//  Défis. type : text | dialogue | digicode | lock | choice
//  penalty : points de suspicion ajoutés à chaque mauvaise tentative
// ---------------------------------------------------------------------
const CHALLENGES = {
  1: { title: 'Le badge s\'affiche', cat: 'OSINT', type: 'text', penalty: 0,
    prompt: 'Quel est le modèle exact des badges d\'Orsalis (sans le nom du fabricant) ?',
    placeholder: 'ex. MaCarte III',
    hash: 'f3ad56ea8661df7fd69757bc516d202cc7b9b2921828c0dd9305692347f0c78f',
    hint: 'Zoome sur la ligne imprimée en bas du badge de la photo. Le fabricant, c\'est HID.',
    report: { t: 'Exposition des badges sur les réseaux sociaux', g: 'Moyenne',
      r: 'Sensibiliser les salariés : ne jamais publier de photo de badge. Imposer un porte-badge masquant le recto en dehors du site.' } },
  2: { title: 'Puzzle à la poubelle', cat: 'OSINT', type: 'text', penalty: 0,
    prompt: 'Quel est le nom de famille du responsable des Services Généraux ?',
    placeholder: 'nom de famille',
    hash: 'c0ba81e2bbe31ce2b25059f565b5b88b9dd902bdec764df13d1d843f0a9e33fd',
    hint: 'Assemble les morceaux qui commencent par « SERVICES GÉ » et « NÉRAUX », puis suis la ligne du responsable sur trois morceaux.',
    report: { t: 'Documents internes jetés sans destruction', g: 'Moyenne',
      r: 'Installer des bacs de destruction sécurisés et broyer tout document interne (organigrammes, plannings, annuaires).' } },
  3: { title: 'Qui vient ce soir ?', cat: 'OSINT', type: 'text', penalty: 0,
    prompt: 'Nous sommes mardi 8 décembre. Quel prestataire est attendu ce soir ?',
    placeholder: 'nom du prestataire',
    hash: '29594d79e03c55b33412d89666b3d2e2d71452ce1a3ac525f0c4f207e32eeb73',
    hint: 'Une seule ligne du planning correspond à la date du jour.',
    report: { t: 'Planning des prestataires affiché à l\'extérieur', g: 'Faible',
      r: 'Ne pas afficher le planning des interventions à la vue du public ; le tenir à l\'accueil et l\'envoyer aux prestataires.' } },
  4: { title: 'Le prétexte', cat: 'Ingénierie sociale', type: 'dialogue', penalty: 20,
    prompt: 'L\'hôtesse lève les yeux : « Bonsoir, c\'est pour quoi ? »',
    fields: [
      { key: 'societe', label: '« Vous êtes de quelle société ? »' },
      { key: 'contact', label: '« Qui vous a fait venir ? » (nom de famille)' },
      { key: 'ref', label: '« Vous avez une référence d\'intervention ? »' },
    ],
    hash: '569f3fc989f7a659c1b1f5fdda7b6b624d33be60cb4f468106788c94412857b1',
    fail: 'L\'hôtesse fronce les sourcils : « Je ne trouve rien à ce nom… vous êtes sûr ? » Elle jette un œil vers le téléphone.',
    win: '« Ah, ClimaTech, oui ! M. Fontaine m\'a prévenue. Voici votre badge visiteur, la cafétéria est sur votre droite. »',
    hint: 'Les trois réponses viennent des trois documents de l\'extérieur.',
    report: { t: 'Contrôle d\'identité des prestataires insuffisant', g: 'Haute',
      r: 'Vérifier chaque intervention par rappel du contact interne sur un numéro connu, et exiger une pièce d\'identité et un bon de commande.' } },
  5: { title: 'Wi-Fi offert', cat: 'Accueil', type: 'text', penalty: 0,
    prompt: 'Quel est le mot de passe du Wi-Fi invités ?',
    placeholder: 'mot de passe',
    hash: 'a3fcaed13b50848facda120258d826ed23ae9e102afc5c4652076091b0134b62',
    hint: 'Nom de la société + année gravée sur la plaque + « ! ». Tout en minuscules.',
    report: { t: 'Mot de passe Wi-Fi invités prédictible', g: 'Faible',
      r: 'Générer des identifiants Wi-Fi invités aléatoires et temporaires, et isoler strictement ce réseau du SI interne.' } },
  6: { title: 'Code site', cat: 'RFID', type: 'text', penalty: 0,
    prompt: 'Décode la trame capturée : quel est le Facility Code (en décimal) ?',
    placeholder: 'nombre décimal',
    hash: 'fe4317d16584055b3a20427093e1d19ca52554a92e638cf1c44ed79c6e45bb60',
    hint: 'Ignore le premier bit, prends les 8 suivants et convertis-les du binaire en décimal.',
    report: { t: 'Badges 125 kHz non chiffrés, lisibles à distance', g: 'Critique',
      r: 'Migrer vers des badges 13,56 MHz à authentification mutuelle chiffrée (MIFARE DESFire EV2/EV3, iCLASS SE / SEOS).' } },
  7: { title: 'Numéro de carte', cat: 'RFID', type: 'text', penalty: 0,
    prompt: 'Quel est le numéro de carte de Thomas Leroy (en décimal) ?',
    placeholder: 'nombre décimal',
    hash: '1cdf801171f8ac5ee672a115c7334f29db2a1c726dc3ba89cb9e5548dc80d650',
    hint: 'Ce sont les 16 bits qui suivent le Facility Code, avant le dernier bit de parité.',
    report: { t: 'Numérotation des badges séquentielle et prévisible', g: 'Haute',
      r: 'Ne pas imprimer le numéro interne sur le badge et ne pas attribuer des numéros séquentiels.' } },
  8: { title: 'Le badge de la DSI', cat: 'RFID', type: 'text', penalty: 20,
    prompt: 'Forge la trame Wiegand 26 bits complète du badge de Claire Mercier (parités comprises) et présente-la au lecteur de l\'escalier B.',
    placeholder: '26 bits, ex. 0101…',
    fail: 'Bip rouge. Le lecteur refuse la trame. Un employé tourne la tête vers toi.',
    hash: '0b53ac6ead991d99a03160675c555603f14f7ba20c62039cd8ec73e0cd867cbc',
    hint: 'Même code site que Thomas. Le numéro de carte de Claire est imprimé sur son badge (photo LinkedIn). N\'oublie pas de recalculer les deux bits de parité.',
    report: { t: 'Clonage de badge à privilèges élevés', g: 'Critique',
      r: 'Coupler le badge à un second facteur (PIN, biométrie) pour les zones sensibles et superviser les accès incohérents (badge déjà présent ailleurs).' } },
  9: { title: 'Le digicode', cat: 'Physique', type: 'digicode', penalty: 15,
    prompt: 'Compose le code à 4 chiffres.',
    hash: '86a0b74683fddd635df46156ff20ff78ee121dc897fb926c643b234116fbe3d2',
    fail: 'Bip long. Le voyant passe à l\'orange.',
    hint: 'Les quatre chiffres sont les touches usées. L\'ordre se lit de la plus froide (pressée en premier) à la plus chaude.',
    report: { t: 'Digicode statique à touches usées', g: 'Moyenne',
      r: 'Remplacer par un clavier à brouillage (chiffres qui changent de position) et changer le code régulièrement.' } },
  10: { title: 'Session verrouillée', cat: 'Poste de travail', type: 'text', penalty: 10,
    prompt: 'Saisis le mot de passe de la session Windows.',
    placeholder: 'mot de passe',
    fail: 'Mot de passe incorrect. Le compteur de tentatives s\'incrémente.',
    hash: '4a3697321aa8d22ff6963d3989c390afb8059622b416372120c5bc0e5c71f391',
    hint: 'Croise le post-it et le cadre photo.',
    report: { t: 'Mot de passe noté et dérivé d\'informations personnelles', g: 'Haute',
      r: 'Proscrire les post-it, imposer un gestionnaire de mots de passe et l\'authentification multifacteur sur les postes.' } },
  11: { title: 'Cadeau empoisonné', cat: 'Malware', type: 'text', penalty: 0,
    prompt: 'Quelle adresse IP et quel port le script de la clé USB contacte-t-il ? (format IP:port)',
    placeholder: 'ex. 10.0.0.1:80',
    hash: 'ac3b2de0cdb9f05d1838ed288b0d37d599c2060f94e0520f973edf9e73e76ce9',
    hint: 'L\'option -enc de PowerShell attend du Base64 encodé en UTF-16LE. CyberChef : From Base64, puis Decode text (UTF-16LE).',
    report: { t: 'Clé USB malveillante de type BadUSB abandonnée', g: 'Haute',
      r: 'Bloquer les nouveaux périphériques HID par GPO / EDR, et sensibiliser : ne jamais brancher un support trouvé.' } },
  12: { title: 'Les yeux du bâtiment', cat: 'Vidéosurveillance', type: 'text', penalty: 10,
    prompt: 'Connecte-toi à l\'enregistreur. Saisis utilisateur:motdepasse.',
    placeholder: 'utilisateur:motdepasse',
    fail: 'Échec de connexion. L\'enregistreur affiche « 2 tentatives restantes ».',
    hash: '32efa6452ec130ab57fba15f4b109822a469a60af0bc397d62f7fc419979ecb9',
    hint: 'Le modèle est sur l\'étiquette, le mot de passe d\'usine dans le guide.',
    report: { t: 'Identifiants d\'usine sur l\'enregistreur vidéo', g: 'Critique',
      r: 'Changer tous les mots de passe par défaut des équipements de sûreté, et isoler le réseau vidéo du reste du SI.' } },
  13: { title: 'Les rondes', cat: 'Analyse de logs', type: 'text', penalty: 0, requires: [12],
    prompt: 'Combien de minutes séparent le début de deux rondes consécutives du vigile ?',
    placeholder: 'minutes',
    hash: 'd02b6387447c3dcd1ee1ed2caa8cda9549d14642ed2b9c25b9f730001d051678',
    hint: 'Regarde les pointages RDC-PC successifs d\'une même nuit.',
    report: { t: 'Rondes à horaires fixes et prévisibles', g: 'Moyenne',
      r: 'Rendre les rondes aléatoires (heures et parcours) et protéger l\'accès aux journaux de pointage.' } },
  14: { title: 'La fenêtre de tir', cat: 'Analyse de logs', type: 'text', penalty: 0, requires: [13],
    prompt: 'À quelle heure commence la seule fenêtre exploitable ce soir pour atteindre la salle serveurs ? (HH:MM)',
    placeholder: 'HH:MM',
    hash: 'b4d89798b0a60f67416c1d086a9840a20b28856688873cc452f2696d84d268b7',
    hint: 'Liste les moments où la caméra quitte le couloir Nord au moins 4 minutes, puis élimine ceux où le vigile est au 4e (rondes à heures fixes, 34 à 40 min après leur début).',
    report: { t: 'Couverture vidéo intermittente d\'une zone critique', g: 'Haute',
      r: 'Doubler la salle serveurs d\'une caméra fixe ; réserver les PTZ aux zones secondaires.' } },
  15: { title: 'Crochetage', cat: 'Physique', type: 'lock', penalty: 2,
    prompt: 'Applique une légère tension, puis pousse chaque goupille. Seule la goupille « liante » se positionne : écoute le clic.',
    order: [3, 1, 4, 0, 2],
    hash: 'b3cd68828d240b69832b424b1054cc37f86c43750494be97ca81c86bbf1feda5',
    hint: 'Une goupille qui ne réagit pas n\'est pas la bonne pour l\'instant. Trois erreurs d\'affilée et tout retombe.',
    report: { t: 'Serrure mécanique standard sur un local sensible', g: 'Moyenne',
      r: 'Installer un cylindre haute sécurité (anti-crochetage, anti-bumping) ou un contrôle d\'accès électronique journalisé.' } },
  16: { title: 'Désarmement', cat: 'Physique', type: 'digicode', penalty: 25,
    prompt: 'Saisis le code installateur de la centrale.',
    requires: [15],
    hash: '0f43100ae509d9036534de554570b7f8a0284214ab3c7034be11b9c5644f89ad',
    fail: 'CODE ERRONÉ. La centrale émet un bip strident pendant deux secondes.',
    hint: 'Numéro de série ALX-2019-58316 : prends les quatre derniers chiffres et lis-les à l\'envers.',
    report: { t: 'Code installateur d\'usine sur la centrale d\'alarme', g: 'Critique',
      r: 'Personnaliser le code installateur à la mise en service et placer la centrale dans un local protégé par un accès journalisé.' } },
  17: { title: 'Sortie par l\'entrée', cat: 'Physique', type: 'choice', penalty: 0,
    prompt: 'Le badge ne suffit pas. Que sors-tu de ton sac pour ouvrir la porte ?',
    options: [
      { id: 'carte', label: 'Une carte plastique, glissée entre la porte et le cadre', pen: 15,
        fail: 'Tu cherches un pêne… il n\'y en a pas. La porte est tenue par une ventouse. Tu perds du temps.' },
      { id: 'airsec', label: 'Une bombe d\'air sec, tenue tête en bas, avec sa paille glissée sous la porte' },
      { id: 'aimant', label: 'Un aimant néodyme, plaqué sur la ventouse', pen: 15,
        fail: 'L\'aimant claque contre le métal. Rien ne bouge : 300 kg de force, ça ne se trompe pas.' },
      { id: 'pied', label: 'Un pied-de-biche', pen: 40,
        fail: 'Le bruit résonne dans tout l\'étage. Très, très mauvaise idée.' },
    ],
    hash: '72ec76fc66a9391b3cb6db5199db428dad6b7a3312cdb8c8620e56e8d74723fa',
    win: 'Un jet de gaz glacé sous la porte : le détecteur infrarouge voit une chute brutale de température, croit à un mouvement… clac. La ventouse se libère 5 secondes. Tu es dedans.',
    hint: 'Relis la fiche technique : qu\'est-ce qui déclenche l\'ouverture depuis l\'intérieur ?',
    report: { t: 'Bouton de sortie IRP déclenchable depuis l\'extérieur', g: 'Haute',
      r: 'Installer un seuil / bas de porte étanche, orienter le détecteur loin de la porte, ou remplacer l\'IRP par un bouton poussoir.' } },
  18: { title: 'L\'implant', cat: 'Réseau', type: 'text', penalty: 0,
    requires: [17],
    prompt: 'Sur quel port du switch brancher ton implant pour te retrouver dans le VLAN d\'administration sans déclencher la port-security ? (format GiX/X/XX)',
    placeholder: 'GiX/X/XX',
    hash: 'af9440a07b9690670a89876c063facf8af747825a8c84ade5cd17c858165e314',
    hint: 'Il faut un port actif (pas shutdown), dans le VLAN 10, sans port-security.',
    report: { t: 'Port inutilisé actif dans le VLAN d\'administration', g: 'Critique',
      r: 'Désactiver tous les ports inutilisés, les placer dans un VLAN parking, et déployer le 802.1X sur l\'ensemble des ports.' } },
};

const TOTAL_FLAGS = Object.keys(CHALLENGES).length;
