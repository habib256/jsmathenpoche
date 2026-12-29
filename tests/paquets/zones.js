/*
 * tests/paquets/zones.js — essais des calculs et des comparaisons du paquet zones
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/zones.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['zones'], i = 0; i < noms.length; i++) { require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
const egal = (a, b, t) => assert.deepStrictEqual(a, b, t);

// Comparer : ordre libre, plusieurs réponses possibles, trois formes de réponse.
[['AB CD', 'juste'], ['CD AB', 'juste'], ['', 'vide'], ['AB', 'manque'], ['AB CD BC', 'trop'], ['AB BC', 'faux'], ['BC', 'faux']].forEach(c => {
  egal(MEP.comparerZones(c[0], 'AB CD'), c[1], c[0]);
  egal(MEP.comparerZones({ zones: c[0] }, ['AB', 'CD']), c[1], c[0]);
  egal(MEP.comparerZones({ regions: c[0] }, [['AB', 'CD']]), c[1], c[0]);
});
const deux = [['1', '3'], ['2', '4']];
[['2 4', 'juste'], ['1 3', 'juste'], ['4', 'manque'], ['1 2', 'faux'], ['1 2 3', 'trop']].forEach(c => egal(MEP.comparerZones(c[0], deux), c[1], c[0]));
egal(MEP.comparerZones(undefined, 'A'), 'vide');
egal(MEP.comparerZones('A', 'AB'), 'faux', 'un nom n’est pas un morceau d’un autre');
egal([MEP.nombreZones({ zones: 'A B' }), MEP.nombreZones('')], [2, 0]);

// Colorier par groupes : la couleur choisie n'importe pas.
const g = [['A', 'C'], ['B', 'D']];
[['A:1 B:2 C:1 D:2', 'juste'], ['A:2 B:1 C:2 D:1', 'juste'], ['', 'vide'], ['A:1 C:1', 'manque'], ['A:1 C:2', 'faux'], ['A:1 B:1', 'faux'], ['A:1 E:2', 'faux'], ['A:1 B:1 C:1 D:1', 'faux'], ['A:1 B:2 C:2 D:1', 'faux'], ['A:1 B:2 C:1 D:2 E:1', 'trop']].forEach(c => egal(MEP.comparerGroupes({ zones: c[0] }, g), c[1], c[0]));

// Viser : le point l'emporte sur le trait, le trait sur la surface, la petite surface sur la grande.
const Z = [{ id: 'grand', forme: ['polygone', [[100, 100], [500, 100], [500, 400], [100, 400]]] }, { id: 'petit', forme: ['disque', [300, 250], 60] },
  { id: 'cote', forme: ['segment', [100, 100], [500, 100]] }, { id: 'A', forme: ['point', [100, 100]] }];
[[[300, 250], 'petit'], [[200, 330], 'grand'], [[300, 110], 'cote'], [[106, 104], 'A'], [[300, 85], 'cote'], [[300, 60], ''], [[650, 250], '']].forEach(c => egal(MEP.zoneTouchee(Z, c[0], 1), c[1], c[0].join()));
egal(MEP.zoneTouchee(Z, [300, 60], .5), 'cote', 'dessin réduit : le doigt couvre plus');
egal(MEP.zoneTouchee([{ id: 'd', forme: ['droite', [200, 200], [300, 200]] }], [700, 210], 1), 'd');
egal(MEP.zoneTouchee([{ id: 'd', forme: ['demi-droite', [200, 200], [300, 200]] }], [100, 200], 1), '');
egal(MEP.zoneTouchee([{ id: 'n', forme: ['anneau', [[0, 0], [400, 0], [400, 400], [0, 400]], [[[100, 100], [300, 100], [300, 300], [100, 300]]]] }], [200, 200], 1), '', 'dans le trou');
const F = [{ id: 'face', forme: ['polygone', [[100, 100], [200, 100], [200, 300]]] }, { id: 'dessous', forme: ['polygone', [[80, 80], [400, 80], [400, 320], [80, 320]]], priorite: 1 }];
egal([MEP.zoneTouchee(F, [180, 150], 1), MEP.zoneTouchee(F.map(z => Object.assign({}, z, { priorite: 0 })), [180, 150], 1)], ['dessous', 'face'], 'priorité');
const ang = { id: 'a', forme: ['angle', [300, 100], [200, 100], [200, 0]] };
egal([MEP.zoneTouchee([ang], [215, 85], 1), MEP.zoneTouchee([ang], [165, 135], 1), MEP.zoneTouchee([Object.assign({ rentrant: true }, ang)], [180, 120], 1)], ['a', '', 'a']);
assert.throws(() => MEP.zoneTouchee([{ id: 'x', forme: ['rond'] }], [0, 0], 1), /inconnue/);

// Régions : nombre et aire totale.
const total = l => Math.round(l.reduce((s, r) => s + r.aire, 0) / 100), plan = (o, n, t) => { const l = MEP.regions(o); egal(l.length, n, t); assert(Math.abs(total(l) - 3024) <= 3, t + ' : aire ' + total(l)); return l; };
const V = [[300, 0], [300, 420]], H = [[0, 200], [720, 200]], C = [[300, 200], 100];
plan({}, 1, 'rien');
egal(plan({ droites: [V] }, 2, 'une droite').map(r => [r.id, Math.round(r.centre[0]) < 300]), [['r1', true], ['r2', false]]);
plan({ droites: [V, H] }, 4, 'deux droites');
plan({ droites: [V, H, [[0, 0], [600, 400]]] }, 6, 'trois droites concourantes');
plan({ cercles: [C] }, 2, 'un cercle isolé');
plan({ cercles: [C, [[300, 200], 50]] }, 3, 'cercles concentriques');
plan({ cercles: [C, [[400, 200], 100]] }, 4, 'cercles sécants');
plan({ cercles: [C], droites: [H] }, 4, 'droite et cercle');
plan({ cercles: [C], droites: [[[0, 300], [720, 300]]] }, 3, 'droite tangente');
plan({ segments: [[[100, 100], [300, 100]], [[300, 100], [200, 250]], [[200, 250], [100, 100]]] }, 2, 'triangle');
plan({ segments: [[[100, 100], [300, 150]]] }, 1, 'un trait seul ne découpe rien');
plan({ cercles: [[[300, 200], 100], [[200, 200], 100], [[250, 200], 50]] }, 6, 'cercle tangent aux deux bords d’une lentille');
plan({ droites: [[[100, 100], [600, 100]], [[100, 100], [100, 400]], [[250, 100], [100, 300]]], cercles: [[[150, 150], 50]] }, 10, 'cercle inscrit dans un triangle');
const mince = plan({ droites: [[[120, 186], [620, 370]], [[120, 186], [620, 366]]] }, 4, 'région très mince');
assert(mince.every(r => r.rayon > 0), 'le centre est dans la région');
const disque = MEP.regionsOu({ cercles: [C], droites: [V] }, p => Math.hypot(p[0] - 300, p[1] - 200) < 100);
egal(disque.split(' ').length, 2);

// Éléments d'une expression.
const el = (t, q) => MEP.elementsExpression(t, q).map(e => e.texte);
egal(el('3x+2(x−1)', 'termes'), ['3x', '+2(x−1)']);
egal(el('3x+2(x−1)', 'facteurs'), ['3', 'x', '2', '(x−1)']);
egal(el('3x+2(x−1)', 'signes'), ['+', '−']);
egal(el('3x+2(x−1)', 'nombres'), ['3', '2', '1']);
egal(el('−3+(−4)×5', 'signes'), ['+', '×'], 'le signe d’un nombre n’est pas une opération');
egal(el('x²−3x+10^(−2)', 'termes'), ['x²', '−3x', '+10^(−2)']);
egal(el('2/3×5,5', 'nombres'), ['2', '3', '5,5']);
egal(el('√(x+1)(x+2)', 'facteurs'), ['√(x+1)', '(x+2)']);
egal(MEP.elementsExpression('3×4+3×4', 'nombres').map(e => e.id), ['0', '1', '2', '3']);
assert.throws(() => MEP.elementsExpression('3+(', 'nombres'), /mal écrite/);
assert.throws(() => MEP.elementsExpression('3+4', 'mots'), /toucher/);

// Facteurs à barrer.
const f = t => MEP.facteursABarrer(t).map(e => e.id + '=' + e.texte).join(' ');
egal(f('(4×15)/(9×8)'), 'n0=4 n1=15 d0=9 d1=8');
egal(f('4/9×15/8'), 'n0=4 d0=9 n1=15 d1=8');
egal(f('(3×7)/5×a/(7a)'), 'n0=3 n1=7 d0=5 n2=a d1=7 d2=a');
egal(f('5×3/10'), 'n0=5 n1=3 d0=10');
['1/2÷3/4', '(1+2)/3', '2²/4'].forEach(t => assert.throws(() => MEP.facteursABarrer(t), undefined, t));
const P = '(4×15)/(9×8)', b = r => { const a = MEP.analyserBarres(r, P); return [a.code, a.commun]; };
egal([b(''), b('n0'), b('n0 n1'), b('n0 n1 d0'), b('n0 d1'), b({ zones: 'n1 d0' }), b('n0 d0')], [['vide', 1], ['un_seul', 1], ['meme_niveau', 1], ['trop', 1], ['', 4], ['', 3], ['', 1]]);
egal(MEP.analyserBarres('n0 d1', '(a×3)/(5×a)').commun, 'a');

// Échelle : valeurs exactes.
const E = MEP.echelle({ min: '-20', max: '21', pas: '0.5' });
egal([E.nombre, E.valeur(0), E.valeur(1), E.valeur(40), E.valeur(41), E.rang('-7'), E.rang('−7,5'), E.rang('0.3'), E.rang('22'), E.rang('')], [83, '-20', '-19.5', '0', '0.5', 26, 25, -1, -1, -1]);
for (let i = 0; i < E.nombre; i++) egal(E.rang(E.valeur(i)), i);
const D = MEP.echelle({ min: -1, max: 1, pas: .1 });
egal([D.nombre, D.valeur(13), D.valeur(10), D.rang('0.30')], [21, '0.3', '0', 13]);
assert.throws(() => MEP.echelle({ min: 0, max: 10, pas: 3 }), /graduation/);
egal([MEP.ecrireNiveau('-2.5'), MEP.ecrireNiveau('3', true), MEP.ecrireNiveau('0', true), MEP.ecrireNiveau('-3', true), MEP.ecrireNiveau(0.5, true)], ['−2,5', '+3', '0', '−3', '+0,5']);

console.log('zones : OK');
