ÉTAT : PRÊT ET RELU

# deroulement — temps d’une question, champs selon un choix, formes, listes, mots, durées

Démonstrations : `node tests/logique.js demo20`, `tests/demo.html?id=demo20`. Essais des calculs : `node tests/paquets/deroulement.js` ; clavier et exemples de cette page dans Chrome : `node tests/paquets/deroulement-navigateur.mjs`.

| Je veux | J’écris | Modèle |
|---|---|---|
| plusieurs étapes validées l’une après l’autre | `temps: q => […]` | demo20, demo25, demo27 |
| une étape faite aux instruments | un temps avec `figure` et `etapes` | demo26 |
| des champs qui apparaissent d’après un choix | `selon: { champ, valeurs }` | demo22, demo28 |
| décimal, fraction, puissance, radical, π… au choix | `{ type: 'deroulement:forme' }` | demo21, demo27, demo29 (avec une unité) |
| un nombre libre de facteurs, de lignes | `{ type: 'deroulement:liste' }` | demo23, demo29 (deux listes, dans une fraction) |
| une remarque gratuite une ou deux fois seulement | `gratuites: { code: 1 }` | demo20 |
| un mot à taper | `{ type: 'deroulement:mot' }` | demo24, demo28 |
| une durée, une heure | `{ type: 'deroulement:duree' }` | demo24 |

**Chargement.** Si `saisie` est une fonction, ou si tu appelles `MEP.comparerMot`, `MEP.incomplet`… sans composant du paquet, cite `modules: ['deroulement']`. Avec `temps`, `deroulement`, `champs` et `choix` se chargent seuls ; **cite dans `modules` tout autre composant utilisé dans un temps** (`'etiquettes'`, `'zones'`…).

**Case oubliée.** Dans une forme, une liste ou une durée, une case vide à côté d’une case remplie se lit « … » : `'3/…'`. `MEP.incomplet(r)` le dit. Tout est vide : `''`. Teste-le avant toute comparaison.

## 1. Question en plusieurs temps

Remplace `verifier`, `solution`, `saisie` et `explication` de l’exercice par `temps(q)`, une liste. Gardent leur place : `tirer`, `essais` (valeur par défaut des temps), `remarques` et `messages` (communs, complétés par ceux d’un temps), `aide`, `outils`. Facultatifs, communs à toute la question : `consigne(q)` (énoncé, sans champ) et `figure(q, zone)`.

```js
essais: 2,
remarques: { vide: 'Il faut donner une réponse !' },
consigne: q => 'On cherche une valeur arrondie de l’aire d’un disque de rayon ' + q.r + ' cm.',
temps: q => [
  { titre: 'Valeur exacte', consigne: 'Aire = {reponse} × π cm²', saisie: { type: 'champs' },
    verifier: (q, r) => !r ? 'vide' : Number(r) === q.r * q.r ? 'juste' : Number(r) === 2 * q.r ? 'perimetre' : 'faux',
    messages: { perimetre: 'C’est le périmètre !' }, exemples: q => [[String(2 * q.r), 'perimetre']],
    solution: q => String(q.r * q.r), explication: q => q.r + ' × ' + q.r + ' = ' + q.r * q.r + '.' },
  { titre: 'Conclusion', essais: 1,
    consigne: (q, champ, reponses) => ['Aire ≈ ' + reponses[0] + ' × 3, soit environ ', champ('reponse'), ' cm²'], saisie: { type: 'champs' },
    verifier: (q, r, reponses) => !r ? 'vide' : Number(r) === 3 * Number(reponses[0]) ? 'juste' : 'faux',
    solution: (q, reponses) => String(3 * Number(reponses[0])), explication: 'On remplace π par 3.' }
],
```

Champs d’un temps : ceux d’un exercice (`consigne saisie figure verifier solution explication messages remarques gratuites essais fautes exemples autresJustes reponseJuste etapes aide`), plus :

| Champ | Rôle |
|---|---|
| `titre` | petit titre au-dessus du temps |
| `si(q, reponses)` | le temps est sauté si la fonction renvoie faux |
| `observer: true` | rien à répondre, bouton « Suite » |
| `reussir: true` | avec `observer` : manipulation non notée, à réussir avant de passer à la suite. Le temps a son `verifier` et sa `solution` ; tous ses refus sont des `remarques` (aucun essai perdu). Prévois une issue pour l’élève bloqué : la `figure` peut renvoyer `refuser(n)`, appelé après le n-ième refus, pour montrer où placer le point. Modèle : `4N4s5ex10` |
| `essais` | nombre, ou `(q, reponses, etat)` ; `etat.echecs` = nombre de temps déjà ratés |
| `echec: 'clore'` | temps raté : la question s’arrête et la suite est montrée corrigée. Sans lui : la bonne réponse est donnée et l’élève continue. Se met aussi sur l’exercice, pour tous les temps |
| `figure(q, zone, champ, reponses)` | remplace le dessin précédent ; avec `ajouter: true`, se met dessous. Sans figure, le dessin déjà là reste |
| `aide(zone)` | aide propre au temps ; sinon celle de l’exercice (obligatoire) |

- **`reponses`** est toujours le dernier argument : `reponses[k]` = réponse **juste** du temps de rang k (celle de l’élève, ou la solution s’il a échoué) ; `undefined` pour un temps sauté ou à observer. Le rang est la place dans la liste, sautés compris. Sert à suivre la méthode choisie : `si: (q, reponses) => reponses[0] === 'somme'`, avec l’autre méthode dans `autresJustes`.
- **Le point** est donné si tous les temps sont justes. `note: 'dernier'` (exercice) : le dernier temps seul compte, comme dans certains originaux. `pointParTemps: true` : un point par temps répondu.
- Une `figure` de l’exercice sert à toute la question et peut renvoyer `{ lire(saisi, rang), corriger(rang), bloquer() }`, chacun facultatif : `lire` si elle se manipule ; `corriger(rang)` est appelé quand le temps `rang` est raté (la question peut continuer : ne montre que la correction de ce temps) ; `bloquer`, à la fin de la question.
- `exemples`, `autresJustes`, `consigne`, `solution` et `explication` d’un temps : fonction, ou valeur simple.
- Deux temps peuvent avoir le même nom de champ. Un nombre d’étapes variable s’écrit avec la longueur de la liste ou avec `si`.
- Les textes « Bravo ! Continue ! », « Regarde la correction, puis continue. » sont ajoutés par le moteur.

**Tests** : rien de plus à écrire ; `exemples` et `autresJustes` vont dans chaque temps. Un seul fichier `tests/constructions/<id>.js` ou `tests/gestes/<id>.mjs` sert à tous les temps : `outils.exo.rang` (cas) et `exo.rang` (gestes) donnent le temps, à partir de 0. Un temps aux instruments a `etapes(q)` au lieu de `solution`, et l’exercice `modules: ['instruments'], styles: ['instruments']`.

## 2. Champs qui dépendent d’un choix

`selon` se met sur le composant dont les champs apparaissent (`champs`, `choix` ou un composant de ce paquet) ; `champ` nomme le choix, dans ce composant ou un autre. Une liste de règles permet des choix emboîtés.

```js
const SELON = { champ: 'nb', valeurs: { zero: [], une: 'x = {x1}', deux: 'x = {x1} ou x = {x2}' } };   // noms, texte, ou champ => [nœuds]

consigne: 'Nombre de solutions : {nb} {zone:selon}',      // {zone:nb} s'il y a plusieurs règles
saisie: { type: 'champs', touches: '1234567890−'.split(''), selon: SELON,
  champs: { nb: { choix: [['zero', '0'], ['une', '1'], ['deux', '2']], boutons: true }, x1: {}, x2: {} } },
verifier: (q, r) => {
  const etat = MEP.etatSelon(SELON, r);                   // 'vide', 'incomplet' ou ''
  return etat ? etat : r.nb !== q.nb ? 'nombre' : …;
},
solution: q => ({ nb: 'une', x1: '5', x2: '' }),          // le choix EN PREMIER, et tous les champs ; caché = ''
exemples: q => [[{ nb: 'zero', x1: '', x2: '' }, 'nombre']],
```

- `boutons: true` : boutons au lieu d’une liste déroulante. Le choix peut aussi être un nombre tapé (`valeurs: { 1: …, 2: … }`) ou un composant `choix` (demo28).
- Sans `{zone:…}` dans la consigne, les champs viennent à la suite du choix : c’est ce qu’il faut avec un composant `choix`, dont les cases sont sous la consigne (demo28).
- Changer de choix vide les champs cachés, qui se lisent `''`.
- **Libellés faits avec ce que l’élève tape** (3G2s2ex5) : un libellé peut être une fonction, `choix: [['fois', lu => (lu.c || '…') + ' × sin(' + (lu.a || '…') + '°)'], …]` ; `lu` = les champs du même composant `champs` ; refait à chaque frappe, en liste ou en boutons (demo28, question 3).
- Un choix fait avec des `cases` à cocher se nomme par ses valeurs séparées par une espace : `valeurs: { 'a b': ['x'] }`.
- `exemples` est **obligatoire** : les tests ne faussent pas le choix eux-mêmes. Mets en premier une réponse fausse que l’on peut vraiment donner à l’écran.

## 3. Nombre de forme libre

```js
saisie: { type: 'deroulement:forme', nom: 'r', formes: ['decimal', 'fraction'] },   // sans nom : 'reponse'
verifier: (q, r) => !r ? 'vide' : MEP.incomplet(r) ? 'incomplet' : MEP.comparerReels(r, q.valeur, { forme: 'simplifiee' }),   // nombres-reels
solution: q => '−3/5',
```

| Forme | Réponse | Forme | Réponse |
|---|---|---|---|
| `entier`, `decimal` | `−0,6` | `pi` | `2,5π` |
| `fraction` | `−3/5`, `3/(−5)` | `pi-fraction` (nombre devant π facultatif) | `(4π)/3`, `(π)/3` |
| `signe-fraction` (signe devant la barre) | `−(3/5)`, `3/5` | `produit` (non effectué) | `3×(−2,5)` |
| `pourcentage` | `25/100` | `quotient` (non effectué) | `1,2/3` |
| `puissance` | `10^(−3)`, `(−2)^(4)` | `produit-fractions` | `2/3×5/7` |
| `radical` | `2√3`, `−√3` | `somme-radical` | `4−2√7` |

- Une seule forme : pas de boutons, les cases sont là d’emblée. `depart: 'fraction'` : forme déjà choisie. `invite` : phrase au-dessus des boutons. `touches` : mêmes touches partout. `champs: { num: { max: 3 } }` : options d’une case. `avant: 'Aire ='`, `unite: 'cm²'` : textes collés aux cases, sous les boutons, montrés une fois la forme choisie (hors de la réponse) ; dans la consigne, ils tomberaient sur une autre ligne.
- `egal: (donnee, bonne) => …` (forme, liste, durée) : vrai si la réponse de l’élève est une autre écriture acceptée. Utile s’il y a plusieurs champs : quand un autre champ est faux, celui-ci n’est pas barré. Exemple : `egal: a => MEP.comparerDuree(a, 7500) === 'juste'`.
- « − » ne s’écrit qu’au début d’une case de nombre. Pour un calcul dans une case, donne tes `touches` ; un calcul au numérateur se lit entre parenthèses : `(3−1)/5`.
- Une forme se change ou s’ajoute sur place : `{ id: 'fraction', titre: 'Quotient' }` ; forme nouvelle : `{ id, titre, champs, dessin(champ), texte(v), motif }`, sur le modèle de `FORMES` dans `deroulement.js`.
- L’élève tape lui-même les parenthèses d’une base négative : `−2^(4)` vaut −16.
- La correction prend la forme de `solution`. S’il avait choisi le décimal et que la solution est une fraction, l’élève lit aussi « = −0,6 » ou « ce n’est pas un nombre décimal ».
- `MEP.rangerForme(r, formes)` → `{ forme, valeurs }` ou `null` (la forme employée) ; `MEP.fractionEnDecimal('−3/5')` → `'−0,6'` ou `null`.

## 4. Liste que l’élève allonge

```js
saisie: { type: 'deroulement:liste', nom: 'f', min: 2, max: 10, separateur: '×', ajouter: 'Ajouter un facteur', enlever: 'Enlever un facteur' },
verifier: (q, r) => MEP.comparerLignes(r.f, ['2', '3', '7']),                      // solution : { f: '2 ; 3 ; 7' }

saisie: { type: 'deroulement:liste', max: 6, lignes: ['a', 'b'], modele: '15 = {a} × {b}' },
verifier: (q, r) => MEP.comparerLignes(r, [['1', '15'], ['3', '5']], { commute: true }),   // solution : '1|15 ; 3|5'
```

`comparerLignes` compare des **écritures** ; codes `juste vide incomplet zeros double manque trop faux` ; `ordre: true` : l’ordre compte ; `commute: true` : 3 × 5 et 5 × 3 sont la même ligne. Pour des nombres quelconques, `MEP.comparerListe` (nombres-reels). `MEP.elementsListe(r)` → `['2', '3', '7']` ou `[['1', '15'], …]`. Plusieurs listes : `saisie` est une liste de composants de noms différents, placés par exemple avec `MEP.fraction(champ('haut'), champ('bas'))` (demo29). Autres options : `depart` (cases au début), `taille` (caractères par case), `touches`.

## 5. Remarque gratuite un nombre limité de fois

Avec ou sans `temps` ; le compte repart à chaque question et à chaque temps. Le code a **deux** textes : la remarque, puis le message d’erreur.

```js
gratuites: { non_simplifie: 2 },
remarques: { vide: '…', non_simplifie: (q, r, reste) => 'C’est juste, mais simplifie encore !' + (reste ? '' : ' Dernière chance !') },   // dans un temps : (q, r, reponses, reste)
messages: { non_simplifie: 'La fraction n’est pas simplifiée !' },
```

## 6. Mot à taper

```js
saisie: { type: 'deroulement:mot' },                       // ou champs: { m1: {}, m2: { max: 12 } } pour plusieurs mots
verifier: (q, r) => MEP.comparerMot(r, ['médiane', 'médianes']),     // juste vide accent faux
```

Majuscules, apostrophe droite et espaces en trop ne comptent pas. Mets `accent` dans `remarques` (gratuit) ou dans `messages`. **Mots et nombres dans la même question** : un seul composant `champs`, le pavé suit le champ : `champs: { n: { max: 3 }, mot: { touches: () => MEP.TOUCHES.lettres, max: 15, classe: 'mot-libre' } }`.

## 7. Durée ou heure

```js
saisie: { type: 'deroulement:duree', unites: ['h', 'min'] },                    // j h min s
saisie: { type: 'deroulement:duree', formes: [['h', 'min'], ['h'], ['min']] },  // l'élève choisit la forme
verifier: (q, r) => MEP.comparerDuree(r, 7500),            // secondes, nombre entier ; heure de la journée : { heure: true }
solution: q => MEP.ecrireDuree(7500, ['h', 'min']),        // '2 h 05 min'
```

Codes : `juste vide incomplet ecriture soixante faux`. `soixante` : bonne durée, mais 60 min ou plus à côté des heures (1 h 65 min). `2 h 5 min`, `02 h 05 min`, `125 min`, et `2,5 h` si la virgule est dans `touches`, sont compris. Durée non entière en secondes : passe par `MEP.lireDuree(r)`. `ecrireDuree` laisse tomber ce que la dernière unité ne peut pas dire : `ecrireDuree(7500, ['h'])` donne `2 h`.

## 8. Ajouts à `champs`

Par champ : `touches` et `accepte` propres, `boutons: true`, `nombre: true` (« − » seulement au début), `passe: { '/': 'den' }` (cette touche du clavier mène au champ `den`). Pour le composant : `minuscules`, `pave` (classe CSS). Quand une question a plusieurs composants à pavé, seul celui du champ actif est affiché. Pavés prêts, dans une fonction : `MEP.TOUCHES.relatif`, `entierRelatif`, `lettres`.

## Réglages facultatifs de l’exercice (moteur)

- `toujoursExpliquer: true` (exercice, ou un seul temps) : l’explication s’affiche aussi après une réponse juste, comme dans certains originaux. Une fonction de la question est permise, pour ne pas l’appliquer partout : `toujoursExpliquer: function (q) { return q.genre < 4; }`. La fonction reçoit aussi la réponse de l’élève : `toujoursExpliquer: (q, r) => …`. Si elle rend un texte, il remplace « Bravo ! », et l’explication suit (exemple : 3G1s1ex3, fraction juste mais simplifiable) ; seulement pour une question sans `temps`.
- `outilsPour: q => (q.numero > 5 ? ['calculatrice-scientifique'] : [])` : parmi les `outils` déclarés, ceux que montre cette question. `outils` garde la liste complète. `q` est ce que rend `tirer` : y mettre le numéro. Pour une question en plusieurs temps, le rang du temps vient en second (0 pour le premier) : `outilsPour: (q, rang) => (rang ? ['calculatrice'] : [])` ne donne la calculatrice qu’à la seconde étape (exemple : 5N5s2ex6). Un outil ouvert se ferme s’il n’est plus permis.
