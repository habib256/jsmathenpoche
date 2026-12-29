ÉTAT : PRÊT ET RELU

# repere

Repère du plan à quatre quadrants : le dessiner, y lire, y répondre au doigt. Fichiers : `repere.js` (calculs, dessin), `repere-saisies.js` (réponses), `repere.css`. Démonstrations 70 à 78 (`tests/demo.html?id=demo70`). Un type `repere:…` charge tout seul ses fichiers ; si l’exercice dessine sans y répondre, écrire `modules: ['repere']`.

Écarts avec REPARTITION.md, tous des ajouts : options et objets en plus ci-dessous ; les nœuds utilisés se demandent par `noeuds: true` ; `creerLecture` pour l’aide non notée.

| Besoin | Où | Exemple |
|---|---|---|
| dessin, unités, champs sur les axes, coordonnées tapées | `dessinerRepere`, `fautesCoordonnees` | demo78 |
| placer, déplacer des points, pas fin, tableau de valeurs | `repere:points` | demo70 |
| lire sur une courbe, sans note | `creerLecture` | demo71 |
| droite par deux points | `repere:droite` | demo72 |
| droite réglée par a et b | `repere:droite`, `par: 'reglage'` | demo73 |
| point ou droite de lecture notés | `repere:lecture` | demo74 |
| courbe à construire | `repere:courbe` | demo75 |
| demi-plans, régions, quarts | `repere:regions` | demo76 |
| vecteur à dessiner | `repere:vecteur` | demo77 |

## Description d’un repère

```js
{ x: { min: -5, max: 5, nom: 'x' }, y: { min: -20, max: 40, pas: 10, petit: 2, ecrire: 20, nom: 'Hauteur (en m)' }, objets: […] }
```

Chaque axe : `min`, `max` ; `pas` d’une graduation et `petit` pas facultatif ; `ecrire` : un nombre (tous les 20), une liste `[0, 1]`, `{ '1': '+1' }` ou `false` ; `plus: true` écrit +1 ; `nom` ; `unite` : taille d’une unité dans le dessin. Sans `pas` ni `ecrire`, ils sont choisis pour rester lisibles.
Repère : `quadrillage: true` (défaut), `false` ou `'fin'` (petits carreaux aussi) ; `norme: true` force la même unité sur les deux axes, `false` remplit le cadre ; `origine: 'O'` ; `titre` (lu par les lecteurs d’écran).

Un nombre se donne en JavaScript (`-2.5`) ou en texte (`'2/3'`), une fraction exacte (`MEP.quotient`) convient aussi.

Objets : `['point', x, y, nom]`, `['droite', a, b, nom]`, `['horizontale', y, nom]`, `['verticale', x, nom]`, `['segment', x1, y1, x2, y2, nom]`, `['vecteur', x1, y1, x2, y2, nom]` (nom surmonté d’une flèche), `['courbe', f ou points, nom]`, `['cercle', x, y, r]` (rond seulement avec la même unité sur les deux axes : `norme: true`), `['polygone', points]`, `['pointilles', x, y]`, `['demi-plan', a, b, 'dessus' ou 'dessous']`, `['texte', x, y, texte]`. Ils se dessinent dans l’ordre de la liste : les demi-plans d’abord. `'C_f'` écrit f en indice.
Un dernier élément facultatif porte les options : `{ style: 1 à 4, 'fin', 'tirets', 'correction' ou 'refuse' }` (chaque style a sa couleur et son trait) ; courbe : `de`, `a`, `bornes: ['ferme', 'ouvert']`, `coupure` (valeur interdite), `lisse: false` ; pointillés : `valeurs: true` écrit les coordonnées sur les axes, `vers: 'x'` un seul trait.

```js
modules: ['repere'],
figure: function (q, zone, champ) {
  const d = MEP.dessinerRepere(zone, { x: { min: -5, max: 5 }, y: { min: -4, max: 4 }, objets: [['point', -2, 3, 'A']] });
  const p = d.ecran(-2, 0);
  MEP.surFigure(d.svg, champ('x'), p[0], p[1] + 34);             // un champ posé sous l’axe
  return { corriger: function () { d.ajouter([['pointilles', -2, 3, { valeurs: true }]], 'correction'); } };
}
```

Coordonnées lues puis tapées (demo78), dans deux champs ou dans un seul, avec parenthèses :

```js
verifier: function (q, r) { return MEP.fautesCoordonnees([r.x, r.y], [q.x, q.y], { unites: [2, 5] }); }    // ou (r, [q.x, q.y]) si r est '(−4 ; 15)'
// juste ; vide, abscisse ou ordonnee (absente), parenthese, ecriture : remarques ; inverse, signe, unite, faux : messages
```

`unites` (valeur d’une graduation de chaque axe) sert seulement à reconnaître l’élève qui compte les graduations ; `tolerance` comme pour les points.

## Points à placer ou à déplacer

```js
saisie: { type: 'repere:points', points: ['A', 'B'], finesse: .5, repere: { x: { min: -5, max: 5 }, y: { min: -4, max: 4 } } },
figure: function (q, zone, champ) { zone.append(champ('repere')); },
verifier: function (q, r) { return MEP.fautesPoints(r, { A: q.a, B: q.b }); },   // juste vide incomplet inverse signe faux
fautes: function (q, r) { return MEP.pointsFaux(r, { A: q.a, B: q.b }); },       // points à marquer
solution: function (q) { return { A: MEP.pointRepere(q.a), B: MEP.pointRepere(q.b) }; }
```

- Un point posé, au doigt ou en glissant, passe la main au suivant qui n’est pas encore placé ; les boutons A, B… choisissent.
- `finesse` : pas du point, `.1` ou `[.1, 2]` (x, y) ; défaut : une graduation. Pas fin : boutons fléchés et loupe apparaissent d’eux-mêmes (`precis`, `loupe` : `true` ou `false` pour l’imposer).
- `depart: { A: [-3, 1] }` : point déjà là, réponse `''` tant qu’il n’a pas bougé (mettre `vide` dans `remarques`). `mobiles: ['B']` : seuls ceux-là bougent et sont rendus.
- `liens: [['vecteur', 'A', 'B', 'u'], ['segment', 'A', 'C'], ['droite', 'A', 'B']]` : suivent les points. `projections: true`, `coordonnees: true` (écrites en direct), `glisse: { M: 'x' }` (un seul sens), `sansNoms: true`.
- `colonnes: { P1: ['−2', '4'], P2: ['1', '1'] }`, `entetes: ['x', 'f(x)']` : tableau de valeurs, toucher une colonne choisit son point.
- `correction: [['courbe', f]]` (ou une fonction de q) : objets ajoutés à la fin de la question, juste ou non. Vaut pour toutes les saisies.
- Tolérance : `MEP.fautesPoints(r, attendus, { tolerance: .1 })` ou `[0, 2]` (x, y), bornes comprises.

## Droite

```js
saisie: { type: 'repere:droite', etiquette: '(d)', repere: { x: { min: -6, max: 6 }, y: { min: -5, max: 5 } } },
verifier: function (q, r) { return MEP.fautesDroite(r.droite, MEP.droiteRepere(q.a, q.b)); },   // juste vide signe ordonnee pente faux
solution: function (q) { return { droite: MEP.droiteRepere(q.a, q.b) }; }
```

Réponse `'a;b'` exacte (`'2/3;-1'`), ou `'x=3'` si elle est verticale. `noeuds: true` ajoute `droiteNoeuds: 'x;y x;y'`, les deux points utilisés (à mettre aussi dans `solution`).

Réglée par ses coefficients, avec l’expression et une image en direct :

```js
saisie: { type: 'repere:droite', par: 'reglage', depart: [1, 0], pas: { a: .1, b: .5 }, fixe: 'b', image: 4, repere: … },
verifier: function (q, r) { return !r.droite ? 'vide' : MEP.droitePasse(r.droite, [4, q.y], .05) ? 'juste' : 'faux'; }
```

`fixe: 'a'` ou `'b'` bloque un coefficient ; `expression: false`, `valeurs: false` cachent ce qui est écrit ; `fonction: 'g'` ; `limites: { a: [-3, 3] }`.

## Lire sur une courbe

Sans note (la réponse se tape ailleurs) :

```js
modules: ['repere'],
figure: function (q, zone) {
  const l = MEP.creerLecture(zone, { repere: { x: …, y: …, objets: [['courbe', q.f, 'C_f']] }, mode: ['point', 'horizontale'], finesse: .1 });
  return { corriger: function () { l.corriger([['horizontale', 3, 'y = 3']]); }, bloquer: l.bloquer };
}
```

Noté : `{ type: 'repere:lecture', lire: 'x', finesse: .1, repere: … }` → `{ lecture: '1.5' }`, `''` si rien n’a bougé. `lire: 'y'` rend l’ordonnée, arrondie à la finesse. `mode` : `'point'`, `'horizontale'` (rend y) ou `'verticale'` (rend x). Le point suit les courbes et droites de `objets`, ou `courbe: f` (`{ f, de, a }`, ou une liste). `coordonnees: true` les écrit ; `depart` : valeur de départ. Changer de mode remet la réponse à `''`.

## Courbe à construire

```js
saisie: { type: 'repere:courbe', points: 4, finesse: .5, repere: { x: { min: -6, max: 6 }, y: { min: -5, max: 5 } } },
verifier: function (q, r) {
  return MEP.analyserCourbe(r.courbe, { nombre: 4, de: -6, a: 6, variations: { x: [-6, 1, 6], sens: ['monte', 'descend'] }, signes: { x: [-6, -2, 6], signes: ['−', '+'] } });
},   // juste vide nombre fonction domaine variations signes tableaux (variations et signes)
solution: function () { return { courbe: '-6;-3 -2;0 1;4 6;2' }; }
```

`points: [-4, 0, 4]` : abscisses imposées, les points montent et descendent. `nombre: [2, 7]` : l’élève ajoute et enlève des points (`analyserCourbe` accepte le même `nombre: [2, 7]`). `depart: [[x, y], …]`. La courbe est monotone entre deux points voisins.

## Régions

```js
saisie: function (q) { return { type: 'repere:regions', droites: [[q.a, q.b], [q.c, q.d]], noms: ['d_1', 'd_2'], repere: … }; },
solution: function (q) { return { regions: MEP.regionDes(['dessus', 'dessous']) }; }          // ou MEP.regionDuPoint(droites, [x, y])
```

Une droite : 1 au-dessus, 2 au-dessous. Deux droites : 1 dessus-dessus, 2 dessus-dessous, 3 dessous-dessus, 4 dessous-dessous. `['x', 3]` : droite verticale, « dessus » veut dire à droite. `quarts: true` à la place de `droites` : 1 (+ ; +), 2 (− ; +), 3 (− ; −), 4 (+ ; −), voir `MEP.quartDuPoint`. `nombre: 2` : plusieurs régions, réponse `'1 3'` dans l’ordre croissant.

## Vecteur

```js
saisie: { type: 'repere:vecteur', etiquette: 'u', origine: [1, 2], repere: … },    // sans origine : dessin libre
verifier: function (q, r) { return MEP.fautesVecteur(r.vecteur, [3, -1]); },          // juste vide nul sens inverse signe faux
solution: function () { return { vecteur: '1;2 4;1' }; }
```

L’origine imposée est marquée d’un petit rond. Avec une origine libre, tout représentant du vecteur est juste.

## À savoir

- `champ` renomme la réponse (sauf pour les points), `nom` l’élément à placer : deux repères dans une question demandent les deux.
- Clavier : flèches (Maj : dix pas), Espace pour le point suivant ou la région visée.
- Chaque exercice à réponse au doigt a son fichier `tests/constructions/<id>.js` avec `cas()` : copier celui de la démonstration la plus proche.
- Outils : `MEP.pointRepere([x, y])` → `'x;y'`, `MEP.coordonnees(p)` → « (−2 ; 3) », `MEP.nombreRepere(v)` → « −2,5 », `MEP.lireRepere(texte)` → nombre exact ou `null`, `MEP.droiteParPoints(p, q)`, `MEP.imageDroite(d, x)`, `MEP.expressionAffine(a, b)` → « −x + 2 ».
