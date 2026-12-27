# Mathenpoche 6e en JavaScript

HTML, CSS et JavaScript natifs, sans bibliothèque ni Internet. D'après Mathenpoche, association Sésamath (GNU GPL v2 ou ultérieure). Réécriture : GNU GPL v3 ou ultérieure.

## Lancer

    python3 -m http.server 8792 --bind 127.0.0.1

depuis ce dossier, puis ouvrir http://127.0.0.1:8792/. Un exercice : `exercice.html?id=6N1s1ex1` ; avec `&graine=12`, le tirage est toujours le même.

## Fichiers

- `exercices/6eme/<id>.js` : un fichier par exercice ; `exercices/communs/` : données partagées.
- `index.html` et `catalogue.js` : accueil. Après un ajout : `python3 outils/catalogue.py`.
- `moteur.js` et ses composants : voir `GUIDE.md` (écrire un exercice) et `GUIDE-INSTRUMENTS.md` (règle, équerre, compas).
- `outils/lire_swf.py` : lit le programme, les textes et les dessins d'un SWF d'origine.
- `tests/` : `logique.js`, `navigateur.mjs`, `modules.js`, `composants.js`, `composants-navigateur.mjs`, `lire-swf.js`, `angles.js`, `accueil.mjs`, `instruments.js`, `instruments-navigateur.mjs`, `lettres.mjs` (noms des points qui touchent un trait ou un autre nom dans les corrections) ; cas des constructions et des réponses au doigt dans `constructions/`, gestes dans `gestes/` et `manipuler.mjs` ; images dans `captures/`.
- `ecarts/<chapitre>.md` : erreurs d'origine corrigées et différences, exercice par exercice.

Le score sort par un seul endroit, `MEP.sortieScore` (l'ancien `commphp()`) : un événement local. Rien n'est envoyé ni enregistré.

## Écarts communs à tous les exercices

- Les animations d'aide ne sont pas portées : une aide fixe, nouvelle, les remplace. Elle apparaît après une erreur, comme dans l'original.
- « CATASTROPHE ! Tout est faux ! » devient « Aucune réponse juste cette fois-ci. » avec un conseil.
- La correction, expliquée, et le bouton Suite s'affichent tout de suite, sans attente.
- Les étiquettes se glissent ou se placent en deux appuis.
