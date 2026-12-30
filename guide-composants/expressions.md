ÉTAT : PRÊT ET RELU

# expressions

Saisir et comparer des expressions, des égalités, des noms. Fichier `expressions.js` (syntaxe, nombres, formules et champs suivent seuls). Tout est exact.

Prêt : tous les besoins du paquet. Essais : `node tests/paquets/expressions.js` (plus de 360 cas, à lire pour un doute). Démonstrations : `tests/demos/demo40.js` à `demo49.js`. L'interface de REPARTITION.md est respectée ; le reste est ajouté. Le type se comporte comme `champs` : aucun geste de test à écrire.

**Quand charger** : `saisie: { type: 'expressions' }` suffit. Si `saisie` est une fonction, ou d'un autre type, cite `modules: ['expressions']`. Appelle `MEP.…` dans les fonctions, jamais au premier niveau.

**Écriture** : celle de `syntaxe.js`, sans espace : `2x²−3x+1`, `(x+1)/(x−2)`, `x^(4)`, `2πr`, `a√3/2`. Le moins est `−` (U+2212), pas le tiret du clavier. `1/2x` se lit (1/2)x. `AB` est une longueur, `ab` un produit.

**Toutes les comparaisons renvoient** `{ code, place }` : ajoute `.code`. `place` : rang du caractère en cause, −1 sinon. `attendue` peut être une liste de réponses permises. Une expression attendue mal écrite lève une erreur.

## 1. La saisie

```js
saisie: { type: 'expressions', lettres: ['x'] }                                  // un champ « reponse »
saisie: { type: 'expressions', lettres: ['a', 'b'], avec: ['=', '/'], sans: ['²'], max: 20, champs: { g: { max: 8 }, d: {} } }
saisie: { type: 'expressions', chiffres: false, lettres: ['A', 'B', 'C'], avec: ['='], sans: ['×', '(', ')'] }   // AB²=AC²+BC²
```

- Pavé : chiffres, lettres, `+ − × ( ) ²`. `avec` ajoute `/` (barre de fraction), `^` (exposant), `[` (les deux crochets), `=`, `÷`, `’`, `,`, `³`, `√`, `π`, `<`, `>`, `≤`, `≥`… ; `sans` retire. `touches` remplace tout le pavé. `lettres`, `avec`, `sans`, `touches` : listes ou fonctions(question).
- Une lettre qui porte toujours un prime est une touche : `lettres: ['M', 'R', 'M’']`, ou `avec: ['’']`.
- `max` : 14 touches par défaut. Le curseur se déplace, la formule se met en forme pendant la frappe. Au clavier, `- * : '` et la casse des lettres sont convertis selon le pavé.
- Autres options : celles de `champs.js`. La solution doit pouvoir se taper avec le pavé : `MEP.developper` écrit `x^(4)`, il faut donc `avec: ['^']` dès le degré 4.

## 2. Comparer deux expressions

```js
verifier: (q, r) => MEP.comparerExpressions(r, q.depart, { forme: 'reduite' }).code,   // q.depart : '3x+2−(x−4)', pas besoin de le réduire
solution: q => MEP.developper(q.depart),                                             // '2x+6'
remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
messages: { non_reduite: 'Tu peux encore réduire !', non_developpee: 'Il reste des parenthèses !' }
```

| `forme` | Accepte, ordre toujours libre sauf `identique` | Codes, en plus de `faux` |
|---|---|---|
| `libre` (défaut) | toute écriture égale | |
| `reduite` | `2x+6`, `6+2x`, `3x/4`, `(3x+5)/2`, `(x+1)/(x−2)` ; ni ×, ni termes semblables, ni fraction simplifiable | `non_developpee`, `non_reduite` |
| `developpee` | sans parenthèses à développer, même non réduite : `3×x+3×2` | `non_developpee` |
| `termes` | la ligne avant réduction : exactement les termes attendus, simplifiés (`x²+3x+3x+9`) | `effectue` (réduit trop tôt), `non_reduite` (produit à simplifier), `non_developpee`, `autre_calcul` |
| `factorisee` | un produit au moins aussi factorisé que l'attendue, **donnée factorisée** ; `(x+3)²` ou `(x+3)(x+3)` | `non_factorisee`, `non_reduite` (facteur à réduire, ou coefficient et lettres à regrouper : `2×3(x+1)`, `x×x(x+1)`) |
| `calcul` | le même calcul non effectué : `12×14+5×13` pour `5×13+12×14` ; ÷ et / confondus | `effectue`, `autre_calcul`, `oubli_parentheses`, `ordre` (`7−12` pour `12−7`), `operation` (bons nombres), `sans_operation` |
| `identique` | la même écriture, × facultatif, + facultatif au début | `ordre`, `non_developpee` (parenthèses en trop), `effectue`, `autre_calcul`, `oubli_parentheses`, `operation`, `sans_operation` |

Codes communs : `juste vide ecriture parenthese signes lettres faux`. `x2`, `(L+l)2` et `03` donnent `ecriture`. Un code qui précise un calcul faux peut rester sans message : c'est une erreur, « Faux ! » s'affiche. Les codes d'une réponse **égale** mais de mauvaise forme vont dans `messages` (un essai) ou `remarques` (gratuit), selon l'original.

Options :
- `pieges: { double: '4x²+9', recopie: q.depart }` : renvoie le nom du piège si la réponse lui est égale. Un piège égal à la bonne réponse (recopie de l'énoncé) n'est reconnu que s'il est écrit de la même façon. Une liste d'expressions par nom est permise.
- `precis: true` : sépare de `non_reduite` les codes `un` (1x), `zero` (0x) et `signe_fois` (3×a). Sans cette option ils valent `non_reduite`.
- `lettres: ['x']` : toute autre lettre donne `lettres` (π, un nombre, est toujours permis). Sans cette option, c'est `faux`.
- `facteurs` (avec `factorisee`) : `'libres'` accepte `(x+3)[(x+1)+(2x+5)]` ; `'developpes'` exige `(x+3)[x+1+2x+5]` (sinon `non_developpee`).
- `proportionnelle: true` : égale à un facteur non nul près, pour `… = 0`.
- `relatifs: 'conserves'` (avec `calcul`) : `5+(−3)` et `5−3` sont deux calculs différents. `parentheses: 'utiles'` (toute forme) : code `parentheses_inutiles`.

Exemples complets : réduire et pièges `demo40`, factoriser `demo41`, deux lignes `demo42`, calcul non effectué `demo43`, fraction littérale `demo48`.

```js
MEP.comparerExpressions(r, '(x+3)(2x−1)', { forme: 'factorisee' }).code
MEP.comparerExpressions(r, q.a + '×' + q.b + '+' + q.c + '×' + q.d, { forme: 'calcul' }).code
MEP.comparerExpressions('(' + r.num + ')/(' + r.den + ')', q.quotient, { forme: 'reduite' }).code   // deux champs ; vérifie d'abord qu'ils ne sont pas vides
```

## 3. Égalités, équations, inégalités, encadrements

```js
MEP.comparerEgalites(r, 'a=b+5', { mode: 'equivalente', pieges: { inversion: 'b=a+5' } }).code   // b−a=−5 : juste
MEP.comparerEgalites(r, '−6<−2x≤8').code                                                      // 8≥−2x>−6 : juste
```

- `mode: 'membres'` (défaut) : les membres attendus, échangeables ; `5>x` vaut `x<5`. `'equivalente'` : toute relation de même solution obtenue en ajoutant un terme aux deux membres ou en les multipliant par un **nombre** non nul (les dénominateurs sont supposés non nuls).
- Codes en plus : `relation` (pas de signe =, ou pas le bon genre de signe), `sens`, `stricte` (< au lieu de ≤, ou l'inverse), `imprecise` (vrai mais moins fort : `x<9` pour `x<5`, une seule inégalité), `equivalente` (mode `membres` : vraie, mais pas celle attendue), `identite` (`2x=2x`, ou `ka+kb=ka+kb` pour `k(a+b)=ka+kb`). Les membres sont comparés par leur valeur : pour `3×7+3×4=3×(7+4)`, ajoute `forme: 'calcul'`, sinon `33=3×11` est juste.
- `forme` s'applique aux membres quand ils sont les bons. `lettres`, `pieges`, `precis` : comme au § 2. Démonstrations `demo44`, `demo45`.
- Égalités de trois quotients : les membres sont comparés par leur valeur. Pour la rédaction de Thalès, voir `MEP.verifierRapports` (demonstration).

## 4. Longueurs et noms

```js
MEP.comparerLongueurs(r, 'AB²=AC²+BC²', { lettres: ['A', 'B', 'C'] }).code   // BA²=CB²+CA² : juste
MEP.comparerLongueurs(r, 'MR+RM’').code                                    // une somme, sans =
MEP.comparerNoms(r, 'ABCDE', 'polygone', { lettres: q.points }).code
MEP.memeProduitDeLongueurs('AB×CD', 'DC×BA')                               // true ; renvoie un booléen, sans code
```

- `comparerLongueurs` : codes de `comparerEgalites`, et `carre` (carré oublié), `hypotenuse` (mal placée), `signe`, `double` (AA). `AC²=AB²−BC²` donne `equivalente`, ou `juste` avec `mode: 'equivalente'`.
- `comparerNoms(réponse, attendu, genre, options)` ; genres `longueur segment droite demi-droite triangle polygone angle point`. Codes : `juste vide ecriture lettres double nombre` (trop ou pas assez de lettres) `crochets ordre` (polygone mal tourné) `sommet` (angle) `faux`.
- Attendu `'(AB)'` ou `'[AB]'` : les parenthèses ou les crochets sont exigés (`crochets`). Attendu `'AB'` : le nom seul, ou avec la notation de son genre ; `[AB]` pour une longueur ou une droite donne `crochets`. `points: ['A', 'B', 'C']` : points alignés, deux au choix nomment la droite. `lettres` : points de la figure. Démonstration `demo46`.

## 5. Calculs numériques

```js
MEP.ecrireRelatif(-3)                       // '(−3)' ; MEP.ecrireRelatif(-3, true) -> '−3', en premier
MEP.comparerRelatif(r.b, q.b).code          // codes en plus : oubli_parentheses (−3 ou +3 après un signe), parentheses_inutiles ; { premier: true } pour la première case
MEP.comparerProduit(r, { valeur: 42, facteurs: [7], quotient: true }).code      // 6×7, 7×6 ou 42÷7
MEP.comparerOperateur(r, ['×0,6']).code     // flèche : « ×0,6 »
MEP.verifierCompte(r, { nombres: [5, 3, 2, 7], resultat: 16, paires: 1 })       // { code, place, valeur }
```

- `comparerProduit` : `juste vide ecriture parenthese signes effectue` (résultat seul) `un` (1 × n, n ÷ 1) `sans_facteur` (juste, sans le facteur utile) `faux`. `nombre` : nombre de facteurs exigé. `6²` compte pour 6×6.
- `comparerOperateur` : `juste vide ecriture sans_operation operation equivalent` (÷5 pour ×0,2) `faux`. Un seul nombre après le signe : « ×11+1 » et « ×3×4 » donnent `ecriture`.
- `verifierCompte` : `juste vide ecriture` (aussi pour un carré ou une racine : seulement + − × ÷) `parenthese signes zero` (division par 0) `etranger` (nombre non proposé) `repete manque` (avec `tous: true`) `paires` (trop de parenthèses) `parentheses_inutiles` (sauf `inutiles: true`) `faux`.
- `MEP.analyserCalcul(texte)` → `{ code, place, valeur, nombres, operations, paires, inutiles, termes, facteurs }` pour les autres cas ; `valeur` et `nombres` sont des `MEP.quotient`, `termes` et `facteurs` des `{ signe, valeur }`.
- Somme de relatifs sans parenthèses, dans l'ordre : `comparerExpressions(r, '−7+3−12', { forme: 'identique' })`. Démonstrations `demo47`, `demo49`.

## 6. Polynômes

```js
const p = MEP.polynome('(x+3)²−4');         // null si ce n'en est pas un
p.plus('2x').moins(1).fois('x').egale('x³+8x²+4x')     // plus moins fois puissance(n) oppose egale : texte, nombre ou polynôme
p.degre(); p.terme('x²'); p.terme('');      // 2 ; coefficients en MEP.quotient ; terme(1) s'il n'y a qu'une lettre
p.valeur({ x: '−2' }); p.remplacer({ x: 'a+1' }).texte(); p.lettres(); p.texte()        // 'x²+6x+5'
MEP.fractionLitterale('1/x+2')              // { num, den } ; plus moins fois divise egale texte
MEP.developper('x/2+1/3')                   // '0,5x+1/3' ; { fractions: true } : '1/2x+1/3' ; { barre: true } : '(3x+2)/6'
```

Dans `q`, garde des textes et des nombres, jamais un polynôme.

## Limites

- Exposant littéral (`a^(m+n)`) : pas de calcul, l'écriture doit être la même à l'ordre près. Saisis plutôt l'exposant seul : `comparerExpressions(r.exposant, 'm+n')`.
- Sous une racine, les lettres sont supposées positives : √(x²) vaut x. √(4x+4) et 2√(x+1) sont reconnus égaux, mais pas √(x²+2x+1) et x+1. `cos(60)` n'est pas calculé, seulement comparé : pour une valeur, `MEP.reel` (nombres-reels).
- `calcul` ne distingue pas `(−3)×2` de `3×(−2)`, sauf avec `relatifs: 'conserves'`.
- `factorisee` suit la factorisation attendue : elle ne cherche pas elle-même si l'on peut faire mieux.
