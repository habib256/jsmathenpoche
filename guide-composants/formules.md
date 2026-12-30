ÉTAT : PRÊT ET RELU

# formules

Afficher des formules, y placer des champs, dessiner des vecteurs ; comparer une puissance ou un vecteur. Écriture en ligne : § 3 de REPARTITION.md. Fichiers : `formules.js`, `formules.css`, `formules-reponses.js`. Démonstrations 30 à 35 (`tests/demo.html?id=demo30`).

```js
modules: ['formules']                         // affichage ; style et dépendances suivent seuls
modules: ['formules', 'formules-reponses']    // en plus : comparerPuissance, comparerVecteurs…
```

Toutes ces fonctions s’appellent **dans** `consigne`, `explication`, `aide`, `saisie(q)`…, jamais au premier niveau du fichier.

## 1. Dans la page

| Appel | Résultat |
|---|---|
| `MEP.formule('(x+1)/{den} = √(x²+1)', champ)` | formule ; `{den}` devient `champ('den')`, à n’importe quel étage |
| `MEP.formule(texte, null, { bloc: true })` | seule sur sa ligne ; défile au doigt si elle est trop longue. Sinon elle passe à la ligne devant + − =, jamais dans une fraction, ni dans un élément dont l’attribut `style` contient `white-space:nowrap` |
| `MEP.lignesFormules([['A', '3(x+2)'], ['', '3x+6', 'on développe'], ['A ≈', '4,2']], champ)` | lignes alignées sur le signe ; nom `''` : même nom qu’au-dessus ; `null` : pas de signe ; aucun nom dans toute la liste : suite d’équations (`['', 'x²+16 = 25']`), alignées sur leur propre signe ; 3e élément : indication (texte ou nœud) |
| `MEP.systeme(['2x+3y = 5', 'x = {x}'], champ)` | accolade, signes alignés |
| `MEP.puissance(base, exposant)`, `MEP.racine(contenu)`, `MEP.vecteur('AB')` | textes en ligne, ou nœuds (champ, formule déjà faite) |
| `MEP.direFormule(texte)` | ce que dit un lecteur d’écran (déjà posé sur chaque formule) |

```js
consigne: (q, champ) => ['Complète : ', MEP.formule('5^(2)×5^(4) = 5^({reponse})', champ)]              // demo30
consigne: (q, champ) => [MEP.lignesFormules([['A', '√(45)'], ['', '√({c}²×{b1})'], ['', '{a}√({b2})']], champ)]   // demo32
saisie: q => ({ type: 'choix', choix: q.ordre.map(c => [c, MEP.formule(q.textes[c])]) })                // demo34 ; citer 'choix' dans modules
```

- Une fraction empilée : `(1/2)/3`, `1/((2/3))` (parenthèses montrées), `1/(2/3)` (sans). Fraction au carré : `((3)/(4))²` ou `(3/4)²`. Les parenthèses grandissent avec leur contenu.
- Minuscule : italique ; majuscule et π : droites. **Une unité ou un mot s’écrit entre guillemets droits** : `'AB = 3 "cm"'`, sinon c et m seraient deux lettres. L’espace écrite à côté des guillemets se voit ; les autres espaces ne comptent pas.
- Nom de vecteur ou d’angle à demi donné : `'vec(A{b})'`, `'vec({a}B)'`. Lettre indicée, **à l’affichage seulement** : `'x_A'`, `'x_1'` ; `MEP.lireFormule` la refuse (`ecriture`), l’élève ne peut donc pas la taper.
- Racine ou parenthèse longue : elle ne passe jamais à la ligne (quatre champs sous une racine débordent d’une colonne de réponse). Écris `√(S+T)`, avec S et T à compléter dessous.
- Signe moins : `−` (le tiret ordinaire est converti). Nombre à virgule : `'3,5'`, jamais un nombre JavaScript.
- Un signe hors grammaire (`…`, `°`) s’affiche tel quel ; coordonnées : `'(3 ; −2)'`.
- Après l’échec, la réponse de l’élève s’affiche barrée **sous** le champ.
- Longue correction : une `MEP.formule` par égalité, ou `lignesFormules`.

## 2. Pendant la frappe

```js
saisie: { type: 'champs', touches: '1234567890'.split('').concat('(', [['^(', 'xⁿ', 'exposant'], ['√(', '√', 'racine carrée'], ['/', 'a/b', 'barre de fraction'], ')']),
  max: 12, curseur: true, montrer: (t, place, jetons) => MEP.montrerFormule(t, place, jetons) }           // demo31
```

« 2^( », « 3/ », « √( » s’affichent dès le premier appui, avec une place vide. La parenthèse fermante fait sortir de l’exposant, du dénominateur ou de la racine : dis-le dans la consigne ou les règles. `MEP.toucheFormule('^(')` renvoie la touche toute prête (dans une fonction `touches`). `MEP.rangFormule(noeud, x, y)` : rang du curseur sous le doigt.

## 3. Dans une figure SVG

```js
svg.append(MEP.formuleSvg('√(x²+1)', { x: 340, y: 356, taille: 26, ancre: 'milieu', fond: true }));       // y : ligne d'écriture
const f = MEP.formuleSvg(q.a + '/' + q.b + ' = {num}/{den}', { x: 360, y: 120, taille: 44, ancre: 'milieu' });
svg.append(f);                                                                                            // demo35
Object.keys(f.champs).forEach(n => MEP.surFigure(svg, champ(n), f.champs[n][0], f.champs[n][1]));
MEP.flecheVecteur(svg, [20, 130], [150, 40], { nom: 'AB', cote: -1, couleur: '#0b4f9e' });                // demo33
```

- Options de `formuleSvg` : `x, y, taille` (22), `ancre` (`debut milieu fin`), `gras`, `couleur`, `fond` (rectangle blanc). L’élément porte `largeur, hauteur, haut, bas` (autour de la ligne d’écriture), connus sans mesure à l’écran.
- Champs sur une figure : 44 px à l’écran quoi qu’il arrive, donc `taille` d’au moins 40 dans une feuille de 720 de large.
- `flecheVecteur` : `nom` (`'u'`, `'AB'` ; flèche au-dessus), `cote: -1` pour le placer de l’autre côté (au-dessous, ou à gauche d’une flèche verticale), `taille, couleur, classe`.

## 4. Comparer une puissance

`MEP.comparerPuissance(reponse, attendu, options)` : `reponse` est l’écriture `'(−3)^(4)'`, ou `{ base, exposant }` pour deux champs ; `attendu`, l’une de ces formes. Un attendu sans exposant (`'5'`) vaut 5^(1). Lettres admises, dans n’importe quel ordre, × écrit ou non : `a^(m+n)`, `(3x)^(2)`. Rien n’est développé ni réduit (`x×x×x`, `9x²`, `1x^(3)` : `faux`) ; sinon, paquet expressions.

| Code | Cas, pour (−3)^(4) ou 2^(6) attendu |
|---|---|
| `vide incomplet ecriture parenthese signes` | remarques |
| `parentheses` | −3^(4), 2/3^(4), 3x^(2) : la base négative, en fraction ou en produit n’a pas ses parenthèses. Avec deux champs : toute base qui n’est pas un nombre ou une lettre |
| `calcul` | 2^(3+3), (4/2)^(6) : bonne valeur, calcul non effectué. Une fraction non simplifiée, (4/6)^(4) pour (2/3)^(4), est `juste` |
| `valeur` | 64 : pas une puissance |
| `egale` | 4^(3), (−2)^(6), (1/2)^(−6) : puissance égale, autre base ; `juste` avec `{ egales: true }` |
| `echange signe exposant base faux` | 6^(2) ; 2^(−6) ; 2^(5) ; 3^(6) ; le reste |

`{ parentheses: false }` si l’exercice imprime les parenthèses autour du champ de la base. `MEP.puissanceExacte(base, n)` : fraction exacte (`MEP.quotient`), `n` entier, `null` pour 0 à un exposant négatif. `MEP.valeurExacte('(1+3/4)/5')` : idem pour un calcul sans lettre ni racine. a × 10ⁿ : paquet nombres-reels.

```js
verifier: (q, r) => MEP.comparerPuissance(r, exo.solution(q)),        // demo31 : tous les messages
```

## 5. Comparer un vecteur

Donne les coordonnées des points (entiers ou textes « 2,5 » ; 2.5 lève une erreur) : toute écriture égale est reconnue par calcul exact.

```js
consigne: (q, champ) => MEP.formule('vec(AB)+vec(BC) = vec({reponse})', champ),    // demo33
saisie: { type: 'champs', touches: ['A', 'B', 'C', 'D', '0'], max: 2, majuscules: true },
verifier: (q, r) => MEP.comparerVecteurs(r, 'AC', { points: { A: [0, 0], B: [6, 2], C: [8, 8], D: [2, 6] } })
```

- Sous une flèche déjà dessinée, la réponse est `AB` ; sinon `vec(AB)`. Vecteur nul : `0`. Attendu : texte ou `[x, y]`. `vecteurs: { u: [1, 2] }` nomme des vecteurs.
- Codes : `juste vide ecriture parenthese signes`, `lettres` (point inconnu, ou pas deux points), `simplifier` (AA au lieu de 0, ou une somme égale), `sens` (vecteur opposé), `faux`. `libre: true` accepte une somme, `2vec(AO)`, `1/2vec(AC)` (coefficients rationnels, sans √ ni lettre ; AA est alors admis pour 0).
- **Des points quelconques** : une figure trop particulière (carré, points alignés) rend égaux des vecteurs qui ne le sont pas dans l’énoncé. Pour une preuve, donne des coordonnées sans symétrie, même si le dessin en a.
- `MEP.egaliteVecteurs(['AB', 'DC'], { points })` ou `('vec(AB) = vec(DC)', …)` → `{ code, cle }`, codes en plus `incomplet`, `evidente` (AB = AB, AA = BB). Même `cle` pour AB = DC et DC = AB : sert à refuser deux fois la même égalité.
- `MEP.valeurVecteur('vec(AB)+vec(CD)', { points })` → `[x, y]` exacts, ou `null`.

## 6. Tests

`node tests/paquets/formules.js` (arbre, frappe, lecture, comparaisons), `node tests/paquets/formules-navigateur.mjs` (mesures à l’écran), démonstrations 30 à 35. Aucun geste propre : un champ dans une formule se remplit comme les autres.
