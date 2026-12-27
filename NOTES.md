# Mathenpoche 6e, Angles : essai de réécriture en JavaScript

Trois exercices en HTML, CSS et JavaScript natifs, sans bibliothèque, sans étape de construction et sans Internet.
D'après Mathenpoche, association Sésamath (GNU GPL v2 ou ultérieure). Réécriture : GNU GPL v3 ou ultérieure.

## Lancer

    python3 -m http.server 8792 --bind 127.0.0.1 --directory .

puis ouvrir http://127.0.0.1:8792/. Avec `?graine=12` dans l'adresse d'un exercice, le tirage est toujours le même.

## Fichiers

- `moteur.js` : dix questions, essais, messages, correction, Suite, score, appréciation, pavé de touches, choix unique, aide.
- `figures.js`, `rapporteur.js` : dessin SVG ; rapporteur (centre aimanté à moins de 10 unités, poignées, boutons, clavier, loupe).
- `6G4s1ex4.js`, `6G4s2ex5.js`, `6G4s3ex1.js` : la partie propre à chaque exercice.
- `tests/logique.js` (Node) et `tests/navigateur.mjs` (Chrome sans fenêtre, port 8792) ; images dans `captures/`.

Le score sort par un seul endroit, `MEP.sortieScore` (l'ancien `commphp()`) : un événement local `mathenpoche:score`.
Rien n'est envoyé ni enregistré.

## Erreurs de l'original corrigées

- 6G4s3ex1 : le tirage pouvait donner 0° (compté aigu) ou 180° (compté obtus). Il va maintenant de 1° à 4° et de 176° à 179°.
- 6G4s2ex5 : le contrôle du rapporteur lisait `_root.xo` au lieu de `x0` ; un rapporteur décalé seulement à l'horizontale passait. Les deux axes comptent.
- 6G4s3ex1 : le bilan annonçait toujours 0 première erreur. La ligne est retirée, puisqu'il n'y a qu'un essai.

## Autres écarts

- Ton : « CATASTROPHE ! Tout est faux ! » devient « Aucune réponse juste cette fois-ci. » avec un conseil. Les autres appréciations gardent leur sens.
- **Les animations d'aide d'origine ne sont pas portées.** Une aide fixe (schéma et texte), nouvelle, les remplace. Comme dans l'original, elle apparaît après une erreur ; elle ne s'ouvre pas toute seule.
- La correction et le bouton Suite s'affichent tout de suite, sans attente ni passage automatique ; la correction est expliquée.
- Un seul rapporteur à double graduation au lieu de cinq modèles au choix ; il se glisse au lieu de se prendre et se lâcher par deux clics. Loupe ajoutée.
- Le pavé de lettres ne propose que les lettres de la figure. Un nom de plus de trois lettres est signalé comme notation incorrecte (l'original disait « Faux »).
- Les figures de 6G4s1ex4 reprennent les coordonnées du SWF, arrondies ; les figures, leur ordre et leurs variantes sont ceux de l'original.
- Conservé : dans 6G4s3ex1, l'ordre des situations est fixe et la question 10 est toujours 90°. Un élève qui recommence peut le remarquer.
