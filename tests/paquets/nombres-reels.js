/*
 * tests/paquets/nombres-reels.js — nombres réels et comparaisons : node tests/paquets/nombres-reels.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../../moteur.js');
['syntaxe', 'nombres', 'formules', 'nombres-reels', 'nombres-reels-comparer'].forEach(m => require('../../' + m + '.js'));
const eq = (vu, voulu, ou) => assert.strictEqual(vu, voulu, ou);
const t = (calcul, rang) => MEP.arrondiReel(calcul, rang).texte(0, false);
let n = 0;

/* ---------- Valeurs de référence ---------- */
eq(t('π', 50), '3,14159265358979323846264338327950288419716939937511'); // … 5105 82…
eq(MEP.reel('π').tronque(4).texte(0, false), '3,1415'); eq(t('π', 4), '3,1416');
eq(t('√2', 40), '1,4142135623730950488016887242096980785697'); // … 69671…
eq(t('cos(1)', 30), '0,999847695156391239157011558814'); // … 8815…
[['49×π', 0, '154'], ['1234567×π', -2, '3878500'], ['−√2', 1, '−1,4'], ['0,25', 1, '0,3'], ['−0,25', 1, '−0,3'], ['155', -1, '160'], ['2/3', 3, '0,667'], ['0', 2, '0']].forEach(c => eq(t(c[0], c[1]), c[2], c[0]));
eq(MEP.reel('−2/3').tronque(2).texte(), '−0,66');
[['1/0', 'zero'], ['1/(√8−2√2)', 'zero'], ['√(3−5)', 'racine'], ['tan(90)', 'domaine'], ['tan(270)', 'domaine'], ['acos(1,01)', 'domaine'], ['asin(−2)', 'domaine'], ['0^0', 'domaine'], ['x+1', 'lettres'], ['3+', 'ecriture'], ['', 'vide'], ['(−8)^(1/3)', 'domaine'], ['1=1', 'ecriture']]
  .forEach(c => { eq(MEP.reel(c[0]).erreur, c[1], c[0]); eq(MEP.reel(c[0]).arrondi(1), null); });
eq(MEP.reel('x²+AB', { lettres: { x: '−3', AB: '√2' } }).texte(), '9+√2');
[['√12', '2√3'], ['√(7+4√3)', '2+√3'], ['(1+√5)²', '6+2√5'], ['1/(√3−√2)', '√2+√3'], ['4/3×π×2³', '(32π)/3'], ['π×2,5²×2', '12,5π'], ['cos(30)', '√3/2'], ['cos(120)', '−0,5'], ['sin(45)', '√2/2'], ['tan(60)', '√3'], ['tan(150)', '−√3/3'],
  ['acos(1/2)', '60'], ['asin(√2/2)', '45'], ['atan(−√3)', '−60'], ['6÷2π', '3/π'], ['√(5²+12²)', '13'], ['√(9π²)', '3π'], ['√6×√10/√15', '2'], ['16^(3/4)', '8'], ['2^(−3)', '0,125'], ['(−2)³', '−8'], ['−2²', '−4'], ['1/3', '1/3'], ['√(2/3)', '√6/3'], ['√5−√5', '0'], ['cos(35)', null]]
  .forEach(c => eq(MEP.reel(c[0]).texte(), c[1], c[0]));
eq(MEP.reel('π×6,25').texte({ fraction: true }), '(25π)/4');
eq(MEP.reel('√(3²+4²)').exact().toString(), '5'); eq(MEP.reel('π').exact(), null); eq(MEP.reel('1/4').nombre().texte(), '0,25'); eq(MEP.reel('1/3').nombre(), null);
eq(MEP.reel('√2').compare('1,414213562373095'), 1); eq(MEP.reel('22/7').compare('π'), 1);
eq(MEP.reel('sin(35)²+cos(35)²').compare(1), 0); // égalité admise au bout de 480 décimales
eq(MEP.reel('acos(cos(35))').arrondi(3).texte(), '35');

/* ---------- Arrondis contrôlés autrement, au hasard ---------- */
const alea = MEP.creerAlea(7), B = BigInt, d = Math.PI / 180;
for (let i = 0; i < 1500; i++) { // √(a/100) : K arrondi si (2K − 1)² ≤ 4 × a × 10^(2r−2) < (2K + 1)²
  const a = alea.entier(1, 10000000), r = alea.entier(1, 6), v = MEP.reel('√' + MEP.decimal(a, 2).texte(0, false));
  const K = v.arrondi(r).fois(MEP.nb(B(10) ** B(r))).entier, c = B(4 * a) * B(10) ** B(2 * r - 2), T = v.tronque(r).fois(MEP.nb(B(10) ** B(r))).entier;
  assert((B(2) * K - B(1)) ** B(2) <= c && c < (B(2) * K + B(1)) ** B(2), '√' + a); n++;
  assert(B(4) * T * T <= c && c < B(4) * (T + B(1)) * (T + B(1)), 'tronque √' + a);
  assert(v.fois(v).egale(MEP.decimal(a, 2)), 'carré de √' + a);
}
const f = { cos: x => Math.cos(x * d), sin: x => Math.sin(x * d), tan: x => Math.tan(x * d), acos: x => Math.acos(x) / d, asin: x => Math.asin(x) / d, atan: x => Math.atan(x) / d };
for (let i = 0; i < 3000; i++) { // comparaison aux fonctions du navigateur, à 9 chiffres
  const nom = alea.un(Object.keys(f)), direct = nom.length === 3, k = direct ? alea.entier(-7200, 7200) : nom === 'atan' ? alea.entier(-9000, 9000) : alea.entier(-999, 999);
  const x = direct ? k / 10 : k / 1000, v = f[nom](x), ecrit = MEP.decimal(k, direct ? 1 : 3).texte(0, false);
  if (Math.abs(v) > 1000) continue;
  const lu = Number(t(nom + '(' + ecrit + ')', 12).replace('−', '-').replace(',', '.'));
  assert(Math.abs(lu - v) < 1e-9, nom + '(' + ecrit + ') : ' + lu + ' ' + v); n++;
}

/* ---------- Tirages ambigus ---------- */
eq(MEP.loinDuMilieu('2,45', 1), false); eq(MEP.loinDuMilieu('2,451', 1), false); eq(MEP.loinDuMilieu('2,41', 1), true); eq(MEP.loinDuMilieu('−2,452', 1), false); eq(MEP.loinDuMilieu('√2', 1), true);
eq(MEP.loinDuMilieu('2,401', 1, { tronque: true }), false); eq(MEP.loinDuMilieu('2,399', 1, { tronque: true }), false); eq(MEP.loinDuMilieu('2,43', 1, { marge: '1/4' }), false); eq(MEP.loinDuMilieu('144', -1), true); eq(MEP.loinDuMilieu('145', -1), false);

/* ---------- comparerReels : [réponse, attendu, options, code] ---------- */
const ex = { forme: 'exacte' }, si = { forme: 'simplifiee' }, ar = r => ({ forme: 'arrondie', rang: r }), sc = { forme: 'scientifique' };
[ // k × π
  ['16π', '16π', ex, 'juste'], ['16×π', '16π', ex, 'juste'], ['π×16', '16π', ex, 'juste'], ['π', 'π', ex, 'juste'], ['1π', 'π', ex, 'juste'], ['1π', 'π', si, 'non_simplifie'], ['12,5π', '25/2×π', si, 'juste'], ['25/2π', '12,5π', si, 'juste'],
  ['(32/3)π', '32/3×π', si, 'juste'], ['32π/3', '32/3×π', si, 'juste'], ['(32π)/3', '32/3×π', si, 'juste'], ['32/3×π', '32/3×π', si, 'juste'], ['64π/6', '32/3×π', ex, 'juste'], ['64π/6', '32/3×π', si, 'non_simplifie'], ['2π', '6π/3', si, 'juste'], ['6π/3', '2π', si, 'non_simplifie'],
  ['4²×π', '16π', ex, 'non_simplifie'], ['2×8×π', '16π', ex, 'non_simplifie'], ['7π+9π', '16π', ex, 'non_simplifie'], ['16', '16π', ex, 'pi_oublie'], ['50,27', '16π', ex, 'valeur_exacte'], ['50', '16π', ex, 'valeur_exacte'], ['50,24', '16π', ex, 'valeur_exacte'],
  ['33,51', '32/3×π', ex, 'valeur_exacte'], ['10,67π', '32/3×π', ex, 'faux'], ['8π', '16π', ex, 'faux'], ['−16π', '16π', ex, 'signe'], ['16,0π', '16π', ex, 'zeros'], ['016π', '16π', ex, 'zeros'], ['ππ', 'π', ex, 'faux'], ['1 600π', '1600π', si, 'juste'], ['16 00π', '1600π', si, 'ecriture'], ['16π/', '16π', ex, 'ecriture'],
  // radicaux
  ['2√3', '√12', si, 'juste'], ['√12', '√12', si, 'non_simplifie'], ['√12', '2√3', ex, 'juste'], ['√3×2', '√12', si, 'juste'], ['√(12)', '√12', ex, 'juste'], ['3', '√9', si, 'juste'], ['√9', '3', si, 'non_simplifie'], ['1√5', '√5', si, 'non_simplifie'], ['−√5', '−√5', si, 'juste'], ['√5', '−√5', si, 'signe'],
  ['3+2√5', '3+2√5', si, 'juste'], ['2√5+3', '3+2√5', si, 'juste'], ['3+√20', '3+2√5', si, 'non_simplifie'], ['3+√20', '3+2√5', ex, 'juste'], ['√5+√5+3', '3+2√5', ex, 'non_simplifie'], ['1+2+2√5', '3+2√5', ex, 'non_simplifie'], ['−2√5+3', '3−2√5', si, 'juste'], ['5√5', '3+2√5', si, 'faux'],
  ['(1+√5)²', '6+2√5', ex, 'non_simplifie'], ['√2×√3', '√6', ex, 'non_simplifie'], ['√6', '√2×√3', si, 'juste'], ['3,46', '2√3', si, 'valeur_exacte'], ['√2/2', '√2/2', si, 'juste'], ['1/√2', '√2/2', si, 'non_simplifie'], ['1/√2', '√2/2', ex, 'juste'], ['1/2√2', '√2/2', si, 'juste'], ['3√2/2', '3√2/2', si, 'juste'], ['(3√2)/2', '3√2/2', si, 'juste'], ['4√2/2', '2√2', si, 'non_simplifie'],
  ['(1+√5)/2', '(1+√5)/2', si, 'juste'], ['1/2+√5/2', '(1+√5)/2', si, 'juste'], ['(2+2√5)/4', '(1+√5)/2', si, 'non_simplifie'], ['(2+√12)/2', '1+√3', si, 'non_simplifie'], ['−(1+√5)/2', '−(1+√5)/2', si, 'juste'], ['25×sin(34)', '25×sin(34)', ex, 'non_simplifie'], ['√x', '√5', ex, 'ecriture'],
  // fractions et puissances
  ['−3/5', '−3/5', si, 'juste'], ['(−3)/5', '−3/5', si, 'juste'], ['−0,6', '−3/5', si, 'juste'], ['3/(−5)', '−3/5', si, 'denominateur'], ['3/−5', '−3/5', si, 'denominateur'], ['(−3)/(−5)', '3/5', si, 'denominateur'], ['−6/10', '−3/5', si, 'non_simplifie'], ['0,6/1', '3/5', si, 'non_simplifie'], ['3/5', '−3/5', si, 'signe'], ['3/0', '3', si, 'denominateur_nul'],
  ['0,33', '1/3', ex, 'valeur_exacte'], ['0', '1/3', ex, 'faux'], ['6/3', '2', si, 'non_simplifie'], ['10^(−3)', '0,001', ex, 'juste'], ['10^(−3)', '0,001', si, 'non_simplifie'], ['2³', '8', ex, 'juste'],
  ['2^(5)', '32', { forme: 'puissance' }, 'juste'], ['32', '2^5', { forme: 'puissance' }, 'forme'], ['4^3', '2^6', { forme: 'puissance', base: '2' }, 'forme'], ['(−2)³', '−8', { forme: 'puissance' }, 'juste'], ['2^(4)', '2^5', { forme: 'puissance' }, 'faux'],
  // arrondis : √12 = 3,4641… ; 49π = 153,938…
  ['3,5', '√12', ar(1), 'juste'], ['3,4', '√12', ar(1), 'tronque'], ['3,46', '√12', ar(1), 'rang'], ['3', '√12', ar(1), 'rang'], ['2√3', '√12', ar(1), 'approche'], ['√12', '√12', ar(1), 'approche'], ['3,6', '√12', ar(1), 'faux'], ['3,6', '√12', { forme: 'arrondie', rang: 1, tolerance: '0,1' }, 'juste'], ['3,55', '√12', { forme: 'arrondie', rang: 1, tolerance: '0,1' }, 'faux'],
  ['−3,5', '√12', ar(1), 'signe'], ['3,50', '√12', ar(1), 'zeros'], ['3,5', '3,5', ar(2), 'juste'], ['3,50', '3,5', ar(2), 'juste'], ['3,5', '3,5', { forme: 'arrondie', rang: 2, decimales: 'exigees' }, 'rang'], ['3,50', '3,5', { forme: 'arrondie', rang: 2, decimales: 'exigees' }, 'juste'], ['3,500', '3,5', ar(2), 'zeros'],
  ['154', '49π', ar(0), 'juste'], ['153', '49π', ar(0), 'tronque'], ['150', '49π', ar(0), 'rang'], ['49π', '49π', ar(0), 'approche'], ['7/2', '3,5', ar(1), 'approche'], ['2,345', '2,345', ar(1), 'approche'], ['+3,5', '√12', ar(1), 'juste'], ['3 5', '√12', ar(1), 'ecriture'], [',5', '√12', ar(1), 'ecriture'], ['  ', '√12', ar(1), 'vide'],
  ['3,4', '√12', { forme: 'tronquee', rang: 1 }, 'juste'], ['3,5', '√12', { forme: 'tronquee', rang: 1 }, 'arrondi'], ['0,9', 'cos(24)', ar(1), 'juste'], ['1', 'acos(0,4)', { forme: 'arrondie', rang: 0, confusions: { inverse: 'cos(0,4)' } }, 'inverse'], ['66', 'acos(0,4)', ar(0), 'juste'],
  // a × 10ⁿ
  ['3,2×10^(−4)', '0,00032', sc, 'juste'], ['3,2×10^−4', '0,00032', sc, 'juste'], ['32×10^(−5)', '0,00032', sc, 'mantisse'], ['0,00032', '0,00032', sc, 'mantisse'], ['3,2×10^4', '0,00032', sc, 'exposant'], ['3,2×10^(−5)', '0,00032', sc, 'exposant'], ['−3,2×10^(−4)', '−0,00032', sc, 'juste'], ['3,2×10^(−4)', '−0,00032', sc, 'signe'], ['3,1×10^(−4)', '0,00032', sc, 'faux'],
  ['3,20×10^(−4)', '0,00032', sc, 'zeros'], ['10×10^3', '10^4', sc, 'mantisse'], ['1×10^4', '10^4', sc, 'juste'], ['3,2×100^2', '3,2×10^4', sc, 'mantisse'], ['32×10^(−5)', '0,00032', ex, 'juste'], ['32×10^(−5)', '0,00032', { forme: 'libre' }, 'juste'],
  // tolérance et renommage
  ['2,1', '2', { tolerance: '0,1' }, 'juste'], ['2,11', '2', { tolerance: '0,1' }, 'faux'], ['16', '16π', { forme: 'exacte', renommer: { pi_oublie: 'faux' } }, 'faux'],
  // champs séparés
  [{ mantisse: '3,2', exposant: '−4' }, '0,00032', sc, 'juste'], [{ mantisse: '3,2', exposant: '' }, '0,00032', sc, 'incomplet'], [{ mantisse: '', exposant: '' }, '0,00032', sc, 'vide'], [{ coef: '', racine: '5' }, '√5', si, 'juste'], [{ coef: '−2', racine: '5' }, '−2√5', si, 'juste'], [{ coef: '2', racine: '' }, '√5', si, 'incomplet'],
  [{ entier: '3', signe: '−', coef: '2', racine: '5' }, '3−2√5', si, 'juste'], [{ entier: '3', coef: '−2', racine: '5' }, '3−2√5', si, 'juste'], [{ entier: '3', signe: '+', coef: '', racine: '5' }, '3+√5', si, 'juste'], [{ num: '32', den: '3', fois: 'π' }, '32/3×π', si, 'juste'], [{ num: '−3', den: '5' }, '−3/5', si, 'juste'], [{ num: '3', den: '−5' }, '−3/5', si, 'denominateur']
].forEach(c => { eq(MEP.comparerReels(c[0], c[1], c[2]), c[3], JSON.stringify(c)); n++; });
assert.throws(() => MEP.comparerReels('1', 'x'), /impossible/);

/* ---------- Relatifs ---------- */
[['−7', {}, '', '−7'], ['-7,5', {}, '', '−7,5'], ['7', {}, '', '7'], ['+7', {}, 'plus', '7'], ['+7', { plus: true }, '', '7'], ['(−7)', {}, 'parenthese', '−7'], ['(−7)', { parentheses: true }, '', '−7'], ['(+7)', { plus: true, parentheses: true }, '', '7'], ['−7', { parentheses: 'exigees' }, 'parenthese', '−7'], ['7', { parentheses: 'exigees' }, '', '7'],
  ['7', { plus: 'exige' }, 'signes', '7'], ['0', { plus: 'exige' }, '', '0'], ['−0', {}, '', '0'], ['+0', { plus: true }, '', '0'], ['−−7', {}, 'signes'], ['7−', {}, 'signes'], ['− 7', {}, 'signes'], ['−', {}, 'signes'], ['+−7', {}, 'signes'], ['(−7', { parentheses: true }, 'parenthese'], ['−(7)', { parentheses: true }, 'ecriture'], ['', {}, 'vide'], ['7x', {}, 'ecriture'], ['7,', {}, 'virgule'], ['1,2,3', {}, 'ecriture'], ['−7,0', {}, 'zeros', '−7'], ['−07', {}, 'zeros', '−7'], ['12345', {}, 'colle', '12 345'], ['−12 345', {}, '', '−12 345'], ['12 34', {}, 'espaces', '1 234']]
  .forEach(c => { const r = MEP.lireRelatif(c[0], c[1]); eq(r.code, c[2], c[0]); eq(r.valeur ? r.valeur.texte().replace(/\s/g, ' ') : undefined, c[3], c[0]); n++; });
eq(MEP.comparerNombreRelatif('−7', '−7'), 'juste'); eq(MEP.comparerNombreRelatif('7', '−7'), 'signe'); eq(MEP.comparerNombreRelatif('+7', 7), 'plus'); eq(MEP.comparerNombreRelatif('12345', 12345), 'juste'); eq(MEP.comparerNombreRelatif('−10', '(−2)×5', {}), 'juste'); eq(MEP.comparerNombreRelatif('3', '−10', { confusions: { somme: '−2+5' } }), 'somme'); eq(MEP.comparerNombreRelatif('4', '−10'), 'faux'); eq(MEP.comparerNombreRelatif('−0', 0), 'juste');
eq(MEP.ecrireNombreRelatif('−7'), '−7'); eq(MEP.ecrireNombreRelatif(7, { plus: true, parentheses: true }), '(+7)'); eq(MEP.ecrireNombreRelatif(-7, { parentheses: 'negatifs' }), '(−7)'); eq(MEP.ecrireNombreRelatif(7, { plus: true, parentheses: 'negatifs' }), '+7'); eq(MEP.ecrireSomme([-7, 3, -2]), '−7 + 3 − 2'); eq(MEP.ecrireSomme([-7, 3], { parentheses: true }), '(−7) + (+3)');

/* ---------- Fractions relatives ---------- */
[['−3/5', '−3/5', {}, 'juste'], ['(−3)/5', '−3/5', {}, 'juste'], [{ signe: '−', num: '3', den: '5' }, '−3/5', {}, 'juste'], [{ signe: '', num: '−3', den: '5' }, '−3/5', {}, 'juste'], [{ signe: '−', num: '−3', den: '5' }, '3/5', {}, 'moins_un'], ['3/(−5)', '−3/5', {}, 'denominateur'], ['(−3)/(−5)', '3/5', {}, 'moins_un'], ['−6/10', '−3/5', {}, 'non_simplifie'], ['−6/10', '−3/5', { forme: 'libre' }, 'juste'], ['6/3', '2', {}, 'entier'], ['2', '2', {}, 'juste'], ['−0,6', '−3/5', {}, 'juste'], ['−0,6', '−3/5', { decimal: false }, 'forme'],
  ['3/5', '−3/5', {}, 'signe'], ['5/3', '3/5', {}, 'inverse'], ['−5/3', '−3/5', {}, 'inverse'], ['2/5', '3/5', {}, 'faux'], ['3/0', '3/5', {}, 'denominateur_nul'], ['', '3/5', {}, 'vide'], [{ signe: '', num: '', den: '' }, '3/5', {}, 'vide'], [{ signe: '', num: '3', den: '' }, '3/5', {}, 'incomplet'], ['3/x', '3/5', {}, 'ecriture'], ['1,50/2,5', '3/5', {}, 'zeros'], ['1,5/2,5', '3/5', {}, 'non_simplifie'], ['8/5', '3/5', { confusions: { somme: '3/5+1' } }, 'somme']]
  .forEach(c => { eq(MEP.comparerFractions(c[0], c[1], c[2]), c[3], JSON.stringify(c)); n++; });

/* ---------- Listes ---------- */
[['1;2;3', [1, 2, 3], {}, 'juste'], ['3 ; 1 ; 2 ;', [1, 2, 3], {}, 'juste'], ['3;1;2', [1, 2, 3], { ordre: true }, 'ordre'], ['1;2;3', [1, 2, 3], { ordre: true }, 'juste'], ['1;2', [1, 2, 3], {}, 'manque'], ['1;2;3;4', [1, 2, 3], {}, 'trop'], ['1;2;4', [1, 2, 3], {}, 'faux'], ['1;2;2', [1, 2, 3], {}, 'double'], ['1;;2', [1, 2], {}, 'ecriture'], ['', [1], {}, 'vide'], ['1,0;2', [1, 2], {}, 'zeros'], ['1a;2', [1, 2], {}, 'ecriture'],
  ['∅', [], {}, 'juste'], [';', [], {}, 'juste'], ['3', [], {}, 'trop'], ['∅', [3], {}, 'manque'], ['1,9 ; −3,1', ['2', '−3'], { tolerance: '0,1' }, 'juste'], ['1,8 ; −3', ['2', '−3'], { tolerance: '0,1' }, 'faux'], ['2 ; 2,05', ['2'], { tolerance: '0,1' }, 'trop'], ['1,05 ; 0,95', ['1', '1,1'], { tolerance: '0,1' }, 'juste'],
  ['−2√3 ; 2√3', ['√12', '−√12'], { forme: 'simplifiee' }, 'juste'], ['−√12 ; √12', ['√12', '−√12'], { forme: 'simplifiee' }, 'non_simplifie'], ['−3,46 ; 3,46', ['√12', '−√12'], { forme: 'simplifiee' }, 'valeur_exacte'], ['{1 ; 2}', [1, 2], { ensemble: true }, 'juste'], ['1;2', [1, 2], { ensemble: true }, 'accolades'], ['∅', [], { ensemble: true }, 'juste'], ['{1;2', [1, 2], {}, 'ecriture'], ['1 000 ; 2 000', [1000, 2000], {}, 'juste']]
  .forEach(c => { eq(MEP.comparerListe(c[0], c[1], c[2]), c[3], JSON.stringify(c)); n++; });

/* ---------- Racines, puissances de 10 ---------- */
for (let i = 1; i < 5000; i++) { const r = MEP.simplifierRacine(i); assert.strictEqual(r.a * r.a * r.b, i); for (let k = 2; k * k <= r.b; k++) assert(r.b % (k * k), '√' + i); }
eq(MEP.simplifierRacine(72).texte, '6√2'); eq(MEP.simplifierRacine(49).texte, '7'); eq(MEP.simplifierRacine(5).texte, '√5'); eq(MEP.simplifierRacine('1000003').b, 1000003);
[['0,00032', '3,2×10^(−4)', -4], ['12 345', '1,2345×10^(4)', 4], ['−7', '−7×10^(0)', 0], ['45×10^(−12)', '4,5×10^(−11)', -11], ['0', '0×10^(0)', 0], ['100', '1×10^(2)', 2]].forEach(c => { const s = MEP.scientifique(c[0]); eq(s.texte, c[1]); eq(s.exposant, c[2]); assert(MEP.foisDix(s.mantisse, s.exposant).egale(MEP.reel(c[0]).nombre())); });
eq(MEP.lireScientifique('3,2×10^(−4)').normale, true); eq(MEP.lireScientifique('32×10^5').normale, false); eq(MEP.lireScientifique('3,2'), null);
eq(MEP.foisDix('3,2', -15).texte(0, false), '0,0000000000000032');

/* ---------- Écarts trouvés à la relecture ---------- */
[['2√3+0', '√12', 'simplifiee', 'non_simplifie'], ['3+0√2', '3', 'simplifiee', 'non_simplifie'], ['0√5', '0', 'simplifiee', 'non_simplifie'], ['0', '0', 'simplifiee', 'juste'], ['π^1', 'π', 'simplifiee', 'non_simplifie'], ['π²', 'π×π', 'simplifiee', 'juste'],
  ['2^(1+2)', '8', 'exacte', 'non_simplifie'], ['2^3', '8', 'exacte', 'juste'], ['3,2×10^(2+2)', '32000', 'scientifique', 'mantisse'], ['+3,2×10^4', '32000', 'scientifique', 'juste'], ['2^(2+3)', '32', 'puissance', 'forme'], ['(1+1)^5', '32', 'puissance', 'forme'], ['−2^3', '−2^3', 'puissance', 'juste'], ['(2/3)^4', '16/81', 'puissance', 'juste'],
  ['((9^999)^999)^999', '2', 'libre', 'ecriture'], ['(1+π)^999', '2', 'libre', 'faux'], ['(1+√2)^40', '(3+2√2)^20', 'libre', 'juste']].forEach(c => eq(MEP.comparerReels(c[0], c[1], { forme: c[2] }), c[3], c[0]));
eq(MEP.comparerReels('(8,6)', '√74', { forme: 'arrondie', rang: 1 }), 'juste');
eq(MEP.comparerReels('160', '49π', { forme: 'arrondie', rang: -1, tolerance: '10' }), 'juste'); eq(MEP.comparerReels('152', '49π', { forme: 'arrondie', rang: -1, tolerance: '10' }), 'faux');
eq(MEP.comparerReels({ mantisse: 3, exposant: 0 }, '3', { forme: 'scientifique' }), 'juste');
[['2,2;−2,2', 1, 'juste'], ['2,24;−2,24', 2, 'juste'], ['2,24;−2,24', 1, 'rang'], ['√5;−√5', 1, 'approche'], ['2,3;−2,2', 1, 'faux'], ['2,2;−2,2;7', 1, 'trop'], ['2,2', 1, 'manque'], ['2,20;−2,2', 1, 'zeros']].forEach(c => eq(MEP.comparerListe(c[0], ['√5', '−√5'], { forme: 'arrondie', rang: c[1] }), c[2], c[0]));
eq(MEP.comparerListe('8,60;1,20', ['8,6', '1,2'], { forme: 'arrondie', rang: 2 }), 'juste'); eq(MEP.comparerListe('2,8;−2,9', ['√8,2', '−√8,2'], { forme: 'arrondie', rang: 1 }), 'tronque');

/* ---------- Aucune saisie ne fait planter ---------- */
const signes = '0123,+−×÷/()[]=;²^√xπ{} cosinta∅'.split('');
for (let i = 0; i < 8000; i++) {
  const s = Array.from({ length: alea.entier(0, 8) }, () => alea.un(signes)).join('');
  ['libre', 'exacte', 'simplifiee', 'arrondie', 'scientifique', 'puissance'].forEach(forme => eq(typeof MEP.comparerReels(s, alea.un(['2√3', '16π', '−3/5', '3+2√5']), { forme, rang: 1 }), 'string', s));
  MEP.comparerNombreRelatif(s, -7); MEP.comparerFractions(s, '−3/5'); MEP.comparerListe(s, [1, '√2']);
}
console.log('Nombres réels : OK (' + n + ' cas)');
