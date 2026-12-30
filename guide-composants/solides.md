ÉTAT : PRÊT ET RELU

# solides

Solides en perspective, sections, solide à tourner, patrons, globe, perspective à tracer, animations. Fichiers : `solides.js` (calculs, dessin), `patrons.js`, `solides-saisies.js`, `solides-animations.js`, `solides.css`. Un type `solides:…` charge tout ; sinon écrire `modules: ['solides']` (ajouter `'nombres'` pour comparer, `'champs'` si `saisie` est une fonction). Démonstrations 100 à 109 (`tests/demo.html?id=demo100`). Interface de REPARTITION.md respectée ; le reste est ajouté.

| Besoin | Où | Exemple |
|---|---|---|
| dessin en perspective, cotes, liquide, assemblages | `dessinerSolide` | demo100 |
| section plane | option `section` | demo101 |
| toucher sommets, arêtes, faces en tournant | `solides:tourner` | demo102 |
| tourner pour observer, répondre à côté | `creerSolideTournant` | demo103 |
| tracer une section point par point | `solides:tourner`, `ordre: true` | demo104 |
| patron juste ou faux | `dessinerPatron` | demo105 |
| patron à régler | `solides:patron` | demo106 |
| globe | `solides:globe`, `dessinerGlobe` | demo107 |
| perspective à tracer | `solides:perspective` | demo108 |
| dépliage, remplissage, animation libre | `depliage`, `remplissage`, `animer` | demo109 |

## Décrire un solide

`MEP.solide(genre, dimensions)`. Repère : x à droite, y vers le fond, z vers le haut ; posé sur z = 0. Les dimensions sont des nombres ou des textes (`'4,5'`, `'7/3'`). Un solide couché (`axe`) reste centré sur son axe : il passe sous z = 0.

| Genre | Dimensions |
|---|---|
| `pave`, `cube` | `longueur, largeur, hauteur` ou `cote`. Sommets : ABCD en bas (A devant à gauche, puis B, C, D), EFGH au-dessus |
| `prisme` | `base: [[x, y], …]` (sens inverse des aiguilles d’une montre) ou `cotes, cote` (régulier) ; `hauteur` ; `decalage: [dx, dy]` |
| `pyramide` | même base ; `hauteur`, ou `sommet: [x, y, z]` ; le sommet est le dernier point |
| `tetraedre octaedre dodecaedre icosaedre` | `arete` |
| `polyedre` | `sommets` (convexe, faces calculées) |
| `cylindre`, `cone` | `rayon, hauteur` |
| `tronc` | `rayon, petit, hauteur` ; de pyramide : base, `hauteur, rapport: '1/2'` |
| `sphere`, `demi-boule` | `rayon` |
| `assemblage` | `parties: [{ genre, … }, …]`, empilées ; `place: [x, y, z]` pour placer, `creux: true` pour retirer du volume |

Partout : `noms: 'ABCDS'`, `renverse: true` (vase retourné), `axe: 'x'` ou `'y'` (couché), `place`. Résultat : `sommets faces aretes noms nomsAretes nomsFaces`, et `volume`, `aire` : calculs exacts écrits (`'π×3²×4/3'`) à donner à `MEP.reel` (ajouter `'nombres-reels'` aux `modules` ; `aire` vaut `null` si elle n’est pas connue).

**Un point** s’écrit partout : `'A'` ; `'base' 'haut' 'sommet' 'centre' 'pied'` (`'0:base'` dans un assemblage) ; `['milieu', 'A', 'B']` ; `['sur', 'A', 'B', .3]` ; `['cercle', 'base', angle]` (0° à droite) ; `['sphere', latitude, longitude]` ; `['intersection', 'A', 'C', 'B', 'D']` ; `[x, y, z]`.

## Dessiner

```js
modules: ['solides'],
figure: function (q, zone) {
  const svg = MEP.svg('svg', { viewBox: '0 0 400 320' });
  zone.append(svg);                                   // toujours avant de dessiner
  const d = MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: 3, hauteur: 5 }), {
    points: { S: 'sommet', O: 'base', A: ['cercle', 'base', -35] },
    segments: ['SO', 'OA'], droits: ['SOA'], cotes: [['S', 'O', '5 cm'], ['O', 'A', '3 cm']]
  });
  // d.ecran('S') : place dans le dessin, pour MEP.surFigure ; d.contour('ABCD' | 'base' | 'haut' | 'laterale') : polygone pour « zones »
}
```

Une mesure qui n’a aucune place libre le long de son segment (rayon d’un disque vu de biais) est écrite à l’écart, reliée par un trait de rappel rouge.

Options : `vue` : `[tour, hauteur]` en degrés (défaut `[30, 20]`, et `[0, 20]` pour un solide rond debout), `'cavaliere'`, ou `{ cavaliere: [angle, rapport] }` · `cotes: true` (dimensions du genre, avec `unite`) ou liste `[a, b, texte, style, côté]` (style du segment, `'fin'` par défaut, `'sans'` : pas tracé ; côté où écrire, facultatif : `'gauche' 'droite' 'haut' 'bas'` ; un texte long dans un solide étroit coupe quand même une arête : choisir la vue ou l’écrire dans l’énoncé) · `points` (nom commençant par `_` : invisible) · `noms: false` ou liste · `segments aretes` (`'AB'` ou `['A', 'B', style]`, styles `fin fort choisi correction refuse`) · `polygones`, `faces` (`'SOA'`) · `droits`, `angles` (sommet au milieu ; `{ points, nom }`) · `cercles: [{ centre, rayon, normale, disque: true }]` · `liquide: 3` (hauteur) · `dedans: 'ACFH'` (solide inscrit en couleur) · `transparent` · `cachees: false` · `cadre: [x, y, l, h]`, `echelle`, `marge`. Les textes cherchent seuls une place libre ; les arêtes cachées sont calculées.

**Section** : `section: { plan, cadre: true }` (le cadre montre le plan) ; plan : `{ hauteur: 2 }`, `{ points: ['A', 'C', 'F'] }`, `{ point: 'I', parallele: 'ABCD' }` ou `{ point, normale: [1, 0, 0] }`. Un plan vertical se voit mal de face : donner une `vue: [40, 20]`. `MEP.sectionSolide(solide, plan)` donne les pièces : polygone, cercle (`rayon`) ou courbe ; `creux: true` pour le trou d’un assemblage (dessiné vide, retiré des niveaux de liquide).

## Tourner

Pour observer seulement, dans la figure (aucun champ, la réponse s’écrit à côté) :

```js
figure: function (q, zone) {
  const t = MEP.creerSolideTournant(zone, { solide: ['cube', { cote: 4, noms: 'ABCDEFGH' }], vue: 'cavaliere', dessin: { dedans: 'ABCDE' } });
  return { corriger: function () { t.changer({ aretes: ['AB'] }); } };
}
```

`dessin` : options de `dessinerSolide`. Glisser, quatre boutons, flèches du clavier, « Vue de départ ».

Pour répondre en touchant (placer `champ('solide')`) :

```js
saisie: { type: 'solides:tourner', solide: ['pave', { longueur: 4, largeur: 3, hauteur: 3, noms: 'ABCDEFGH' }], choisir: 'aretes' },
verifier: function (q, r) { return MEP.comparerElements(r.solide, 'AE BF CG DH'); }   // vide manque trop faux juste
```

`choisir` : `sommets aretes faces points` ; `nombre` (1 : un seul choix) ; `parmi: ['AB', …]`. Réponse en ordre alphabétique, avec les noms du solide (`ABFE`, pas `FEAB` ; `comparerElements` accepte les deux). Sans `choisir` : `''` puis `'vu'`.

Section à tracer : `{ type: 'solides:tourner', solide, points: { I: ['milieu', 'A', 'B'], … }, choisir: 'points', ordre: true, nombre: 4 }`, vérifiée par `MEP.verifierSection(solide, r.solide, ['IJKL'], points)` : `vide incomplet croise plan faux juste` (tout point de départ, les deux sens). Écrire `autresJustes` avec `MEP.nomsPolygone` (demo104).

## Patrons

```js
MEP.dessinerPatron(svg, ['pyramide', { cotes: 4, cote: 3, hauteur: 3, noms: 'ABCDS' }], { codages: true });
MEP.dessinerPatron(svg, ['cone', { rayon: 2, hauteur: '5,657' }], { generatrice: 6, angle: 120, accent: ['arc', 'perimetre'], cotes: [['rayon', '2 cm'], ['generatrice', '6 cm']], marqueAngle: '120°' });
```

- Autre disposition : `arbre: { EFGH: 'BCGF' }` (face : face qui la porte), `racine: 'ABCD'`, `tourner: 90`.
- Faux exprès : `deplacer: { 'SAB:S': [.4, 1.2] }` (point S du triangle SAB, en unités du solide) ; solides ronds : `angle, rayon, rayon2, generatrice, longueur, hauteur` remplacent la valeur juste. À la correction : `faute: ['SAB']` (ou `'laterale'`, `'base'`).
- Éléments pour `cotes` et `accent` : `rayon generatrice arc perimetre longueur hauteur`, ou deux points `['SAB:S', 'SAB:A', '5 cm']`. Résultat : `ecran(point)`, `contour(piece)`, `ligne(element)` pour `zones`. `MEP.mesuresPatron(solide)` : longueurs et angle (pour le dessin, pas pour noter).

À régler (placer `champ('patron')`, dessin et boutons ensemble) :

```js
saisie: { type: 'solides:patron', reglages: { rayon: { max: 4 }, longueur: { max: 26 } }, fixes: { hauteur: 4 }, unite: 'cm' },
verifier: function (q, r) { return MEP.comparerReglages(r, { rayon: '3', longueur: '18.8' }, { tolerance: { longueur: '0.1' } }).code; }
```

`solide` : `cylindre` (défaut : rayon, longueur, hauteur), `cone` (rayon, generatrice, angle), `prisme` (`base: ['A', 'B', 'C']` : AB, BC, CA, hauteur ; quatre points et `angleBase` : parallélogramme, AB et BC ; `regulier: true` : cote). Chaque réglage : `min max pas depart etiquette unite`. Les réponses restent vides tant que rien n’a bougé : **le départ ne doit jamais être la bonne réponse**. `comparerReglages` rend `{ code, justes, fautes }` (`vide incomplet faux juste`) ; `permutables: [['AB', 'BC', 'CA']]`.

## Globe

`{ type: 'solides:globe', pas: { longitude: 10, latitude: 15 }, affiche: false }` → `{ globe: '-15;40' }` (latitude ; longitude ; Nord et Est positifs), à comparer à `MEP.coordonneesTerre(-15, 40)`. Options : `depart` (différent de la réponse), `point: 'M'`, `points`, `lignes`, `noms: false`. Pour lire : `MEP.dessinerGlobe(svg, { vue: [longitude, latitude], points: [{ nom, latitude, longitude }], lignes: true })`. Réponse écrite : `MEP.comparerCoordonneesTerre({ latitude, ns, longitude, eo }, [-15, 40])` : `vide incomplet ecriture hemisphere inverse latitude longitude faux juste` ; O et W acceptés, « Sud » ou « s » aussi ; lettre sans effet à 0° et 180°, longitude sans effet aux pôles ; un signe ou un zéro inutile (« 20,0 ») donne `ecriture`. `MEP.ecrireLatitude(-15)` : « 15° Sud ».

## Perspective à tracer

```js
// q.traits = MEP.traitsSolide(['pave', { longueur: 4, largeur: 2, hauteur: 3 }], { origine: [3, 7], fuyante: [1, -1] }) : arêtes, 'p' plein ou 'c' caché
saisie: function (q) { return { type: 'solides:perspective', colonnes: 13, lignes: 8, donnes: q.donnes, nombre: 3 }; },
verifier: function (q, r) { return MEP.comparerTraits(r.traits, q.bon).code; }   // vide incomplet style trop faux juste
```

`donnes` et `bon` : textes faits par `MEP.ecrireTraits(liste)`. Plusieurs dessins justes : `comparerTraits(r, [bon1, bon2])`. Un trait fait en deux morceaux est accepté. Retracer un trait change son style. `noms: [['A', x, y]]`, `fond(g, place)`.

## Animations

```js
MEP.depliage(zone, ['cone', { rayon: 2, hauteur: 5 }], { duree: 5, etapes: [[0, 'Le cône est fermé.'], [.01, 'Il s’ouvre.'], [1, 'Voici son patron.']], fin: function () {} });
MEP.remplissage(zone, { recipients: [{ solide: ['cylindre', { rayon: 2, hauteur: 5 }], nom: 'Cylindre', duree: 30 }, { solide: ['cone', { rayon: 2, hauteur: 5, renverse: true }], nom: 'Cône', duree: 10 }] });
MEP.animer(zone, { duree: 4, titre: 'Rotation', image: function (t) { /* t de 0 à 1 : tout redessiner */ } });   // → { vu(), lancer(), pause(), aller(t) }
```

Lancer, pause, revoir, curseur ; mouvement réduit : état final, le curseur montre les étapes. Le débit est constant : le niveau suit le volume (`MEP.niveauLiquide(solide, fraction)`). Donner des durées proportionnelles aux volumes.

## Tests

Gestes et réponses fausses fournis (`tests/paquets/solides.gestes.mjs`, `solides.fausser.js`) : pas de cas à écrire, sauf un par message dans `exemples`. Calculs : `node tests/paquets/solides.js`. Animations, clavier, mouvement réduit : `node tests/paquets/solides-navigateur.mjs`.

Limites : un solide non convexe se décrit par un prisme à base non convexe ou un assemblage ; pas de patron pour la sphère ni les assemblages ; section oblique d’un cylindre ou d’un cône dessinée point par point.
