/*
 * tests/paquets/expressions.js — comparaison d’expressions : node tests/paquets/expressions.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../../moteur.js');
['nombres', 'syntaxe', 'expressions'].forEach(m => require('../../' + m + '.js'));
let faits = 0;
const rates = [];
// essai(fonction, [[réponse, attendue, options, code], …])
const essai = (nom, cas) => cas.forEach(c => {
  const code = MEP[nom](...c.slice(0, -1)).code;
  if (code !== c[c.length - 1]) rates.push(nom + ' ' + JSON.stringify(c.slice(0, -1)) + ' : ' + code + ' au lieu de ' + c[c.length - 1]);
  faits++;
});

/* ---------- Polynômes ---------- */
[['(x+3)²', 'x²+6x+9'], ['2x×3−x/2', '5,5x'], ['√12+√3', '3√3'], ['√(12a³b²)', '2ab√(3a)'], ['1/√2', '√2/2'], ['(x²−4)/(x−2)', 'x+2'], ['(2x+4)/(6x)', '(x+2)/(3x)'], ['a√3/2', 'a√3/2'], ['AB²+BA²', '2AB²'],
  ['AB×AC', 'AB×AC'], ['B×H', 'B×H'], ['(a+b)(a−b)', 'a²−b²'], ['(a+b)³', 'a³+3a²b+3ab²+b³'], ['√(x+1)×√(x+1)', 'x+1'], ['10^(−3)', '0,001'], ['a/b+c/d', '(ad+bc)/(bd)'], ['x−x', '0'], ['1/3x+2', '1/3x+2'], ['r²×π', 'πr²'],
  ['0,1x+0,2x', '0,3x'], ['x^4', 'x^(4)'], ['5−2(3−x)', '2x−1'], ['3/−5', '−0,6'], ['M’R+RM', 'MR+M’R'], ['(3x)²', '9x²'], ['x/3+x/6', '0,5x'], ['−(m×n)', '−mn'], ['h×b÷2', '0,5bh'], ['1+1/φ', '(φ+1)/φ']]
  .forEach(c => { assert.strictEqual(MEP.developper(c[0]), c[1], c[0]); assert(MEP.fractionLitterale(c[1]).egale(c[0]), c[1]); faits++; });
assert.strictEqual(MEP.developper('x/2', { fractions: true }), '1/2x');
[['x/2+1/3', '(3x+2)/6'], ['x/2−x/3', 'x/6'], ['x+2', 'x+2'], ['−x/2−1/2', '(−x−1)/2'], ['1/x+2', '(2x+1)/x']].forEach(c => assert.strictEqual(MEP.developper(c[0], { barre: true }), c[1]));
[['3x+', null], ['3/x', null], ['x^n', null], ['5/0', null], ['x+1=2', null], ['√(−4)', null]].forEach(c => assert.strictEqual(MEP.polynome(c[0]), c[1], c[0]));
const p = MEP.polynome('3x²−5x+2');
assert.deepStrictEqual([p.degre(), p.terme('x²').toString(), p.terme(1).toString(), p.terme('').toString(), p.valeur({ x: '−2' }).toString(), p.valeur({ x: 1 }).toString(), p.lettres().join()], [2, '3', '-5', '2', '24', '0', 'x']);
assert.strictEqual(p.remplacer({ x: 'a+1' }).texte(), '3a²+a');
assert.strictEqual(MEP.polynome('2ab−a²b').degre('a'), 2);
assert(p.plus('x').egale('3x²−4x+2') && p.fois(2).moins(4).egale('6x²−10x') && !p.egale('3x²−5x'));

/* ---------- Expressions ---------- */
const R = { forme: 'reduite' }, D = { forme: 'developpee' }, F = { forme: 'factorisee' }, C = { forme: 'calcul' }, T = { forme: 'termes' }, I = { forme: 'identique' };
const P = o => Object.assign({ precis: true }, o);
essai('comparerExpressions', [
  // écriture
  ['', 'x', {}, 'vide'], ['  ', 'x', {}, 'vide'], ['3x+', '3x', {}, 'ecriture'], ['x2', '2x', {}, 'ecriture'], ['(L+l)2', '2(L+l)', {}, 'ecriture'], ['x²3', '3x²', {}, 'ecriture'], ['03x', '3x', {}, 'ecriture'], ['(x+3', 'x+3', {}, 'parenthese'],
  ['x+3)', 'x+3', {}, 'parenthese'], ['3×−2', '−6', {}, 'signes'], ['m×−n', '−mn', {}, 'signes'], ['x=3', '3', {}, 'ecriture'], ['3x+2y', '3x+2', { lettres: ['x'] }, 'lettres'], ['3x+2y', '3x+2', {}, 'faux'], ['+3x', '3x', R, 'juste'],
  // libre
  ['h−12', '−12+h', {}, 'juste'], ['−12+h', 'h−12', {}, 'juste'], ['rπ2', '2πr', {}, 'ecriture'], ['2rπ', '2πr', {}, 'juste'], ['n×m', 'mn', {}, 'juste'], ['−(m×n)', '−mn', {}, 'juste'], ['m×(−n)', '−mn', {}, 'juste'], ['h×b÷2', 'bh/2', {}, 'juste'],
  ['(b+B)×h÷2', '(B+b)×h÷2', {}, 'juste'], ['b×h', 'B×h', {}, 'faux'], ['x(x+1)', 'x²+x', {}, 'juste'], ['(x+2)×3/2', '3x/2+3', {}, 'juste'], ['(x+1)/(x−2)', '(2x+2)/(2x−4)', {}, 'juste'], ['3/x', '3÷x', {}, 'juste'], ['5/0', '5', {}, 'faux'],
  // réduite
  ['2x+6', '2(x+3)', R, 'juste'], ['6+2x', '2x+6', R, 'juste'], ['2(x+3)', '2x+6', R, 'non_developpee'], ['2x+4+2', '2x+6', R, 'non_reduite'], ['x+x+6', '2x+6', R, 'non_reduite'], ['2x+7', '2x+6', R, 'faux'], ['−x+3', '3−x', R, 'juste'],
  ['1x+3', 'x+3', R, 'non_reduite'], ['1x+3', 'x+3', P(R), 'un'], ['x²+0x+3', 'x²+3', P(R), 'zero'], ['x²+0', 'x²', P(R), 'zero'], ['3×a', '3a', R, 'non_reduite'], ['3×a', '3a', P(R), 'signe_fois'], ['a×b', 'ab', P(R), 'signe_fois'], ['ba', 'ab', P(R), 'juste'],
  ['2×3x', '6x', P(R), 'non_reduite'], ['x×x', 'x²', R, 'non_reduite'], ['xx', 'x²', R, 'non_reduite'], ['3a²+5a+2a+a²', '4a²+7a', R, 'non_reduite'], ['7a+4a²', '4a²+7a', R, 'juste'], ['ab+ba', '2ab', R, 'non_reduite'], ['2ba', '2ab', R, 'juste'],
  ['3/4x', '0,75x', R, 'juste'], ['3x/4', '3/4x', R, 'juste'], ['6x/8', '3/4x', R, 'non_reduite'], ['x/2+1/3', '(3x+2)/6', R, 'juste'], ['(3x+2)/6', 'x/2+1/3', R, 'juste'], ['(6x+4)/12', 'x/2+1/3', R, 'non_reduite'], ['12', '12', R, 'juste'], ['10+2', '12', R, 'non_reduite'], ['0', 'x−x', R, 'juste'],
  ['(2x+6)', '2x+6', R, 'non_reduite'], ['2x−(−6)', '2x+6', R, 'non_reduite'], ['(3x)²', '9x²', R, 'non_reduite'], ['2πr', '2πr', R, 'juste'], ['a√2', 'a√2', R, 'juste'], ['√(2a²)', 'a√2', R, 'non_reduite'], ['5ab√(3a)', '√(75a³b²)', R, 'juste'], ['√12', '2√3', R, 'non_reduite'], ['a√3/2', '√(3a²/4)', R, 'juste'],
  ['(x+1)/x', '1+1/x', R, 'juste'], ['(2x+2)/(2x)', '1+1/x', R, 'non_reduite'], ['AB×AC', 'AC×AB', R, 'juste'], ['2,50x', '2,5x', R, 'juste'], ['−3xy+x²', 'x²−3xy', R, 'juste'],
  // développée, termes
  ['3×x+3×2', '3(x+2)', D, 'juste'], ['3x+6', '3(x+2)', D, 'juste'], ['3(x+2)', '3x+6', D, 'non_developpee'], ['x+(2x+6)', '3x+6', D, 'non_developpee'], ['(x+3)²', 'x²+6x+9', D, 'non_developpee'], ['x²+3x+3x+9', '(x+3)²', D, 'juste'],
  ['3x+3x+9+x²', 'x²+3x+3x+9', T, 'juste'], ['x²+6x+9', 'x²+3x+3x+9', T, 'effectue'], ['x²+3×x+3x+9', 'x²+3x+3x+9', T, 'non_reduite'], ['x(x+3)+3x+9', 'x²+3x+3x+9', T, 'non_developpee'], ['x²+2x+4x+9', 'x²+3x+3x+9', T, 'autre_calcul'],
  // factorisée
  ['2(x+3)', '2x+6', F, 'juste'], ['2(x+3)', '2(x+3)', F, 'juste'], ['(3+x)×2', '2(x+3)', F, 'juste'], ['2x+6', '2(x+3)', F, 'non_factorisee'], ['2(2x+4)', '4(x+2)', F, 'non_factorisee'], ['(x+2)(x−2)', '(x−2)(x+2)', F, 'juste'], ['x²−4', '(x−2)(x+2)', F, 'non_factorisee'],
  ['x(x²−4)', 'x(x−2)(x+2)', F, 'non_factorisee'], ['x(x−2)(x+2)', 'x(x²−4)', F, 'juste'], ['(2−x)(−x−2)', '(x−2)(x+2)', F, 'juste'], ['(x+3)²', '(x+3)(x+3)', F, 'juste'], ['(x+3)(x+1+2)', '(x+3)²', F, 'non_reduite'], ['(x+3)[(x+1)+2]', '(x+3)²', F, 'non_reduite'],
  ['(x+3)[(x+1)+2]', '(x+3)²', { forme: 'factorisee', facteurs: 'developpes' }, 'non_developpee'], ['(x+3)[x+1+2]', '(x+3)²', { forme: 'factorisee', facteurs: 'developpes' }, 'juste'], ['(x+3)[(x+1)+2]', '(x+3)²', { forme: 'factorisee', facteurs: 'libres' }, 'juste'],
  ['k(a+b)', 'k×a+k×b', F, 'juste'], ['ka+kb', 'k×a+k×b', F, 'non_factorisee'], ['x+3', 'x+3', F, 'juste'], ['k(a+b)', 'k(a+b)', F, 'juste'], ['ka+kb', 'k(a+b)', F, 'non_factorisee'], ['2×3(x+1)', '6(x+1)', F, 'non_reduite'], ['(x+1)(2x+4)', '2(x+1)(x+2)', F, 'non_factorisee'], ['2(x+1)(x+2)', '(x+1)(2x+4)', F, 'juste'],
  // calcul non effectué
  ['14×12+13×5', '5×13+12×14', C, 'juste'], ['65+168', '5×13+12×14', C, 'effectue'], ['233', '5×13+12×14', C, 'effectue'], ['5×13', '5×13+12×14', C, 'faux'], ['100²+2×3×100+3²', '100²+2×100×3+3²', C, 'juste'], ['(a+b)÷c', '(b+a)/c', C, 'juste'], ['a+b÷c', '(a+b)÷c', C, 'oubli_parentheses'],
  ['5−3', '5+(−3)', C, 'juste'], ['5−3', '5+(−3)', { forme: 'calcul', relatifs: 'conserves' }, 'autre_calcul'], ['(3−(−2))/(5−1)', '(3−(−2))/(5−1)', C, 'juste'], ['5/4', '(3−(−2))/(5−1)', C, 'effectue'], ['2×3x×5', '2×3x×5', C, 'juste'], ['30x', '2×3x×5', C, 'effectue'], ['4−3×2', '4−2×3', C, 'juste'],
  ['4−2×(−3)', '4−2×(−3)', C, 'juste'], ['(−3)×(−3)', '(−3)×(−3)', C, 'juste'], ['3×3', '(−3)×(−3)', C, 'autre_calcul'], ['7−12,5', '12,5−7', C, 'ordre'], ['12,5+7', '12,5−7', C, 'operation'], ['45×9', '45÷9', C, 'operation'], ['12', '12,5−7', C, 'sans_operation'], ['5,5', '12,5−7', C, 'effectue'],
  ['7×6', '6×7', C, 'juste'], ['b×h÷2', 'h×b÷2', C, 'juste'], ['3+2+1', '4+2', C, 'autre_calcul'], ['((5+3))×2', '(5+3)×2', { forme: 'calcul', parentheses: 'utiles' }, 'parentheses_inutiles'], ['(5+3)×2', '(5+3)×2', { forme: 'calcul', parentheses: 'utiles' }, 'juste'],
  // même écriture
  ['−7+3−12', '−7+3−12', I, 'juste'], ['3−7−12', '−7+3−12', I, 'ordre'], ['−7+(+3)−12', '−7+3−12', I, 'non_developpee'], ['−16', '−7+3−12', I, 'effectue'], ['3a−2b+5+a', '3a−2b+5+a', I, 'juste'], ['3×a−2b+5+a', '3a−2b+5+a', I, 'juste'], ['3a−2b+(5+a)', '3a−2b+5+a', I, 'non_developpee'], ['+3a−2b+5+a', '3a−2b+5+a', I, 'juste'],
  ['4a−2b+5', '3a−2b+5+a', I, 'effectue'], ['x^(2)+1', 'x²+1', I, 'juste'],
  // pièges, facteur constant, plusieurs réponses, exposant littéral
  ['4x²+9', '4x²+12x+9', { forme: 'reduite', pieges: { double: '4x²+9', carre: ['2x²+12x+9', '4x²+12x+6'] } }, 'double'], ['4x²+12x+6', '(2x+3)²', { pieges: { double: '4x²+9', carre: ['2x²+12x+9', '4x²+12x+6'] } }, 'carre'],
  ['(2x+3)²', '4x²+12x+9', { forme: 'reduite', pieges: { recopie: '(2x+3)²' } }, 'recopie'], ['4x−6', '2x−3', { proportionnelle: true }, 'juste'], ['3−2x', '2x−3', { proportionnelle: true }, 'juste'], ['2x+3', '2x−3', { proportionnelle: true }, 'faux'], ['0', '2x−3', { proportionnelle: true }, 'faux'],
  ['x÷5', ['0,2×x', 'x/5'], C, 'juste'], ['a^(n+m)', 'a^(m+n)', {}, 'juste'], ['a^(mn)', 'a^(m+n)', {}, 'faux'], ['cos(x)×sin(x)', 'sin(x)×cos(x)', {}, 'juste'], ['(1+√5)/2', '(√5+1)/2', {}, 'juste']
]);
const place = (r, a, o) => MEP.comparerExpressions(r, a, o).place;
assert.deepStrictEqual([place('3x+x2', 'x'), place('2x+5y', '2x', { lettres: ['x'] }), place('3×−x', 'x'), place('2x', '2x')], [4, 4, 2, -1]);

/* ---------- Égalités, équations, inégalités ---------- */
const E = { mode: 'equivalente' };
essai('comparerEgalites', [
  ['', 'x=y', {}, 'vide'], ['2x+3', '2x+3=7', {}, 'relation'], ['2x+3=', '2x+3=7', {}, 'ecriture'], ['2x+3=7', '2x+3=7', {}, 'juste'], ['7=3+2x', '2x+3=7', {}, 'juste'], ['2x=4', '2x+3=7', {}, 'equivalente'], ['2x=4', '2x+3=7', E, 'juste'], ['x=−2', '2x+3=7', E, 'faux'], ['2x=2x', '2x+3=7', E, 'identite'],
  ['y=2x+3', '3+2x=y', {}, 'juste'], ['a=b+5', 'b=a+5', { pieges: { inversion: 'a=b+5' } }, 'inversion'], ['b−a=5', 'b=a+5', E, 'juste'], ['−b=−a−5', 'b=a+5', E, 'juste'], ['x/3=5/7', '7x=15', E, 'juste'], ['x/3=5/7', '5/7=x/3', {}, 'juste'], ['4x+6=14', '2x+3=7', E, 'juste'],
  ['2(x+3)=10', '2x+6=10', { forme: 'reduite' }, 'non_developpee'], ['2x+6=10', '2x+6=10', { forme: 'reduite' }, 'juste'], ['2x+z=10', '2x+6=10', { lettres: ['x'] }, 'lettres'], ['k(a+b)=ka+kb', 'k×a+k×b=k×(a+b)', {}, 'juste'], ['AM/AB=AN/AC=MN/BC', 'AN/AC=AM/AB=MN/BC', {}, 'juste'], ['x<5', 'x=5', {}, 'relation'],
  ['x−3<5', 'x−3<5', {}, 'juste'], ['5>x−3', 'x−3<5', {}, 'juste'], ['x−3>5', 'x−3<5', {}, 'sens'], ['x−3≤5', 'x−3<5', {}, 'stricte'], ['x−3<9', 'x−3<5', {}, 'imprecise'], ['x−3<2', 'x−3<5', {}, 'faux'], ['x<8', 'x−3<5', E, 'juste'], ['−2x>−6', 'x<3', E, 'juste'], ['−2x<−6', 'x<3', E, 'sens'],
  ['−4<2x<6', '−4<2x<6', {}, 'juste'], ['6>2x>−4', '−4<2x<6', {}, 'juste'], ['6<2x<−4', '−4<2x<6', {}, 'sens'], ['−4<2x>6', '−4<2x<6', {}, 'sens'], ['−2<x<3', '−4<2x<6', E, 'juste'], ['−4≤2x<6', '−4<2x<6', {}, 'stricte'], ['−4<2x<7', '−4<2x<6', {}, 'faux'], ['3x≠2', '2≠3x', {}, 'juste']
]);

/* ---------- Longueurs et noms ---------- */
essai('comparerLongueurs', [
  ['AB²=AC²+BC²', 'AB²=AC²+BC²', 'juste'], ['BA²=CB²+CA²', 'AB²=AC²+BC²', 'juste'], ['AC²+BC²=AB²', 'AB²=AC²+BC²', 'juste'], ['AC²=AB²−BC²', 'AB²=AC²+BC²', 'equivalente'], ['AC²=AB²−BC²', 'AB²=AC²+BC²', E, 'juste'], ['AB=AC+BC', 'AB²=AC²+BC²', 'carre'], ['AB²=AC²+BC', 'AB²=AC²+BC²', 'carre'],
  ['AC²=AB²+BC²', 'AB²=AC²+BC²', 'hypotenuse'], ['AB²=AC²−BC²', 'AB²=AC²+BC²', 'signe'], ['AB²=AA²+BC²', 'AB²=AC²+BC²', 'double'], ['AB²=AD²+BC²', 'AB²=AC²+BC²', { lettres: ['A', 'B', 'C'] }, 'lettres'], ['AB²', 'AB²=AC²+BC²', 'relation'], ['AB²=AC²+', 'AB²=AC²+BC²', 'ecriture'],
  ['MR+RM’', 'MR+RM’', 'juste'], ["M'R+RM", 'MR+RM’', 'juste'], ['MR+RM', 'MR+RM’', 'faux'], ['', 'MR+RM’', 'vide']
]);
assert(MEP.memeProduitDeLongueurs('AB×CD', 'DC×BA') && MEP.memeProduitDeLongueurs('AB²+CD²', 'DC²+BA²') && !MEP.memeProduitDeLongueurs('AB×CD', 'AB×CE') && !MEP.memeProduitDeLongueurs('AB×', 'AB'));
const L = { lettres: ['A', 'B', 'C', 'D', 'E', 'S'] };
essai('comparerNoms', [
  ['', 'AB', 'longueur', 'vide'], ['BA', 'AB', 'longueur', 'juste'], ['A', 'AB', 'longueur', 'nombre'], ['AA', 'AB', 'longueur', 'double'], ['AC', 'AB', 'longueur', 'faux'], ['AX', 'AB', 'longueur', L, 'lettres'], ['A2', 'AB', 'longueur', 'ecriture'], ['(BA)', '(AB)', 'droite', 'juste'], ['AB', '(AB)', 'droite', 'crochets'], ['[AB]', '(AB)', 'droite', 'crochets'],
  ['AC', 'AB', 'droite', { points: ['A', 'B', 'C'] }, 'juste'], ['[BA]', '[AB]', 'segment', 'juste'], ['[BA)', '[AB)', 'demi-droite', 'faux'], ['CAB', 'ABC', 'triangle', 'juste'], ['ABD', 'ABC', 'triangle', 'faux'], ['CDEAB', 'ABCDE', 'polygone', 'juste'], ['EDCBA', 'ABCDE', 'polygone', 'juste'], ['BAEDC', 'ABCDE', 'polygone', 'juste'],
  ['ACBDE', 'ABCDE', 'polygone', 'ordre'], ['CBA', 'ABC', 'angle', 'juste'], ['BAC', 'ABC', 'angle', 'sommet'], ["M'N", 'NM’', 'longueur', 'juste'], ['BC', ['AB', 'CB'], 'longueur', 'juste']
]);

/* ---------- Calculs numériques ---------- */
essai('verifierCompte', [
  ['(5+3)×2', { nombres: [5, 3, 2, 7], resultat: 16, paires: 1 }, 'juste'], ['', { nombres: [5], resultat: 5 }, 'vide'], ['5+4', { nombres: [5, 3], resultat: 8 }, 'etranger'], ['5+5', { nombres: [5, 3], resultat: 10 }, 'repete'], ['5+5', { nombres: [5, 5], resultat: 10 }, 'juste'], ['(5+3)', { nombres: [5, 3], resultat: 8 }, 'parentheses_inutiles'],
  ['5÷(3−3)', { nombres: [5, 3, 3], resultat: 8 }, 'zero'], ['(5+3)×(2+7)', { nombres: [5, 3, 2, 7], resultat: 72, paires: 1 }, 'paires'], ['5+3', { nombres: [5, 3, 2], resultat: 8, tous: true }, 'manque'], ['5+3×2', { nombres: [5, 3, 2], resultat: 16 }, 'faux'], ['5+', { nombres: [5], resultat: 5 }, 'ecriture'], ['7÷2', { nombres: [7, 2], resultat: '3,5' }, 'juste']
]);
essai('comparerProduit', [
  ['6×7', { valeur: 42, facteurs: [7] }, 'juste'], ['7×6', { valeur: 42, facteurs: [7] }, 'juste'], ['42', { valeur: 42, facteurs: [7] }, 'effectue'], ['1×42', { valeur: 42, facteurs: [7] }, 'un'], ['2×21', { valeur: 42, facteurs: [7] }, 'sans_facteur'], ['6×8', { valeur: 42, facteurs: [7] }, 'faux'], ['42÷7', { valeur: 42, facteurs: [7] }, 'faux'],
  ['42÷7', { valeur: 42, facteurs: [7], quotient: true }, 'juste'], ['42÷1', { valeur: 42, facteurs: [7], quotient: true }, 'un'], ['6', { valeur: 42, facteurs: [7], quotient: true }, 'effectue'], ['42÷2', { valeur: 42, facteurs: [7], quotient: true }, 'sans_facteur'], ['', { valeur: 42 }, 'vide'], ['6×', { valeur: 42 }, 'ecriture'], ['(−3)×4', { valeur: -12, facteurs: [4] }, 'juste'], ['−3×4', { valeur: -12, facteurs: [4] }, 'juste'], ['4×(−3)', { valeur: '−12', facteurs: [4] }, 'juste'], ['4×−3', { valeur: -12, facteurs: [4] }, 'signes'], ['35+7', { valeur: 42, facteurs: [7] }, 'faux']
]);
essai('comparerOperateur', [['×0,6', '×0,6', 'juste'], ['× 0,6', ['÷3', '×0,6'], 'juste'], ['0,6', '×0,6', 'sans_operation'], ['', '×0,6', 'vide'], ['÷0,6', '×0,6', 'operation'], ['÷5', '×0,2', 'equivalent'], ['+(−3)', '−3', 'equivalent'], ['×', '×0,6', 'ecriture'], ['×0,7', '×0,6', 'faux'], ['×3/5', '×0,6', 'juste']]);
essai('comparerRelatif', [['(−3)', -3, 'juste'], ['−3', -3, 'oubli_parentheses'], ['−3', -3, { premier: true }, 'juste'], ['(−3)', -3, { premier: true }, 'juste'], ['3', 3, 'juste'], ['(3)', 3, 'parentheses_inutiles'], ['((−3))', -3, 'parentheses_inutiles'], ['(+3)', 3, 'juste'], ['(−4)', -3, 'faux'], ['', -3, 'vide'], ['(−3', -3, 'parenthese'], ['(−3/4)', '−3/4', 'juste'], ['(−2,5)', '−2,5', 'juste'], ['3+1', 4, 'ecriture']]);
assert.deepStrictEqual([MEP.ecrireRelatif(-3), MEP.ecrireRelatif(-3, true), MEP.ecrireRelatif(3), MEP.ecrireRelatif('−2,5'), MEP.ecrireRelatif('-3/4')], ['(−3)', '−3', '3', '(−2,5)', '(−0,75)']);
const a = MEP.analyserCalcul('(3+4)×2−5');
assert.deepStrictEqual([a.code, a.valeur.toString(), a.nombres.join(), a.operations.join(''), a.paires, a.inutiles, a.termes.map(t => t.valeur.toString()).join()], ['', '9', '3,4,2,5', '+×−', 1, 0, '14,-5']);
assert.deepStrictEqual(['(3×4)+2', '3−(2+1)', '(3+2)', '3+(−2)', '3+(2+1)', '2^(3)+1', '((3+1))/2', '6÷(3×2)', '2(3+x)'].map(t => MEP.analyserCalcul(t).inutiles), [1, 0, 1, 0, 1, 0, 1, 0, 0]);

assert.strictEqual(rates.length, 0, rates.join('\n'));

/* ---------- Relecture ---------- */
essai('comparerExpressions', [
  ['√(4x+4)', '2√(x+1)', {}, 'juste'], ['√2×√(x+1)', '√(2x+2)', {}, 'juste'], ['√(a²b²+a²)', 'a√(b²+1)', {}, 'juste'], ['√(4x+4)', '4√(x+1)', {}, 'faux'], ['√(x+1)/2', '√(x/4+1/4)', {}, 'juste'], ['√(4x+4)', '2√(x+1)', R, 'non_reduite'], ['√(2x+2)', '√2×√(x+1)', R, 'juste'],
  ['πr²', 'πr²', { lettres: ['r'] }, 'juste'], ['ang(CBA)', 'ang(ABC)', {}, 'juste'], ['ang(BAC)', 'ang(ABC)', {}, 'faux'], ['vec(BA)', 'vec(AB)', {}, 'faux'],
  ['x×x(x+3)', 'x²(x+3)', F, 'non_reduite'], ['x(x+1)x', 'x²(x+1)', F, 'non_reduite'], ['2(3(x+1))', '6(x+1)', F, 'non_reduite'], ['(2x)(3)(x+1)', '6x(x+1)', F, 'non_reduite'], ['(1+2)(x+1)', '3(x+1)', F, 'non_reduite'], ['3²(x+1)', '9(x+1)', F, 'non_reduite'], ['−(−2(x+3))', '2(x+3)', F, 'non_reduite'], ['6(x+1)/4', '3(x+1)/2', F, 'non_reduite'],
  ['3(x+1)/2', '3/2(x+1)', F, 'juste'], ['3x(x+1)', '3x(x+1)', F, 'juste'], ['−2(x+3)', '−2(x+3)', F, 'juste'], ['x²(x+3)²', 'x²(x+3)²', F, 'juste'], ['ab(a+b)', 'ab(a+b)', F, 'juste'], ['1(x+3)', 'x+3', P(F), 'un']
]);
essai('comparerEgalites', [
  ['ka+kb=ka+kb', 'k(a+b)=ka+kb', {}, 'identite'], ['ka+kb=k(a+b)', 'k(a+b)=ka+kb', {}, 'juste'], ['5=5', '2+3=5', {}, 'identite'], ['3×(7+4)=3×7+3×4', '3×7+3×4=3×(7+4)', C, 'juste'], ['33=33', '3×7+3×4=3×(7+4)', C, 'identite'], ['ang(CBA)=ang(FED)', 'ang(ABC)=ang(DEF)', {}, 'juste']
]);
essai('comparerLongueurs', [['BA²=CB²+CA²', ['MN=3', 'AB²=AC²+BC²'], 'juste'], ['AC+CB', ['AB', 'AC+BC'], 'juste']]);
essai('comparerNoms', [['[AB]', 'AB', 'longueur', 'crochets'], ['[AB]', 'AB', 'droite', 'crochets'], ['(AB)', 'AB', 'droite', 'juste'], ['(AB', 'AB', 'droite', 'crochets'], ['[AB)', 'AB', 'demi-droite', 'juste'], ['(ABC)', 'ABC', 'triangle', 'crochets']]);
essai('comparerRelatif', [['+3', 3, 'oubli_parentheses'], ['+3', 3, { premier: true }, 'juste']]);
essai('comparerProduit', [['6²', { valeur: 36, facteurs: [6] }, 'juste'], ['(−3)²', { valeur: 9 }, 'juste'], ['−3²', { valeur: 9 }, 'faux']]);
essai('comparerOperateur', [['÷0', '×0', 'operation'], ['÷0', '×4', 'faux'], ['×11+1', '×12', 'ecriture'], ['×11+1', '×11', 'ecriture'], ['×3×4', '×12', 'ecriture'], ['×(11+1)', '×12', 'ecriture'], ['÷5−1', '÷4', 'ecriture'], ['×−3', '×(−3)', 'juste'], ['× 12', '×12', 'juste'], ['×(3/5)', '×0,6', 'juste'], ['+3/5+1', '+1,6', 'ecriture'], ['11+1', '×12', 'sans_operation']]);
essai('verifierCompte', [['5²', { nombres: [5, 3, 2], resultat: 25 }, 'ecriture']]);
['√(4x+4)', '√(2x+2)', '√(x²+x²y)', '√(x/2+1/3)', '√x×√(x+1)'].forEach(t => assert.strictEqual(MEP.comparerExpressions(MEP.developper(t), t, R).code, 'juste', t + ' ' + MEP.developper(t)));
assert.strictEqual(rates.length, 0, rates.join('\n'));

/* ---------- Au hasard ---------- */
const alea = MEP.creerAlea(7), signes = '0123,+−×÷/()[]=<;²^√xyABπ’'.split('');
const formes = ['libre', 'reduite', 'developpee', 'termes', 'factorisee', 'calcul', 'identique'];
for (let i = 0; i < 30000; i++) { // un texte quelconque ne fait jamais planter
  const t = Array.from({ length: alea.entier(0, 9) }, () => alea.un(signes)).join(''), f = alea.un(formes);
  assert.strictEqual(typeof MEP.comparerExpressions(t, '2(x+3)', { forme: f }).code, 'string', t);
  MEP.comparerEgalites(t, '2x+3<y', { mode: 'equivalente' }); MEP.analyserCalcul(t); MEP.comparerRelatif(t, 3); MEP.comparerProduit(t, { valeur: 6, facteurs: [2] });
}
const nombre = n => n < 0 ? '−' + -n : String(n), terme = n => n < 0 ? '−' + -n : '+' + n;
for (let i = 0; i < 5000; i++) { // (ax+b)(cx+d)+e : la forme développée est reconnue, une erreur d'une unité est refusée
  const [m, b, c, d, e] = [2, 3, 5, 7, 11].map(() => alea.signe() * alea.entier(1, 9));
  const depart = '(' + nombre(m) + 'x' + terme(b) + ')(' + nombre(c) + 'x' + terme(d) + ')' + terme(e), dev = MEP.developper(depart);
  assert.strictEqual(MEP.comparerExpressions(dev, depart, R).code, 'juste', depart + ' ' + dev);
  assert.strictEqual(MEP.polynome(depart).terme(2).toString(), String(m * c));
  assert.strictEqual(MEP.polynome(depart).valeur({ x: 3 }).toString(), String((m * 3 + b) * (c * 3 + d) + e));
  assert.strictEqual(MEP.comparerExpressions(MEP.polynome(depart).plus(1).texte(), depart, R).code, 'faux');
  assert.notStrictEqual(MEP.comparerExpressions(depart, dev, R).code, 'juste');
  const f = depart.slice(0, depart.lastIndexOf(')') + 1);
  assert.strictEqual(MEP.comparerExpressions(f, f, { forme: 'factorisee', facteurs: 'libres' }).code, 'juste', f);
}
// Durée : la plus lourde des écritures de 30 touches reste immédiate.
const debut = Date.now();
['((((x+1)²)²)²)²', '(((x+y+1)²)²)²', '9^(60)^(60)^(60)', '√(999999999989)', '(a+b+x+y)^(60)'].forEach(t => MEP.comparerExpressions(t, 'x', R));
assert(Date.now() - debut < 3000, 'trop lent : ' + (Date.now() - debut) + ' ms');
console.log('Expressions : OK, ' + faits + ' comparaisons');
