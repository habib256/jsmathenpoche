# Mathenpoche en JavaScript

Niveaux 6e, 5e, 4e, 3e et 2nde : 1 777 exercices. Restent en dehors 4G7 et 4G8, absents du menu d'origine, et 2G2s3ex1, un modèle vide.

HTML, CSS et JavaScript natifs, sans bibliothèque ni Internet. D'après Mathenpoche, association Sésamath (GNU GPL v2 ou ultérieure). Réécriture : GNU GPL v3 ou ultérieure.

## Lancer

    python3 -m http.server 8792 --bind 127.0.0.1

depuis ce dossier, puis ouvrir http://127.0.0.1:8792/. Un exercice : `exercice.html?id=6N1s1ex1` ; avec `&graine=12`, le tirage est toujours le même. L'accueil d'un niveau : `index.html?niveau=5eme` (`6eme`, `5eme`, `4eme`, `3eme`, `2nde` ; sans rien, le choix du niveau).

## Fichiers

- `exercices/<niveau>/<id>.js` : un fichier par exercice ; `exercices/communs/` : données partagées.
- `index.html` : accueil. `catalogue.js` liste les niveaux ; `catalogue-<niveau>.js` n'est chargé que pour le niveau affiché. Après un ajout : `python3 outils/catalogue.py`. Un niveau, un chapitre ou un exercice sans rien de réécrit n'est pas proposé.
- `outils/inventaire.py` : fabrique `../inventaire-<niveau>.json` (5e à 2nde) et `../inventaire-anomalies.json` d'après les SWF.
- `moteur.js` et ses composants : voir `GUIDE.md` (écrire un exercice) et `GUIDE-INSTRUMENTS.md` (règle, équerre, compas).
- `outils/lire_swf.py` : lit le programme, les textes et les dessins d'un SWF d'origine.
- `tests/` : `logique.js`, `navigateur.mjs`, `modules.js`, `composants.js`, `composants-navigateur.mjs`, `lire-swf.js`, `angles.js`, `accueil.mjs`, `places-essai.mjs` (file d'attente de `places.mjs` : 4 Chrome au plus en même temps, réglable par `MEP_CHROMES`), `instruments.js`, `instruments-navigateur.mjs`, `lettres.mjs` (noms des points qui touchent un trait ou un autre nom dans les corrections) ; cas des constructions et des réponses au doigt dans `constructions/`, gestes dans `gestes/` et `manipuler.mjs` ; images dans `captures/`.
- `ecarts/<chapitre>.md` : erreurs d'origine corrigées et différences, exercice par exercice.

Le score sort par un seul endroit, `MEP.sortieScore` (l'ancien `commphp()`) : un événement local. Rien n'est envoyé ni enregistré.

## Écarts communs à tous les exercices

- Les animations d'aide ne sont pas portées : une aide fixe, nouvelle, les remplace. Elle apparaît après une erreur, comme dans l'original.
- « CATASTROPHE ! Tout est faux ! » devient « Aucune réponse juste cette fois-ci. » avec un conseil.
- La correction, expliquée, et le bouton Suite s'affichent tout de suite, sans attente.
- Les étiquettes se glissent ou se placent en deux appuis.
