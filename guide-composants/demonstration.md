ÉTAT : PRÊT ET RELU

# demonstration

Démonstration en blocs, livre de propriétés, organigramme, quotients égaux, rédaction guidée, calcul ligne par ligne, priorités, dictionnaire. L’interface de REPARTITION.md est respectée ; le reste est ajouté.

| Je veux | J’écris | Modèle |
|---|---|---|
| des blocs « On sait que / Propriété / Donc » | MEP.redaction, MEP.fautesRedaction | demo120, demo122 |
| choisir une propriété dans un livre | { type: 'demonstration:propriete' } | demo120 |
| un organigramme à étiquettes | MEP.organigramme | demo123 |
| des quotients égaux | MEP.rapports, MEP.verifierRapports | demo121 |
| une rédaction toute prête (Pythagore, cosinus, Thalès) | MEP.modelePythagore, modeleTrigo, modeleThales | demo127 (en une fois), demo128 (ligne après ligne) |
| un calcul ligne par ligne | { type: 'demonstration:lignes' } | demo124 |
| un modèle à cases, □² + 2×□×□ + □² | MEP.formule et MEP.fautesRedaction | § 4 |
| toucher l’opération à faire en premier | { type: 'demonstration:priorites' }, MEP.tempsPriorites | demo125, demo126 |
| un dictionnaire | { type: 'demonstration:dictionnaire' } | demo129 |

**Quand charger** : cite toujours modules: ['demonstration'] (et 'etiquettes' si tu en as) ; champs, expressions, nombres-reels et le style suivent seuls. Appelle MEP.… dans les fonctions, jamais au premier niveau. Essais des calculs, à lire pour un doute : node tests/paquets/demonstration.js. Les gestes de test sont fournis.

**Toujours écrire fautes** à côté de verifier : les vérifications renvoient les places fausses, qui sont alors entourées de tirets.

## 1. Démonstration en blocs

```js
const juger = (q, r) => MEP.fautesRedaction(r, exo.solution(q), { noms: { s1: 'segment', d1: 'droite', d2: 'droite' }, echangeables: [['d1', 'd2']] });

modules: ['demonstration', 'etiquettes'],
consigne: (q, champ) => ['Complète :', MEP.redaction([
  { etape: 'Étape 1' },
  ['On sait que', 'I est le {m1} de [ {s1} ].'],                    // {place} : champ, cible ou livre
  ['Propriété', '{p}'],
  ['Donc', [['( {d1} ) // ( {d2} )'], ['BC = ', champ('n'), ' cm']]]   // une liste de listes : une ligne chacune
], champ)],
saisie: [{ type: 'etiquettes', etiquettes: MOTS, cibles: { m1: { classe: 'petite' } } }, { type: 'demonstration:propriete', nom: 'p', proprietes: IDS }, { type: 'champs', … }],
verifier: (q, r) => juger(q, r).code,   fautes: (q, r) => juger(q, r).fautes,
messages: { faux: (q, r) => MEP.direFautes(juger(q, r).nombre) },      // « Deux erreurs ! »
remarques: { vide: '…', incomplet: '…', ecriture: '…' },
```

- MEP.redaction(blocs, champ, { fleches: false, etroit: true }) : sans flèche ; titre au-dessus du texte. Une cible d’étiquette occupe toute la largeur du bloc (longue phrase), sauf classe: 'petite'. Une réserve par bloc : plusieurs saisies 'etiquettes'.
- **MEP.fautesRedaction(r, solution, options)** → { code, fautes, nombre, vides, detail }. Codes : juste vide incomplet faux, et ecriture (nombre ou expression mal écrits : 3+, 2,50 ; seules ces places sont dans fautes) : mets toujours ecriture dans remarques si tu utilises nombres, expressions ou comparer. detail donne le code de chaque place fausse (accent, crochets, lettres…).

| Option | Effet |
|---|---|
| noms: { s1: 'segment' } | genres de MEP.comparerNoms : BA vaut AB |
| variantes: { m: ['médianes'] } | autres mots acceptés |
| expressions: { e: 'reduite' }, nombres: { n: true } | comparées par MEP.comparerExpressions (ou comparerEgalites), MEP.comparerReels (options permises) |
| comparer: { x: (valeur, attendu, r) => … } | ta comparaison : code, ou vrai / faux |
| echangeables: [['s1', 's2']] | réponses qui s’échangent ; [[['p1', 's1'], ['p2', 's2']]] : par groupes entiers |
| branches: [['a', 'b'], ['c', 'd']] | deux branches d’organigramme échangeables |
| facultatifs: ['z'] | peut rester vide |

À la correction, le moteur montre la solution, dans son ordre : une place juste mais écrite autrement (BA pour AB, places échangées) y paraît remplacée. Dis-le dans explication si l’ordre est libre.

solution peut être une **liste** de solutions complètes (phrases qui dépendent l’une de l’autre) : la plus proche de la réponse est retenue. '' : la place doit rester vide. Mets les autres réponses justes dans autresJustes, sinon le test croit à une erreur.

## 2. Livre de propriétés

```js
saisie: { type: 'demonstration:propriete', nom: 'p', proprietes: MEP.famillesProprietes['Losange'].concat('para-diagonales') }   // -> { p: 'est-los-quatre-cotes' }
saisie: { type: 'demonstration:propriete', champs: { p1: { etiquette: 'Propriété de l’étape 1' }, p2: {} }, proprietes: IDS }       // un livre, deux places
MEP.livre(zone, IDS, { ferme: true })                          // à consulter (aide, figure), replié
MEP.ajouterProprietes('Ma famille', [['id', 'hypothèse sans « si »', 'conclusion sans « alors »']])
```

MEP.famillesProprietes est rempli au chargement : utilise-le dans une fonction (saisie: q => …). Familles et identifiants : demonstration-proprietes.js. MEP.direPropriete(id) donne la phrase. Titre et invite : options titre, invite.

## 3. Organigramme

```js
MEP.organigramme({
  boites: { a: { rang: 1, colonne: 1, genre: 'donnee', contenu: '{a}' }, b: { rang: 1, colonne: 2, genre: 'donnee', contenu: '{b}' },
            c: { rang: 2, colonne: 1, largeur: 2, genre: 'conclusion', contenu: 'ABCD est un {c}.' } },
  liens: [['a', 'c'], ['b', 'c']]
}, champ)
```

genre : donnee, propriete, conclusion (titre et bord différents) ; titre remplace le titre. Trois colonnes au plus avec de longues étiquettes, et large: true. Vérification : fautesRedaction, avec echangeables ou branches.

## 4. Calcul ligne par ligne

```js
const juger = (q, r) => MEP.verifierLignes(r, q.depart, { fin: 'reduite', pieges: { oubli: q.piege } });
saisie: q => ({ type: 'demonstration:lignes', nom: 'A', depart: q.depart, min: 1, max: 4, lettres: ['x'], avec: ['/'], indications: ['Développe.', 'Réduis.'] }),
verifier: (q, r) => juger(q, r).code,   fautes: (q, r) => juger(q, r).fautes,
solution: q => ({ A: '3x+6−5 ; 3x+1' }),
messages: { faux: (q, r) => 'La ligne ' + juger(q, r).ligne + ' est fausse !', non_reduite: '…', trop_tot: 'Écris d’abord l’étape !' },
```

- min = max : nombre de lignes fixé, sans boutons. lettres, avec, sans, touches : pavé d’expressions.md. longueur : touches par ligne (28). depart: '' : ligne de départ non montrée. Une équation (depart: '3x+2=8', avec: ['=', '/']) se passe de « A = ».
- Chaque ligne est jugée seule : ✓ ou ✗ après un essai manqué, les lignes justes restent. À la correction, celles de l’élève restent et une rédaction juste s’affiche dessous.
- **Options de MEP.verifierLignes** : fin (forme de la dernière ligne, voir expressions.md ; pour factoriser, ajoute finale: '(x+3)²') ; min : lignes **différentes** exigées, le départ recopié ne compte pas (recopie: true : il compte, utile si le départ n’est pas montré) ; etapes: [{ forme: 'termes', attendue: '3x+6−5', facultative: true }, { forme: 'reduite' }], lignes attendues dans l’ordre (une ligne en plus, égale au départ, est permise si max laisse la place) ; pieges, lettres, precis.
- Codes : juste vide incomplet ecriture parenthese signes relation lettres ; faux (inéquation : aussi sens, stricte, voir expressions.md) ; trop_tot (résultat donné sans l’étape exigée) ; etape (égale, mais pas l’étape attendue) ; les codes de forme (non_reduite…) ; tes pièges. ligne : rang de la première ligne fausse.
- Lignes non évaluées : ne juge que la dernière, MEP.lignesDe(r.A).pop().

Modèle à cases, puis résultat dans un second temps :

```js
consigne: (q, champ) => MEP.formule('(3x+5)² = {a}²+2×{b}×{c}+{d}²', champ),
saisie: { type: 'expressions', lettres: ['x'], champs: { a: {}, b: {}, c: {}, d: {} } },
solution: () => ({ a: '3x', b: '3x', c: '5', d: '5' }),
verifier: (q, r) => MEP.fautesRedaction(r, exo.solution(q), { expressions: { a: 'reduite', b: 'reduite', c: 'reduite', d: 'reduite' }, echangeables: [['a', 'd'], ['b', 'c']] }).code
```

## 5. Quotients égaux

```js
consigne: (q, champ) => ['Complète : ', MEP.rapports(3, champ, { fixes: { n1: 'AM' } })],
saisie: q => ({ type: 'champs', touches: ['A', 'B', 'C', 'M', 'N'], majuscules: true, champs: MEP.champsRapports(3, { fixes: { n1: 'AM' } }) }),   // d1 n2 d2 n3 d3
verifier: (q, r) => MEP.verifierRapports(r, { petit: 'AMN', grand: 'ABC', fixes: { n1: 'AM' } }).code,   fautes : le même, .fautes
```

- Sont justes : AB ou BA, tout ordre des quotients, tous renversés ensemble. Deux à six quotients, y compris moins que de côtés.
- valeurs: { AM: '3', AB: 'x+2' } : noms et valeurs mêlés sont permis ; remplacer: true exige les valeurs connues. rapports: [['AM', 'AB'], ['MB', 'BC']] (ou [['a', 'b'], ['a−c', 'b−d']]) à la place de petit et grand. prefixe: 'v' → vn1, vd1… (même option dans les trois fonctions). sens: 'direct' refuse les quotients renversés ; moyens: true accepte AM/AN = AB/AC (deux quotients).
- Codes : juste vide incomplet ecriture ; lettres (point étranger, AA), renverse, double, remplacer, faux.
- Produits en croix : MEP.comparerLongueurs(r, 'AM×AC=AB×AN').code.

## 6. Rédactions toutes prêtes

```js
const modele = q => MEP.modelePythagore({ triangle: 'ABC', droit: 'A', cherche: 'BC', valeurs: { AB: '3', AC: '4' }, unite: 'cm', rang: 1 });
MEP.modeleTrigo({ triangle: 'ABC', droit: 'A', angle: 'B', fonction: 'cos', cherche: 'hypotenuse', mesure: '35', valeurs: { AB: '24' }, ordre: q.ordre })
MEP.modeleTrigo({ …, cherche: 'angle', valeurs: { AB: '3', BC: '5' } })                       // cherche : angle adjacent oppose hypotenuse ; fonction : cos sin tan
MEP.modeleThales({ petit: 'AMN', grand: 'ABC', valeurs: { AM: '3', AB: '4,5', BC: '4' }, cherche: ['MN'] })

consigne: (q, champ) => ['Calcule BC.', modele(q).dessin(champ)],   saisie: q => modele(q).saisie,   solution: q => modele(q).solution,
verifier: (q, r) => modele(q).analyser(r).code,   fautes: (q, r) => modele(q).analyser(r).fautes,   explication: q => modele(q).explication,
messages: { faux: (q, r) => MEP.direFautes(modele(q).analyser(r).nombre) }, remarques: { vide: '…', incomplet: '…', ecriture: '…' }
temps: q => modele(q).temps({ essais: 2, messages: { faux: '…' } })                             // au lieu de tout cela : une ligne après l'autre
```

- Second argument : { lignes: ['lettres', 'resultat'], prefixe: 'u' }. Lignes : triangle, lettres, nombres, calcul, resultat ; pour Thalès : paralleles, rapports, nombres, calcul, resultat. prefixe : deux modèles dans une même question.
- **Ne garde pas le modèle dans q** : refais-le à partir des données (textes et nombres). ordre : alea.melange([0, 1, 2, 3]), ordre des quatre calculs proposés.
- « = » si le résultat est exact au rang voulu, « ≈ » sinon. rang : 1 (dixième) pour une longueur, 0 pour un angle.
- Thalès, ligne « calcul » : tout calcul de même valeur convient (4×3/4,5, 3×1,5), pas le résultat seul.
- analyser(r) → { code, fautes, nombre, vides, detail, ligne } ; ligne : la première ligne fausse ; precis : son code.

## 7. Priorités

```js
saisie: q => ({ type: 'demonstration:priorites', nom: 'ordre', calcul: '3+4×(7−2)' }),          // -> { ordre: '2 1 0' }, rangs des signes de gauche à droite
verifier: (q, r) => MEP.verifierPriorites(r, q.calcul).code,   fautes: (q, r) => MEP.verifierPriorites(r, q.calcul).fautes,   // fautes : OBLIGATOIRE
solution: q => ({ ordre: MEP.priorites(q.calcul).ordre }),
temps: q => MEP.tempsPriorites(q.calcul, { resultats: true }),                                  // autre forme : une opération par temps, avec son résultat
```

- Une opération permise est faite et le calcul se réécrit. Une opération interdite reste choisie : l’élève doit valider, puis reprend à cette ligne (d’où fautes). Codes : juste vide incomplet faux.
- tempsPriorites : codes vide incomplet ecriture, priorite, calcul. En cas d’échec, la bonne opération est montrée et le calcul continue.
- Toute opération permise est acceptée (2×3+4×5) ; strict: true impose l’ordre de gauche à droite dans 9+4−3. Nombres relatifs, décimaux, parenthèses et crochets ; le signe × doit être écrit, pas de barre de fraction. MEP.priorites(calcul).suivre('2 1').etats donne les lignes. Évite les quotients non décimaux au tirage.

## 8. Dictionnaire

```js
saisie: { type: 'demonstration:dictionnaire', mots: [{ mot: 'médiane', definition: 'droite qui…' }] },    // -> 'médiane' (nom, champs : comme le livre)
MEP.dictionnaire(zone, mots)                                                                              // à consulter ; mot à écrire : { type: 'deroulement:mot' }
```

## Limites

- Les définitions du dictionnaire viennent de l’exercice (dicomi0.txt est à relire).
- Une réserve d’étiquettes n’a pas de titre propre : nomme-les dans la consigne s’il y en a plusieurs.
- Le chapeau n’est pas mis sur un nom d’angle que l’élève tape.
- Au clavier, Entrée valide toujours ; Espace choisit une propriété, un mot ou une opération.
