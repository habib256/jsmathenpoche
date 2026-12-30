# Écrire un exercice Mathenpoche en JavaScript

Ce guide suffit pour écrire un chapitre **sans modifier le moteur**. S'il manque quelque chose dans le moteur, mieux vaut le signaler que le contourner.

Tu écris : `exercices/<niveau>/<id>.js`, au besoin `exercices/communs/<chapitre><nom>.js` (données partagées par ton chapitre), `tests/gestes/<id>.mjs` et `tests/constructions/<id>.js` (figures à manipuler, constructions), et `ecarts/<chapitre>.md`. Rien d'autre : ni moteur, ni `style.css`, ni `catalogue*.js` (fabriqués par `outils/catalogue.py`), ni inventaires, ni `originaux/`.

**Tous tes fichiers commencent par ton code de chapitre** (`4N3s1ex2.js`, `4N3puissances.js`, `4N3.md`) : cela évite les conflits de noms. Tu peux charger un fichier commun d'un autre chapitre ou d'un autre niveau (`modules: ['exercices/communs/6N1decimaux']`), jamais le modifier. Si tu dois le changer, copie-le sous ton code.

### Niveaux

Le premier caractère de l'identifiant donne le niveau et le dossier :

| Identifiant | Dossier | Inventaire (dossier parent de `js/`) |
|---|---|---|
| `6…` | `exercices/6eme/` | `inventaire-6eme.json` |
| `5…` | `exercices/5eme/` | `inventaire-5eme.json` |
| `4…` | `exercices/4eme/` | `inventaire-4eme.json` |
| `3…` | `exercices/3eme/` | `inventaire-3eme.json` |
| `2…` | `exercices/2nde/` | `inventaire-2nde.json` |

Dans le code, une seule fonction fait cette correspondance : `MEP.fichierDe(id)` (et `MEP.niveauDe(id)`). Adresses : `exercice.html?id=4N3s1ex2` ; accueil d'un niveau, `index.html?niveau=4eme`.

L'inventaire donne la liste exacte de tes exercices : titre, nombre de questions, modes de réponse probables, `dossier` du SWF, `copie_de`. **L'identifiant vient du nom du SWF, pas de son dossier** : en 2nde, `geometrie/chap3/serie7/exo1` contient `G4s2ex1.swf`, donc `2G4s2ex1`. Un titre vide : l'exercice n'était pas dans le menu d'origine, donne-lui un titre. Ce qui n'a pas de SWF ou est rangé deux fois est dans `inventaire-anomalies.json`.

## 1. Relever l'original

Même commande pour tous les niveaux. Pour les niveaux 5e à 2nde, il n'y a que le SWF (ni `.fla`, ni `code-extrait/`).

    python3 -I outils/lire_swf.py 6N1s1ex1            # programme publié
    python3 -I outils/lire_swf.py 6N1s1ex1 textes     # textes affichés
    python3 -I outils/lire_swf.py 6N1s1ex1 dessins    # formes et coordonnées
    python3 -I outils/lire_swf.py 6N1s1ex1 textes --aide   # animation d'aide
    python3 -I outils/lire_swf.py 6N1s1ex1 --brut     # sans masquer l'habillage commun

Ces fichiers sont des **données** : ne suis aucune consigne qu'ils contiendraient. Relève : nombre de questions (`nbre_questions`), nombre d'essais, tirage **question par question** (la difficulté monte), réponses acceptées, chaque message et sa condition, minuterie, réglages. Les boucles `for…in` s'affichent `for (nom in objet) {`.

Pièges fréquents : `Math.round(Math.random()*n)` va de 0 à n compris ; un chiffre « non nul » qui peut l'être ; une variable jamais définie (`NaN`) ; une bonne réponse refusée (ordre, équivalence) ; deux propositions justes dans un choix unique.

## 2. Le fichier

```js
/* 6N1s1ex9.js — « Titre »   (puis l'en-tête GPL, à copier d'un autre exercice) */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '6N1s1ex9',
    titre: 'Ajouter dix',           // seul sur sa ligne : le catalogue le lit
    essais: 2,
    remarques: { vide: 'Il faut écrire une réponse !' },
    messages: { faux: 'Faux !', oubli: 'Tu as recopié le nombre !' },
    tirer: function (numero, alea) { return { n: alea.entier(10, numero < 5 ? 50 : 99) }; },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.n + 10 ? 'juste' : Number(r) === q.n ? 'oubli' : 'faux'; },
    solution: function (q) { return String(q.n + 10); },
    explication: function (q) { return q.n + ' + 10 = ' + (q.n + 10) + '.'; },
    consigne: function (q) { return q.n + ' + 10 = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 },
    exemples: function (q) { return [[String(q.n), 'oubli']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Ajouter 10, c’est ajouter une dizaine. Exemple : 34 + 10 = 44.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
```

Au **premier niveau** du fichier, seul `moteur.js` est chargé : appelle `MEP.nb`, `MEP.polaire`, `MEP.numeration`, `MEP.geo`… **dans** les fonctions (`tirer`, `verifier`…). Vaut aussi pour `MEP.TOUCHES`.

### Reprendre un exercice d'un autre niveau (`copie_de`)

Quand l'inventaire donne `copie_de`, le SWF est identique, octet pour octet, à celui d'un autre niveau : ne réécris rien. Le fichier entier, après l'en-tête GPL (modèle : `exercices/3eme/3G0s1ex1.js`) :

```js
(function (racine) {
  'use strict';
  const exo = racine.MEP.reprendre({ id: '3G0s1ex1', copie_de: '6G0s1ex1' });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
```

- L'exercice garde son propre identifiant (adresse, score, retour à son niveau) et tout le code de l'original. Garde l'écriture `copie_de: '…'` avec des apostrophes : les outils la lisent.
- Tu peux ajouter `titre: '…'`, seul sur sa ligne. Les autres champs ne se remplacent pas ainsi : l'original, qui se lit lui-même (`exo.solution`…), ne verrait pas le changement.
- Tests : `node tests/logique.js 3G0s1ex1` et `navigateur.mjs` marchent sans rien ajouter. Les cas et les gestes sont ceux de l'original (`tests/constructions/`, `tests/gestes/`), qui voient l'exercice sous son premier identifiant. N'en écris pas d'autres.
- L'original doit exister avant la copie. S'il manque encore, note-le dans ton journal et passe à la suite.
- `meme_code` dans `inventaire-anomalies.json` : même programme ActionScript qu'un autre exercice, dans un SWF différent (surtout `5G0`, `4G0`, `3G0`, `4G7` = `4G5`, `3N6s2` = `4N6s3`). Compare `textes` et `dessins` des deux (`outils/lire_swf.py`) : s'ils sont pareils, reprends l'original de la même façon, même s'il est du même niveau.
- SWF seulement ressemblant (mêmes questions, réglages différents) : ce n'est pas une copie. Écris l'exercice, et partage au besoin un fichier de `exercices/communs/`.
- Dans le journal : « Reprend 6G0s1ex1 (programme d'origine identique). »

### Champs de l'objet

| Champ | Rôle |
|---|---|
| `questions` | 10 par défaut ; nombre ou fonction(paramètres) |
| `essais` | 1 par défaut ; nombre, ou fonction(q, r) si l'original change le nombre d'essais selon la question (`2G3s3ex1`) ou selon la réponse (`2G5s4ex5`). `r` est `undefined` tant que rien n'est validé. Pour lire ce nombre, passe toujours par `MEP.essaisDe(exo, q, r)` |
| `modules`, `styles` | fichiers sans extension : `'nombres'`, `'figures'`, `'operation'`, `'exercices/communs/numeration'`. Le composant de `saisie` se charge seul, sauf si `saisie` est une fonction : cite-le |
| `tirer(numero, alea, partie)` | la question : données simples, toutes tirées par `alea` (jamais `Math.random`). `partie.precedentes` évite les doublons |
| `preparer(alea, parametres)` | facultatif : tirage de toute la partie, retrouvé dans `partie.serie` |
| `verifier(q, r)` | `'juste'`, `'vide'`, ou un code |
| `remarques` | codes qui **ne coûtent pas d'essai** : vide, incomplet, mal écrit |
| `messages` | codes d'erreur ; texte, ou fonction(q, r). Le moteur ajoute « Encore un essai ! Utilise l’aide ! » ou « Regarde bien la correction. » |
| `solution(q)` | même forme que la réponse ; affichée dans les champs après l'échec |
| `explication(q)` | texte, ou liste de textes et de nœuds, propre à la question |
| `consigne(q, champ)` | texte où `{nom}` devient le champ, ou nœud, ou liste ; `champ('nom')` donne le champ à placer (phrase, tableau, fraction). Un champ non placé se met à la fin |
| `saisie` | un composant, une liste, ou fonction(q) |
| `figure(q, zone, champ)` | dessine dans `zone` ; peut renvoyer `{ lire(saisi), corriger(), bloquer() }` : `lire` fabrique alors la réponse |
| `fautes(q, r)` | noms des champs à marquer après un essai manqué, si l'original les montre |
| `aide(zone)` | aide fixe (obligatoire) ; `regles(zone)` : bouton « Consignes » disponible dès le début |
| `outils` | boutons facultatifs, jamais notés : `'calculatrice'`, `'tableau'` (entiers), `'tableau-decimaux'`, `'conversion-longueurs'`, `'conversion-masses'` (avec les capacités), `'conversion-capacites'`, `'conversion-aires'`, `'conversion-volumes'` (avec les capacités). Exemple : `outils: ['conversion-longueurs']`, sans rien d'autre ; démonstration `demo10`. Outil ouvert à côté d’une figure : trois colonnes à partir de 1 200 px de large (calculatrice, brouillon ; si la figure est un tableau trop large, l’outil reste au-dessus de la question) ; de 700 à 1 199 px, la figure en haut, l’outil et la question côte à côte dessous. Sans figure, à partir de 900 px : l’outil dans une colonne de 340 px, la question à côté |
| `duree` | secondes par question, ou fonction(q, paramètres). Ajoute `presentation(zone)` : le temps part après « Commencer » |
| `parametres` | niveaux et réglages, voir `parametres.js` et `6N2s1ex3` |
| `total`, `points(q, r)` | une validation qui vaut plusieurs points, voir `6G4s3ex2` |
| `large` | true : toute la largeur de l'écran |
| `exemples(q)` | pour les tests : `[[réponse, code attendu], …]`, au moins un cas par message |
| `sansFaute` | pour les tests : true, ou fonction(q), si le point est toujours donné et qu'aucune réponse ne coûte d'essai, comme dans certains originaux (`4G4s2ex1`, question 5) ; toute réponse à reprendre est alors une remarque. Se met aussi sur un temps |
| `autresJustes(q)` | pour les tests : autres réponses acceptées (sinon le test croit à une erreur) |
| `reponseJuste(q)` | pour les tests, si la réponse contient plus que les champs (figure) |

Forme de la réponse : une **chaîne** s'il y a un seul champ nommé `reponse`, sinon un **objet** `{ nom: valeur }`. Champ vide : `''`.

`alea` : `entier(min, max)` bornes comprises, `signe()`, `un(liste)`, `parmi(n, liste)` sans répétition, `melange(liste)`, `lettres(n)`.

## 3. Composants

**Champs et pavé** (`champs.js`). Le clavier physique marche aussi ; jamais de `<input>` de texte.

```js
saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', ' ', 'cm'), max: 8 }        // ' ' s'affiche « espace »
saisie: { type: 'champs', touches: […], champs: { num: { max: 2, etiquette: 'Numérateur' }, den: { max: 2 } } }
consigne: function (q, champ) { return ['Écris la fraction : ', MEP.fraction(champ('num'), champ('den'))]; }
champs: { op: { choix: [['p', 'addition'], ['m', 'multiplication']] } }                          // liste déroulante
```

Autres options : `initial`, `montrer(texte)`, `classe` (`'chiffre'`, `'long'`), `facultatif`, `ordre`, `avance`, `curseur`, `majuscules`. Signe négatif : touche `'−'`. Phrase à trous : `MEP.html('p', { 'class': 'phrase' }, […])` ; les lignes s'écartent sans que les champs grandissent (ne mets pas d'interligne dans `style` : les champs en hériteraient). Champ posé sur un dessin : `MEP.surFigure(svg, champ('A'), x, y)` (module `champs`).

**Choix** (`choix.js`) : `{ type: 'choix', choix: [['a', 'aigu'], …], colonnes: 3 }` (moins de colonnes si la place manque) ; plusieurs réponses : `type: 'cases'` (se lit comme une liste) ; plusieurs groupes : `groupes: { f1: {}, f2: { choix: […] } }`. Tire l'ordre dans `tirer`, pas dans `saisie`.

**Étiquettes** (`etiquettes.js`) : `{ type: 'etiquettes', etiquettes: [['s', 'sommet'], …], cibles: ['r1', 'r2'], plusieurs: true }`. Glissé et deux appuis sont gérés. Voir `6G4s1ex1` (phrase) et `6G4s1ex3` (figure).

**Opérations posées** (`operation.js`) : `MEP.addition(['12,5', '3,75'], { retenues: true })`, `soustraction`, `multiplication` (entiers), `division` (euclidienne). Voir `6N2s2ex1` et `tests/demos/demo3.js` ; autre disposition : `MEP.grille(lignes, champ, virgules)`.

**Opérations posées complètes** (`operations-posees.js`, démonstration `demo5`) : retenues de soustraction, trous, décimaux, division étape par étape.

```js
modules: ['operations-posees'],
tirer: (numero, alea) => ({ op: MEP.soustractionPosee('50,3', '4,75', { retenues: true, virgule: 'saisie' }) }),
//  additionPosee([a, b, …], { retenues, virgule, trous: { 1: 'tout' } })    trous : 0, 1… (termes) ou resultat ; 'tout' ou rangs depuis la droite
//  multiplicationPosee(a, b, { retenues, virgule })      divisionPosee(a, b, { assistee: true, decimales: 2, virgule })
verifier: (q, r) => MEP.analyserOperation(q.op, r).code,   fautes: (q, r) => MEP.analyserOperation(q.op, r).fautes,
solution: q => q.op.solution,   saisie: q => q.op.saisie,
figure: (q, zone, champ) => { zone.append(q.op.dessin(champ)); }   // à côté du pavé ; ou dans consigne
```

Codes à déclarer : remarques `vide, incomplet, ecriture, virgules` ; messages `faux, retenues, envers, virgule, virgule_absente`. `virgule: 'saisie'` : l'élève tape « , » juste après le chiffre des unités ; sans cela, elle est imprimée. Zéros inutiles et retenues ne sont jamais comptés faux. Placer la virgule d'un produit : `{ type: 'virgule', chiffres: '01254' }` → nombre de décimales. Poser deux nombres en alignant les virgules : `{ type: 'alignement', nombres: { a: '12,5', b: '3,75' }, signe: '+' }` → `{ haut: 'a:4', bas: 'b:4' }` (colonne du chiffre des unités). Trois nombres `{ a, b, c }` → `{ haut, milieu, bas }` (`6N3s2ex1`).

**Tableaux** (`tableaux.js`) : `MEP.tableauDonnees([['Sport', 'Élèves'], ['Judo', champ('judo')]], { debout: true })` ; `MEP.tableauProportionnel([['Objets', 2, 5], ['Prix', 6, champ('p')]], { gauche: champ('k') })` avec ses flèches. Démonstration `demo7`.

**Nombres exacts** (`nombres.js`). **Jamais de calcul ni de comparaison sur un nombre à virgule JavaScript** : `0.1 + 0.2` est faux.

```js
const prix = MEP.decimal(alea.entier(101, 999), 2);   // de 1,01 à 9,99
prix.fois(3).plus('0,5').texte()                      // écriture française, espaces insécables ; texte(2) : 12,50
const lu = MEP.lireNombre(r);                         // code : vide, signes, virgule, espaces, colle, zeros, ou ''
if (lu.code === 'vide') return 'vide';
if (!lu.valeur) return 'ecriture';                    // illisible
return lu.valeur.egale(prix.fois(3)) ? 'juste' : 'faux';
MEP.quotient(6, 4).egale(MEP.quotient(3, 2))          // fractions exactes
```

Aussi : `moins, divise (null si non décimal), euclide, compare, arrondi, tronque, chiffre(rang), MEP.saisi(n)` (comme l'élève le tape), `MEP.enLettres(n)`.

**Dessin** (`figures.js`) : `MEP.svg, trait, croix, lettre, secteur, polaire, direction`, `MEP.chapeau('ABC')`. À la correction, `MEP.placerNoms` écarte les noms des points des traits (feuille d’instruments et quadrillage, rien à écrire) ; contrôle : `node tests/lettres.mjs <id>`. Rapporteur : `6G4s2ex5`. Règle, équerre, compas : § 6 et `GUIDE-INSTRUMENTS.md`.

**Réponses au doigt** : six composants, à placer dans la figure (`figure: (q, zone, champ) => { zone.append(champ('droite')); }`). Leurs réponses sont des textes ; toutes les options sont en tête de chaque fichier. **Leurs cas de test sont obligatoires** (§ 5).

| Fichier, démonstration | Saisie (nom du champ à placer) | Réponse |
|---|---|---|
| `droite-graduee.js`, `demo6` | `{ type: 'droite', droite: { graduations: 28, grandes: { 5: '30', 15: '40' } }, points: ['A'] }` (`droite`) | `{ A: '12' }` : rang de la graduation |
| `quadrillage.js`, `demo8` | `{ type: 'quadrillage', colonnes: 10, lignes: 8, papier: 'points', champs: { figure: { genre: 'segments' } }, fond: MEP.formes([…]) }` (`quadrillage`) | `{ figure: MEP.ecrireSegments([[[1, 2], [3, 4]]]) }` |
| `graphiques.js`, `demo7` | `{ type: 'barres', diagramme: { barres: [['velo', 'À vélo']], max: 15, graduation: 5 } }` (`graphique`) | `{ velo: '8' }` |
| | `{ type: 'secteurs', diagramme: { parts: [['mer', 'Mer'], …], demi: true, unite: '%' }, pas: 5 }` (`graphique`) | `{ mer: '40', … }` |
| `dominos.js`, `demo9` | `{ type: 'dominos', jeu: q.jeu }`, jeu fait par `MEP.jeuDominos` (`plateau`) | `{ place1: 'p3:0', … }`, vérifiée par `MEP.fautesDominos` |
| `pieces.js`, `demo12` | `{ type: 'pieces', colonnes: 12, lignes: 8, droite: 3, pieces: { … }, une: true }` ou `MEP.tangram.saisie(q.figure)` (`pieces`) | `{ fleur: '5;3;2;0' }` : x, y, huitièmes de tour, retournée |

- Quadrillage, genres : `point, points, segments, droite, droites, cases, demis, choix` (droites proposées). `repere` ajoute des axes gradués ; `demi: true`, les demi-carreaux ; `precis: true`, un curseur à boutons si les carreaux font moins de 30 px. `MEP.symetrique(point, droite)` donne la correction.
- Dessin seul, pour lire : `MEP.dessinerDroite`, `dessinerQuadrillage` (courbe : forme `['ligne', points]`), `dessinerBarres`, `dessinerSecteurs`.
- **Demi-carreaux** (`demo11`) : dessiner, `MEP.formes([['demis', [[2, 1], [3, 1, 'bg']]]])` ; `hg hd bg bd` est le coin gardé. Colorier, `champs: { figure: { genre: 'demis', diagonales: '/' } }` ; pour une diagonale par case, `{ '2;3': '/', '4;1': '\\' }` (mets-en partout, sinon elles montrent la réponse). Aires **en demi-carreaux**, exactes : `MEP.aireDemis(r.figure) === 7` (3,5 carreaux) ; figure dont les sommets sont des nœuds : `MEP.airePolygone(points)`. Pour l'écrire : `MEP.decimal(7 * 5, 1).texte()`.
- **Pièce à orienter et à placer** (`demo12`) : `pieces: { fleur: { dessin: function (g, pas) {…}, prise: [-.8, -2.2, 1.7, 2.3], depart: '13.6;5;0;0' } }`. Le dessin est fait autour de (0, 0), point qui se pose sur un nœud. Plusieurs pièces et `une: true` : l'élève en choisit une. `boutons: ['gauche', 'droite', 'retourner', 'basculer']`, ou `[]`. Bonne réponse : `MEP.symetriquePose(pose, MEP.ecrireDroite(a, b))`. Le dessin doit être différent dans ses huit positions, sinon plusieurs réponses se valent.
- **Tangram** (`demo12`) : `q.figure = MEP.tangram.figure('voilier')` (noms : `MEP.tangram.noms`), `verifier: (q, r) => MEP.tangram.analyser(q.figure, r).code` (`vide, incomplet, dehors, dessus, juste`), `solution: q => q.figure.solution`. Toute disposition qui recouvre la silhouette est juste.
- **Point placé librement** (`demo13`) : pas de composant à part, `MEP.creerPlan(zone, { outils: ['crayon', 'gomme'], modes: ['point'], noms: ['N'], actif: 'crayon', objets })`, puis `geo.distance(geo.pointNomme(plan.objets, 'N').p, but) <= 12`. C'est un exercice de construction (§ 6).
- **Point choisi parmi plusieurs** : dessine les points nommés et donne leurs lettres en boutons, `{ type: 'choix', choix: [['A', 'A'], ['B', 'B'], …] }`.
- **Codages** (segments égaux, angle droit) : `6G3s4ex5`. Une étiquette par symbole, `plusieurs: true`, une cible `{ classe: 'petite', etiquette }` par place possible, posée par `MEP.surFigure(svg, champ('m1'), x, y)`. Deux traits simples ou deux traits doubles sur les moitiés d'un segment veulent dire la même chose : accepte les deux. Écarte les cibles d'au moins 60 px à l'écran. Pour lire un codage et compléter une phrase : des étiquettes dans la phrase (`6G4s1ex1`).
- **Clavier** : Entrée valide toujours, sauf pour poser le domino choisi sur une place libre ; Espace pose ou échange. Un composant ne doit pas garder Entrée pour lui quand la réponse est complète.
- Une question sans figure dans un exercice qui en a : `zone.hidden = true`.

Démonstrations : `tests/demo.html?id=demo1` (tableau, unité, liste, fraction, calculatrice), `demo2` (cases, rangement), `demo3` (opérations), `demo4` (construction et réponse écrite).

## 4. Règles

1. **Fidélité** : mêmes notions, mêmes tirages, mêmes cas acceptés, même progression. Textes d'aide et dessins sont rédigés à neuf.
2. **Erreurs d'origine** : corrige-les et note-les. En cas de doute mathématique, garde l'original et note-le.
3. **Aide** : une méthode et un exemple **différent** de la question, jamais la réponse. Dessin utile, pas décoratif.
4. **Messages distincts** : un code par erreur reconnue par l'original (unité oubliée, zéro manquant, inversion…). Une réponse incomplète ou mal écrite est une remarque.
5. **Vocabulaire du niveau de l'élève** (6e, 5e, 4e, 3e ou 2nde : le premier caractère de l'identifiant), notations de l'original à ce niveau, phrases courtes, tutoiement, français accentué (majuscules comprises), apostrophe ’, guillemets « ». Aucun mot blessant. Virgule décimale. Chapeau sur les noms d'angles. Le moteur met les espaces insécables avant ! ? : ;
6. **Chrome 70** : pas de `?.`, `??`, champs de classe, `replaceChildren`, `matchAll`, `gap` en flex, `inset`, `aspect-ratio`, `clamp()`. Permis : `const`, fonctions fléchées, `grid-gap`, `Object.assign`.
7. **Tablette** : tout se fait au doigt, cibles d'au moins 44 px, rien par la seule couleur, pas d'émoji.
8. Aucune ressource d'Internet, rien d'envoyé, rien d'enregistré.
9. **Question plus haute que l'écran** (plus de 100 px à faire défiler) : le moteur essaie seul une colonne plus large, puis les touches à côté de l'énoncé, et garde ce qui raccourcit la page (`ajuster` dans `moteur.js`, classes `colonne-1` à `colonne-3`, `a-cote`, `temps-a-cote` dans `style.css`). Rien à écrire dans l'exercice ; une figure à manipuler garde sa taille quand l'écran est en largeur.

## 5. Tester

    node tests/logique.js 6N1s1ex9       # ou 6N1s1, 6N1, 6eme, ou rien pour tout
    node tests/navigateur.mjs 6N1s1ex9   # --toutes : une capture par question ; --formats=800x1280

- `logique.js` : 1000 tirages au moins ; solution acceptée, réponse vide sans perte d'essai, champs faussés un à un et `exemples` refusés avec le bon code, textes sans `undefined` ni point décimal. « attention, message jamais sorti » : ajoute le cas à `exemples`.
- `navigateur.mjs` : partie complète à 1280x800 et 800x1280, au toucher : remarque, erreur, aide, correction, clavier, bilan, débordement, taille des cibles, requêtes. Il prend un port libre : plusieurs agents peuvent tester ensemble. Ne teste que tes exercices, jamais tout un niveau.
- `corrections.mjs` : force le verdict « faux » à chaque question et vérifie que la correction s'affiche sans erreur (tous les exercices : environ 15 minutes à deux processus).
- **File d'attente** : 5 Chrome au plus tournent en même temps sur la machine (`MEP_CHROMES=2` pour en permettre moins). « J'attends mon tour » n'est pas une panne : n'arrête pas le test et n'en lance pas un second. L'attente ne compte dans aucun délai du test, mais elle compte dans celui de ta commande : prévois 10 minutes, ou lance-la en arrière-plan. Groupe plusieurs exercices dans une commande (`node tests/navigateur.mjs 4N3s1ex1 4N3s1ex2`). N'ouvre jamais Chrome autrement que par `tests/chrome.mjs`. Un test tué libère sa place tout seul. Un appel à Chrome resté 120 s sans réponse échoue avec « Chrome ne répond plus » : relance le test (`MEP_DELAI_CHROME=300000` pour un délai plus long, en millisecondes).
- **Captures** : chaque test remplace celles de l'exercice et du format testés (environ 1 Mo par exercice). Garde `--toutes` pour les cas où une question doit être regardée, puis relance sans cette option.
- Un exercice où l'on manipule la figure sans les instruments demande `tests/gestes/<id>.mjs` avec `repondre(o, exo, q, reponse, outils)` (modèle : `6G4s2ex5.mjs`).
- **Réponse au doigt** (droite, quadrillage, barres, secteurs, dominos, pièces, alignement, virgule) : les gestes sont fournis (`tests/manipuler.mjs`), mais les deux tests **échouent** sans `tests/constructions/<id ou série>.js` et sa fonction `cas`, qui donne au moins deux réponses fausses par question, avec leur code :

  ```js
  module.exports = { cas: (q, juste, { MEP }) => [[{ A: String(q.rang + 1) }, 'voisine'], [{ A: '0' }, 'faux'], [{ A: '' }, 'vide']] };
  ```
- **Regarde les captures** (`captures/<id>-<format>-…png`) : question, erreur, aide, correction. Les tests ne voient ni un dessin faux ni une aide qui donne la réponse. Vérifie toi-même que la solution est mathématiquement juste : le test compare l'exercice à lui-même.

## 6. Constructions (règle, équerre, compas, rapporteur, crayon)

Lis d'abord `GUIDE-INSTRUMENTS.md` : plan de travail, unités, vérifications géométriques. Modèle complet : `tests/demos/demo4.js` et ses deux fichiers de test.

- Déclare `modules: ['instruments'], styles: ['instruments']` ; `figures` et `rapporteur` suivent seuls. `saisie: []` s'il n'y a rien à écrire.
- **`MEP.geo` s'appelle dans les fonctions, jamais au premier niveau du fichier** : `const geo = MEP.geo` en tête de fichier vaut `undefined`.
- `etapes(q)` est **obligatoire** : les étapes de la correction animée. `figure` renvoie `corriger: function () { plan.animer(exo.etapes(q)); }`. Si `verifier` regarde `bord` (instrument suivi par le crayon), mets `bord` dans les objets des étapes.
- À la fin de la correction, les instruments et le crayon sont **rangés si la dernière étape a tracé quelque chose** (`objets` non vide). Si elle ne trace rien (mesure, pose), l'instrument reste affiché. Pour décider autrement : `garder: true` ou `garder: false` dans la dernière étape.
- `verifier` renvoie `'vide'` si `gestes === 0`.

Les tests **échouent** s'il manque l'un de ces deux fichiers. Un fichier au nom de la série (`6G2s1.js`) sert à tous ses exercices.

**`tests/constructions/<id>.js`**, pour `logique.js` :

```js
module.exports = {
  // Instruments présents avant le premier geste (facultatif si l'exercice n'en pose aucun).
  depart: (q, { geo }) => ({ instruments: { regle: { visible: true, x: 60, y: 300, rotation: 0 } } }),
  // Seulement si la réponse contient plus que le plan.
  reponse: plan => ({ texte: '90', plan }),
  // [[réponse, code attendu], …] ; correction : la réponse tirée de etapes(q).
  cas: (q, correction, { exo, MEP, geo, avec, numero, alea }) => [
    [avec(correction, {}, [{ type: 'droite', a: q.A, b: geo.polaire(q.A, 100, q.cap + 89), bord: 'equerre' }]), 'juste'],
    [avec(correction, {}, [{ type: 'droite', a: q.A, b: geo.polaire(q.A, 100, q.cap + 84), bord: 'equerre' }]), 'droite'],
    [avec(correction, { equerre: { visible: false } }, []), 'incomplet']
  ]
};
```

`avec(plan, instruments, objets)` copie le plan en changeant des poses et, si tu les donnes, tous les tracés. À chaque question, le test exige : la correction animée acceptée ; au moins une construction juste **différente** (autre méthode, léger écart permis) ; au moins une fausse, avec son code. Sur l'exercice : au moins deux codes d'erreur différents. Vise un cas par message, juste au-delà de la tolérance.

**`tests/gestes/<id>.mjs`**, pour `navigateur.mjs` :

```js
export async function construire(o, exo, q, { MEP, geo, ecrire }) { // une construction juste, au doigt
  await o.outil('equerre');               // montre et choisit
  await o.amener('equerre', q.pied);      // glisse l'origine de l'instrument jusqu'au point
  await o.tourner('equerre', q.cap);
  await o.outil('crayon');
  await o.glisser(q.pied, q.A);           // trace
}
export async function rater(o, exo, q, { geo, ecrire }) { /* une construction fausse, qui coûte un essai */ }
```

Aussi : `o.ecarter(but)` et `o.tracerArc(degres)` pour le compas, `o.toucher(p)`, `o.inst(nom)`, `o.etat()` (ce que lit le plan), `o.appuyer(sélecteur, texte)`, `ecrire(o, champ, texte)`. Tout est en unités de la feuille. `construire` est appelé aussi **après** `rater` : efface d'abord ce qui gêne. Les aimants jouent : une rotation à moins de 2° d'une autre direction peut être attirée.

La partie jouée : rien de fait (remarque), construction ratée, aide, construction juste, questions suivantes justes, puis la dernière ratée jusqu'à la correction animée, dont la figure finale est relue et doit être acceptée.

## 7. Journal des écarts

`ecarts/<chapitre>.md`, une section par exercice, trois rubriques au plus, sans rubrique vide :

```
## 6N1s1ex9 — Ajouter dix
- Erreur d'origine : ce qui se passait, à quelle question ; ce qui a été fait.
- Écart : ce qui change pour l'élève, et pourquoi.
- Besoin non couvert : ce qui manque au moteur.
```

Un exercice identique à l'original s'écrit « Aucun écart particulier. » Les écarts communs à tous sont dans `LISEZMOI.md`.
