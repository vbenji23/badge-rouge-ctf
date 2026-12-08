# 🟥 Badge Rouge — CTF d'intrusion physique

> Tu es pentesteur red team, mandaté par **Orsalis Biotech**, un laboratoire pharmaceutique fictif.
> Ta mission : entrer dans le siège, atteindre la salle serveurs du 4e étage, y poser un implant réseau… sans te faire repérer.

Ici, aucun site web à attaquer : tu affrontes des **badges, des serrures, des caméras et des humains**.

## Jouer

- En ligne : activer GitHub Pages sur la branche `main` (dossier racine), puis ouvrir `site est en ligne sur https://vbenji23.github.io/badge-rouge-ctf/
- En local : ouvrir `index.html` dans un navigateur, sans serveur ni installation.

## Le parcours

| Zone | Thèmes |
|---|---|
| Parking & abords | OSINT, réseaux sociaux, poubelles, affichage |
| Hall d'accueil | Ingénierie sociale, prétexte |
| Cafétéria | RFID 125 kHz, Wiegand 26 bits, clonage de badge |
| Escalier B | Digicode, analyse d'usure et thermique |
| Open space R&D | Poste verrouillé, clé USB malveillante de type BadUSB |
| Salle de vidéosurveillance | Identifiants d'usine, analyse de logs, rondes |
| Local technique | Crochetage, centrale d'alarme |
| Salle serveurs | Bouton de sortie infrarouge, VLAN et port-security |

**18 drapeaux** au format `ORSALIS{…}`.

## Mécaniques

- **Jauge de suspicion** : chaque erreur sur une action « physique » (badge refusé, mauvais code, prétexte bancal…) la fait monter. À 100 %, la sécurité t'escorte dehors.
- **Horloge** : le temps avance à chaque action.
- **Rapport d'audit** : chaque drapeau ajoute une faille, avec sa gravité et sa recommandation. Le rapport est exportable en Markdown, comme le livrable d'une vraie mission.

## Technique

HTML, CSS et JavaScript, sans dépendance ni serveur. Les réponses ne sont jamais stockées en clair : seule leur empreinte SHA-256 est présente dans le code, et chaque drapeau est calculé à partir de la bonne réponse. La progression est sauvegardée dans le navigateur.

## Avertissement

Scénario **entièrement fictif**, à but pédagogique. Les techniques présentées ne doivent être employées que dans le cadre d'un audit autorisé, avec un ordre de mission signé.

---

Projet réalisé par Benjamin Vincenti — étudiant en cybersécurité à Guardia Cyber School.
