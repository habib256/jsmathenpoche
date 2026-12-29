ÉTAT : PRÊT ET RELU (relecture indépendante : dix démonstrations refaites à 1280x800 et 800x1280, exemples de ce guide exécutés)

# fonctions-et-donnees — tableaux de signes et de variations, histogrammes, arbres, schémas

Fichiers : `fonctions-et-donnees.js` (tableaux), `fonctions-et-donnees-dessins.js` (le reste, chargé avec lui), `fonctions-et-donnees.css`.
Une saisie `fonctions-et-donnees:…` charge tout. Pour un dessin seul, ou si `saisie` est une fonction : `modules: ['fonctions-et-donnees']`.
Exemples complets : `tests/demos/demo80.js` à `demo89.js`.

| Besoin | À utiliser | Démonstration |
|---|---|---|
| tableau de variations | `MEP.tableauVariations`, saisie `:variations` | 80, 81 (nombre de flèches choisi), 84 (en choix) |
| tableau de signes | `MEP.tableauSignes`, saisie `:signes` | 82 (à compléter, à corriger), 83 (nombre choisi), 84 |
| histogramme, bâtons, points reliés | `MEP.histogramme`, `MEP.batons`, saisie `:histogramme` | 86 (lire), 87 (construire) |
| schéma d’opérateurs, programme de calcul | `MEP.schemaOperateurs` | 89 |
| arbre de probabilités | `MEP.arbreProbabilites`, `MEP.comparerArbre` | 88 |
| tableau à colonnes ajoutées | saisie `:colonnes`, `MEP.comparerColonnes` | 85 |

## Dessiner un tableau

```js
MEP.tableauSignes({ x: ['−∞', '−2', '3', '+∞'], lignes: [{ nom: 'f(x)', signes: ['+', '−', '+'], bornes: ['0', '0'] }] }, champ)
MEP.tableauVariations({ x: ['−4', '0', '6'], nom: 'f(x)', images: ['1', '3', '−2'], sens: ['monte', 'descend'] }, champ)
```

- Une case est un texte (`'−2,5'`, `'√2'`, `'−1/3'`), `''` ou `'{nom}'` (un champ de l’exercice). `variable` : `'x'` par défaut.
- Dans tous les dessins du paquet, un texte qui contient un mot (trois lettres de suite, `€`, `km/h`) s’affiche tel quel, de même qu’une unité après un nombre et une espace (`15 cm`, `3 m²`) ; sinon une lettre, `/`, `√` ou un exposant en font une formule.
- `bornes` : une par valeur intérieure (`'0'` partout si on ne la donne pas), ou une par valeur de x, extrémités comprises. `''` : rien. `'||'` : double barre, valeur interdite (aussi dans `images`).
- `sens` : `'monte'`, `'descend'`, `'constante'`, ou `''` (« ? »). La hauteur des images suit les flèches.

## Tableau à remplir : `:signes` et `:variations`

```js
saisie: { type: 'fonctions-et-donnees:variations', colonnes: function (q) { return q.x.length - 1; }, x: function (q) { return q.x; } },
figure: function (q, zone, champ) { zone.append(champ('variations')); },   // ou champ('signes')
verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; }
```

- Réponse : `x0, x1…` (ligne des x), `s0…` (`'+'` ou `'−'`) ou `v0…` (`'monte'`, `'descend'`, `'constante'`), `i0…` (images). **Seules les cases à remplir y figurent**, et `solution(q)` donne exactement celles-là.
- `colonnes` : nombre d’intervalles (signes ou flèches). `'libre'` : l’élève le choisit, de 1 à `max` (4 signes, 3 flèches par défaut). La réponse a alors `nb` en plus et **toutes** les cases jusqu’à `max`, `''` pour celles qui sont cachées (voir `solution` de demo81 et demo83).
- Cases imprimées : `x`, `signes`, `bornes`, `sens`, `images` (liste, ou fonction de q). `null` dans une liste : case à remplir. Pour laisser une case vide sans la demander : `''`.
- `initial` (objet, ou fonction de q) : valeurs de départ, pour un tableau à corriger ; `MEP.tableauIntact(r, initial)` dit si l’élève n’a rien changé.
- `fonction` (`'f(x)'`), `variable`, `nom` (nom de l’élément à poser), `question` (texte devant le choix du nombre), `taille` (caractères par case, 6), `touches` (chiffres, virgule et − par défaut), `constante: false` (deux sens seulement).
- Cinq intervalles au plus à 800 px de large (les colonnes se resserrent à partir de quatre).
- Doigt : chaque appui change le signe ou la flèche. Clavier : `+` `−`, ou flèches haut, bas, droite ; Espace.

`MEP.comparerTableau(r, attendu, { tolerance })` → `{ code, fautes }`. Codes : `juste vide incomplet ecriture colonnes signe sens abscisses images`, et `faux` pour des erreurs de plusieurs sortes. `vide`, `incomplet` et `ecriture` vont dans `remarques`. Nombres comparés exactement : `0,5`, `1/2` et `0,50` se valent. `tolerance: '0,1'` ou `{ i0: '0,1' }` (bornes comprises) pour une lecture graphique ; une valeur attendue écrite `√2` ou `∞` est comparée comme un texte, sans tolérance.

Un seul tableau à remplir par question : deux auraient les mêmes noms de cases (`x0`…). Les autres se dessinent, ou se remplissent dans un autre temps (`temps`).

Plusieurs réponses justes (« n’importe quelles valeurs qui respectent les variations ») : écrire la vérification dans l’exercice avec `MEP.nombreDonne(texte)` (fraction exacte ; `null` si l’écriture n’est pas correcte, parenthèses comprises), mettre `nonUnique: true` dans la saisie (les tests ne faussent plus de case au hasard) et donner les réponses fausses dans `exemples`.

## Colonnes ajoutées par l’élève : `:colonnes`

```js
saisie: { type: 'fonctions-et-donnees:colonnes', lignes: [['Montant x (en €)', '{a} ≤ x < {b}'], ['Effectif', '{n}']], max: 5 },
consigne: function (q, champ) { return ['Regroupe ces montants.', champ('colonnes')]; },
verifier: function (q, r) { return MEP.comparerColonnes(r.colonnes, [['0', '10', '4'], ['10', '20', '7']]).code; }
```

- Réponse : `{ colonnes: '0|10|4 ; 10|20|7' }`, cases dans l’ordre de lecture ; `''` sans colonne ; `…` pour une case vide. Options : `min` (0), `max` (5), `taille` (3), `touches` (chiffres), `nom`.
- `MEP.comparerColonnes(r, attendues, { bornes: 2, nom, cles })` → `{ code, ecart, fautes }`. Codes : `juste vide incomplet zeros manque trop ordre bornes effectifs` ; `ecart` : nombre de colonnes en trop ou qui manquent. `cles` : `['a', 'b', 'n']` par défaut, à donner si les noms des cases sont autres.

## Histogramme, bâtons, points reliés

```js
MEP.histogramme({ classes: [[150, 155, 4], [155, 160, 7]], unite: 'cm', titreX: 'taille', titreY: 'effectif', graduation: 5 })
MEP.batons({ valeurs: [['1', 4], ['2', -3]], min: -10, max: 14, graduation: 2, titreX: 'mois', titreY: 'température (en °C)' })
MEP.batons({ genre: 'points', valeurs: [['0', 3], ['1', 8]], graduation: 5 })      // effectifs cumulés, polygone
saisie: { type: 'fonctions-et-donnees:histogramme', classes: function (q) { return q.classes; }, max: 12, graduation: 2 }   // champ('histogramme')
```

- Sous l’axe : les limites des classes ; `intervalles: true` : `[150 ; 155[` sous chaque barre ; `etiquettes: ['lun', 'mar']` : un libellé par barre. Libellés trop longs : ils se placent sur deux rangs. `valeurs: true` écrit les effectifs. `pas` : quadrillage fin (1) ; `graduation` : traits forts et nombres. `min` et `max` se règlent d’eux-mêmes ; une valeur qui sort de l’axe donné lève une erreur. Pas décimaux permis (`pas: 0.1`).
- Classes jointives et de **même amplitude** seulement : sinon une erreur est levée, car la hauteur ne représenterait plus l’effectif.
- Saisie : `classes` sans effectif, `max` obligatoire ; réponse `{ h0: '4', h1: '7' }`, `''` tant qu’une barre n’a pas été touchée. Clavier : gauche et droite pour choisir, haut et bas pour régler.
- Barres séparées : `MEP.dessinerBarres` (module `graphiques`).

## Arbre de probabilités

```js
MEP.arbreProbabilites({ branches: [{ p: '1/3', nom: 'R', branches: [{ p: '{p1}', nom: 'R' }, { p: '3/4', nom: 'N' }] }, { p: '2/3', nom: 'N' }] }, champ, { titres: ['1er tirage', '2e tirage'] })
```

- `p` et `nom` facultatifs, texte ou `'{champ}'` (champs de la saisie `champs`, dans `figure`).
- `MEP.comparerArbre(modele, r, attendu)` : `modele` est l’arbre dessiné avec ses `{champs}`, `attendu` le même rempli. Toutes les dispositions des branches sont acceptées. Codes : `juste vide incomplet double` (même issue sur deux branches sœurs) `probabilites` (issues justes) `faux`.
- Tableau des sommes de deux dés : `MEP.tableauDonnees` (module `tableaux`).

## Schéma d’opérateurs, programme de calcul

```js
MEP.schemaOperateurs(['x', '× 3', '{a}', '+ 5', '{b}'], champ, { retour: true })
MEP.schemaOperateurs(['{x}', '× 4', '{u}', '+ 7', '31'], champ, { retour: true, debout: true, titre: 'Schéma du programme de calcul' })
```

- Nombre, opération, nombre… Un relatif s’écrit `'× (−3)'`, une fraction `'× 2/3'`.
- `retour: true` ajoute les flèches de retour avec l’opération inverse. Une liste les fixe (une par opération) : `['{op}']` pour la demander, `['']` pour une flèche sans opération. **Pour a − x = b et a ÷ x = b, ne pas mettre `retour: true`** : l’opération inverse (`+ x`, `× x`) ramène à a, pas à x.
- `debout: true` : de haut en bas. `MEP.operationInverse('× 3')` → `'÷ 3'`.

## Tests

Les gestes sont fournis pour les quatre saisies, et des réponses fausses sont fabriquées : `exemples` sert pour les codes propres à l’exercice.
Un fichier `tests/constructions/<id>.js` n’est pas obligatoire.
