ÉTAT : PRÊT ET RELU

# figure-dynamique

Figure à points déplaçables, mesures, relevés, grandeurs réglables et constructions par outils. Fichiers : `figure-dynamique.js` (calculs), `figure-dynamique-ecran.js`, `figure-dynamique-outils.js`, `figure-dynamique.css`. Le type charge tout ; si `saisie` est une fonction, ou pour `MEP.creerFigure`, citer `modules: ['figure-dynamique']`. Interface de REPARTITION.md respectée ; ajouts signalés par (+).

| Usage | Où | Exemple |
|---|---|---|
| tirer un point à la bonne place | `figure-dynamique` | demo90 |
| relever des mesures, tableau et graphique | `releves` | demo91 |
| régler une ou plusieurs grandeurs | `figure-dynamique:reglage` | demo92 |
| construire avec des outils | `figure-dynamique:outils` | demo93, demo95 |
| observer sans être noté | `MEP.creerFigure` | demo94 |

Feuille de 720 × 420 unités, y vers le bas, 30 unités = 1 cm (`echelle: 30`). Garder la description dans une fonction de `q` : elle sert à `saisie`, `verifier` et `solution`.

## Objets

```js
A: ['point', x, y]            M: ['sur', 's', .3]   // 0 à 1 sur [AB] ; degrés sur un cercle, 0 à droite, sens des aiguilles
I: ['milieu', 'A', 'B']       K: ['intersection', 'd', 'c', 1]   // 1 ou 2 avec un cercle, ou 'E' : le point qui n'est pas E
H: ['projete', 'M', 'd']      O: ['centre', 'c']    P: ['calcul', g => [x, y]]
S: ['symetrique', 'M', 'O' ou 'd']                  // un point, une ligne, un cercle ou un polygone
R: ['image', 'M', 'rotation', 'O', 60, 'direct']    // ou 'translation', 'A', 'B' ; 'homothetie', 'O', 2 ; 'centrale', 'O' ; 'axiale', 'd'
s: ['segment', 'A', 'B']      droite, demi-droite, vecteur (nom surmonté d'une flèche), polygone
p: ['parallele', 'd', 'C']    perpendiculaire ; ['mediatrice', 'A', 'B'] ; ['bissectrice', 'A', 'S', 'B'] ; ['tangente', 'c', 'T']
c: ['cercle', 'O', 'A']       ['cercle', 'O', 90] ; ['cercle', 'O', 'A', 'B'] (rayon AB) ; diametre ; circonscrit ; ['arc', 'O', 'A', 'B', 'grand']
// Dessin seulement : angle (A, S, B), cote (A, B), codage (A, B, n), graduations (A, B, n), texte (M ou x, y, texte)
a: ['angle', 'A', 'S', 'B', { mesure: true ou 'nom d’une mesure', rentrant: true, traits: 2, rayon: 40, droit: false }]
```

- `intersection` avec un cercle : sur une ligne tracée de A vers B, 1 est le point le plus avancé dans le sens de A vers B ; entre deux cercles, 1 et 2 s’échangent si on échange les cercles. Sans numéro : le premier qui existe.
- Une ligne se cite par son nom ou par deux points : `'AB'` est la droite (AB).
- Dernier élément facultatif : `{ nom: '(d)', cache: true, inerte: true, style: '1', si: 'cle' ou g => …, lettre: [dx, dy] }`. Styles : `1 2 3` (couleur et trait propres), `fin tirets epais vide`. Un point affiche son nom ; une ligne, seulement avec `nom`. `inerte` : les outils l’ignorent.
- Options de la figure : `mobiles` (défaut : tous les points libres ou liés), `pas: 3` (1 mm) ou `{ M: 15 }` (en unités de la feuille ; **en degrés** pour un point lié à un cercle ou à un arc), `aimants: ['K', [x, y]]`, `garder: ['C']` (reste sur la feuille), `accepte: g => …` (positions permises), `montrer: { cle: 'Texte du bouton' }` (objets `si: 'cle'`), `animer: { M: [0, 1] }` et `duree`, `conseil`, `titre`, `dessin: (g, groupe) => …`.

## Tirer un point

```js
const fig = q => ({ objets: { A: ['point', 90, q.y], B: ['point', 600, 300], s: ['segment', 'A', 'B'], M: ['sur', 's', .2] }, mobiles: ['M'],
  mesures: [{ nom: 'AM', valeur: g => g.distance('A', 'M'), unite: 'cm' }] });
// dans l'exercice
modules: ['figure-dynamique'],
saisie: q => Object.assign({ type: 'figure-dynamique' }, fig(q)),
figure: (q, zone, champ) => { zone.append(champ('figure')); },
verifier: (q, r) => !r.figure ? 'vide' : MEP.figureDe(fig(q), r.figure).estMilieu('M', 'A', 'B') ? 'juste' : 'faux',
solution: q => ({ figure: MEP.ecrireFigure(fig(q), { M: .5 }) })      // un point lié accepte aussi [x, y]
```

`fautes: (q, r) => ['figure:M']` entoure ce seul point ; `['figure']`, tous.

Réponse `{ figure: 'M:0.5' }`, ou `''` si rien n’a bougé. `MEP.figureDe` rend `g` :

- nombres : `distance('A', 'B' ou 'd')`, `angle('A', 'S', 'B')`, `angleRentrant`, `angleDroites`, `aire` et `perimetre` (sommets, ou nom du polygone ou du cercle), en **unités** ; `mesure('AM')` rend le nombre exact affiché (aussi dans `si` et `accepte`, pas dans la `valeur` d’une mesure) ;
- vrai ou faux : `egal('AB', 'AC')`, `angleEgal(['A', 'S', 'B'], 90)`, `confondus`, `estMilieu`, `sur('M', 'd')`, `aligne`, `parallele`, `perpendiculaire`, `memeDroite`, `memeCercle`, `dans`, `existe`. Tolérances de `MEP.geo.TOL` ; un dernier argument la change, sauf pour `aligne`, `memeDroite` et `memeCercle` ;
- `g.illisible` : réponse mal écrite. Un objet absent donne `NaN` ou faux, jamais une erreur.

**Mesures** : `{ nom, valeur: g => …, unite, arrondi, visible: false, si }`, ou `calcul: v => v.AM.fois(v.AM)` à partir des mesures déjà **arrondies**, exactes (`nombres.js`) : l’élève retrouve toujours le résultat affiché. `valeur` est convertie d’unités en cm, cm² ou cm³, sauf sans `unite` et pour « ° » et « % ». Une mesure absente (« … ») rend absentes celles qu’on en calcule. Arrondi : degré entier, 1 décimale avec unité, 2 sans. Calcul en texte (`'√2×3'`) : ajouter `modules: ['nombres-reels']`. Dans le bandeau, `nom: 'Angle ^ABC^'` met un chapeau sur le nom de l’angle (exemple : 5G5s3ex1).

## Relever

```js
saisie: q => Object.assign({ type: 'figure-dynamique' }, fig(q), { pas: 3, releves: { min: 4, max: 6, colonnes: ['AM', 'aire'], entetes: ['AM (en cm)', 'Aire'],
  graphique: { x: { min: 0, max: 12 }, y: { min: 0, max: 140, pas: 20 }, courbe: [['courbe', x => x * x]] } } }),   // description de dessinerRepere ; courbe au dernier relevé
figure: (q, zone, champ) => { zone.append(champ('figure'), champ('releves')); },
verifier: (q, r) => MEP.verifierReleves(r.releves, 4),                                         // juste vide incomplet
solution: q => ({ figure: '', releves: MEP.releverFigure(description, [{ M: .1 }, { M: .3 }, { M: .5 }, { M: 1 }]) })
```

Réponse `{ releves: '3|9 ; 5|25' }` ; `MEP.lireReleves` la rend en nombres exacts. `description` contient `releves` et `mesures`. Un doublon dans la première colonne est refusé à l’écran. `conseil` remplace la phrase « Déplace le point …, puis appuie sur « Relever ». ». Avec un `graphique`, sur un écran d’au moins 1 200 px de large, la figure est moins haute (44 % de l’écran) et le tableau se place à côté du graphique.

## Régler une grandeur

```js
saisie: { type: 'figure-dynamique:reglage', grandeurs: { r: { nom: 'Rayon', min: 1, max: 6, pas: '0,5', initial: 2, unite: 'cm' } },
  mesures: [{ nom: 'd', calcul: v => v.r.fois(2), unite: 'cm' }],
  objets: v => ({ O: ['point', 360, 210], c: ['cercle', 'O', 30 * v.r] }) },     // et/ou dessin: (v, groupe SVG) => …
figure: (q, zone, champ) => { zone.append(champ('reglage')); },
verifier: (q, r) => !r.r ? 'vide' : Number(r.r) === q.r ? 'juste' : 'faux',      // { r: '2.5' }, écriture machine
solution: q => ({ r: String(q.r) })
```

`v` : nombres ordinaires dans `objets` et `dessin`, exacts dans `calcul`. Autres options : `curseur: false`, `accepte: v => …`, `hauteur`, `releves` (mêmes règles ; `MEP.releverFigure(saisie, [{ r: 2 }])`). Toucher un réglage remplit tous les champs.

## Construire avec des outils

```js
const depart = q => ({ objets: { A: ['point', q.x, 80], B: ['point', 130, 330], C: ['point', 590, 310], t: ['polygone', 'A', 'B', 'C'] } });
const condition = g => !g.existe('O') ? 'absent' : g.egal('OA', 'OB') && g.egal('OA', 'OC');      // vrai, faux ou un code
saisie: q => ({ type: 'figure-dynamique:outils', outils: ['droite', 'mediatrice', 'intersection'], noms: ['O'], depart: depart(q) }),
figure: (q, zone, champ) => { zone.append(champ('figure')); },
verifier: (q, r) => MEP.verifierConstruction(depart(q), r.figure, condition),
remarques: { vide: '…', absent: 'Je ne vois pas le point O.' }, messages: { faux: '…', deforme: 'Juste à l’œil, mais la construction se défait.' },
solution: q => ({ figure: MEP.ecrireConstruction({ d1: ['mediatrice', 'AB'], d2: ['mediatrice', 'BC'], O: ['intersection', 'd1', 'd2'] }) })
```

- Outils : `point segment droite demi-droite vecteur polygone` (triangle) `parallele perpendiculaire milieu mediatrice bissectrice intersection cercle compas symetrique translation rotation nommer`. « Déplacer », « Gomme », « Annuler » et « Recommencer la figure » sont toujours là. `rotation: { angle: 60, sens: 'direct' }` est obligatoire avec l’outil rotation. `intitules: { polygone: '…' }` change un bouton.
- L’élève touche les objets sur la figure ou dans la liste de boutons (clavier : Tab et Espace). Les côtés d’un polygone de départ se touchent comme des segments.
- Sans `nommer`, les points prennent dans l’ordre les lettres de `noms`, puis les lettres libres : l’élève qui construit un point d’aide avant O lui donne donc le nom O. Dès qu’un point intermédiaire est possible, mettre `nommer` dans `outils` : les points naissent sans nom, l’élève choisit ; donner un nom déjà pris échange les deux. Minuscules dans `noms` : pour les lignes.
- Objet tracé sans nom : `g.unTrace(n => g.parallele(n, 'BC') && g.sur('A', n))`. Noms échangés : renvoyer un code, voir demo93.
- `verifierConstruction` : `vide` ; `faux` ou le code de la condition ; `deforme` (vrai au départ, plus quand les points bougent) ; `juste`. Elle déplace les points de départ mobiles et ceux posés par l’élève. `deformer: ['A']` dans `depart` limite les points bougés. La condition ne doit dépendre d’aucune position absolue. Elle peut lire `g.mesure`. Les positions refusées par `accepte` ne sont pas essayées, ni celles qui retournent un triangle de points libres (au compas, l’autre point commun deviendrait le bon). Le code `deforme` sort aussi si la figure n’existe que dans sa position de départ.
- Deux cercles, ou une ligne et un cercle : l’outil construit d’un coup les points communs qui n’existent pas encore (un seul s’il y a tangence). Cercle inscrit : tester les bissectrices (demo95) ; l’égalité des distances aux côtés accepte aussi les centres des cercles exinscrits.

## Observer

```js
figure: (q, zone) => { const f = MEP.creerFigure(zone, fig(q)); return { bloquer: f.bloquer, corriger: () => f.placer({ M: .5 }) }; },   // f.position(), f.figure(), f.montrer('cle')
```

`f.position() === ''` : l’élève n’a rien déplacé.

## Tests

Gestes fournis pour les trois types ; `tests/constructions/<id>.js` doit donner au moins deux réponses fausses par question, dont, pour une construction, une « à l’œil » (`deforme`). Modèles : `tests/constructions/demo90.js` à `demo93.js`, `demo95.js`. Calculs : `node tests/paquets/figure-dynamique.js`. Solutions : employer les noms `d1`, `c1`… pour les lignes et l’ordre alphabétique pour un côté (`'AC'`).
