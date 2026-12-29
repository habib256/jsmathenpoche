# Répartition des composants 5e à 2nde

Douze paquets, un agent chacun. Un exercice n'écrit jamais lui-même ce qu'un paquet fournit. Besoins : 153 noms relevés, 942 exercices concernés sur 1427 ; descriptions complètes et exercices par paquet dans `besoins-par-paquet.json`.

| Paquet | Besoins | Exercices | Démonstrations |
|---|---|---|---|
| deroulement | 22 | 185 | demo20 à demo29 |
| formules | 9 | 228 | demo30 à demo39 |
| expressions | 14 | 216 | demo40 à demo49 |
| nombres-reels | 21 | 286 | demo50 à demo59 |
| calculatrice-scientifique | 8 | 201 | demo60 à demo69 |
| repere | 11 | 87 | demo70 à demo79 |
| fonctions-et-donnees | 7 | 30 | demo80 à demo89 |
| figure-dynamique | 10 | 82 | demo90 à demo99 |
| solides | 15 | 117 | demo100 à demo109 |
| zones | 9 | 53 | demo110 à demo119 |
| demonstration | 11 | 106 | demo120 à demo129 |
| equations-et-transformations | 16 | 84 | demo130 à demo139 |

Un exercice peut compter dans plusieurs paquets.

## 1. Règles communes

1. **Fichiers** : chacun ne modifie que les siens. Un module se nomme `<paquet>.js`, à côté de `moteur.js` ; s'il devient trop gros, `<paquet>-<partie>.js`. Ni `style.css`, ni `tests/commun.js`, `logique.js`, `manipuler.mjs`, `navigateur.mjs`, `syntaxe.js` : personne ne les modifie. Une demande sur ces fichiers se met dans le résumé rendu, pas dans le fichier.
2. **Documentation** : `guide-composants/<paquet>.md`, une ou deux pages : types, options, codes, un exemple copiable par usage. Ne pas toucher à `GUIDE.md`.
3. **L'interface ci-dessous est un contrat** : d'autres l'utilisent déjà. On peut ajouter des options, pas renommer ni changer la forme d'une réponse. Un écart indispensable s'écrit en tête du `.md` du paquet.
4. **Ordre de travail** : d'abord les fonctions de calcul et de comparaison (sans affichage), puis les saisies, puis les démonstrations. Une dépendance pas encore livrée : avancer sur le reste, puis relancer ; ne pas en écrire une copie.
5. **Un exercice de chaque besoin** doit pouvoir s'écrire avec le paquet : relire les originaux cités, pas seulement le nom du besoin.
6. **Codes de retour** : mêmes noms partout. `vide`, `incomplet`, `ecriture`, `parenthese`, `signes` (deux signes à la suite) sont en général des remarques ; `juste` ; `faux` est l'erreur sans précision. Les fonctions renvoient des codes, l'exercice écrit les messages.

## 2. Ajouter un composant sans toucher à un fichier commun

Modèle complet à copier : `tests/paquets/temoin.js` (+ `.css`, `.gestes.mjs`, `.fausser.js`) et `tests/demos/demo19.js`.

- **Chargement par le type** : `type: 'repere'` ou `'repere:points'` charge `repere.js` (ce qui précède « : »). De même `outils: ['brouillon']` charge `brouillon.js`. Si `saisie` est une fonction, l'exercice cite `modules: ['repere']`. Le module remplit `MEP.saisies['repere:points'] = function (options, q, changer) {…}` ou `MEP.outils.brouillon`.
- **Dépendances et styles** : en tête du module, `MEP.declarer('repere', { requiert: ['surface', 'formules'], styles: ['repere'] })`. Ils sont chargés **après** le module : ne s'en servir que dans les fonctions, jamais à la lecture du fichier. Les dépendances croisées sont permises. L'exercice n'a rien à citer.
- `instruments` ne se met dans `modules` d'un exercice que pour une construction à la règle et au compas (les tests le traitent alors comme tel). Un paquet qui veut seulement `MEP.geo` le met dans `requiert`.
- **Réponses** : toujours des chaînes, `''` si rien n'est fait. Nombres dans une réponse au doigt : écriture machine, `-2.5;3` ; listes séparées par une espace. Ce que l'élève tape : `−`, virgule, écriture du § 3. Conversions : `Number` pour l'écriture machine, `MEP.lireNombre` ou `MEP.lireRelatif` pour la frappe.
- **Nœuds** : chaque élément de réponse porte `data-champ`, `data-valeur` et `data-manipuler` (= le type complet). `MEP.surface(nom, type, …)` les pose. Points à saisir : classe `prise`, 44 px au moins (contrôlé).
- **Tests** :
  - `MEP.saisies[type].manipulable = true` : gestes fournis par le paquet et `cas()` obligatoire dans `tests/constructions/<id>.js`. `.gestes = true` : gestes fournis, cas facultatifs ;
  - `tests/paquets/<module>.gestes.mjs` : `export const gestes = { 'repere:points': async (o, r, d, { lire, place, prise, glisser, cadrer, suivant, MEP }) => {…} }` ;
  - `tests/paquets/<module>.fausser.js` (facultatif) : `{ type: (d, q, juste, { MEP }) => ({ champ: [valeurs fausses] }) }` ;
  - `tests/paquets/<module>.js` : essais des calculs avec Node (`node tests/paquets/repere.js`) ; `tests/paquets/<module>-navigateur.mjs` si une partie jouée ne suffit pas ;
  - démonstrations `tests/demos/demoN.js` dans la plage du paquet : `node tests/logique.js demo70`, `node tests/navigateur.mjs demo70`, `tests/demo.html?id=demo70`. Leurs cas : `tests/constructions/demo70.js`.
  - Le fichier de gestes d'un paquet n'est lu que par les exercices qui s'en servent : une erreur n'arrête pas les autres agents.
- **Touches du pavé** (exemple : `tests/demos/demo18.js`) : `['^(', 'xⁿ', 'exposant']` = [jeton tapé, libellé (texte ou nœud), nom lu]. `montrer(texte, place, jetons)` reçoit ce que chaque touche a écrit et le rang du curseur parmi ces jetons (`-1` : aucun).

## 3. Écriture en ligne des formules (`syntaxe.js`, terminé)

Une seule grammaire pour afficher, taper et calculer. Personne n'écrit un autre analyseur.

`3,5  x  AB  A’B’  π  + − × ÷  ( ) [ ]  = ≠ < > ≤ ≥ ≈  ;` · fraction `(x+1)/(x−2)` · exposants `x²  10^(−3)  x^n` · racine `√8  √(x+1)` · `cos(35)  acos(0,5)` (tapé `cos⁻¹`) · `vec(AB)  ang(ABC)` · `"texte"` · `{champ}`

- `MEP.lireFormule(texte)` → `{ code, arbre, place }`, codes `'' vide ecriture parenthese signes`. `MEP.jetonsFormule(texte)` n'échoue jamais (frappe en cours). `MEP.sansParentheses(noeud)`. Formes de l'arbre : en tête du fichier. Essais : `node tests/paquets/syntaxe.js`.
- `ab` = a × b ; `AB` = une longueur ; `/` et l'exposant l'emportent sur le × sous-entendu : `1/2x` se lit (1/2)x. Les parenthèses autour d'un numérateur, d'un dénominateur, d'un exposant ou d'un radicande ne s'affichent pas ; les doubler pour les montrer.

## 4. Qui fait quoi quand deux paquets se touchent

- Afficher une formule : **formules**. Comparer une expression, une égalité, un nom : **expressions**. Comparer un nombre, exact ou arrondi, une liste de nombres : **nombres-reels**. Évaluer un calcul avec √, π, sin : `MEP.reel`, même pour la calculatrice.
- Radical à saisir : le dessin est à formules, la comparaison à nombres-reels, le choix de la forme à deroulement.
- Toucher un élément : **zones** ; sur un solide qui tourne, **solides** ; une région d'un repère, **repere**.
- Vecteur : flèche au-dessus du nom, formules ; dans un repère gradué, repere ; représentant à tracer sur quadrillage et translation, transformations.
- Plusieurs temps : **deroulement** ; lignes d'un calcul, demonstration ; lignes d'une équation, equations.
- Animation à lancer : `MEP.animer` (solides) ; point que l'on tire : figure-dynamique.

## 5. deroulement

**Fichiers** : `moteur.js`, `champs.js`, `choix.js`, `etiquettes.js` (seul à les modifier), `chrono.js` ; `deroulement.js`, `deroulement.css` ; `tests/paquets/deroulement.js`, `deroulement.logique.js`, `deroulement.partie.mjs` ; `guide-composants/deroulement.md`, démonstrations 20 à 29, `tests/paquets/`.
**Dépend de** : aucune. Tout le monde dépend de lui : garder toutes les interfaces actuelles.

- **Question en plusieurs temps** : champ `temps(q)` de l'exercice, liste d'objets. Chaque temps a les mêmes champs qu'un exercice : `consigne, saisie, figure, verifier, solution, explication, messages, remarques, essais, fautes, exemples, autresJustes`. En plus : `si(q, reponses)` (temps sauté si faux) et `observer: true` (rien à répondre, bouton « Suite »). `saisie`, `consigne`, `verifier`, `solution` reçoivent en dernier argument `reponses`, la liste des réponses **justes** des temps précédents.
- Règle : un temps réussi se fige et reste affiché, le suivant apparaît dessous. Temps raté après ses essais : la bonne réponse est donnée, `echec: 'continuer'` (défaut) ou `'clore'`. Le point n'est donné que si tous les temps sont justes. `pointParTemps: true` : un point par temps. `p.valider` renvoie en plus les types `'etape'` (temps réussi, il en reste) et `'etape-ratee'` ; `MEP.creerPartie` et `mathenpoche:score` ne changent pas pour un exercice sans `temps`.
- **Tests** : dès que `exo.temps` existe, `logique.js` appelle `controler(exo, tirages)` de `tests/paquets/deroulement.logique.js` (renvoie le texte du compte rendu, lève une erreur sinon) et `navigateur.mjs` appelle `partie(contexte)` de `deroulement.partie.mjs` (contexte : `exo, propre, nom, format, graine, captures, toutes, ecrire, lireChamp, repondreParDefaut, repondreAuDoigt, equiper`). Prévoir un temps fait aux instruments.
- **Champs qui dépendent d'un choix** : `{ type: 'champs', selon: { champ: 'nb', valeurs: { un: ['x1'], deux: ['x1', 'x2'] } }, … }` ; `champ('zone:selon')` rend la zone à placer, changer de choix vide les champs cachés, qui valent `''` dans la réponse. Valider sans choix : `'vide'`.
- **Forme au choix** : `{ type: 'deroulement:forme', nom: 'r', formes: ['decimal', 'fraction', 'puissance', 'radical'], touches }` → `{ r: '−3/5' }`, écriture en ligne du § 3 (décimal `−0,6`, puissance `10^(−3)`, radical `2√3`). La comparaison est faite par `MEP.comparerReels` (nombres-reels).
- **Listes de champs** : `{ type: 'deroulement:liste', nom: 'f', min: 1, max: 10, separateur: '×' , touches }` avec « Ajouter » et « Enlever » → `{ f: '2 ; 3 ; 7' }` ; `lignes: ['a', 'b']` : chaque élément a plusieurs champs, `'3|5 ; 9|2'`.
- Ajouts (rien n'a changé) : `avant` et `unite` sur une forme ou une durée ; listes placées dans une fraction (`demo29`) ; `egal` sur une forme, une liste ou une durée ; libellés d'un choix faits avec la frappe (`demo28`). Le `.md` du paquet fait foi.
- **Remarque gratuite un nombre limité de fois** : `exo.gratuites: { non_simplifie: 1 }` ; au-delà, le code devient une erreur (texte de `messages`).
- **Mot** : `{ type: 'deroulement:mot', nom }` pavé de lettres accentuées ; `MEP.comparerMot(r, ['médiane', 'médianes'])` → `juste, vide, accent, faux`. **Durée, heure** : `{ type: 'deroulement:duree', nom, unites: ['h', 'min', 's'] }` → `'2 h 05 min'` ; `MEP.comparerDuree(r, secondes, options)` → `juste, vide, ecriture, soixante, faux`.

```js
temps: q => [
  { consigne: 'PGCD de ' + q.a + ' et ' + q.b + ' : {reponse}', saisie: { type: 'champs' }, essais: 2,
    verifier: (q, r) => …, solution: q => String(q.d), explication: q => '…' },   // consigne et saisie : valeur ou fonction
  { si: () => q.d > 1, consigne: …, saisie: … } ]
```

**Besoins** (185 exercices) : question-par-etapes (25) ; nombre-forme-au-choix (25) ; forme de réponse au choix (24) ; nombre ou fraction (13) ; champs-selon-choix (12) ; saisie d’un mot (12) ; champs-dependants (11) ; question en étapes (10) ; étapes successives (10) ; étapes dans une même question (9) ; saisie-fraction (7) ; champ-decimal-ou-fraction (7) ; decimal-ou-fraction (6) ; question-en-deux-temps (5) ; durée ou heure (5) ; remarque à nombre limité (5) ; etapes-enchainees (5) ; nombre de facteurs variable (4) ; question-en-etapes (3) ; Champs qui dépendent d’un choix (2) ; lignes-ajoutables (2) ; Résultat décimal ou fraction au choix (1).

## 6. formules

**Fichiers** : `formules.js` (une ébauche existe déjà : même interface, à remplacer tôt), `formules.css` ; `guide-composants/formules.md`, démonstrations 30 à 39, `tests/paquets/`.
**Dépend de** : `syntaxe` (jetons et arbre), `figures`.

- `MEP.formule(texte, champ)` → `<span class="formule">` : écriture en ligne du § 3 mise en forme ; `{num}` devient `champ('num')`, y compris au numérateur, en exposant ou sous la racine (44 px au doigt). Texte libre entre guillemets droits. Lecture par un lecteur d'écran : `MEP.direFormule(texte)`.
- `MEP.montrerFormule(texte, place, jetons)` : pour l'option `montrer` d'un champ (`montrer: (t, p, j) => MEP.montrerFormule(t, p, j)`). Écriture **incomplète** admise ; un `.jeton` par élément de `jetons` (sans lui : par caractère), dans l'ordre de la frappe, même vide à l'œil (`^(`), et le `.curseur` au rang `place` : `champs.js` compte les `.jeton` pour placer le curseur au doigt.
- `MEP.formuleSvg(texte, { x, y, taille, ancre: 'debut|milieu|fin' })` → `<g>` avec sa boîte (`largeur`, `hauteur`, sans mesure à l'écran) ; sert aussi aux flèches de vecteur dans une figure.
- `MEP.systeme([ligne, …], champ)` accolade et signes = alignés ; `MEP.lignesFormules([['A', '3x+2'], ['', '…']], champ)` égalités alignées, avec une indication facultative par ligne ; `MEP.vecteur('AB')` ; `MEP.puissance(base, exposant)`, base et exposant : textes ou nœuds ; `MEP.racine(contenu)`. `MEP.fraction` et `MEP.chapeau` (moteur) ne changent pas.

```js
consigne: (q, champ) => ['Complète : ', MEP.formule('(x+1)/{den} = √(x²+1) + 10^(−3)', champ)]
```

**Besoins** (228 exercices) : ecriture-radicaux-puissances (54) ; puissances (53) ; Vecteur : écriture et saisie (52) ; formule-affichee (42) ; Vecteur : flèche imprimée dans une figure (39) ; fractions empilées (11) ; racine-carree (6) ; exposant-a-saisir (2) ; affichage de racine carrée (1).

## 7. expressions

**Fichiers** : `expressions.js` ; `guide-composants/expressions.md`, démonstrations 40 à 49, `tests/paquets/`.
**Dépend de** : `syntaxe`, `formules`, `nombres`, `champs`.

- `{ type: 'expressions', lettres: ['x'], touches, max, champs }` : un `champs` avec pavé tout prêt (chiffres, lettres, `+ − × ( ) ²` ; `avec: ['/', '^', '[', '=', '÷', '’']` en ajoute), curseur et formule mise en forme pendant la frappe. Réponse : l'écriture en ligne.
- `MEP.polynome(texte ou arbre)` : polynôme exact à plusieurs lettres (coefficients `MEP.quotient`), `plus moins fois egale degre terme texte` ; `null` si ce n'en est pas un. Fractions littérales : `MEP.fractionLitterale`.
- `MEP.comparerExpressions(reponse, attendue, { forme })` → `{ code, place }`. `forme` : `libre`, `reduite`, `developpee`, `factorisee`, `calcul` (calcul non effectué : mêmes nombres, ordre de + et × libre), `identique`. Codes : `juste vide ecriture parenthese signes lettres non_reduite non_developpee non_factorisee effectue faux`.
- `MEP.comparerEgalites(reponse, attendue, { mode: 'membres' | 'equivalente' })` : égalités, équations, inégalités et encadrements ; codes en plus : `relation` (pas de signe =), `sens`.
- `MEP.comparerNoms(reponse, attendu, genre)`, genre `longueur` (AB = BA), `droite`, `segment`, `triangle`, `polygone` (tour dans les deux sens), `angle` ; codes en plus : `lettres`, `double`. `MEP.memeProduitDeLongueurs` pour AB² = AC² + BC².

```js
saisie: { type: 'expressions', lettres: ['x'] },
verifier: (q, r) => MEP.comparerExpressions(r, q.dev, { forme: 'reduite' }).code   // 2x+6 ou 6+2x : juste ; 2(x+3) : non_developpee
```

**Besoins** (216 exercices) : expression-litterale (86) ; expression littérale (56) ; expression numérique (23) ; saisie-litterale (15) ; noms-geometriques (9) ; égalité ou équation littérale (8) ; relatif entre parenthèses (7) ; fractions littérales (7) ; expression-numerique (6) ; expression numérique en ligne (6) ; operation-ecrite (6) ; egalite-redigee (5) ; inégalités et encadrements (5) ; egalite-de-longueurs (4).

## 8. nombres-reels

**Fichiers** : `nombres-reels.js`, `nombres-reels-comparer.js` (chargé par le premier), `nombres-reels.css` (`nombres.js` n'est pas modifié) ; `guide-composants/nombres-reels.md`, démonstrations 50 à 59, `tests/paquets/`.
**Dépend de** : `syntaxe`, `nombres`. Saisie : `champs` avec les touches `√`, `π`, `/`, `^(` et `montrer: (t, p, j) => MEP.montrerFormule(t, p, j)`.

- `MEP.reel(texte ou arbre, { lettres: { x: '3' } })` : valeur d'un calcul sans lettre libre (`√ π sin cos tan acos asin atan` en degrés, puissances). `.arrondi(rang) .tronque(rang)` → `MEP.decimal`, sûrs (encadrement en grands entiers, précision augmentée au besoin) ; `.compare(autre)` ; `.exact()` → fraction, ou `null` ; `.erreur` : `''`, `zero` (division), `racine` (d'un négatif), `domaine`. Rang : 0 unité, 1 dixième, −1 dizaine, comme `arrondi` de `nombres.js`.
- `MEP.arrondiReel('25×sin(34)', 1)` raccourci ; `MEP.loinDuMilieu(calcul, rang)` pour écarter un tirage ambigu.
- `MEP.comparerReels(reponse, attendu, { forme, rang, tolerance })` → code. `forme` : `exacte` (k×π, a√b, a+b√c, fraction, puissance), `simplifiee`, `arrondie` (avec `rang`), `scientifique`, `libre`. Codes : `juste vide ecriture zeros valeur_exacte approche non_simplifie tronque rang signe denominateur mantisse faux` (`valeur_exacte` : on attendait la valeur exacte ; `approche` : on attendait l'arrondi).
- `MEP.lireRelatif(texte, { plus: true, parentheses: true })` → `{ code, valeur }` ; `MEP.lireFraction(texte)` ; `MEP.lireListe(texte)` (séparateur `;`) et `MEP.comparerListe(r, attendus, { ordre, tolerance })` : `juste vide ecriture double manque trop ordre faux`.
- `MEP.scientifique(n)` → `{ mantisse, exposant, texte }` ; `MEP.simplifierRacine(n)` → `{ a, b }` ; `MEP.exposantABoutons` (4N3s6ex4).
- Ajouts (rien n'a changé dans ce qui précède) : formes `tronquee`, `puissance` ; codes `incomplet pi_oublie arrondi exposant forme denominateur_nul` ; options `confusions`, `decimales`, `renommer` ; `MEP.comparerNombreRelatif`, `MEP.comparerFractions`, `MEP.touchesReel`. Le `.md` du paquet fait foi.

```js
verifier: (q, r) => MEP.comparerReels(r, '√(' + q.a + '²+' + q.b + '²)', { forme: 'arrondie', rang: 1 })
```

**Besoins** (286 exercices) : arrondi-d-un-reel (38) ; Nombres relatifs à la saisie (34) ; fraction relative (33) ; arrondi-reel (31) ; nombres-relatifs (31) ; nombre relatif (28) ; saisie-radicaux (19) ; racine-et-cosinus (14) ; valeur-exacte-avec-pi (14) ; reponse-avec-pi (14) ; écriture a × 10ⁿ (13) ; Racines carrées (11) ; valeur-exacte-pi (7) ; pi-exact-et-approche (7) ; liste-nombres (5) ; fraction-relative (5) ; liste-de-nombres (4) ; ecriture-scientifique (3) ; radicaux (2) ; exposant à boutons (1) ; liste de valeurs (1).

## 9. calculatrice-scientifique

**Fichiers** : `calculatrice-scientifique.js`, `brouillon.js`, un `.css` pour chacun ; `guide-composants/calculatrice-scientifique.md`, démonstrations 60 à 69, `tests/paquets/`.
**Dépend de** : `syntaxe`, `nombres-reels` (tout le calcul passe par `MEP.reel`), `formules`, `champs`.

- `outils: ['calculatrice-scientifique']` : `MEP.outils['calculatrice-scientifique']` = `{ titre, creer(zone, exo, q) }`, `creer` renvoie la fonction clavier. Réglages de l'exercice : `calculatrice: { sans: ['÷'], avec: ['π', '²'] }`.
- `MEP.calculerScientifique(texte, dernier)` → `{ texte, exact, erreur }` : 10 chiffres au plus, erreurs en phrases.
- `outils: ['brouillon']` : lignes de calcul libres avec fractions, jamais notées ; `lettres: ['x']` pris dans `exo.brouillon`. `outils: ['calculatrice']` reste celle de la 6e.

```js
outils: ['calculatrice-scientifique', 'brouillon'], brouillon: { lettres: ['x'] }
```

**Besoins** (201 exercices) : calculatrice-scientifique (161) ; calculatrice avec relatifs et puissances (16) ; Calculatrice scientifique (13) ; brouillon-de-calcul (4) ; brouillon avec fractions (4) ; brouillon-calcul (3) ; brouillon libre (2) ; calculatrice-pi (1).

## 10. repere

**Fichiers** : `repere.js`, `repere.css`, gestes et cas ; `guide-composants/repere.md`, démonstrations 70 à 79, `tests/paquets/`.
**Dépend de** : `surface`, `figures`, `formules`.

- Description commune : `{ x: { min: -5, max: 5, pas: 1, ecrire: 1 | [0, 1], unite, nom }, y: {…}, quadrillage: true, objets: [...] }`. Objets : `['point', x, y, nom]`, `['droite', a, b, nom]` (y = ax + b), `['verticale', x]`, `['courbe', f ou points, nom]`, `['vecteur', x1, y1, x2, y2, nom]`, `['pointilles', x, y]`, `['demi-plan', a, b, 'dessus']`. Dessin seul : `MEP.dessinerRepere(zone, description)` → `{ svg, ecran(x, y) }`.
- Saisies, `{ type, repere: description, … }`, élément à placer : `champ('repere')` (option `nom`) :

| Type | Options | Réponse |
|---|---|---|
| `repere:points` | `points: ['A', 'B']`, `mobiles`, `finesse: .5` | `{ A: '-2.5;3' }` |
| `repere:droite` | `par: 'points'` ou `'reglage'` | `{ droite: '2;-1' }` (a ; b) |
| `repere:lecture` | `courbe`, `lire: 'x'` ou `'y'` : point qui glisse, droites de lecture | `{ lecture: '1.5' }` |
| `repere:courbe` | `points` : abscisses à déplacer, courbe lisse redessinée | `{ courbe: '-2;1 0;3 4;-1' }` |
| `repere:regions` | `droites` : régions à toucher | `{ regions: '1 3' }` |
| `repere:vecteur` | `origine` imposée ou libre | `{ vecteur: '0;0 3;2' }` |

- `MEP.fautesPoints(r, attendus)` → `juste vide incomplet inverse (abscisse et ordonnée) signe faux`.

```js
saisie: { type: 'repere:points', points: ['A'], repere: { x: { min: -5, max: 5 }, y: { min: -4, max: 4 } } },
figure: (q, zone, champ) => { zone.append(champ('repere')); }
```

**Besoins** (87 exercices) : repere-centre (41) ; courbe-lecture (28) ; Repère du plan à quatre quadrants (16) ; repère centré (9) ; point-repere-fin (7) ; Repère : points et vecteur mobiles (6) ; repere-du-plan (3) ; droite-reglable (2) ; courbe-a-construire (1) ; regions-du-plan (1) ; repère complet (1).

## 11. fonctions-et-donnees

**Fichiers** : `fonctions-et-donnees.js`, `fonctions-et-donnees.css`, gestes et cas ; `guide-composants/fonctions-et-donnees.md`, démonstrations 80 à 89, `tests/paquets/`.
**Dépend de** : `champs`, `tableaux`, `graphiques`, `formules`, `repere` (axes d'un histogramme : dessin à soi, sans saisie).

- `MEP.tableauSignes({ x: ['−∞', '−2', '3', '+∞'], lignes: [{ nom: 'f(x)', signes: ['+', '−', '+'], bornes: ['0', '0'] }] }, champ)` et `MEP.tableauVariations({ x: […], nom: 'f(x)', images: […], sens: ['monte', 'descend'] }, champ)` : dessin ; une case peut être `{nom}`.
- À remplir : `{ type: 'fonctions-et-donnees:signes' | 'fonctions-et-donnees:variations', colonnes: 3 | 'libre' }` → `{ x0: '−2', s0: '+', v0: 'monte', i0: '5' … }`. `{ type: 'fonctions-et-donnees:colonnes', lignes, min, max }` : tableau à colonnes ajoutables → `{ colonnes: '0|10|4 ; 10|20|7' }`.
- `MEP.arbreProbabilites({ nom, branches: [{ p: '1/3' ou '{p1}', nom, branches }] }, champ)` ; `MEP.histogramme({ classes, unite })` et sa saisie `fonctions-et-donnees:histogramme` → `{ h0: '4' }` ; `MEP.schemaOperateurs(['x', '× 3', '{a}', '+ 5', '{b}'], champ, { retour: true })`.

```js
saisie: { type: 'fonctions-et-donnees:variations', colonnes: 'libre' }, figure: (q, z, champ) => { z.append(champ('variations')); }
```

**Besoins** (30 exercices) : tableau-variations (9) ; histogramme (7) ; tableau-signes (6) ; schema-operateurs (5) ; arbre-probabilites (2) ; schéma de programme de calcul (2) ; tableau-colonnes-variables (1).

## 12. figure-dynamique

**Fichiers** : `figure-dynamique.js`, `figure-dynamique.css`, gestes et cas ; `guide-composants/figure-dynamique.md`, démonstrations 90 à 99, `tests/paquets/`.
**Dépend de** : `surface`, `figures`, `instruments` (pour `MEP.geo` seulement, déclaré dans `requiert`), `repere` (graphique lié), `formules`.

- `MEP.creerFigure(zone, description)` ou saisie `{ type: 'figure-dynamique', nom: 'figure', … }`. Objets, dans l'ordre de dépendance : `{ A: ['point', 100, 200], M: ['sur', 's', .3], s: ['segment', 'A', 'B'], d: ['droite', 'A', 'B'], p: ['parallele', 'd', 'C'], q: ['perpendiculaire', 'd', 'C'], I: ['milieu', 'A', 'B'], K: ['intersection', 'd', 'p'], c: ['cercle', 'O', 'A'], H: ['projete', 'M', 'd'], S: ['symetrique', 'M', 'O' ou 'd'], R: ['image', 'M', 'rotation', 'O', 60] }`. `mobiles: ['A', 'M']`, `mesures: [{ nom: 'AM', valeur: g => g.distance('A', 'M'), unite: 'cm' }]`.
- Réponse : `{ figure: 'A:100;200 M:0.3' }` ; `MEP.figureDe(description, reponse)` recalcule tout, avec `distance angle aligne parallele perpendiculaire egal` et leurs tolérances (celles de `MEP.geo.TOL`).
- **Relevés** : `releves: { min: 4, colonnes: ['AM', 'aire'], graphique }` → `{ releves: '12|36 ; 15|45' }` ; doublon refusé à l'écran. **Grandeur réglable** : `{ type: 'figure-dynamique:reglage', grandeurs: { r: { min, max, pas, initial, unite } }, dessin: (valeurs, g) => … }` → `{ r: '5' }`.
- **Construire** : `{ type: 'figure-dynamique:outils', outils: ['parallele', 'milieu', 'cercle', 'intersection', 'nommer'], depart: description }` → `{ figure: 'p=parallele(d,C) …' }` ; `MEP.verifierConstruction(depart, reponse, g => condition)` déplace les points libres et exige la condition dans toutes les positions : `juste vide deforme faux` (`deforme` : vrai au départ seulement).

```js
saisie: { type: 'figure-dynamique', mobiles: ['M'], objets: { A: ['point', 90, 300], B: ['point', 600, 300], s: ['segment', 'A', 'B'], M: ['sur', 's', .2] } },
verifier: (q, r) => MEP.figureDe(q.fig, r.figure).estMilieu('M', 'A', 'B') ? 'juste' : 'faux'
```

**Besoins** (82 exercices) : figure-dynamique (46) ; construction-geometrique-par-outils (12) ; Figure dynamique générale (11) ; grandeur-reglable-et-releves (6) ; Figure dynamique : outils de construction (5) ; releve-de-mesures (4) ; figure dynamique (2) ; mesures réglables (2) ; construction-dynamique (1) ; figure-dynamique-mesures (1).

## 13. solides

**Fichiers** : `solides.js`, `patrons.js`, `solides.css`, gestes et cas (`6G7solides.js` et `6G7patrons.js` ne sont pas modifiés) ; `guide-composants/solides.md`, démonstrations 100 à 109, `tests/paquets/`.
**Dépend de** : `surface`, `figures`, `formules`, `zones` (toucher un sommet, une face).

- `MEP.solide(genre, dimensions)`, genres `pave prisme pyramide tetraedre cylindre cone tronc sphere demi-boule assemblage` → `{ sommets, faces, aretes, noms, volume, aire }`. `MEP.dessinerSolide(svg, solide, { vue: [30, 20], section: { plan }, cotes, transparent })` : arêtes cachées calculées et en pointillés.
- `{ type: 'solides:tourner', solide, vue, choisir: 'sommets' | 'aretes' | 'faces' }` : doigt, clavier et boutons → `{ solide: 'A C G' }` (éléments choisis) ou `'vu'`. `{ type: 'solides:globe' }` → `{ globe: '-20;55' }` (latitude ; longitude).
- `MEP.dessinerPatron(svg, solide, options)` ; `{ type: 'solides:patron', reglages: ['rayon', 'longueur'] }` → `{ rayon: '3', longueur: '18.8' }`. `{ type: 'solides:perspective', colonnes, lignes }` : traits pleins ou pointillés sur quadrillage → `{ traits: 'p:1;2_3;4 c:3;4_5;4' }` (plein, caché).
- `MEP.animer(zone, { duree, image: t => …, titre })` : lancer, pause, revoir, curseur ; mouvement réduit : état final. `MEP.depliage` et `MEP.remplissage` s'en servent.

```js
figure: (q, zone) => { const svg = MEP.svg('svg', { viewBox: '0 0 400 300' }); MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: 3, hauteur: 5 }), { cotes: true }); zone.append(svg); }
```

**Besoins** (117 exercices) : solides-perspective (24) ; solides-ronds-en-perspective (22) ; solides-ronds (22) ; solide-tournant (15) ; solide-3d-a-tourner (13) ; cylindre-perspective (9) ; patrons-pyramide-et-cone (7) ; patron-pyramide-cone (7) ; solide-a-tourner (6) ; animation-mathematique (3) ; animation-de-figure (3) ; globe-terrestre (2) ; patron-reglable (2) ; perspective-a-tracer (2) ; depliage-anime (1).

## 14. zones

**Fichiers** : `zones.js`, `zones.css`, gestes et cas ; `guide-composants/zones.md`, démonstrations 110 à 119, `tests/paquets/`.
**Dépend de** : `surface`, `figures`, `formules`, `syntaxe`.

- `{ type: 'zones', nom: 'zones', zones: [{ id: 'AB', forme: ['segment', a, b] | ['point', p] | ['polygone', points] | ['angle', a, sommet, b] | ['chemin', d], etiquette: 'côté AB' }], nombre: 1 | n | 'libre', fond: svg => … }` → `{ zones: 'AB CD' }` (ordre des zones, pas celui des appuis). Étiquette obligatoire (clavier, lecteur d'écran) ; choix marqué par un trait épais et une coche.
- `{ type: 'zones:expression', texte: '3x+2(x−1)', toucher: 'termes' | 'facteurs' | 'signes' | 'nombres', nombre }` → `{ zones: '0 2' }` (rangs de gauche à droite). `{ type: 'zones:barrer', produit: '(4×15)/(9×8)' }` → `{ zones: 'n0 d1' }` ; `{ type: 'zones:liste', valeurs }` : liste à barrer, jamais notée.
- `{ type: 'zones:regions', droites, cercles }` : régions calculées, à griser avec des hachures → `{ regions: 'r2 r5' }`. `{ type: 'zones:echelle', min: -20, max: 21, pas: 1, habit: 'thermometre' | 'etages' }` → `{ niveau: '-7' }`.
- `MEP.comparerZones(r, attendues)` → `juste vide manque trop faux`.

```js
saisie: { type: 'zones', nombre: 1, zones: [{ id: 'BC', forme: ['segment', [100, 300], [400, 300]], etiquette: 'côté BC' }] }
```

**Besoins** (53 exercices) : zones-a-toucher (16) ; liste-a-barrer (7) ; toucher dans une expression (6) ; facteurs à barrer (6) ; échelle verticale (6) ; éléments de figure à toucher (5) ; toucher-un-element (4) ; designer-sur-dessin (2) ; zones-a-griser (1).

## 15. demonstration

**Fichiers** : `demonstration.js`, `demonstration.css`, gestes et cas ; `guide-composants/demonstration.md`, démonstrations 120 à 129, `tests/paquets/`.
**Dépend de** : `deroulement` (champs, étiquettes, temps), `formules`, `expressions` (noms et égalités), `nombres-reels`, `zones` (toucher l'opération).

- `MEP.redaction([['On sait que', '{h1} est le milieu de {s1}'], ['Propriété', '{p}'], ['Donc', '{c}']], champ)` : dessin des blocs. `MEP.fautesRedaction(r, solution, { echangeables: [['s1', 's2']], noms: { s1: 'segment' }, variantes })` → `{ code, fautes, nombre }`, codes `juste vide incomplet faux`.
- `MEP.proprietes` : livre de propriétés `{ id: { hypothese, conclusion } }` ; `MEP.livre(zone, ids)`. `MEP.organigramme({ boites, liens }, champ)` et `fautesRedaction` avec `branches: [['a', 'b'], ['c', 'd']]` interchangeables. `MEP.dictionnaire(zone, mots)`.
- `MEP.rapports(3, champ)` dessine les quotients (champs `n1 d1 n2 …`) ; `MEP.verifierRapports(r, { petit: 'AMN', grand: 'ABC', valeurs })` → `juste vide incomplet lettres renverse double faux`.
- `MEP.modelePythagore`, `MEP.modeleTrigo`, `MEP.modeleThales` : `(donnees, options)` → `{ temps, solution }` ou `{ dessin, saisie, solution, analyser }`.
- **Calcul ligne par ligne** : `{ type: 'demonstration:lignes', nom: 'A', depart: '3(x+2)−5', min: 1, max: 4 }` → `{ A: '3x+6−5 ; 3x+1' }` ; `MEP.verifierLignes(r, depart, { fin: 'reduite' })` → `{ code, ligne }`. `{ type: 'demonstration:priorites', calcul: '3+4×(7−2)' }` : toucher l'opération à faire, le calcul se réécrit → `{ ordre: '2 1 0' }`.

```js
verifier: (q, r) => MEP.verifierRapports(r, { petit: 'AMN', grand: 'ABC' }).code
```

- Ajouts (rien n'a changé dans ce qui précède) : `demonstration-calculs.js` et `demonstration-proprietes.js`, chargés seuls ; types `demonstration:propriete`, `demonstration:dictionnaire` ; `MEP.champsRapports`, `MEP.tempsPriorites`, `MEP.direFautes`. Les trois modèles renvoient tous `{ dessin, saisie, solution, analyser, explication, temps() }`. Le `.md` du paquet fait foi.

**Besoins** (106 exercices) : calcul-en-etapes (20) ; lignes de calcul libres (16) ; egalite-de-rapports (15) ; redaction-de-calcul-guidee (14) ; rapports-egaux (11) ; demonstration-a-completer (10) ; demonstration-en-blocs (9) ; démonstration à compléter (7) ; calcul-par-etapes (2) ; organigramme de démonstration (2) ; dictionnaire (1).

## 16. equations-et-transformations

**Fichiers** : `equations.js`, `transformations.js`, un `.css` pour chacun, gestes et cas ; `guide-composants/equations-et-transformations.md`, démonstrations 130 à 139, `tests/paquets/`.
**Dépend de** : `expressions`, `formules`, `nombres-reels`, `surface`, `figures`, `instruments` (pour `MEP.geo` et la feuille). Rotation d'un point mobile : `figure-dynamique`.

- `{ type: 'equations:pas', equation: '3x+5 = 11', operations: ['+', '−', '×', '÷'] }` : l'élève choisit l'opération et écrit la ligne suivante, historique affiché → `{ pas: '3x = 6 ; x = 2' }` ; `MEP.verifierPas(r, equation)` → `{ code, ligne }`, codes `juste vide ecriture non_equivalente sens inacheve faux`.
- `{ type: 'equations:balance', gauche, droite, masses }` → `{ balance: '2x+1|7' }` ; dessin : `MEP.dessinerBalance(svg, { gauche: '2x+1', droite: '7', etat })`. `{ type: 'equations:axe', min, max }` → `{ axe: ']-2;5]' }` ; `MEP.lireIntervalles(texte)`, `MEP.comparerIntervalles`. `{ type: 'equations:solutions', max: 2, forme }` → `{ nombre: '2', s1, s2 }` ; `MEP.comparerSolutions` → `juste vide manque double nombre faux`. Systèmes : `MEP.resoudreSysteme`, `MEP.verifierCouple` (dessin : `MEP.systeme`).
- `MEP.image(p, transformation)`, transformation : `['rotation', O, angle, 'direct' | 'indirect']`, `['translation', A, B]`, `['centrale', O]`, `['axiale', A, B]`. `{ type: 'transformations:calque', figure, centre, pas: 5 }` tourner → `{ calque: '60' }` ; `glisser: true` → `'3;-2'`. `{ type: 'transformations:vecteur', quadrillage }` représentant à tracer → `{ vecteur: '1;2 4;3' }`. `{ type: 'transformations:segments', segments: { a: 5, b: 3, c: 4 } }` et `{ type: 'transformations:compas-de-proportion' }`.
- Ajouts : codes plus précis (liste dans le guide ; `verifierPas` n'émet pas `faux`), type `equations:pesee`, `MEP.comparerTransformation`, `comparerCalque`, `comparerVecteurTrace`, `verifierCompas`.

```js
saisie: { type: 'equations:axe', min: -5, max: 5 }, solution: q => ({ axe: ']-2;5]' }), figure: (q, z, champ) => { z.append(champ('axe')); }
```

**Besoins** (84 exercices) : Rotation : centre, angle et sens (28) ; systeme-equations (14) ; résolution d'équation pas à pas (9) ; solutions-equation (6) ; solutions-sur-un-axe (6) ; Faire tourner une figure autour d’un point (5) ; Vecteur : représentant à tracer (5) ; calque à tourner (4) ; balance (4) ; resolution-pas-a-pas (3) ; balance à deux plateaux (3) ; intervalles (2) ; compas-de-proportion (1) ; balance-a-deux-plateaux (1) ; compas-de-galilee (1) ; segments rigides (1).
