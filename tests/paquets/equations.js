/*
 * tests/paquets/equations.js — essais des calculs sur les équations, les intervalles et les systèmes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/equations.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['equations'], i = 0; i < noms.length; i++) { if (require('fs').existsSync(__dirname + '/../../' + noms[i] + '.js')) require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
let n = 0;
const egal = (vu, but, ou) => { n++; assert.deepStrictEqual(vu, but, ou); };

// Résoudre
[['3x+5 = 11', 'une', '2'], ['2x+1 = 5x−3', 'une', '4/3'], ['4(x−1) = 4x+2', 'aucune'], ['2(x+3) = 2x+6', 'toutes'], ['x/2+1/3 = x/3', 'une', '−2'], ['(x+1)² = x²+7', 'une', '3'], ['0,5t = 2', 'une', '4']]
  .forEach(([e, g, v]) => { const r = MEP.resoudre(e); egal(r.genre, g, e); egal(r.valeur, v, e); });
[['3x < 6', ']-∞;2['], ['−2x ≤ 8', '[-4;+∞['], ['5 > 2x', ']-∞;2.5['], ['4−3x > 2', ']-∞;2/3['], ['16x ≥ 67', '[4.1875;+∞['], ['x < x+1', ']-∞;+∞['], ['x > x', '∅']].forEach(([e, i]) => egal(MEP.resoudre(e).intervalle, i, e));

// Vérifier des lignes
const E = '3x+5 = 11', I = '4−2x < 10';
[[E, '3x = 6 ; x = 2', 'juste', -1], [E, 'x = 2', 'juste', -1], [E, '6 = 3x ; 2 = x', 'juste', -1], [E, '3x+5−5 = 11−5 ; 3x = 6 ; x = 2', 'juste', -1], [E, '', 'vide', -1],
  [E, '3x = 16 ; x = 2', 'non_equivalente', 0], [E, '3x = 6 ; x = 3', 'non_equivalente', 1], [E, '3x = 6', 'inacheve', 0], [E, 'x = 6/3', 'inacheve', 0], [E, '3x = 6 ; x', 'ecriture', 1], [E, '3x+ = 6', 'ecriture', 0], [E, '3x < 6', 'non_equivalente', 0], [E, '0 = 0', 'non_equivalente', 0],
  [I, '−2x < 6 ; x > −3', 'juste', -1], [I, '−2x < 6 ; x < −3', 'sens', 1], [I, '−2x < 6 ; x ≥ −3', 'sens', 1], [I, '−3 < x', 'juste', -1], [I, 'x = −3', 'sens', 0], [I, 'x > 3', 'non_equivalente', 0],
  ['4x+1 = 4x+3', '1 = 3', 'juste', -1], ['4x+1 = 4x+3', '0 = 2', 'juste', -1], ['4x+1 = 4x+3', '3 = 3', 'non_equivalente', 0], ['4x+1 = 4x+3', '4x = 4x+2', 'inacheve', 0], ['2(x+1) = 2x+2', '0 = 0', 'juste', -1],
  ['x/2 = 3/4', 'x = 3/2', 'juste', -1], ['x/2 = 3/4', 'x = 1,5', 'juste', -1], ['x/2 = 3/4', 'x = 6/4', 'inacheve', 0], ['ax+b = c', 'ax = c−b', 'inacheve', 0], ['ax+b = c', 'ax = c+b', 'non_equivalente', 0]]
  .forEach(([e, r, c, l]) => egal(MEP.verifierPas({ pas: r }, e), { code: c, ligne: l }, e + ' / ' + r));
egal(MEP.verifierPas('3x+5−5 = 6 ; x = 2', E, { reduite: true }), { code: 'non_reduite', ligne: 0 });
egal(MEP.verifierPas('3x = 6', E, { fin: false }).code, 'juste');

// Opérations
const op = (e, o, m) => { const r = MEP.operer(e, o, m); return r.code || [r.g, r.d, r.reduits.g + ' ' + r.reduits.s + ' ' + r.reduits.d]; };
egal(op(E, '−', '5'), ['3x+5−5', '11−5', '3x = 6']);
egal(op('3x = 6', '÷', '3'), ['(3x)/(3)', '(6)/(3)', 'x = 2']);
egal(op('−2x < 6', '÷', '−2'), ['(−2x)/(−2)', '(6)/(−2)', 'x > −3']);
egal(op('x/2−1 ≥ 3', '×', '2'), ['(x/2−1)×2', '3×2', 'x−2 ≥ 6']);
egal(op('5 = 2x', '+', '−2x'), ['5+(−2x)', '2x+(−2x)', '−2x+5 = 0']);
egal([op(E, '×', '0'), op(E, '÷', 'x'), op(E, '+', ''), op(E, '+', '3+')], ['zero', 'lettre', 'vide', 'ecriture']);

// Résolutions types : toujours acceptées
let graine = 7; const de = (a, b) => { graine = (graine * 16807) % 2147483647; return a + graine % (b - a + 1); };
const M = v => String(v).replace('-', '−');
for (let i = 0; i < 1500; i++) {
  const s = ['=', '<', '>', '≤', '≥'][i % 5], a = de(-9, 9), b = de(-9, 9), c = de(-9, 9), d = de(-9, 9), k = de(2, 5), e = i % 3 ? MEP.developper(M(a) + 'x+(' + M(b) + ')') + ' ' + s + ' ' + MEP.developper(M(c) + 'x+(' + M(d) + ')') : k + '(x+(' + M(b) + ')) ' + s + ' x/' + k + '+(' + M(d) + ')';
  const t = MEP.solutionPas(e);
  if (!t) { egal(MEP.lireRelation(e).pg.estConstante() && MEP.lireRelation(e).pd.estConstante() || /^x|x$/.test(e), true, e); continue; }
  egal(MEP.verifierPas(t, e, { reduite: true }).code, 'juste', e + ' : ' + t);
}
egal(MEP.solutionPas('3x+5 = 11'), '3x = 6 ; x = 2');

// Solutions
const S = ['3', '−1/2'], sol = (nombre, s1, s2) => ({ nombre, s1: s1 || '', s2: s2 || '' });
[[sol('2', '−0,5', '3'), 'juste'], [sol('2', '3', '−1/2'), 'juste'], [sol('2', '3', '−2/4'), 'non_simplifie'], [sol(''), 'vide'], [sol('2'), 'vide'], [sol('2', '3'), 'incomplet'], [sol('1', '3'), 'manque'], [sol('1', '4'), 'nombre'], [sol('0'), 'nombre'],
  [sol('2', '3', '3'), 'double'], [sol('2', '3', '6/2'), 'double'], [sol('2', '3', '5'), 'une_fausse'], [sol('2', '4', '5'), 'faux'], [sol('2', '3', '1/'), 'ecriture'], [sol('toutes'), 'nombre'], [{ s1: '3', s2: '−1/2' }, 'juste']]
  .forEach(([r, c]) => egal(MEP.comparerSolutions(r, S), c, JSON.stringify(r)));
egal([MEP.comparerSolutions(sol('0'), []), MEP.comparerSolutions(sol('1', '3'), []), MEP.comparerSolutions(sol('toutes'), 'toutes'), MEP.comparerSolutions(sol('1', '3'), 'toutes')], ['juste', 'nombre', 'juste', 'nombre']);
egal(MEP.comparerSolutions(sol('2', '√5', '−√5'), ['√5', '−√5']), 'juste');
egal(MEP.fautesSolutions(sol('2', '3', '5'), S), ['s2']);

// Intervalles
[[']-2;5]', ']−2 ; 5]', 'juste'], [']-2;5]', '[−2;5]', 'crochets'], [']-2;5]', ']-2;6]', 'bornes'], [']-2;5]', '[1;6[', 'faux'], [']-2;5]', '', 'vide'], [']-2;5]', ']-2;5', 'ecriture'], [']-2;5]', ']5;-2]', 'echange'], [']-2;5]', ']-2;]', 'incomplet'], [']-2;5]', ']-2;5]∪[7;8]', 'nombre'],
  ['[1;2] ∪ [4;5]', '[4;5] et [1;2]', 'juste'], ['[1;2] ∪ [4;5]', '[4;5],[1;2]', 'juste'], ['[1;5]', '[1;3]∪[3;5]', 'juste'], ['[1;5]', '[1;3[∪]3;5]', 'nombre'], ['[2.5;+∞[', '[5/2;+∞[', 'juste'], ['[2;+∞[', '[2;+∞]', 'ecriture'],
  [']-∞;2[', ']2;+∞[', 'cote'], [']-∞;2[', ']-∞;2]', 'crochets'], ['∅', '∅', 'juste'], ['∅', '[1;2]', 'nombre'], ['{3}', '[3;3]', 'juste'], ['[1;2]', '?;2]', 'incomplet'], ['[1;2]', '[1;2]∪', 'ecriture']]
  .forEach(([a, r, c]) => egal(MEP.comparerIntervalles(r, a), c, a + ' / ' + r));
egal([MEP.intersectionIntervalles(']-∞;3[', '[1;+∞['), MEP.intersectionIntervalles(']-∞;1[', ']3;+∞['), MEP.intersectionIntervalles(']-∞;3]', ']-∞;3['), MEP.intersectionIntervalles(']-∞;3]', '[3;+∞[')], ['[1;3[', '∅', ']-∞;3[', '[3;3]']);

// Systèmes
const Y = ['2x+3y = 7', 'x−y = 1'];
egal(MEP.resoudreSysteme(Y).textes, { x: '2', y: '1' });
egal([MEP.resoudreSysteme(['x+y = 1', '2x+2y = 3']).genre, MEP.resoudreSysteme(['x+y = 1', '2x+2y = 2']).genre], ['aucune', 'infinite']);
egal(MEP.resoudreSysteme(['c+b+p = 6', 'c+2b = 5', 'c−p = −2']).textes, { b: '2', c: '1', p: '3' });
[[{ x: '2', y: '1' }, 'juste'], [{ x: '1', y: '2' }, 'inverse'], [{ x: '2', y: '3' }, 'une_fausse'], [{ x: '5', y: '3' }, 'faux'], [{ x: '2', y: '' }, 'incomplet'], [{ x: '', y: '' }, 'vide'], [{ x: '2−', y: '1' }, 'ecriture'], [{ x: '4/2', y: '1' }, 'non_simplifie'], ['(2 ; 1)', 'juste'], ['2;1', 'juste'], ['(1;2)', 'inverse'], ['2', 'ecriture']]
  .forEach(([r, c]) => egal(MEP.verifierCouple(r, Y), c, JSON.stringify(r)));
egal([MEP.verifieEquation(Y[0], { x: '2', y: '1' }), MEP.verifieEquation(Y[1], { x: '2', y: '3' })], [true, false]);
// Correction : chaque ligne écrite est vraie pour la solution du système.
for (let i = 0; i < 1200; i++) {
  const c = [de(-6, 6), de(-6, 6), de(-6, 6), de(-6, 6)], x = de(-9, 9), y = de(-9, 9);
  if (!c[0] && !c[1] || !c[2] && !c[3]) continue;
  const f = (a, b, s) => MEP.developper(M(a) + 'x+(' + M(b) + ')y') + ' = ' + M(s), sys = [f(c[0], c[1], c[0] * x + c[1] * y), f(c[2], c[3], c[2] * x + c[3] * y)];
  if (i % 7 === 0) sys[1] = f(c[2], c[3], 11);
  for (const methode of ['combinaison', 'substitution']) {
    let s, l;
    try { s = MEP.resoudreSysteme(sys, ['x', 'y']); l = MEP.resolutionSysteme(sys, { methode, inconnues: ['x', 'y'] }); } catch (e) { throw new Error(sys + ' ' + methode + ' : ' + e.stack); }
    const v = s.genre === 'couple' ? s.textes : null, toutes = l.reduce((t, p) => t.concat(p.systeme || [], p.lignes || []), []);
    toutes.forEach(t => { const r = MEP.lireRelation(t); egal(r.code, '', sys + ' ' + methode + ' : ' + t); if (v) egal(MEP.verifieEquation(t, v), true, sys + ' ' + methode + ' : ' + t); });
    egal(/solution/.test(l[l.length - 1].texte), true);
    if (v) egal(toutes.some(t => t === 'x = ' + v.x) && toutes.some(t => t === 'y = ' + v.y), true, sys + ' ' + methode + ' : ' + toutes);
  }
}

// Balance
egal([MEP.etatBalance('2x+1', '7', { x: '3' }), MEP.etatBalance('2x+1', '7', { x: '4' }), MEP.etatBalance('x', '2y', { x: '1', y: '1' })], ['equilibre', 'gauche', 'droite']);
egal([MEP.comparerBalance('1+2x|7', '2x+1|7'), MEP.comparerBalance('7|2x+1', '2x+1|7'), MEP.comparerBalance('2x|7', '2x+1|7'), MEP.comparerBalance('', '2x+1|7')], ['juste', 'echange', 'faux', 'vide']);
// Relecture : écritures équivalentes de la fin, champs en trop laissés vides, champs marqués, inconnue absente
[['3x = −1', 'x = (−1)/3', 'juste'], ['3x = −1', '−(1/3) = x', 'juste'], ['3x = −1', 'x = −(2/6)', 'inacheve']].forEach(([e, r, c]) => egal(MEP.verifierPas(r, e).code, c, e + ' / ' + r));
egal(MEP.solutionPas('x = 2'), 'x = 2');
[[{ s1: '1', s2: '' }, ['1'], 'juste', []], [{ s1: '9', s2: '' }, ['1'], 'faux', ['s1']], [{ s1: '1', s2: '' }, ['1', '2'], 'incomplet'], [{ nombre: '2', s1: '3', s2: '3' }, ['3', '4'], 'double', ['s2']], [{ nombre: '1', s1: '3' }, ['3', '4'], 'manque', ['nombre']], [{ nombre: '0' }, ['3'], 'nombre', ['nombre']]]
  .forEach(([r, a, c, f]) => { egal(MEP.comparerSolutions(r, a), c, JSON.stringify(r)); if (f) egal(MEP.fautesSolutions(r, a), f, JSON.stringify(r)); });
egal(MEP.fautesCouple({ x: '4/2', y: '1' }, ['3x+y = 7', '2x−y = 3']), ['x']);
egal(MEP.resolutionSysteme(['2x = −2', '−5x = 1'], { inconnues: ['x', 'y'], methode: 'substitution', elimine: 'y' }).length > 0, true, 'inconnue à isoler absente des deux équations');

console.log('equations : ' + n + ' essais, OK');
