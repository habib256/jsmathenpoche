/*
 * tests/paquets/formules.js — formules et réponses en puissance ou en vecteur : node tests/paquets/formules.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js'); // document minimal
['syntaxe', 'figures', 'nombres', 'formules', 'formules-reponses'].forEach(m => require('../../' + m + '.js'));
const egal = (a, b, m) => assert.deepStrictEqual(a, b, m);

/* ---------- L'arbre des boîtes suit la grammaire commune ---------- */

// Même texte préfixé, tiré de l'arbre de syntaxe.js et de celui de formules.js.
const C = n => { // syntaxe.js
  const nu = x => C(MEP.sansParentheses(x));
  switch (n.t) {
    case 'nombre': case 'lettre': return n.v;
    case 'nom': return n.genre + '<' + n.v + '>';
    case 'champ': return '{' + n.v + '}';
    case 'texte': return '"' + n.v;
    case 'somme': return n.l.map((x, i) => (i || n.plus || x.s === '−' ? x.s : '') + C(x.n)).join('');
    case 'produit': return n.l.map(x => x.s + C(x.n)).join('');
    case 'oppose': return '−' + C(n.n);
    case 'fraction': return 'F[' + nu(n.num) + '|' + nu(n.den) + ']';
    case 'puissance': return 'P[' + C(n.base) + '|' + nu(n.exp) + ']';
    case 'racine': return 'R[' + nu(n.n) + ']';
    case 'fonction': return n.v + '~' + C(n.n);
    case 'paren': return n.v + C(n.n) + (n.v === '(' ? ')' : ']');
    case 'relation': return n.l.map((x, i) => C(x) + (n.s[i] || '')).join('');
    case 'liste': return n.l.map(C).join(';');
  }
};
const B = n => {
  switch (n.t) {
    case 'ligne': return n.l.map(B).join('');
    case 'feuille': return (n.genre === 'nom' ? '<' + n.v + '>' : n.genre === 'texte' ? '"' + n.v : n.v).replace(/\s/g, '');
    case 'nom': return n.genre + '<' + n.v + '>';
    case 'champ': return '{' + n.v + '}';
    case 'fraction': return 'F[' + B(n.num.n) + '|' + B(n.den.n) + ']';
    case 'puissance': return 'P[' + B(n.base) + '|' + B(n.c.n) + ']';
    case 'racine': return 'R[' + B(n.c.n) + ']';
    case 'fonction': return (/⁻¹/.test(n.v) ? 'a' : '') + n.v.slice(0, 3) + '~' + (n.n ? B(n.n) : '');
    case 'groupe': return n.c + B(n.n) + n.cf;
    default: return '?';
  }
};
const memeArbre = t => { const l = MEP.lireFormule(t); assert.strictEqual(l.code, '', t); assert.strictEqual(B(MEP.arbreFormule(t)), C(l.arbre), t); };
['3x+2', '−3²', '(x+1)/(x−2)', '((x+1))/2', '10^(−3)', '10^−3', '√2/2', '√x²', '√(x+1)²', '3/−5', 'AB²=AC²+BC²', '25×sin(34)', 'cos⁻¹(5÷8)', '1/2x', 'vec(AB)+vec(BC)', '−3≤x<5', '1;−2', '+7', '{num}/{den}', '(3k)²', 'x^n^2', '[2x−(1/2)]²', '1/2/3', '√√5', '2^((3)^(4))'].forEach(memeArbre);
const alea = MEP.creerAlea(3);
const tirer = p => { // une formule juste, au hasard
  const s = () => tirer(p - 1);
  if (p < 1) return alea.un(['3', '12,5', 'x', 'a', 'AB', 'π', '{n}', 'vec(AB)', 'ang(ABC)']);
  return alea.un([() => s() + alea.un(['+', '−', '×', '÷']) + s(), () => '(' + s() + ')/(' + s() + ')', () => '(' + s() + ')^(' + s() + ')', () => '√(' + s() + ')', () => '[' + s() + ']²', () => 'cos(' + s() + ')', () => 'x(' + s() + ')', () => '(−' + s() + ')', s])();
};
for (let i = 0; i < 4000; i++) memeArbre(tirer(alea.entier(0, 4)));

/* ---------- Frappe : autant de jetons que de touches, dans l'ordre, curseur au bon endroit ---------- */

const parcourir = (n, f) => { f(n); (n.enfants || []).forEach(e => parcourir(e, f)); };
const lire = n => { // rang du curseur, contenu des jetons
  const jetons = []; let curseur = -1, curseurs = 0;
  parcourir(n, e => {
    const c = e.attributs && e.attributs.class;
    if (c === 'jeton') jetons.push(e.textContent);
    if (c === 'curseur') { curseur = jetons.length; curseurs++; }
  });
  return { jetons, curseur, curseurs };
};
const TOUCHES = ['1', '2', ',', '+', '−', '×', '÷', '/', '(', ')', '[', ']', '=', ';', '²', '^(', '^', '√', '√(', 'x', 'A', 'B', 'π', 'vec(', 'cos(', 'sin', 'cos⁻¹(', ' ', '^(−', '×10^(', '$', '’', '"', 'ang('];
for (let i = 0; i < 20000; i++) {
  const l = Array.from({ length: alea.entier(0, 9) }, () => alea.un(TOUCHES)), t = l.join(''), place = alea.entier(-1, l.length);
  const v = lire(MEP.montrerFormule(t, place, l));
  assert.strictEqual(v.jetons.length, l.length, 'jetons de « ' + l.join('|') + ' »');
  assert.strictEqual(v.curseurs, place < 0 ? 0 : 1, 'curseur de « ' + l.join('|') + ' » ' + place);
  if (place >= 0) assert.strictEqual(v.curseur, place, 'place du curseur de « ' + l.join('|') + ' »');
  const g = MEP.formuleSvg(t, { x: 10, y: 50 });
  assert(g.largeur >= 0 && g.hauteur > 0 && isFinite(g.largeur + g.hauteur), t);
  assert(!/undefined|NaN/.test(MEP.direFormule(t)), t);
}
// Le curseur est dans l'exposant après « ^( », sorti après « ) » ; au dénominateur après « / ».
const ou = (t, l) => { let r = null; const f = (n, chemin) => { (n.enfants || []).forEach(e => { const c = (e.attributs || {}).class || ''; if (c === 'curseur') r = chemin; f(e, /exposant|bas|haut|radicande/.test(c) ? c : chemin); }); }; f(MEP.montrerFormule(t, (l || t.split('')).length, l), 'ligne'); return r; };
egal([ou('2^('), ou('2^(3'), ou('2^(3)'), ou('2²'), ou('3/'), ou('3/4'), ou('√('), ou('√(2)'), ou('(x+1)/(x'), ou('(x+1)/(x)'), ou('2^(', ['2', '^('])], ['exposant', 'exposant', 'ligne', 'ligne', 'bas', 'bas', 'radicande', 'ligne', 'bas', 'ligne', 'exposant']);

/* ---------- Affichage, lecture ---------- */

egal(MEP.direFormule('3x²+1'), '3 x au carré plus 1');
egal(MEP.direFormule('√(12)=2√(3)'), 'racine carrée de 12 égale 2 racine carrée de 3');
egal(MEP.direFormule('vec(AB)=−vec(u)'), 'vecteur A B égale moins vecteur u');
egal(MEP.direFormule('(x+1)/2'), 'fraction : x plus 1, sur : 2, fin de la fraction');
egal(MEP.direFormule('10^(−3)'), '10 puissance moins 3');
egal(MEP.direFormule('10^(5)n'), '10 puissance 5 n');
egal(MEP.direFormule('10^(5n)'), '10 puissance 5 n, fin de l’exposant'); // à ne pas confondre avec la précédente
egal(MEP.direFormule('AB = 3 "cm"'), 'A B égale 3 cm');
const champs = [], champ = n => { champs.push(n); const e = document.createElement('span'); e.setAttribute('class', 'enveloppe'); return e; };
const f = MEP.formule('({a}+1)/{b}=2^({c})+√({d})+vec({e})', champ);
egal(champs, ['a', 'b', 'c', 'd', 'e']);
egal(f.getAttribute('role'), 'group');
egal(MEP.formule('x+1').getAttribute('role'), 'img');
assert.throws(() => MEP.formule('{a}+1'), /champ \{a\}/);
egal(Object.keys(MEP.formuleSvg('{a}/{b}+vec({c})').champs), ['a', 'b', 'c']);
egal(MEP.puissance('(−3)', 'n').textContent, '(−3)n');
egal(MEP.puissance('2', champ('z')).getAttribute('role'), 'group');
egal(MEP.racine(MEP.formule('x+1')).getAttribute('aria-label'), 'racine carrée de : x plus 1, fin de la racine');
egal(MEP.vecteur('AB').getAttribute('aria-label'), 'vecteur A B');
egal(MEP.systeme(['3x+2y=5', 'x−y=1']).getAttribute('aria-label'), 'système : 3 x plus 2 y égale 5 ; et : x moins y égale 1');
egal(MEP.lignesFormules([['A', '3(x+2)'], ['', '3x+6'], ['A ≈', '4']]).textContent, 'A=3(x+2)=3x+6A≈4');
// Nom de vecteur à demi donné, lettre indicée.
{
  const lus = [], champ = n => { lus.push(n); return MEP.html('span', { 'data-champ': n }, '?'); };
  const f = MEP.formule('vec(A{b}) = vec({c}D)', champ);
  egal([lus.join(), f.textContent, f.getAttribute('aria-label')], ['b,c', 'A?=?D', 'vecteur A à compléter égale vecteur à compléter D']);
  egal(MEP.formule('vec({v})', champ).textContent, '?');
  egal(Object.keys(MEP.formuleSvg('vec(A{b})', { taille: 40 }).champs), ['b']);
  egal([MEP.formule('(x_B−x_A)²').textContent, MEP.direFormule('x_A²'), MEP.lireFormule('x_A').code], ['(xB−xA)2', 'x indice A au carré', 'ecriture']);
}

/* ---------- Puissances ---------- */

const P = (r, a, o) => MEP.comparerPuissance(r, a, o);
[['2^(6)', 'juste'], ['2^6', 'juste'], ['(2)^(6)', 'juste'], ['(2^(6))', 'juste'], ['2^(+6)', 'juste'], ['', 'vide'], ['2^(', 'ecriture'], ['2^(6', 'parenthese'], ['2^(−−6)', 'signes'], ['6^(2)', 'echange'], ['4^(3)', 'egale'], ['8²', 'egale'], ['(−2)^(6)', 'egale'],
  ['64', 'valeur'], ['2×2×2×2×2×2', 'valeur'], ['2^(−6)', 'signe'], ['2^(5)', 'exposant'], ['3^(6)', 'base'], ['3^(5)', 'faux'], ['12', 'faux'], ['2^(3+3)', 'calcul'], ['x', 'faux']].forEach(c => egal(P(c[0], '2^(6)'), c[1], c[0]));
egal(P('4^(3)', '2^(6)', { egales: true }), 'juste');
[['(−3)^(4)', 'juste'], ['−3^(4)', 'parentheses'], ['3^(4)', 'egale'], ['81', 'valeur'], ['(−4)^(3)', 'faux'], ['4^(−3)', 'echange']].forEach(c => egal(P(c[0], '(−3)^(4)'), c[1], c[0]));
[['(2/3)^(4)', 'juste'], ['2/3^(4)', 'parentheses'], ['(4/6)^(4)', 'juste'], ['(2/3)^(−4)', 'signe']].forEach(c => egal(P(c[0], '(2/3)^(4)'), c[1], c[0]));
[['a^(m+n)', 'juste'], ['a^(m−n)', 'exposant'], ['b^(m+n)', 'base'], ['a^((m+n))', 'juste']].forEach(c => egal(P(c[0], 'a^(m+n)'), c[1], c[0]));
egal([P({ base: '', exposant: '' }, '2^(6)'), P({ base: '2', exposant: '' }, '2^(6)'), P({ base: '2', exposant: '6' }, '2^(6)'), P({ base: '6', exposant: '2' }, '2^(6)'), P({ base: '−3', exposant: '4' }, { base: '−3', exposant: 4 }), P({ base: '(−3)', exposant: '4' }, { base: '−3', exposant: '4' }), P({ base: '−3', exposant: '4' }, '(−3)^(4)', { parentheses: false })],
  ['vide', 'incomplet', 'juste', 'echange', 'parentheses', 'juste', 'juste']);
egal(P('5', '5^(1)'), 'juste');
// Relecture : signe + inutile, ordre des termes, × sous-entendu, exposant porté par le dernier morceau, attendu sans exposant.
[['+2^(6)', '2^(6)', 'juste'], ['a^(n+m)', 'a^(m+n)', 'juste'], ['a^(n−m)', 'a^(m−n)', 'exposant'], ['a^(nm)', 'a^(m×n)', 'juste'], ['(3×x)²', '(3x)^(2)', 'juste'], ['3x²', '(3x)^(2)', 'parentheses'], ['9x²', '(3x)^(2)', 'faux'],
  ['−2/3^(4)', '(−2/3)^(4)', 'parentheses'], ['1^(3)/2^(3)', '(1/2)^(3)', 'valeur'], ['(1/2)²', '0,5^(2)', 'juste'], ['(4/2)²', '2^(2)', 'calcul'], ['(1−1/2)²', '(1/2)^(2)', 'calcul'], ['(1/2)²', '(2/3)^(2)', 'base'],
  ['5', '5', 'juste'], ['5^(1)', '5', 'juste'], ['25', '5', 'faux'], ['8²', '64', 'egale'], ['(x/y)²', '(x/y)^(2)', 'juste'], ['(y/x)²', '(x/y)^(2)', 'base']].forEach(c => egal(P(c[0], c[1]), c[2], c.join(' ')));
assert.throws(() => P('5', '5^('), /illisible/);
egal([MEP.puissanceExacte('0,1', 3), MEP.puissanceExacte(-2, 5), MEP.puissanceExacte(MEP.quotient(2, 3), -2), MEP.puissanceExacte(7, 0)].map(String), ['1/1000', '-32', '9/4', '1']);
egal(MEP.puissanceExacte(0, -1), null);
egal(String(MEP.puissanceExacte(2, 100)), String(2n ** 100n));
egal([MEP.valeurExacte('(1+3/4)/5−3×2²'), MEP.valeurExacte('1÷0'), MEP.valeurExacte('x+1')].map(String), ['-233/20', 'null', 'null']);

/* ---------- Vecteurs : parallélogramme ABCD de centre O ---------- */

const points = { A: [0, 0], B: [6, 2], C: [8, 8], D: [2, 6], O: [4, 4], 'A’': [1, 5] }, o = { points };
const V = (r, a, x) => MEP.comparerVecteurs(r, a, Object.assign({}, o, x));
[['AB', 'juste'], ['DC', 'juste'], ['vec(DC)', 'juste'], ['BA', 'sens'], ['AD', 'faux'], ['', 'vide'], ['A', 'lettres'], ['ABC', 'lettres'], ['AZ', 'lettres'], ['vec(AC)+vec(CB)', 'simplifier'], ['−vec(BA)', 'simplifier'], ['3', 'ecriture'], ['vec(AB', 'parenthese'], ['AB+', 'ecriture'], ['AA', 'faux']].forEach(c => egal(V(c[0], 'AB'), c[1], c[0]));
egal([V('vec(AC)+vec(CB)', 'AB', { libre: true }), V('2vec(AO)+vec(CB)', 'AB', { libre: true }), V('vec(AC)/2', 'AO', { libre: true }), V('1/2vec(AC)', 'AO', { libre: true }), V('vec(AB)+2', 'AB', { libre: true })], ['juste', 'juste', 'juste', 'juste', 'ecriture']);
egal([V('0', [0, 0]), V('AA', [0, 0]), V('u', 'AB', { vecteurs: { u: [6, 2] } }), V('AA’', [1, 5]), V("AA'", [1, 5])], ['juste', 'simplifier', 'juste', 'juste', 'juste']);
const E = r => MEP.egaliteVecteurs(r, o);
egal([E('vec(AB)=vec(DC)').code, E(['AB', 'DC']).code, E(['AB', 'CD']).code, E(['AB', 'AB']).code, E(['', '']).code, E(['AB', '']).code, E(['AB', 'AD']).code, E('AB').code, E(['OA', 'CO']).code], ['juste', 'juste', 'sens', 'evidente', 'vide', 'incomplet', 'faux', 'ecriture', 'juste']);
egal(E(['AB', 'DC']).cle, E('vec(DC) = vec(AB)').cle);
egal([V('A B', 'AB'), V('vec( AB )', 'AB'), E(['AA', 'BB']).code, E(['AA', '0']).code, E('(vec(AB))=vec(DC)').cle], ['juste', 'juste', 'evidente', 'evidente', E(['AB', 'DC']).cle]);
assert.notStrictEqual(E(['AB', 'DC']).cle, E(['BA', 'CD']).cle);
console.log('Formules : OK');
