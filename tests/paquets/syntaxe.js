/*
 * tests/paquets/syntaxe.js — grammaire commune : node tests/paquets/syntaxe.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../../moteur.js');
require('../../syntaxe.js');
// Écriture préfixée de l'arbre, pour comparer.
const s = n => n.t === 'somme' ? '(' + n.l.map(x => x.s + s(x.n)).join(' ') + ')' : n.t === 'produit' ? '(' + n.l.map((x, i) => (i ? x.s || '.' : '') + s(x.n)).join(' ') + ')'
  : n.t === 'oppose' ? '~' + s(n.n) : n.t === 'fraction' ? 'F[' + s(n.num) + '|' + s(n.den) + ']' : n.t === 'puissance' ? s(n.base) + '^' + s(n.exp) : n.t === 'racine' ? 'R[' + s(n.n) + ']'
  : n.t === 'fonction' ? n.v + '[' + s(n.n) + ']' : n.t === 'paren' ? 'P' + s(n.n) : n.t === 'relation' ? n.l.map((x, i) => s(x) + (n.s[i] || '')).join('') : n.t === 'liste' ? n.l.map(s).join(';')
  : n.t === 'nom' ? n.genre + '<' + n.v + '>' : n.t === 'champ' ? '{' + n.v + '}' : n.v;
[['3x+2', '(+(3 .x) +2)'], ['-3²', '~3^2'], ['2x²', '(2 .x^2)'], ['(x+1)/(x−2)', 'F[P(+x +1)|P(+x −2)]'], ['10^(−3)', '10^P~3'], ['10^−3', '10^~3'], ['√2/2', 'F[R[2]|2]'], ['√x²', 'R[x]^2'],
  ['3/−5', 'F[3|~5]'], ['3×(−5)', '(3 ×P~5)'], ['AB² = AC²+BC²', '<AB>^2=(+<AC>^2 +<BC>^2)'], ["A'B'/AB", 'F[<A’B’>|<AB>]'], ['ab', '(a .b)'], ['2πr', '(2 .π .r)'], ['25×sin(34)', '(25 ×sin[P34])'],
  ['cos⁻¹(5÷8)', 'acos[P(5 ÷8)]'], ['1/2x', '(F[1|2] .x)'], ['vec(AB)+vec(BC)', '(+vec<AB> +vec<BC>)'], ['12 345,5', '12345,5'], ['−3 ≤ x < 5', '~3≤x<5'], ['1;−2', '1;~2'], ['+7', '(+7)'], ['{num}/{den}', 'F[{num}|{den}]'], ['(3k)²', 'P(3 .k)^2'], ['x^n', 'x^n']]
  .forEach(c => { const r = MEP.lireFormule(c[0]); assert.strictEqual(r.code, '', c[0] + ' : ' + r.code); assert.strictEqual(s(r.arbre), c[1], c[0]); });
[['', 'vide'], ['  ', 'vide'], ['3+', 'ecriture'], ['3×−5', 'signes'], ['3+−5', 'signes'], ['(3+2', 'parenthese'], ['3+2)', 'parenthese'], ['[3)', 'parenthese'], ['12 34', 'ecriture'], ['3,', 'ecriture'], ['x=', 'ecriture'], ['×3', 'ecriture'], ['3$', 'ecriture'], ['()', 'ecriture'], ['√', 'ecriture'], ['2^', 'ecriture']]
  .forEach(c => assert.strictEqual(MEP.lireFormule(c[0]).code, c[1], c[0]));
assert.strictEqual(MEP.lireFormule('3×−5').place, 2);
// Un texte quelconque ne fait jamais planter, et les jetons couvrent tout ce qui n'est pas une espace.
const alea = MEP.creerAlea(1), signes = '0123,+−×÷/()[]=;²^√xyABπ’{}" cosinvec$'.split('');
for (let i = 0; i < 20000; i++) {
  const t = Array.from({ length: alea.entier(0, 9) }, () => alea.un(signes)).join('');
  MEP.lireFormule(t);
  const jetons = MEP.jetonsFormule(t);
  assert(t.split('').every((c, r) => c === ' ' || jetons.some(j => r >= j.i && r < j.i + j.n)), t);
}
console.log('Syntaxe : OK');
