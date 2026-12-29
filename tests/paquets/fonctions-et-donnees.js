/*
 * tests/paquets/fonctions-et-donnees.js — comparaisons : node tests/paquets/fonctions-et-donnees.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const { MEP, charger } = require('../commun.js');
charger('demo82'); // charge le paquet et ce qu'il demande
const code = (r, a, o) => MEP.comparerTableau(r, a, o).code;

// Variations : écritures équivalentes, chaque sorte d'erreur, plusieurs sortes.
const V = { x0: '−5', x1: '1/2', x2: '5', v0: 'monte', v1: 'descend', i0: '−2', i1: '3,5', i2: '0' }, v = o => Object.assign({}, V, o);
[[{}, 'juste'], [{ x1: '0,5' }, 'juste'], [{ x1: '2/4' }, 'juste'], [{ i1: '3,50' }, 'juste'], [{ i1: '7/2' }, 'juste'], [{ x0: '-5' }, 'juste'], [{ x2: '+5' }, 'juste'], [{ i0: '−0,2' }, 'images'], [{ i2: '−0' }, 'juste'],
  [{ v0: 'constante' }, 'sens'], [{ x0: '5' }, 'abscisses'], [{ i1: '3,6' }, 'images'], [{ v0: 'descend', i1: '4' }, 'faux'], [{ x0: '−4', i1: '4' }, 'faux'],
  [{ x0: '' }, 'incomplet'], [{ v1: '' }, 'incomplet'], [{ x0: '5−' }, 'ecriture'], [{ i1: '3,' }, 'ecriture'], [{ i1: ',5' }, 'ecriture'], [{ i1: '3,,5' }, 'ecriture'], [{ i1: '1/0' }, 'ecriture'], [{ i1: '(3,5' }, 'ecriture'], [{ i0: '−−2' }, 'ecriture'], [{ x0: '∞' }, 'abscisses']]
  .forEach(c => assert.strictEqual(code(v(c[0]), V), c[1], JSON.stringify(c)));
assert.strictEqual(code(Object.keys(V).reduce((o, n) => Object.assign(o, { [n]: '' }), {}), V), 'vide');
assert.deepStrictEqual(MEP.comparerTableau(v({ v0: 'descend', i1: '4' }), V).fautes.sort(), ['i1', 'v0']);
// Parenthèses : bien placées, elles sont comprises ; sinon, la remarque « ecriture ».
[['−(7/2)', '−7/2'], ['−(3,5)', '−7/2'], ['((−7)/2)', '−7/2'], ['(−7)/(2)', '−7/2'], ['7/(−2)', '−7/2'], ['−350 %', '−7/2'], ['(1/2)/3', '1/6']].forEach(x => assert(MEP.nombreDonne(x[0]).egale(MEP.nombreDonne(x[1])), x[0]));
['(3', '3(', ')3(', '1/(3', '(1)(2)', '−−2', '−+2', '1/(1−1)', '1/0,0', '3.5', '', '%', '2 % 3', '∞', '√2'].forEach(x => assert.strictEqual(MEP.nombreDonne(x), null, x));
// Une case attendue absente de la réponse n'est jamais « juste ».
assert.strictEqual(MEP.comparerTableau({}, V).code, 'vide');
assert.deepStrictEqual(MEP.comparerTableau({ x0: '−5' }, V).code, 'incomplet');
// Tolérance : bornes comprises, sans erreur d'arrondi ; par case.
assert.strictEqual(code(v({ i1: '3,6' }), V, { tolerance: '0,1' }), 'juste');
assert.strictEqual(code(v({ i1: '3,4' }), V, { tolerance: '0,1' }), 'juste');
assert.strictEqual(code(v({ i1: '3,61' }), V, { tolerance: '0,1' }), 'images');
assert.strictEqual(code(v({ i1: '3,6' }), V, { tolerance: { i0: '0,1' } }), 'images');
assert.strictEqual(code(v({ i0: '−2,1' }), V, { tolerance: { i0: 0.1 } }), 'juste');
// Bornes infinies et racines : comparées comme des textes.
assert.strictEqual(code({ x0: '−∞', x1: '√2' }, { x0: '−∞', x1: '√2' }), 'juste');
assert.strictEqual(code({ x0: '+∞' }, { x0: '−∞' }), 'abscisses');
assert.strictEqual(code({ x0: '∞' }, { x0: '+∞' }), 'juste');
// Nombre de colonnes choisi : seules les cases montrées comptent.
const S = { nb: '2', x0: '−6', x1: '1', x2: '6', x3: '', s0: '+', s1: '−', s2: '' }, s = o => Object.assign({}, S, o);
[[{}, 'juste'], [{ nb: '' }, 'vide'], [{ nb: '1', x2: '', s1: '' }, 'colonnes'], [{ nb: '3', x3: '9', s2: '+' }, 'colonnes'], [{ nb: '3' }, 'incomplet'], [{ s0: '−' }, 'signe'], [{ x1: '−1' }, 'abscisses'], [{ x1: '−1', s0: '−' }, 'faux'], [{ x1: '' }, 'incomplet'], [{ nb: '3', x3: '9,', s2: '+' }, 'ecriture']]
  .forEach(c => assert.strictEqual(code(s(c[0]), S), c[1], JSON.stringify(c)));
assert(MEP.tableauIntact({ s0: '+', s1: '−' }, { s0: '+', s1: '−' }) && !MEP.tableauIntact({ s0: '+', s1: '+' }, { s0: '+', s1: '−' }));
// Hauteur des images.
assert.deepStrictEqual(MEP.rangsVariations(['monte', 'descend', 'monte']), [0, 1, 0, 1]);
assert.deepStrictEqual(MEP.rangsVariations(['descend', 'descend', 'constante']), [2, 1, 0, 0]);
assert.deepStrictEqual(MEP.rangsVariations(['', 'descend']), [1, 1, 0]);

// Colonnes ajoutées.
const C = [['0', '10', '4'], ['10', '20', '7'], ['20', '30', '5']], c = t => MEP.comparerColonnes(t, C);
[['', 'vide', 3], ['0|10|4', 'manque', 2], ['0|10|4 ; 10|20|7 ; 20|30|5 ; 30|40|1', 'trop', 1], ['0|10|4 ; 10|20|7 ; 20|30|5', 'juste', 0], ['0|10|4 ; 10|20|7 ; 20|30|6', 'effectifs', 0], ['0|10|4 ; 11|20|7 ; 20|30|6', 'bornes', 0],
  ['0|10|4 ; 20|30|5 ; 10|20|7', 'ordre', 0], ['0|10|04 ; 10|20|7 ; 20|30|5', 'zeros', 0], ['0|10|… ; 10|20|7', 'incomplet', 1], ['…|…|…', 'incomplet', 2]]
  .forEach(x => { const r = c(x[0]); assert.strictEqual(r.code, x[1], x[0]); assert.strictEqual(r.ecart, x[2], x[0]); });
assert.deepStrictEqual(c('0|10|4 ; 11|20|7 ; 20|30|6').fautes, ['colonnes_2_a', 'colonnes_3_n']);
assert.deepStrictEqual(MEP.clesColonnes([['x', '{a} ≤ x < {b}'], ['n', '{n}']]), ['a', 'b', 'n']);

// Arbre : les 8 dispositions justes parmi les 64 réponses possibles, et elles seules.
const M = { branches: [{ nom: '{a}', branches: [{ nom: '{a1}' }, { nom: '{a2}' }] }, { nom: '{b}', branches: [{ nom: '{b1}' }, { nom: '{b2}' }] }] };
const deux = () => [{ nom: 'P' }, { nom: 'F' }], A = { branches: [{ nom: 'P', branches: deux() }, { nom: 'F', branches: deux() }] }, noms = ['a', 'a1', 'a2', 'b', 'b1', 'b2'];
let justes = 0;
for (let k = 0; k < 64; k++) {
  const r = {};
  noms.forEach((n, i) => { r[n] = k >> i & 1 ? 'P' : 'F'; });
  const attendu = r.a !== r.b && r.a1 !== r.a2 && r.b1 !== r.b2, x = MEP.comparerArbre(M, r, A);
  assert.strictEqual(x.code, attendu ? 'juste' : 'double');
  assert.strictEqual(x.fautes.length > 0, !attendu);
  if (attendu) justes++;
}
assert.strictEqual(justes, 8);
const p = { a: 'P', a1: 'P', a2: 'F', b: 'F', b1: 'P', b2: 'F' }, arbre = o => MEP.comparerArbre(M, Object.assign({}, p, o), A).code;
assert.strictEqual(arbre({ a: '' }), 'incomplet');
assert.strictEqual(arbre({ a: 'X' }), 'faux');
assert.strictEqual(MEP.comparerArbre(M, {}, A).code, 'vide');
// Probabilités : fractions égales ; échanger deux branches échange aussi ce qui les suit.
const MP = { branches: [{ p: '{p}', nom: '{a}', branches: [{ p: '{q}', nom: 'R' }, { p: '1/2', nom: 'N' }] }, { p: '{r}', nom: '{b}', branches: [{ p: '1/4', nom: 'R' }, { p: '3/4', nom: 'N' }] }] };
const AP = { branches: [{ p: '1/3', nom: 'R', branches: [{ p: '1/2', nom: 'R' }, { p: '1/2', nom: 'N' }] }, { p: '2/3', nom: 'N', branches: [{ p: '1/4', nom: 'R' }, { p: '3/4', nom: 'N' }] }] };
const proba = o => MEP.comparerArbre(MP, Object.assign({ p: '1/3', q: '1/2', r: '2/3', a: 'R', b: 'N' }, o), AP);
assert.strictEqual(proba({}).code, 'juste');
assert.strictEqual(proba({ p: '2/6', q: '0,5' }).code, 'juste');
assert.strictEqual(proba({ q: '50 %' }).code, 'juste');
assert.deepStrictEqual(proba({ q: '1/4' }), { code: 'probabilites', fautes: ['q'] });
assert.strictEqual(proba({ p: '0,33' }).code, 'probabilites');
assert.strictEqual(proba({ a: 'N', b: 'R' }).code !== 'juste', true);

// Opérations inverses.
[['× 3', '÷ 3'], ['+ (−5)', '− (−5)'], ['- 2', '+ 2'], ['÷ 4', '× 4'], ['× a', '÷ a'], ['+ {a}', '?'], ['{op}', '?']].forEach(x => assert.strictEqual(MEP.operationInverse(x[0]), x[1], x[0]));
// Des mots ne sont pas une formule ; x, 2/3x et cos(x) en sont une.
const formuleVraie = MEP.formule, enFormule = t => { let vu = false; MEP.formule = () => { vu = true; return ''; }; MEP.contenuDonne(t); MEP.formule = formuleVraie; return vu; };
[['Montant x (en €)', false], ['Effectif', false], ['départ', false], ['km/h', false], ['−2,5', false], ['x', true], ['2/3x', true], ['cos(x)', true], ['√2', true], ['15 cm', false], ['AB = 3 cm', false], ['5 h', false], ['3 m²', false], ['n° 3', false], ['1er', false], ['x en cm', false], ['1/2 h', true], ['2x', true], ['3a + 2', true]].forEach(x => assert.strictEqual(enFormule(x[0]), x[1], x[0]));
// Dessins qui seraient faux : refusés.
assert.throws(() => MEP.histogramme({ classes: [[0, 10, 4], [10, 30, 4]] }), /amplitudes/);
assert.throws(() => MEP.histogramme({ classes: [[0, 10, 4], [20, 30, 4]] }), /jointives/);
assert.throws(() => MEP.tableauVariations({ x: ['0', '1'], sens: ['haut'] }), /sens inconnu/);
assert.throws(() => MEP.tableauSignes({ x: ['0', '1', '2'], lignes: [{ nom: 'f(x)', signes: ['+'] }] }), /2 signes/);
assert.throws(() => MEP.batons({ valeurs: [['1', 4], ['2', 12]], max: 10 }), /sort de l’axe/);
console.log('Fonctions et données : OK');
