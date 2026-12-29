/*
 * tests/paquets/calculatrice-scientifique.js — calculs et frappe : node tests/paquets/calculatrice-scientifique.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../../moteur.js');
['syntaxe', 'calculatrice-scientifique-ligne'].forEach(m => require('../../' + m + '.js'));

/* ---------- Frappe ---------- */
const taper = (touches, o) => { const l = MEP.creerLigne(o); touches.forEach(t => t === '⌫' ? l.enlever() : t === '◄' ? l.decaler(-1) : t === '►' ? l.decaler(1) : t === 'haut' ? l.monter() : t === 'bas' ? l.descendre() : t === 'fin' ? l.fermer() : t === 'complet' ? l.completer() : l.inserer(t)); return l; };
const c = { multiplier: true };
[[['2', 'π'], '2×π', c], [['2', 'π'], '2π'], [['2', '('], '2×(', c], [['1', '2'], '12', c], [[')'], ''], [['(', '3', ')', ')'], '(3)'], [['(', '3', ')', '4'], '(3)×4', c], [['5', '×10^', '3'], '5×10^3', c], [['×10^', '3'], '10^3', c],
  [['3', '²', '4'], '3²×4', c], [['2', 'cos⁻¹('], '2×cos⁻¹(', c], [['2', 'inverse'], '2^(−1)', c],
  [['fraction', '3', '►', '4'], '(3)/(4)'], [['fraction', '3', '►', '4', '►', '+', '1'], '(3)/(4)+1'], [['2', 'fraction', '3'], '2×(3)/()', c], [['fraction', '3', 'bas', '4', 'haut', '5'], '(35)/(4)'],
  [['1', '2', '/', '7'], '(12)/(7)'], [['5', '+', 'x', '/', '7'], '5+(x)/(7)'], [['√', 'fraction', '9', '►', '4'], '√((9)/(4))'], [['fraction', '3', '►', '4', '►', '²'], '((3)/(4))²'], [['fraction', '3', '►', '4', '►', '^', '3'], '((3)/(4))^3'],
  [['fraction', '3', '►', '4', '►', '⌫'], '(3)/()'], [['fraction', '3', '►', '⌫', '⌫'], '()/()'], [['fraction', '⌫'], ''], [['fraction', '3', '►', '4', '◄', '◄', '◄', '⌫'], '3÷4'],
  [['fraction', ')', '3'], '(3)/()'], [['fraction', '(', '3', ')', ')'], '((3))/()'], [['fraction', 'fraction', '1', '►', '2', '►', '►', '3'], '((1)/(2))/(3)'],
  [['2', 'x', '²', '/', '3'], '(2x²)/(3)'], [['(', 'x', '+', '1', ')', '/', '3'], '(x+1)/(3)'], [['5', '+', '(', 'x', ')', '(', 'y', ')', '/', '3'], '5+((x)(y))/(3)'], [['(', '(', '2', ')', '/', '3'], '((2)/(3)'], [['√', '9', '/', '4'], '(√9)/(4)'], [['(', 'fraction', '1', '►', '2', '►', '+', '1', ')', '/', '3'], '((1)/(2)+1)/(3)'],
  [['1', '÷', 'π', '◄', '2', 'complet'], '1÷2×π', c], [['2', '×', 'π', '◄', '⌫', 'complet', '3'], '23×π', c], [['2', 'fraction', '1', '◄', '◄', '⌫', '1', 'complet'], '21×(1)/()', c], [['cos(', '6', '0', ')', '²', 'complet'], 'cos(60)²', c],
  [['cos(', '3', '5', 'fin'], 'cos(35)'], [['fraction', '(', '3', '+', '1', '►', '2', 'fin'], '((3+1))/(2)'], [['(', '(', '3', 'fin'], '((3))']]
  .forEach(x => assert.strictEqual(taper(x[0], x[2]).texte(), x[1], x[0].join(' ')));
// Au hasard : quoi qu'on tape, les fractions restent entières et le curseur à une place permise.
{
  const alea = MEP.creerAlea(7), touches = ['1', '2', '+', '−', '(', ')', '√', '^', '²', 'fraction', 'fraction', '/', 'inverse', '×10^', 'cos(', '⌫', '⌫', '⌫', '◄', '◄', '►', '►', 'haut', 'bas', 'fin', 'complet', 'π'];
  for (let i = 0; i < 4000; i++) {
    const l = taper(Array.from({ length: 30 }, () => alea.un(touches)), i % 2 ? c : undefined), js = l.jetons();
    let n = 0;
    const roles = js.map((j, k) => l.role(k)).join('');
    let reste = roles;
    while (reste !== (reste = reste.replace(/nm\/df/g, ''))) n++;
    assert.strictEqual(reste, '', l.texte());
    assert(l.place >= 0 && l.place <= js.length && !(l.place < js.length && /[/d]/.test(l.role(l.place))), 'curseur');
    l.fermer();
    const v = MEP.lireFormule(l.texte());
    assert(v.code !== 'parenthese' || l.texte()[v.place] === ')', l.texte());
    while (l.place < js.length) l.decaler(1);
    l.placer(Infinity);
    for (let k = 0; k < 400 && !l.vide(); k++) l.enlever();
    assert(l.vide(), 'on peut toujours tout effacer');
  }
}
console.log('Frappe : OK');

/* ---------- Calculs ---------- */
['nombres', 'nombres-reels', 'calculatrice-scientifique'].forEach(m => require('../../' + m + '.js'));
const net = t => t.replace(/\s/g, '');
[['2+3×4', '=14'], ['(2+3)×4', '=20'], ['0,1+0,2', '=0,3'], ['5−8', '=−3'], ['−3²', '=−9'], ['(−3)²', '=9'], ['5×(−3)', '=−15'], ['12÷4×3', '=9'], ['1÷3', '≈0,333333333'], ['2÷3', '≈0,666666667'], ['20÷3', '≈6,666666667'],
  ['2^10', '=1024'], ['2^(−3)', '=0,125'], ['4^(−1)', '=0,25'], ['√16', '=4'], ['√(9+16)', '=5'], ['√16+9', '=13'], ['√2', '≈1,414213562'], ['2×π', '≈6,283185307'], ['π×5²', '≈78,53981634'],
  ['25×sin(34)', '≈13,97982259'], ['cos(60)', '=0,5'], ['tan(45)', '=1'], ['sin(180)', '=0'], ['cos⁻¹(0,5)', '=60'], ['tan⁻¹(5÷8)', '≈32,00538321'], ['sin⁻¹(1)', '=90'], ['cos⁻¹(−1)', '=180'],
  ['(3)/(4)+(1)/(6)', '≈0,916666667'], ['((3)/(4))²', '=0,5625'], ['3,84×10^5×10^6', '=3,84×10^(11)'], ['1,5×10^(−8)', '=0,000000015'], ['1,5×10^(−11)', '=1,5×10^(−11)'], ['10^12', '=1×10^(12)'], ['123456×100000', '=1,23456×10^(10)'], ['99999×99999', '=9999800001'],
  ['1÷3000', '≈0,000333333'], ['1÷30000000', '≈3,333333333×10^(−8)'], ['10^(−6)×1,2345678', '=1,2345678×10^(−6)'], ['0', '=0'], ['5−5', '=0'], ['−1÷3', '≈−0,333333333'], ['9,99999999999', '≈10'], ['2^300÷2^299', '=2'], ['√2×√2', '2'], ['1234567890', '=1234567890'], ['12345678901', '≈1,23456789×10^(10)']]
  .forEach(x => { const r = MEP.calculerScientifique(x[0]); assert.strictEqual(r.erreur, '', x[0] + ' : ' + r.erreur); const lu = net((r.exact ? '=' : '≈') + r.texte); assert(lu === x[1] || lu.slice(1) === x[1], x[0] + ' : ' + lu + ' au lieu de ' + x[1]); });
[['', /Écris d’abord/], ['3+', /pas terminé/], ['5×−3', /entre parenthèses/], ['√−4', /entre parenthèses/], ['cos−4', /entre parenthèses/], ['3×÷5', /deux signes/i], ['(3+2', /manque une parenthèse/], ['3+2)', /en trop/], ['3,5,2', /virgule/], ['3,+2', /virgule/], ['×3', /avant le signe ×/],
  ['()', /rien entre/], ['(3+)', /avant la parenthèse/], ['()/(4)', /rien entre/], ['5÷0', /diviser par zéro/], ['5÷(3−3)', /diviser par zéro/], ['(5)/(0)', /diviser par zéro/], ['0^(−1)', /pas d’inverse/], ['√(−4)', /pas de racine/], ['√(3−7)', /pas de racine/],
  ['cos⁻¹(2)', /^cos⁻¹ demande/], ['sin⁻¹(−1,01)', /^sin⁻¹ demande/], ['tan(90)', /pas de tangente/], ['tan(270)', /pas de tangente/], ['2^0,5', /nombre entier/], ['0^0', /0 exposant 0/], ['(√2÷1,414213562373095048801688724)^1000', /exposant est trop grand/], ['9^999999', /exposant est trop grand/], ['9^500', /trop grand/], ['((1,01^1000)^1000)', /trop grand/], ['2^3^2', /Deux exposants/], ['3×x', /lettre x/], ['AB', /mal écrit/], ['3=3', /mal écrit/], ['1;2', /mal écrit/], ['"Rép"+1', /pas encore de résultat/]]
  .forEach(x => { const r = MEP.calculerScientifique(x[0]); assert(x[1].test(r.erreur), x[0] + ' : ' + JSON.stringify(r)); assert.strictEqual(r.texte, ''); });
// Dernier résultat, sans perte de précision.
const suite = (...l) => l.reduce((d, t) => { const r = MEP.calculerScientifique(t, d); assert.strictEqual(r.erreur, '', t); return r; }, null);
assert.strictEqual(suite('1÷3', MEP.REP + '×3').texte, '1');
assert.strictEqual(suite('1÷3', MEP.REP + '×3').exact, true);
assert.strictEqual(suite('√2', MEP.REP + '²').texte, '2');
assert.strictEqual(suite('5−8', MEP.REP + '²').texte, '9');
assert.strictEqual(suite('−1÷3', MEP.REP + '²×9').texte, '1');
assert.strictEqual(suite('√3', ...Array(12).fill(MEP.REP + '×' + MEP.REP + '÷3+' + MEP.REP + '−' + MEP.REP)).texte.slice(0, 1).length, 1);
assert(/gauche à droite/.test(MEP.calculerScientifique('1,5×10^11÷3×10^8').note));
assert.strictEqual(MEP.calculerScientifique('1,5×10^11÷(3×10^8)').texte, '500');
assert.strictEqual(MEP.calculerScientifique('1,5×10^11÷(3×10^8)').note, '');
// Au hasard : mêmes résultats que la calculatrice des quatre opérations.
require('../../calculatrice.js');
{
  const alea = MEP.creerAlea(3);
  for (let i = 0; i < 1500; i++) {
    let t = String(alea.entier(0, 99));
    for (let k = alea.entier(1, 4); k; k--) t += alea.un(['+', '−', '×', '÷']) + (alea.entier(0, 1) ? alea.entier(1, 99) : alea.entier(1, 99) + ',' + alea.entier(1, 9));
    const a = MEP.calculer(t), b = MEP.calculerScientifique(t);
    if (a.exact && b.exact) assert.strictEqual(net(a.texte), net(b.texte), t);
    else { assert(!b.exact || /10\^/.test(b.texte) || a.exact, t); if (!/10\^/.test(b.texte)) assert(Math.abs(Number(net(a.texte).replace('−', '-').replace(',', '.')) - Number(net(b.texte).replace('−', '-').replace(',', '.'))) <= 1e-4 * Math.max(1, Math.abs(Number(net(a.texte).replace('−', '-').replace(',', '.')))), t); }
  }
}
// Rapidité : un calcul chargé reste instantané.
{ const t0 = Date.now(); MEP.calculerScientifique('√(3²+4²)×cos(35)÷sin(12)+tan⁻¹(5÷8)×π−√(2+√3)×(1+√5)÷2'); assert(Date.now() - t0 < 500, 'calcul trop lent : ' + (Date.now() - t0) + ' ms'); }
console.log('Calculatrice scientifique : OK');
