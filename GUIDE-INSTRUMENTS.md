# Instruments de géométrie : guide pour écrire un exercice

Fichiers : `instruments.js` (géométrie, plan de travail, prise en main) et `instruments.css`. Ils ont besoin de `moteur.js`, `figures.js` et `rapporteur.js`. Démonstration : `instruments-demo.html` (feuille libre, perpendiculaire, triangle, médiatrice : le code de la page sert d’exemple).

## 1. Déclarer l’exercice

```js
modules: ['rapporteur', 'instruments'], styles: ['instruments'],
saisie: [],                       // rien à écrire : la réponse est la figure
figure: function (q, zone) {
  const plan = MEP.creerPlan(zone, {
    outils: ['crayon', 'gomme', 'regle', 'equerre'],
    modes: ['droite'],
    objets: [{ type: 'droite', a: q.a, b: q.b, nom: '(d)', lettre: [240, -40] }, { type: 'point', p: q.A, nom: 'A' }]
  });
  return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(etapes(q)); }, bloquer: plan.bloquer };
}
```

`MEP.geo` n’existe qu’une fois `instruments.js` chargé : l’appeler **dans** les fonctions (`tirer`, `verifier`…), pas au premier niveau du fichier. Dans un test Node, charger d’abord `moteur`, `figures`, `rapporteur` puis `instruments`. Avec une réponse écrite en plus, `lire(texte)` réunit les deux : `{ texte: texte, plan: plan.lire() }`.

## 2. Unités

Feuille de 720 × 420 unités, y vers le bas, **30 unités = 1 cm** (échelle de l’original et de la règle). Angles en degrés, dans le sens des aiguilles d’une montre. Garder les points à plus de 40 unités des bords.

## 3. Options de `MEP.creerPlan(zone, options)`

| Option | Sens |
|---|---|
| `outils` | parmi `crayon gomme regle equerre rapporteur requerre compas` ; les boutons suivent cet ordre |
| `modes` | parmi `point segment demi-droite droite libre` ; `[]` : le crayon se déplace sans tracer |
| `objets` | figure de départ, que l’élève ne peut pas effacer |
| `noms` | noms donnés aux points placés, dans l’ordre : `['C']` |
| `instruments` | poses de départ : `{ regle: { x, y, rotation } }` (visible, sauf `visible: false`) |
| `regle` | autre règle que 0 à 15 cm : `{ debut: 4, longueur: 10, casse: true }` (cm ; bord gauche brisé). Son origine (x, y) est alors la première graduation visible, ici 4. Démonstration : `instruments-demo.html?s=casse` |
| `actif` | outil choisi au départ |
| `fixes` | instruments immobiles (l’équerre de la règle-équerre coulisse quand même) |
| `empreintes` | silhouettes à recouvrir : `[{ instrument, x, y, rotation, ecart }]` |
| `aimants` | distances à changer (`{ point: 5 }`) ou `false` pour tout couper |
| `largeur`, `hauteur`, `changement(lu)` | taille de la feuille ; fonction appelée après chaque action |

Objets : `{ type: 'point', p, nom }`, `{ type: 'segment' | 'demi-droite' | 'droite', a, b, nom }`, `{ type: 'arc', centre, rayon, depart, balayage }`, `{ type: 'cercle', centre, rayon }`, `{ type: 'libre', points }`. `lettre: [dx, dy]` décale le nom. Pendant la correction, `MEP.placerNoms` (`figures.js`) écarte tous les noms (donnés, de l’élève, de la correction) des traits, des arcs, des croix, des bords et les uns des autres ; un nom bien placé ne bouge pas, un nom sans place libre passe au-dessus avec un contour blanc. Contrôle : `node tests/lettres.mjs 6G3s6ex8 --details`.

Origine d’un instrument (x, y) : zéro de la règle, coin de l’angle droit de l’équerre, centre du rapporteur, milieu de la règle-équerre, pointe du compas. Le compas a en plus `ecart` (la mine est dans la direction `rotation`), la règle-équerre `glisse` (de -185 à 185).

## 4. Le plan

- `lire()` : `{ gestes, objets, instruments }`, copie sans lien avec l’écran. `gestes === 0` : l’élève n’a rien fait, renvoyer `'vide'`.
  Chaque trait garde `bord` (instrument suivi par le crayon, ou `null`) et `poses` (instruments visibles au moment du tracé) : de quoi répondre « Tu dois utiliser l’équerre », comme l’original.
- `animer(etapes)` : correction. `etapes = [{ texte, cacher: ['regle'], instruments: { equerre: { x, y, rotation } }, objets: [...] }]`. À chaque étape les instruments se déplacent, puis les objets se tracent. Un arc est tracé par le compas s’il est visible. L’élève peut revoir ou aller à la fin. Mouvement réduit : tout s’affiche d’un coup. À la fin, les instruments sont rangés si la dernière étape a tracé quelque chose ; sinon ils restent (mesure). `garder: true` ou `false` dans la dernière étape décide autrement.
- `bloquer()`, `poser(nom, pose)`, `ranger(nom)`, `tracer(objet)`.

## 5. Vérifier (`MEP.geo`)

La tolérance est le dernier argument, facultatif. Valeurs dans `geo.TOL`.

| Fonction | Vrai si |
|---|---|
| `pointEn(objet, p)` | point à 5 unités ou moins de p |
| `surDroite(p, a, b)`, `surTrace(objet, p)`, `surCercle(p, centre, rayon)` | à 3 ou moins (la droite est illimitée, le tracé non) |
| `passePar(trait, p)` | la droite qui porte le trait passe à 3 ou moins de p |
| `perpendiculaires(o1, o2)`, `paralleles(o1, o2)` | à 2° près ; faux si un trait mesure moins de 30 unités |
| `longueurJuste(a, b, longueur)` | à 3 près (1 mm) |
| `angleJuste(a, sommet, b, mesure)` | à 2° près |
| `estMilieu(p, a, b)` | à 3 près |
| `estSegment(o, a, b)`, `estDroite(o, a, b)`, `estDemiDroite(o, origine, b)` | bon type de trait, à 3 près |
| `estMediatrice(o, a, b)` | perpendiculaire à 2° et milieu à 3 |
| `estArc(o, centre, rayon)` | centre à 2, rayon à 2 |
| `poseJuste(etat, attendu)` | position à 2, rotation à 1° |

Calculs : `distance`, `milieu`, `projete`, `symetrique`, `cap`, `polaire`, `angle`, `ecartAngle`, `intersections(o1, o2)`, `couverture(objets, centre, rayon)` (360 = cercle complet en un ou plusieurs arcs), `pointNomme(objets, nom)`.

Conseils :
- chercher parmi les objets (`objets.some(...)`) et décider si un trait en trop est une erreur ;
- un message par erreur reconnaissable (oubli de l’équerre, mauvais centre, arc trop court…) ;
- dans le test Node de l’exercice, vérifier que les étapes de la correction, prises comme réponse, sont acceptées, et qu’un décalage visible est refusé.

## 6. Ce que fait l’élève

- Un bouton montre et choisit un instrument ; un nouvel appui le range. Quand le crayon ou la gomme est choisi, les instruments restent en place et ne gênent pas le doigt.
- Trait : glisser d’un bout à l’autre, ou toucher le départ puis l’arrivée. Le crayon suit le bord touché au départ, même si le doigt dévie ; sur la règle il s’arrête au millimètre, sur l’arc du rapporteur au degré.
- Viser : la loupe apparaît d’elle-même au doigt, dans le coin opposé. On peut aussi tirer le crayon par son corps (la mine reste visible), l’ajuster avec les flèches, puis « Marquer ».
- Compas : les branches le déplacent, « écarter » règle la mine sans tracer, « tracer » fait tourner en traçant. L’écartement est conservé quand on déplace le compas.
- Clavier : flèches 1 unité (Maj : 10, avec aimantation), + et - 1°, Page haut et Page bas 10°, O et F ouvrent et ferment le compas, G et D font coulisser l’équerre, Espace marque un point ou pose la mine, Échap annule un trait commencé.

## 7. Tests

`node tests/instruments.js` (géométrie, six exercices) et `node tests/instruments-navigateur.mjs [libre|constructions|exercices|corrections]` (Chrome, port 8793, captures dans `captures/instruments/`). Les fonctions `amener`, `tourner`, `ecarter`, `tracerArc` et `glisser` du second peuvent servir aux tests des exercices.
