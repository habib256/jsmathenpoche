ÉTAT : PRÊT ET RELU

# equations et transformations

Équations, inéquations, systèmes, balance, axe des solutions ; rotation, translation, symétries, calque, vecteur à tracer, segments rigides, compas de proportion. Fichiers : `equations.js` (calculs), `equations-ecran.js` (dessins, réponses), `transformations.js`, un `.css` pour chacun. Démonstrations 130 à 139 (`tests/demo.html?id=demo130`). Un type `equations:…` ou `transformations:…` charge tout seul ses fichiers. Si l’exercice s’en sert sans ce type, ou si `saisie` est une fonction ou dans `temps`, écrire `modules: ['equations']` (et `'champs'`, `'choix'` s’ils servent).

| Besoin | Où | Exemple |
|---|---|---|
| rotation : centre, angle et sens | `MEP.comparerTransformation` | demo136 |
| faire tourner ou glisser un calque | `transformations:calque` | demo136 |
| équation pas à pas | `equations:pas` | demo130 |
| inéquation, puis ses solutions sur un axe | `equations:pas`, `equations:axe` | demo131 |
| nombre de solutions et solutions | `equations:solutions` | demo132 |
| intervalle : axe libre, dessin à choisir, écriture | `equations:axe`, `MEP.axe`, `MEP.comparerIntervalles` | demo133 |
| système | `MEP.verifierCouple` | demo134 |
| balance | `equations:pesee`, `equations:balance` | demo135 |
| représentant d’un vecteur | `transformations:vecteur` | demo137 |
| segments rigides | `transformations:segments` | demo138 |
| compas de proportion, de Galilée | `transformations:compas-de-proportion` | demo139 |

Tout code cité peut sortir : écris son message dans `remarques` (l’essai n’est pas compté) ou dans `messages` (c’est une erreur). Textes des équations : `'3x+5 = 11'`, `'−2x+1 ≤ 7'`, `−` ou `-`. Fabrique-les avec `MEP.developper` : `MEP.developper(a + 'x+(' + b + ')') + ' = ' + c`.

## Équation et inéquation pas à pas

```js
saisie: { type: 'equations:pas', equation: function (q) { return q.e; } },     // q.e : '3x+5 = 11' ou '−2x+1 < 7'
verifier: function (q, r) { return MEP.verifierPas(r, q.e).code; },
fautes: function (q, r) { return MEP.fautesPas(r, q.e); },
solution: function (q) { return { pas: MEP.solutionPas(q.e) }; },              // '3x = 6 ; x = 2'
aide: function (zone) { zone.append(MEP.expliquerPas('4x−3 = 2x+7')); }
```

L’élève peut choisir une opération (faite sur les deux membres) et écrit la ligne suivante. Toute suite de lignes équivalentes est acceptée, la solution directe aussi.
Options : `operations` (`['+', '−', '×', '÷']`, `[]` : aucune), `controle: true` (chaque ligne est vérifiée avant la suivante ; un nombre : lignes refusées avant que le contrôle s’arrête), `avec` (touches en plus), `max`.
Codes : `juste vide ecriture non_equivalente sens inacheve` ; `{ reduite: true }` ajoute `non_reduite` ; `{ fin: false }` accepte une résolution inachevée. `.ligne` : rang de la ligne en cause, depuis 0.
Calcul : `MEP.resoudre('3x+5 = 11')` → `{ genre: 'une' | 'intervalle' | 'aucune' | 'toutes', x, valeur: '2', signe, intervalle: ']-∞;2['  }` (premier degré).

## Solutions

```js
consigne: function (q, champ) { return ['Résous : ', MEP.formule(q.e), champ('solutions')]; },
saisie: { type: 'equations:solutions', max: 2 },
verifier: function (q, r) { return MEP.comparerSolutions(r, q.s); },           // q.s : ['3', '−1/2'], [] ou 'toutes'
fautes: function (q, r) { return MEP.fautesSolutions(r, q.s); },
solution: function (q) { return { nombre: String(q.s.length), s1: q.s[0] || '', s2: q.s[1] || '' }; }
```

L’ordre est libre. Options : `aucune`, `toutes` (propositions en plus), `choisir: false` (sans le nombre de solutions ; un champ laissé vide veut dire « pas d’autre solution »), `lettre`, `taille`, `touches` (racines : `function () { return MEP.touchesReel(',−/√'); }`). L’option `forme` se donne au comparateur : `MEP.comparerSolutions(r, q.s, { forme: 'libre' })` accepte 6/2 pour 3. Une question sans solution doit citer une réponse fausse dans `exemples` : `[{ nombre: '1', s1: '5', s2: '' }, 'nombre']`.
Codes : `juste vide incomplet ecriture zeros denominateur_nul nombre manque double une_fausse non_simplifie denominateur valeur_exacte faux`.

## Axe et intervalles

```js
modules: ['equations'],
saisie: { type: 'equations:axe', min: -5, max: 5, aucune: true },              // ou bornes: q => ['−4/3'] : bornes données
figure: function (q, zone, champ) { zone.append(champ('axe')); },
verifier: function (q, r) { return MEP.comparerIntervalles(r.axe, q.i); },     // q.i : ']-2;5]', ']-∞;2[ ∪ [3;+∞[' ou '∅'
solution: function (q) { return { axe: q.i }; }
```

L’élève pose les bornes, tourne les crochets et colorie. Options : `pas`, `nombre` (de bornes, 2), `etiquettes`. Deux parties voisines coloriées n’en font qu’une : « tous les nombres sauf 2 » ne se dessine pas, il s’écrit au clavier. Dans la réponse au doigt : `-` et `.`, sans espace.
Codes : `juste vide incomplet ecriture echange nombre cote crochets bornes faux` (`echange` : bornes dans le mauvais ordre ; `cote` : autre demi-droite).
`MEP.axe` avec `bandes` laisse à gauche la place des noms (sauf si `x0` est donné) et les lit dans son étiquette.

Intervalle au clavier : `{ type: 'champs', touches: MEP.touchesIntervalles(), max: 14 }` et le même comparateur. Dessin seul ou proposition d’un choix : `MEP.axe(']-∞;2[', { bornes: ['2'] })`. Pour l’élève : `MEP.montrerIntervalles`. Deux inéquations : `MEP.intersectionIntervalles(i, j)`, et `MEP.axe(null, { bornes, bandes: [{ intervalles, nom }] })`.

## Système

```js
modules: ['equations'],
consigne: function (q, champ) { return [MEP.systeme(q.s), 'Le couple est ( ', champ('x'), ' ; ', champ('y'), ' ).']; },   // q.s : ['3x+y = 7', '2x−y = 3']
saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',−/'); }, champs: { x: { max: 6 }, y: { max: 6 } } },
verifier: function (q, r) { return MEP.verifierCouple(r, q.s); },
fautes: function (q, r) { return MEP.fautesCouple(r, q.s); },
solution: function (q) { return MEP.resoudreSysteme(q.s).textes; },
explication: function (q) { return MEP.expliquerSysteme(q.s, { methode: 'substitution' }); }     // ou 'combinaison'
```

Codes : `juste vide incomplet ecriture zeros denominateur_nul inverse une_fausse non_simplifie denominateur faux`. `MEP.resoudreSysteme` (2 ou 3 inconnues) → `{ genre: 'couple' | 'aucune' | 'infinite', textes }`. Un couple est-il solution : `MEP.verifieEquation('2x+3y = 7', { x: '2', y: '1' })`.

## Balance

```js
figure: function (q, zone, champ) { zone.append(champ('balance')); },
saisie: { type: 'equations:pesee', gauche: '3x+2', droite: 'x+8' }             // l'élève essaie des valeurs → { x: '3' }
saisie: { type: 'equations:balance', gauche: '3x+2', droite: 'x+8', masses: ['x', '1'], ensemble: true, ajouter: false }    // → { balance: '2x|6' }
verifier: function (q, r) { return MEP.comparerBalance(r.balance, '2x|6'); }   // juste vide ecriture echange faux
```

`ensemble` : une masse part ou arrive des deux côtés à la fois ; `plateaux: 'gauche'` : un seul plateau change ; `valeurs: { x: '3' }` : la balance penche vraiment ; `etat` : état fixé. Dessin : `MEP.dessinerBalance(svg, { gauche, droite, etat: 'bloque' | 'gauche' | 'droite' | 'equilibre' })` dans un svg 720 × 304. Calcul : `MEP.etatBalance`, `MEP.lireBalance`.

## Transformations : calcul, description, dessin

Points `[x, y]` de la feuille, **y vers le bas** ; le sens direct tourne à l’écran comme en classe. `['rotation', O, 60, 'direct']`, `['translation', A, B]`, `['centrale', O]`, `['axiale', A, B]`.

```js
modules: ['transformations'],
saisie: { type: 'champs', champs: { centre: { choix: [['A', 'A'], ['B', 'B']] }, angle: { max: 3 }, sens: { choix: [['direct', 'direct'], ['indirect', 'indirect']] } } },
verifier: function (q, r) { return MEP.comparerTransformation(['rotation', q.points[r.centre], r.angle, r.sens], ['rotation', q.points.A, 60, 'direct']); }
```

270° direct et 90° indirect, 180° dans les deux sens, deux vecteurs égaux, deux noms d’un axe : acceptés ; l’angle peut être tapé avec une virgule (`'22,5'`). Codes : `juste vide genre vecteur sens axe centre angle faux` (un élément manquant donne `vide`).
`MEP.image(p, t)` : image d’un point, exacte pour les quarts de tour. `MEP.imageFormes(formes, t)` et `MEP.tracerFormes(svg, formes, { classe, loin })` : `['polygone', points] ['ligne', points] ['segment', a, b] ['demi-droite', a, b] ['droite', a, b] ['cercle', c, r] ['point', p, 'A'] ['texte', p, 't'] ['chemin', d]` (le chemin ne bouge pas) ; `loin` : les noms s’écrivent à l’opposé de ce point ; classes `tr-cible` (orange), `tr-bleu`, `tr-tirets`. `MEP.dessinerRotation(svg, O, A, 60, 'direct', { rayon, cotes: true, texte })` : arc fléché. `MEP.animerTransformation(svg, formes, t, { duree }).lancer(fin)` : mouvement ou pliage.
Image à construire aux instruments : module `instruments`, étapes calculées avec `MEP.image`. Point mobile : `figure-dynamique`.

## Calque

```js
saisie: { type: 'transformations:calque', figure: function (q) { return [['polygone', q.abc]]; }, centre: [360, 215], pas: 5, angle: true },
figure: function (q, zone, champ) { zone.append(champ('calque')); },
verifier: function (q, r) { return MEP.comparerCalque(r, 60); },               // direct : positif ; juste vide sens faux
solution: function () { return { calque: '60' }; }                             // de −179 à 180, avec « - »
```

`glisser: true` : le calque glisse, réponse `'3;-2'` en carreaux, vers la droite et vers **le haut** (`pas` : côté du carreau, 30). Autres options : `fond(g, q)` (dessin fixe), `quadrillage` (`'carreaux'`, `'points'`), `angle: true` (affiche l’angle), `grand` (45, grand pas), `nomCentre`, `largeur`, `hauteur` (720 × 420). `comparerCalque(r, but, { ordre: 4, tolerance: 2 })` : figure qui revient sur elle-même, à 2° près. Garde le centre à plus de 90 des bords, pour la poignée.

## Vecteur à tracer

```js
saisie: { type: 'transformations:vecteur', quadrillage: { colonnes: 16, lignes: 10 }, points: [{ p: [8, 5], nom: 'A' }],
  vecteurs: [{ nom: 'u', de: [1, 4], vers: [3, 3] }, { nom: 'v', de: [4, 6], vers: [5, 8] }], copies: true, somme: true },
figure: function (q, zone, champ) { zone.append(champ('vecteur')); },
verifier: function (q, r) { return MEP.comparerVecteurTrace(r, { vecteur: [3, 1], origine: [8, 5] }); },   // sans origine : partout
solution: function () { return { vecteur: '8;5 11;6' }; }
```

En carreaux, y vers le bas. On glisse, ou on touche les deux bouts. `copies` : copies des vecteurs à déplacer (brouillon) ; `somme` : la correction les met bout à bout ; `papier: 'blanc'` ou `'points'` dans `quadrillage` (blanc : au dixième, donner `{ tolerance: 0.25 }` au comparateur) ; `fond(g, X, q)`. Codes : `juste vide nul origine sens faux`.

## Instruments rares

```js
saisie: [{ type: 'transformations:segments', segments: { a: 7, b: 5, c: 3 } }, { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']] }],
figure: function (q, zone, champ) { zone.append(champ('segments')); }          // jamais noté : la réponse est r.reponse

saisie: { type: 'transformations:compas-de-proportion', longueur: 8, max: 100 },    // max: 120 pour l'autre exercice
figure: function (q, zone, champ) { zone.append(champ('compas')); },
verifier: function (q, r) { return MEP.verifierCompas(r, { longueur: 8, cible: 3.2, max: 100 }); },    // juste vide incomplet ecartement faux
solution: function () { return { compas: '8;100;40' }; }                       // écartement ; graduation du segment donné ; graduation du tracé
```

Segments : `unite` (30 par cm : la somme des deux plus grands ne dépasse pas 23 cm, sinon réduis-la), `mesures: false`. La correction montre le triangle, ou les petits côtés rabattus. Compas : `pas` (10), `unite` (30 ; longueur de 20 cm au plus), `mesure: true` (la longueur tracée s’affiche). `MEP.longueurCompas(r, max)`.

## Écarts avec REPARTITION.md, tous des ajouts

Codes en plus (listes ci-dessus) ; `forme` se donne à `comparerSolutions`, pas à la saisie ; `verifierPas` n’émet jamais `faux` : il dit toujours pourquoi. Type `equations:pesee`. Pas de dépendance à `instruments`.

Tests : `node tests/paquets/equations.js`, `transformations.js`, `equations-navigateur.mjs`. Les gestes et les réponses fausses de tous les types sont fournis à `logique.js` et `navigateur.mjs` ; seuls les segments, non notés, ne sont pas bougés par `navigateur.mjs`.
