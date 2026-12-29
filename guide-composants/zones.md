ÉTAT : PRÊT ET RELU

# zones

Toucher un élément d’une figure ou d’une expression, barrer, griser une région, régler un niveau. Fichiers : `zones.js` (figure, régions, comparaison), `zones-ecrits.js` (expression, facteurs, liste, tableau), `zones-echelle.js`, `zones.css`. Un type `zones…` charge tout. Citer `modules: ['zones']` si `saisie` est une fonction, ou pour un dessin seul. Démonstrations : `tests/demo.html?id=demo110` à `demo119`.

| Besoin | Où | Exemple |
|---|---|---|
| côté, sommet, angle, diagonale | `zones` | demo110 |
| deux éléments, plusieurs paires justes | `zones`, `nombre: 2` | demo111 |
| colorier, une couleur par rôle ou par groupe | `zones`, `couleurs` | demo112 |
| face, disque, hauteur d’un solide dessiné | `zones` | demo113 |
| signe, nombre, terme, facteur | `zones:expression` | demo114 |
| deux facteurs à simplifier, noté | `zones:barrer` | demo115 |
| régions à griser | `zones:regions` | demo116 |
| niveau à régler | `zones:echelle` | demo117 |
| niveau à lire, à comparer | `MEP.dessinerEchelle` | demo118 |
| barrer pour s’aider (facteurs, liste), point d’un graphique, colonne d’un tableau | `zones:barrer`, `zones:liste`, `zones`, `zones:tableau` | demo119 |

Écarts avec REPARTITION.md, tous des ajouts : type `zones:tableau`, option `couleurs`, formes et options en plus, `MEP.comparerGroupes`, `MEP.analyserBarres`, `MEP.regionsOu`, dessins seuls. Nom du champ à placer : `zones` (`regions`, `niveau`, `liste` pour ces types), ou `nom`.

## Comparer

`MEP.comparerZones(r, attendues)` : `r` est la réponse entière ou son texte ; `attendues` : `'AB CD'`, `['AB', 'CD']`, ou plusieurs réponses possibles `[['AB'], ['CD']]`. L’ordre ne compte pas.

- `vide` : rien ; `manque` : tout est bon, mais incomplet ; `trop` : toutes les bonnes et d’autres ; `faux` ; `juste`.
- `manque` dit que ce qui est touché est bon. Ne jamais attendre « aucune zone » : une réponse vide vaut toujours `vide`. Si l’original ne le disait pas, compter d’abord : `MEP.nombreZones(r) !== 2 ? 'nombre' : …`.

## Figure

```js
saisie: { type: 'zones', nombre: 1, zones: function (q) { return [
  { id: 'AB', forme: ['segment', q.A, q.B], etiquette: 'côté AB' },
  { id: 'A', forme: ['point', q.A], etiquette: 'sommet A' },
  { id: 'aB', forme: ['angle', q.A, q.B, q.C], etiquette: 'angle de sommet B', rayon: 60 }]; } },
remarques: { vide: 'Il faut toucher un élément de la figure !' },
figure: function (q, zone, champ) { zone.append(champ('zones')); },
verifier: function (q, r) { return MEP.comparerZones(r, q.bonnes); },
solution: function (q) { return { zones: 'AB' }; }        // plusieurs noms : dans l’ordre de la liste zones
```

- **Formes** : `['point', p]`, `['segment', a, b]`, `['droite', a, b]`, `['demi-droite', a, b]`, `['ligne', points]`, `['cercle', centre, r]` et `['ellipse', centre, rx, ry]` (le trait), `['disque', centre, rx, ry]`, `['polygone', points]`, `['anneau', contour, [trous]]`, `['angle', a, sommet, b]`, `['chemin', d]` (fermé par Z : une surface), `['groupe', [formes]]`.
- **Zone** : `id` sans espace ni « : » ; `etiquette` obligatoire. Elle s’affiche et se lit : elle ne doit pas donner la réponse (« segment du sommet au bord », pas « génératrice »). `dessin: false` : zone invisible sur un dessin déjà fait ; `coche: [x, y]` : place de la marque ; `rayon`, `rentrant: true` pour un angle ; `priorite: 1` : passe devant les surfaces qui la couvrent (base d’une pyramide).
- **Options** : `nombre` 1 (défaut), n ou `'libre'` ; `largeur`, `hauteur` (720 × 420) ; `fond(svg)` et `dessus(g)` : dessins sous et sur les zones ; `suivre(ids, g)` : redessine à chaque choix, par exemple la droite des sommets choisis ; `annonce: false` : n’affiche pas les étiquettes ; `dessin: false` pour toutes les zones.
- **Doigt** : 26 px autour de lui. Un point l’emporte sur un trait, un trait sur les bords d’une surface, la plus petite surface sur celle qui la contient. Au clavier : flèches puis Espace. `MEP.zoneTouchee(zones, point, echelle)` donne la zone prise. Test « zone impossible à toucher » : agrandir la figure ou l’angle, ou donner une `priorite`. Seules les zones des réponses essayées sont contrôlées : vérifier les autres à l’écran.
- Avec `nombre: n`, le choix n’est pas limité : c’est à `verifier` de le dire.

### Colorier

```js
saisie: { type: 'zones', nombre: 1, couleurs: [['g', 'génératrice'], ['r', 'rayon']], zones: […] },   // une zone par couleur
verifier: function (q, r) { return MEP.comparerZones(r, [['SD:g', 'OM:r'], ['SM:g', 'OM:r']]); }
```

Réponse `'SD:g OM:r'`. Quatre couleurs au plus, chacune avec son numéro et son trait. `nombre: 'libre'` : autant de zones que l’on veut par couleur. Angles égaux de la même couleur, quelle qu’elle soit : `couleurs: ['', '']` puis `MEP.comparerGroupes(r, [['A', 'C'], ['B', 'D']])` → `juste, vide, manque, trop, faux`.

## Expression

```js
consigne: function (q, champ) { return ['Touche le signe de l’opération à faire en premier.', MEP.html('p', {}, [champ('zones')])]; },
saisie: function (q) { return { type: 'zones:expression', avant: 'A=', texte: '3+4×5', toucher: 'signes' }; },
verifier: function (q, r) { return MEP.comparerZones(r, '1'); }        // rangs de gauche à droite, à partir de 0
```

`toucher` : `signes` (opérations ; le signe d’un nombre négatif ne se touche pas, ni la barre de fraction), `nombres`, `termes` (avec leur signe), `facteurs` (de tous les termes, parenthèses en un seul morceau). `nombre` comme pour une figure. `MEP.elementsExpression(texte, toucher)` → `[{ id, texte }]` : sert à trouver le bon rang et à écrire le message. Le texte suit l’écriture en ligne du § 3.

## Facteurs à barrer

```js
saisie: { type: 'zones:barrer', produit: function (q) { return q.p; } },                    // '(4×15)/(9×8)' ou '4/9×15/8'
verifier: function (q, r) { const a = MEP.analyserBarres(r, q.p); return a.code || (a.commun !== 1 ? 'juste' : 'faux'); },
remarques: { vide: '…', un_seul: '…', trop: '…', meme_niveau: '…' }
```

- Noms : `n0 n1…` aux numérateurs, `d0 d1…` aux dénominateurs, de gauche à droite sur tout le produit. La réponse suit l’ordre d’écriture : `4/9×15/8` donne `'n0 d0 n1 d1'` (`MEP.facteursABarrer(produit)`). Ni somme, ni puissance, ni ÷.
- `analyserBarres` : `code` `''` si un nombre est pris en haut et un en bas ; `haut`, `bas` (`.texte`) ; `commun` : leur plus grand diviseur commun, une lettre, ou 1.
- **Aide non notée** : `{ type: 'zones:barrer', nom: 'aide', produit, restes: true, note: false }` à côté des vrais champs. `restes` ouvre près de chaque nombre barré une case facultative, elle non plus jamais notée. `note: false` : rien dans la réponse.
- **Correction ou aide** : `MEP.produitBarre('(3×7)/(7×9)', [['n0', 'd1'], ['n1', 'd0']], { restes: { d1: '3' } })`, chaque paire barrée à sa façon.

## Liste à barrer, tableau

```js
consigne: function (q, champ) { return ['Combien de valeurs sont inférieures à 10 ? ', champ('n'), MEP.html('div', {}, champ('liste'))]; },
saisie: function (q) { return [{ type: 'zones:liste', valeurs: q.l, classe: function (v) { return v < 10 ? 0 : null; } }, { type: 'champs', champs: { n: { max: 2 } } }]; }
```

La liste n’est jamais dans la réponse. `classe` : à la correction, 0 à 3 donne la lettre A à D et une couleur, `null` rien. `colonnes: 6` fixe la grille.

`{ type: 'zones:tableau', toucher: 'colonnes' | 'lignes' | 'cases', lignes: [['Note', '8', '12'], ['Effectif', '3', '5']] }` → `{ zones: 'c2' }`, `'l1'`, `'l1c2'` (à partir de 0, titres compris). `seulement: ['c1', 'c2']` limite le choix. Point d’un graphique : une figure de zones `point` avec le graphique dans `fond`.

## Régions

```js
modules: ['zones'],
plan: function (q) { return { droites: [[a, b, 'plein'], [c, d, 'tirets']], segments: [], cercles: [[q.O, 100]] }; },
saisie: function (q) { return Object.assign({ type: 'zones:regions', dessus: function (g) { /* points, lettres */ } }, exo.plan(q)); },
figure: function (q, zone, champ) { zone.append(champ('regions')); },
solution: function (q) { return { regions: MEP.regionsOu(exo.plan(q), function (p) { return Math.hypot(p[0] - q.O[0], p[1] - q.O[1]) < 100; }) }; },
verifier: function (q, r) { return MEP.comparerZones(r, exo.solution(q).regions); }
```

`MEP.regions(plan)` → `[{ id: 'r1', centre, rayon, aire }]`, de haut en bas ; `centre` est toujours dans la région. Un cercle tangent à un trait sépare les régions de part et d’autre du point de contact (triangle et cercle inscrit : trois coins). **La condition doit suivre les traits du plan** : une région coupée en deux par la condition serait jugée sur son seul centre. Dans `tirer`, écarter les régions trop petites pour le doigt : `MEP.regions(plan).every(r => r.rayon >= 16)`. `nommer: r => '…'` remplace « région 3 ».

## Échelle verticale

```js
saisie: { type: 'zones:echelle', min: -20, max: 21, unite: '°C' },                     // ou min: -15, max: 9, habit: 'etages'
figure: function (q, zone, champ) { zone.append(champ('niveau')); },
verifier: function (q, r) { return !r.niveau ? 'vide' : r.niveau === q.v ? 'juste' : r.niveau === String(-Number(q.v)) ? 'signe' : 'faux'; }   // q.v : '-7'
```

- `habit` : `thermometre` (défaut), `etages`, `axe`. `pas: '0.5'` : valeurs exactes. `ecrire` : un nombre (tous les 10 par défaut), une liste `[0, 1]` ou `false` ; `plus: false` : 5 au lieu de +5 ; `afficher: true` écrit la valeur choisie (elle ferait la lecture à la place de l’élève).
- Clavier : les flèches haut et bas règlent l’échelle, sauf si un champ est actif ou si un autre composant a le focus ; les boutons ▲ et ▼ restent accessibles.
- Réponse en écriture machine, `'-2.5'`. À l’écran : `MEP.ecrireNiveau('-2.5', true)` → « −2,5 », « +3 ».
- Dessin seul, dans un `svg` de `viewBox` `0 0 420 560` : `MEP.dessinerEchelle(svg, { min: -10, max: 10, niveau: '-3', reperes: [{ valeur: '-3', nom: 'A' }], x: 210, titre: 'Lundi' })`. `niveau` : hauteur du liquide ou étage colorié ; `x` : deux échelles côte à côte. Le nom lu du `svg` ne doit pas donner la réponse.

## Tests

`node tests/paquets/zones.js` (calculs), `node tests/paquets/zones-navigateur.mjs` (aides non notées, clavier). Les gestes et des réponses fausses sont fournis ; `cas()` est facultatif. Donner dans `exemples` un cas par message.
