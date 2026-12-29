ÉTAT : PRÊT ET RELU

# Calculatrice scientifique et brouillon

Deux outils facultatifs, jamais notés : rien n’est lu par `verifier`, envoyé ni enregistré. La calculatrice à quatre opérations (`outils: ['calculatrice']`) reste celle de la 6e et ne change pas. Fichiers : `calculatrice-scientifique.js`, `brouillon.js`, `calculatrice-scientifique-ligne.js` (ligne de calcul commune aux deux). L’exercice n’a aucun module ni style à citer.

## 1. Calculatrice scientifique (`demo60`)

```js
outils: ['calculatrice-scientifique']
```

Touches : chiffres, virgule, + − × ÷, parenthèses, fraction, √, x², xⁿ, x⁻¹, ×10ⁿ, π, cos, sin, tan et leurs réciproques (en degrés), Rép (dernier résultat), curseur ◄ ►, effacer. Clavier : chiffres, `+ - * / ^ ( ) ,`, Entrée pour =, Échap pour tout effacer, flèches ; `p` π, `r` √, `c s t` cos sin tan, `a` Rép. Un signe sans touche ici ne fait rien : il ne s’écrit pas dans la réponse de l’exercice.

- **Résultat** : 10 chiffres au plus, « = » s’il est exact, « ≈ » s’il est arrondi. Au-delà de 10 chiffres, ou si le nombre est très petit, écriture a × 10ⁿ. Au plus neuf décimales : 1 ÷ 300 000 donne ≈ 0,000 003 333, et un résultat arrondi passe à l’écriture a × 10ⁿ au-dessous de 0,000 001. Un résultat rond obtenu en passant par des arrondis reste marqué « ≈ » (cos²(25°) + sin²(25°) ≈ 1). En dessous de 10⁻¹¹⁰, « ≈ 0 ». Une fraction donne un nombre décimal, jamais une fraction.
- **Priorités** : celles du cours. −3² = −9 ; × et ÷ de gauche à droite. La calculatrice écrit elle-même le × sous-entendu : 2 puis π donne 2 × π ; s’il en manque un après un effacement ou une insertion, « = » l’ajoute. Après 1,5 × 10¹¹ ÷ 3 × 10⁸, une note rappelle de mettre 3 × 10⁸ entre parenthèses.
- **√, xⁿ** portent sur ce qui suit immédiatement : √16 + 9 = 13, √(16 + 9) = 5, 2ⁿ se tape sans parenthèse si l’exposant est un seul nombre, positif ou négatif. **cos, sin…** ouvrent une parenthèse ; celles qui manquent à la fin sont ajoutées par « = », avec une note.
- **Erreurs expliquées par une phrase** : division par zéro, racine d’un négatif, cos⁻¹ ou sin⁻¹ hors de [−1 ; 1], tan 90°, exposant non entier, 0 exposant 0, deux signes à la suite (« Mets le nombre négatif entre parenthèses, comme 5 × (−3). »), parenthèse oubliée, calcul inachevé, nombre trop grand (10¹⁰⁰ et plus). Le curseur va à l’endroit d’une erreur d’écriture. On le déplace aussi en touchant le calcul.
- Rép garde la valeur exacte : 1 ÷ 3 puis Rép × 3 donne = 1. Le calcul reste là si l’élève ferme puis rouvre l’outil ; il s’efface à la question suivante.

### Choisir les touches (`demo61`, `demo63`)

```js
outils: ['calculatrice-scientifique'], calculatrice: { avec: ['π', '²'] }                   // 5N4s1ex3
outils: ['calculatrice-scientifique'], calculatrice: { sans: ['÷', 'fraction', 'inverse'] }  // 4N2s2ex9 : pas de division
```

- `sans` : touches retirées. Pour empêcher la division, retire aussi `fraction` et `inverse` (et `^`, si un exposant −1 est à craindre).
- `avec` : **seules** touches scientifiques gardées, en plus des chiffres, des quatre opérations, des parenthèses et de Rép. Sans `avec`, elles y sont toutes.
- Noms : `'√' '²' '^' 'inverse' '×10^' 'π' 'cos' 'sin' 'tan' 'acos' 'asin' 'atan' 'fraction'`. En 5e et en 4e, retire ce qui n’est pas encore appris.

### Le même calcul dans le code

```js
MEP.calculerScientifique('25×sin(34)')
// { texte: '13,979 822 59', exact: false, erreur: '', note: '', place: -1, suite: '25×sin(34)' }
MEP.calculerScientifique(MEP.REP + '×2', precedent)      // precedent : l’objet renvoyé avant, ou un texte
explication: q => ['La calculatrice donne ', MEP.formule(MEP.calculerScientifique(q.calcul).texte), '.']
```

`texte` est une écriture en ligne (`'3,84×10^(11)'`), à afficher avec `MEP.formule` ; `erreur` est une phrase, et `texte` vaut alors `''`. **Pour vérifier une réponse, n’utilise pas cette fonction** : `MEP.arrondiReel` et `MEP.comparerReels` (nombres-reels). Ici, `1÷2π` se lit 1 ÷ (2π), comme dans nombres-reels.

## 2. Brouillon (`demo62`)

```js
outils: ['calculatrice-scientifique', 'brouillon'], brouillon: { lettres: ['x'] }
```

Des lignes de calcul libres (12 au plus) avec chiffres, + − × ÷ =, parenthèses, x², √ et une touche fraction : elle ouvre un numérateur et un dénominateur, que l’on remplit au doigt, avec ◄ ► ou avec les flèches du clavier. « Nouvelle ligne » ou Entrée ouvre une ligne (Entrée ne valide pas l’exercice tant que l’on écrit dans le brouillon). Au clavier, `/` met au numérateur ce qui précède jusqu’au signe d’opération (12 ; 2x² ; (x + 1), sans ses parenthèses) ; `F` ouvre une fraction, comme dans l’original ; `r` √, `p` π si la touche existe et si la lettre n’est pas proposée. Rien n’est calculé ni corrigé. Le texte reste si l’on ferme puis rouvre l’outil ; il s’efface à la question suivante.

| Option de `exo.brouillon` (objet, ou fonction(q)) | Rôle |
|---|---|
| `lettres: ['x', 'a']` | touches de lettres |
| `avec: ['π', '^', '[', ']', '≈', '<', '>', 'cos(']` | touches ajoutées |
| `sans: ['√', '²']` | touches retirées |
| `lignes: 6` | nombre de lignes au plus |

## 3. Tester

**Limite connue** (nombres-reels, relevée le 28/12/2026) : √(a + b√c) avec a² < b²c, comme √(1 + √2), est refusé à tort « Un nombre négatif n’a pas de racine carrée ». La correction est à faire dans `racine2` de `nombres-reels.js`.

Un seul outil est ouvert à la fois. À l’ouverture, le clavier physique écrit dans l’outil ; un appui dans la question le rend à la réponse. Rien à ajouter dans les tests d’un exercice : `logique.js` ignore les outils, `navigateur.mjs` les ouvre et les photographie. Regarde la capture `…-8-calculatrice-scientifique.png` ou `…-8-brouillon.png`.

    node tests/paquets/calculatrice-scientifique.js                 # frappe, calculs, erreurs
    node tests/paquets/calculatrice-scientifique-navigateur.mjs     # vrais appuis, trois formats
