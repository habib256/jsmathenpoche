ÉTAT : PRÊT ET RELU

# nombres-reels : comparer une réponse à un nombre au-delà des décimaux

Modules `nombres-reels.js` et `nombres-reels-comparer.js` (le second se charge tout seul), style `nombres-reels.css`. Aucun nouveau type de saisie : la réponse se tape dans un `champs`. L'exercice cite `modules: ['nombres-reels']` ; `syntaxe`, `nombres`, `champs` et `formules` suivent. Tout s'appelle **dans** les fonctions (`tirer`, `verifier`…), jamais au premier niveau du fichier.

Aucun nombre à virgule flottante : un nombre à virgule s'écrit entre apostrophes, `'2,5'`. Les calculs sont des textes de la syntaxe commune (REPARTITION.md, § 3), angles en degrés, sans le signe ° : `'25×sin(34)'`, `'√(3²+5²)'`, `'acos(3/7)'`. Pour y mettre un nombre exact ou négatif : `MEP.saisi(n)`, avec des parenthèses, `'3×(' + MEP.saisi(n) + ')'`.

| Usage | Fonction | Démonstration |
|---|---|---|
| Valeur avec π, exacte, arrondie, tronquée | `MEP.comparerReels` | demo50 |
| √n, a√b, a+b√c | `MEP.comparerReels` | demo51 |
| Arrondi d'un cosinus, d'un angle, d'une longueur | `MEP.comparerReels` | demo52 |
| a × 10ⁿ, exposant à boutons | `MEP.comparerReels`, `MEP.exposantABoutons` | demo53 |
| Nombre relatif, fraction relative | `MEP.comparerNombreRelatif`, `MEP.comparerFractions` | demo54 |
| Liste de nombres, solutions, aucun nombre | `MEP.comparerListe` | demo55 |

**Chaque code renvoyé doit avoir son texte** dans `remarques` (gratuit) ou `messages` (coûte un essai), sinon `logique.js` échoue. Regrouper deux codes : `renommer: { pi_oublie: 'valeur_exacte' }` (comparerReels). À l'écran, un code sans texte donne « Faux ! ».

## 1. Calculer

```js
const v = MEP.reel('√(5²+7²)');
v.arrondi(1).texte()        // « 8,6 » : nombre exact de nombres.js ; rang 0 unité, 1 dixième, −1 dizaine
v.tronque(2).texte()        // « 8,60 » s'écrit 8,6 ; texte(2) impose deux décimales
v.texte()                   // « √74 », écriture simplifiée pour MEP.formule et pour solution(q) ; null pour cos(35)
MEP.arrondiReel('25×sin(34)', 1)                       // raccourci
MEP.reel('3x²', { lettres: { x: '−2' } }).texte()      // « 12 »
do { … } while (!MEP.loinDuMilieu(calcul, 1));         // écarte un tirage ambigu ; { tronque: true } écarte aussi les valeurs presque rondes ; { marge: '1/20' }
```

- `MEP.reel(x)` accepte un texte, un arbre, un entier, un nombre exact, une fraction `MEP.quotient`. `.erreur` : `''`, `zero` (division par zéro), `racine` (racine d'un négatif), `domaine` (tan 90, acos 2), et en plus `vide`, `ecriture`, `lettres` (lettre sans valeur). En cas d'erreur, `arrondi` et `tronque` rendent `null`.
- `.compare(y) .egale(y) .plus .moins .fois .oppose .signe()` ; `.exact()` : fraction exacte, ou `null` ; `.nombre()` : décimal exact, ou `null` ; `.texte({ fraction: true })` : `(25π)/4` au lieu de `6,25π`.
- Une valeur faite de fractions, de √ et de π est comparée avec certitude, de même que les angles remarquables (cos 30 = √3/2). Pour une autre valeur (cos 35), l'arrondi est encadré ; deux valeurs égales jusqu'à 480 décimales sont tenues pour égales.
- `6÷2π` se calcule 6 ÷ (2π) : le × sous-entendu passe avant ÷.
- `MEP.simplifierRacine(72)` → `{ a: 6, b: 2, texte: '6√2' }`.

## 2. `MEP.comparerReels(reponse, attendu, options)` → code

`attendu` : texte d'un calcul, nombre ou réel. Une valeur attendue impossible arrête le programme (erreur de l'exercice).

| `forme` | Accepté | Codes quand la **valeur** est juste |
|---|---|---|
| `libre` (défaut) | toute écriture égale, même un calcul | |
| `exacte` | k×π, a√b, a+b√c, fraction, une puissance, même non simplifiés (√12, 64π/6) | `non_simplifie` : calcul non effectué (4²×π, 7π+9π) |
| `simplifiee` | la même chose, simplifiée ; `−0,6` accepté pour −3/5 | `non_simplifie` (√12, 6/4, 1√5, 1/√2, 2√3+0, π^1) ; `denominateur` : signe « − » au dénominateur |
| `arrondie`, avec `rang` | l'arrondi ; `3,50` accepté au centième | `approche` : valeur exacte donnée au lieu de l'arrondi |
| `tronquee`, avec `rang` | la troncature | `approche` |
| `scientifique` | a × 10ⁿ avec 1 ≤ a < 10 (ou −10 < a ≤ −1) | `mantisse` : autre écriture du même nombre |
| `puissance` (`base: '2'` facultatif) | aⁿ ou −aⁿ, a : nombre, fraction ou π (`(−2)^3` a pour base −2, `−2^3` a pour base 2) | `forme` |

Un exposant s’écrit comme un entier relatif seul : `10^(2+2)` est un calcul non effectué dans toutes les formes, sauf `libre`.

Codes communs : `juste vide incomplet ecriture zeros denominateur_nul signe` (opposé de la réponse) `faux`. En plus :

- `exacte`, `simplifiee` : `valeur_exacte` (valeur approchée donnée, 50,27 ou 50,24 pour 16π), `pi_oublie` (16 pour 16π) ;
- `arrondie` : `tronque` (coupé au lieu d'arrondi), `rang` (bonne valeur, autre rang) ; `tronquee` : `arrondi`, `rang` ;
- `scientifique` : `exposant` (bon facteur, mauvais exposant).

Options : `tolerance: '0,1'` (écart permis avec la valeur ; pour `arrondie`, avec l'arrondi) ; `decimales: 'exigees'` (3,5 au lieu de 3,50 donne `rang`) ; `confusions: { inverse: 'cos(0,4)' }` : autre calcul, arrondi au même rang, dont le nom devient un code ; `renommer`.

**Plusieurs champs** : la réponse peut être un objet, assemblé tout seul (un champ vide : `incomplet`, tous : `vide`) : `{ mantisse, exposant }` ; `{ signe, num, den, fois: 'π' }` ; `{ coef, racine }` ; `{ entier, signe, coef, racine }`. `signe` et `coef` peuvent rester vides (coefficient 1). `fois` n'est pas un champ : l'ajouter avec `Object.assign({ fois: 'π' }, r)`. Noms de champs différents : `{ mantisse: r.a, exposant: r.n }`.

### Valeur avec π

```js
modules: ['nombres-reels'],
remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais simplifie ton résultat !', denominateur: 'Écris un dénominateur positif !', denominateur_nul: 'On ne divise pas par zéro !' },
messages: { faux: 'Faux !', signe: 'Attention au signe !', valeur_exacte: 'La valeur exacte s’écrit avec π.', pi_oublie: 'Tu as oublié π !' },
tirer: (numero, alea) => ({ calcul: 'π×' + alea.entier(2, 9) + '²×' + alea.entier(3, 12) + '/3' }),
verifier: (q, r) => MEP.comparerReels(r, q.calcul, { forme: 'simplifiee' }),   // 16π, 16×π, π×16, (32/3)π, 32π/3
solution: q => MEP.reel(q.calcul).texte(),
consigne: 'Volume exact : {reponse} cm³',
saisie: { type: 'champs', touches: () => MEP.touchesReel(',π/()'), max: 12, curseur: true, montrer: (t, p, j) => MEP.montrerFormule(t, p, j) }
```

### Racines carrées

```js
verifier: (q, r) => MEP.comparerReels(r, '√' + q.n, { forme: 'simplifiee' }),   // √12 : non_simplifie ; 2√3 et √3×2 : juste
saisie: { type: 'champs', touches: () => MEP.touchesReel('√+−'), max: 10, curseur: true, montrer: (t, p, j) => MEP.montrerFormule(t, p, j) }
```

### Arrondi (Pythagore, cosinus, volume…)

```js
messages: { faux: 'Faux !', tronque: 'Tu as coupé au lieu d’arrondir !', rang: 'Regarde bien le rang demandé !', signe: 'Faux !', approche: 'Donne la valeur arrondie !', inverse: 'Tu confonds cos et cos⁻¹ !' },
tirer: function (numero, alea) { let q; do { q = { c: MEP.saisi(MEP.decimal(alea.entier(11, 98), 2)) }; } while (!MEP.loinDuMilieu('acos(' + q.c + ')', 0)); return q; },
verifier: (q, r) => MEP.comparerReels(r, 'acos(' + q.c + ')', { forme: 'arrondie', rang: 0, confusions: { inverse: 'cos(' + q.c + ')' } }),
solution: q => MEP.saisi(MEP.arrondiReel('acos(' + q.c + ')', 0))
```

### Écriture a × 10ⁿ

```js
consigne: (q, champ) => [MEP.formule(q.nombre + ' = {mantisse}×10^({exposant})', champ)],
saisie: { type: 'champs', touches: () => MEP.touchesReel(',−'), champs: { mantisse: { max: 8, etiquette: 'Facteur' }, exposant: { max: 3, etiquette: 'Exposant de 10' } } },
verifier: (q, r) => MEP.comparerReels(r, q.nombre, { forme: 'scientifique' }),
solution: q => { const s = MEP.scientifique(q.nombre); return { mantisse: MEP.saisi(s.mantisse), exposant: MEP.saisi(s.exposant) }; }
```

- `MEP.scientifique('0,000 32')` → `{ mantisse: 3,2 (nombre exact), exposant: -4, texte: '3,2×10^(−4)' }` ; `MEP.foisDix('3,2', -4)` : nombre exact ; `MEP.ecrirePuissanceDeDix('3,2', -4)` : texte ; `MEP.lireScientifique(r)` → `{ mantisse, exposant, normale }` ou `null`.
- `MEP.phraseDecalage('3,2', -4)` : phrase de correction (déplacement de la virgule), à mettre dans `explication`.
- `zone.append(MEP.exposantABoutons({ facteur: '45', exposant: 3, min: 0, max: 7 }))` : égalité que l'élève transforme, jamais notée (4N3s6ex4).
- Autre égalité que l'écriture scientifique (« 32 × 10⁵ = … × 10⁷ ») : `forme: 'exacte'`.

## 3. Nombres relatifs

Ce sont les noms de ce paquet pour un nombre seul ; `MEP.comparerRelatif` et `MEP.ecrireRelatif`, dans `expressions.js`, sont d'autres fonctions (parenthèses dans un calcul). Sans `expressions`, ces deux anciens noms marchent encore ici ; ne plus les employer.

```js
verifier: (q, r) => MEP.comparerNombreRelatif(r, q.a * q.b, { confusions: { somme: q.a + q.b } }),
saisie: { type: 'champs', touches: () => MEP.touchesReel(',+−'), max: 6 }
```

- Options : `plus` : `false` (défaut, « +7 » donne le code `plus`), `true` (accepté), `'exige'` ; `parentheses` : `false` (défaut), `true` (acceptées), `'exigees'` (autour d'un nombre qui a un signe) ; `tolere: ['colle']` : codes d'écriture acceptés (`[]` pour exiger 12 345).
- Codes : `juste signe faux` et les confusions ; écriture : `vide ecriture signes` (signe double, mal placé ou suivi d'une espace) `plus parenthese virgule espaces colle zeros`. 0, +0 et −0 sont égaux.
- `MEP.lireRelatif(texte, options)` → `{ code, valeur, signe }`. `MEP.ecrireNombreRelatif(-7, { parentheses: 'negatifs' })` → « (−7) » ; `{ plus: true, parentheses: true }` → « (+7) ». `MEP.ecrireSomme([-7, 3])` → « −7 + 3 » ; avec `{ parentheses: true }` → « (−7) + (+3) ».

## 4. Fractions relatives

```js
consigne: (q, champ) => ['Simplifie : ', champ('signe'), ' ', MEP.fraction(champ('num'), champ('den'))],
saisie: { type: 'champs', touches: () => MEP.touchesReel('−'), champs: { signe: { choix: [['+', '+'], ['−', '−']], etiquette: 'Signe', invite: '±' }, num: { max: 4 }, den: { max: 4 } } },
verifier: (q, r) => MEP.comparerFractions(r, MEP.quotient(q.num, q.den))      // r : { signe, num, den }, { num, den } ou un texte « −3/5 »
```

- Valeur juste : `juste`, `non_simplifie`, `entier` (6/3 pour 2), `moins_un` (deux signes « − »), `denominateur` (un signe « − » au dénominateur). Valeur fausse : `signe`, `inverse`, `faux`, confusions. Écriture : `vide incomplet ecriture zeros denominateur_nul`.
- `forme: 'libre'` accepte toute fraction égale. Un décimal ou un entier exact est accepté ; `decimal: false` le refuse avec le code `forme` quand la valeur n'est pas entière.
- `MEP.lireFraction(r)` → `{ code, num, den, valeur, barre }`.

## 5. Listes de nombres

```js
verifier: (q, r) => MEP.comparerListe(r, ['−√' + q.a, '√' + q.a], { forme: 'simplifiee' }),   // [] : aucun nombre
saisie: { type: 'champs', touches: () => MEP.touchesReel(';−√∅'), max: 20, curseur: true, montrer: (t, p, j) => MEP.montrerFormule(t, p, j) }
```

- « ; » entre les nombres, un « ; » final est accepté ; « ∅ » (touche « aucun ») ou « ; » seul : aucun nombre.
- Options : `ordre: true` (celui de la liste attendue), `tolerance: '0,1'` (lectures graphiques), `forme` (pour chaque nombre ; avec `rang` pour `arrondie` et `tronquee`), `ensemble: true` (accolades exigées : ajouter les touches `{` et `}`).
- Codes : `juste vide ecriture zeros double ordre manque trop faux`, `accolades` ; avec `forme`, `valeur_exacte`, `non_simplifie`, `denominateur` (`arrondie` : `approche`, `tronque`, `rang` ; `tronquee` : `approche`, `arrondi`, `rang`). `MEP.lireListe(texte)` → `{ code, valeurs, textes }`.
- Un champ par nombre : `deroulement:liste`, dont la réponse se compare de la même façon.

## 6. Pavé et tests

- `MEP.touchesReel(signes)` : les chiffres, puis une touche par signe (`√ π / ^ ² ∅` ont un libellé ; `^` tape `^(`, ajouter `)`). Dans une fonction : `touches: () => …`.
- `exemples(q)` : un cas par code (voir les démonstrations). Quand l'arrondi et la troncature sont égaux, ne pas donner le cas `tronque`. Deux écritures justes : `autresJustes(q)`.
- Essais des calculs : `node tests/paquets/nombres-reels.js` ; exposant à boutons : `node tests/paquets/nombres-reels-navigateur.mjs`. Aucun geste à écrire : ce sont ceux de `champs`.

## 7. Limites

- Une puissance au-delà de l’exposant 1000, ou d’environ 18 000 chiffres, n’est pas calculée (erreur `domaine`, code `ecriture`).
- Une lettre sous la racine (3N3s9ex5) : pas ici, c'est une expression littérale (`expressions`).
- Le produit `2(3+√5)` est `non_simplifie` ; `10^4` seul n'est pas une écriture scientifique (`mantisse`), `1×10^4` l'est.
- Le clavier physique n'a pas de touche π ni √ : elles sont au pavé.
