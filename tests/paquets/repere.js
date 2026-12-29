/*
 * tests/paquets/repere.js — calculs du paquet « repere »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/repere.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['repere'], i = 0; i < noms.length; i++) { require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
const egal = (a, b, t) => assert.deepStrictEqual(a, b, t);

// Nombres : écriture machine, écriture française, écarts de calcul effacés.
egal([-2.5, '−2,5', '-2.50', 0.1 + 0.2, '2/3', '4/2', 0, -0, 1e-12].map(MEP.ecrireRepere), ['-2.5', '-2.5', '-2.5', '0.3', '2/3', '2', '0', '0', '0']);
egal([MEP.nombreRepere('-2.5'), MEP.nombreRepere(3, true), MEP.nombreRepere('-1/3'), MEP.nombreRepere(1500)], ['−2,5', '+3', '−1/3', '1' + String.fromCharCode(160) + '500']);
['', 'x', '1/0', '1;2', '--3', '2.', NaN, Infinity].forEach(t => assert.strictEqual(MEP.lireRepere(t), null, 'lu : ' + t));
assert.throws(() => MEP.pointRepere('a', 2));
egal(MEP.pointRepere(-2.5, 3), '-2.5;3');
egal(MEP.coordonnees('-2.5;3'), '(−2,5 ; 3)');

// Points.
const A = { A: [-2, 3] };
[['-2;3', 'juste'], ['-2.0;3', 'juste'], ['', 'vide'], ['3;-2', 'inverse'], ['2;3', 'signe'], ['2;-3', 'signe'], ['-2;2', 'faux']].forEach(c => egal(MEP.fautesPoints({ A: c[0] }, A), c[1], c[0]));
egal(MEP.fautesPoints({}, A), 'vide');
egal(MEP.fautesPoints({ A: '1;2', B: '' }, { A: [1, 2], B: [0, 0] }), 'incomplet');
egal(MEP.fautesPoints({ A: '2;1', B: '0;5' }, { A: [1, 2], B: [0, 0] }), 'faux');
egal(MEP.pointsFaux({ A: '1;2', B: '0;5' }, { A: [1, 2], B: [0, 0] }), ['B']);
egal(MEP.fautesPoints({ A: '1.1;2' }, { A: [1, 2] }, { tolerance: .1 }), 'juste', 'la tolérance est comprise');
egal(MEP.fautesPoints({ A: '1.11;2' }, { A: [1, 2] }, { tolerance: .1 }), 'faux');
egal(MEP.fautesPoints({ A: '1;22' }, { A: [1, 20] }, { tolerance: [0, 2] }), 'juste');
egal(MEP.fautesPoints({ A: '1.1;22' }, { A: [1, 20] }, { tolerance: [0, 2] }), 'faux');

// Coordonnées tapées.
[[['−2', '3'], 'juste'], [['-2,0', '3'], 'juste'], [['', ''], 'vide'], [['', '3'], 'abscisse'], [['−2', ''], 'ordonnee'], [['3', '−2'], 'inverse'], [['2', '3'], 'signe'], [['−2', '4'], 'faux'], [['−', '3'], 'ecriture'], [['−2', '1,'], 'ecriture'], [['−2', '03'], 'ecriture'], [['−2', '1 2'], 'ecriture'],
  ['(−2 ; 3)', 'juste'], ['(−2;3)', 'juste'], ['−2 ; 3', 'parenthese'], ['(−2 ; 3', 'parenthese'], ['(−2 3)', 'ecriture'], ['(1;2;3)', 'ecriture'], ['( ; 3)', 'abscisse'], ['', 'vide'], ['( ; )', 'vide'], [undefined, 'vide']].forEach(c => egal(MEP.fautesCoordonnees(c[0], [-2, 3]), c[1], String(c[0])));
egal([['−4', '15'], ['−2', '3'], ['−2', '15'], ['2', '3']].map(r => MEP.fautesCoordonnees(r, '-4;15', { unites: [2, 5] })), ['juste', 'unite', 'faux', 'faux']);
egal([MEP.fautesCoordonnees(['1 500', '0,3'], [1500, 0.1 + 0.2]), MEP.fautesCoordonnees(['1,1', '2'], [1, 2], { tolerance: .1 }), MEP.fautesCoordonnees(['2/3', '0'], ['2/3', 0])], ['juste', 'juste', 'juste']);

// Droites.
egal(MEP.droiteParPoints([0, -1], [1, 1]), '2;-1');
egal(MEP.droiteParPoints([3, 5], [-3, 1]), '2/3;3');
egal(MEP.droiteParPoints('2;1', '2;4'), 'x=2');
egal(MEP.droiteParPoints('2;1', '2;1'), '');
[['2;-1', 'juste'], ['2.0;-1', 'juste'], ['', 'vide'], ['-2;-1', 'signe'], ['2;0', 'ordonnee'], ['3;-1', 'pente'], ['3;4', 'faux'], ['x=2', 'faux']].forEach(c => egal(MEP.fautesDroite(c[0], '2;-1'), c[1], c[0]));
egal(MEP.fautesDroite('x=2', 'x=2.0'), 'juste');
assert(MEP.droitePasse('0.3;0.1', [2, .7]) && MEP.droitePasse('1/3;0', [3, 1]) && MEP.droitePasse('x=2', '2;9'));
assert(!MEP.droitePasse('2;-1', [1, 1.1]) && MEP.droitePasse('2;-1', [1, 1.1], .1) && !MEP.droitePasse('2;-1', [1, 1.11], .1));
egal(MEP.ecrireRepere(MEP.imageDroite('0.1;0.2', 3)), '0.5');
egal([[1, 0], [-1, 2], [.5, -2], [0, 3], ['2/3', 0], [0, 0], [-2, '0.5']].map(d => MEP.expressionAffine(d[0], d[1])), ['x', '−x + 2', '0,5x − 2', '3', '(2/3)x', '0', '−2x + 0,5']);

// Vecteurs.
[['0;0 3;2', 'juste'], ['1;-1 4;1', 'juste'], ['', 'vide'], ['1;1 1;1', 'nul'], ['3;2 0;0', 'sens'], ['0;0 2;3', 'inverse'], ['0;0 -3;2', 'signe'], ['0;0 1;1', 'faux']].forEach(c => egal(MEP.fautesVecteur(c[0], [3, 2]), c[1], c[0]));
egal(MEP.fautesVecteur('5;5 8;7', '0;0 3;2'), 'juste');
egal(MEP.coordonneesVecteur('0.1;0 0.3;1').map(MEP.ecrireRepere), ['0.2', '1']);

// Régions.
egal([[1, 5], [1, -5]].map(p => MEP.regionDuPoint([[2, 1]], p)), ['1', '2']);
egal(MEP.regionDuPoint([[2, 1]], [1, 3]), null);
egal([[0, 5], [5, 0], [-5, 0], [0, -5]].map(p => MEP.regionDuPoint([[1, 0], [-1, 0]], p)), ['1', '3', '2', '4']);
egal(MEP.regionDes(['dessus', 'dessous']), '2');
egal([[1, 1], [-1, 1], [-1, -1], [1, -1], [0, 1]].map(MEP.quartDuPoint), ['1', '2', '3', '4', null]);
const vues = MEP.regionsRepere(MEP.cadreRepere({ x: { min: -5, max: 5 }, y: { min: -5, max: 5 } }), [[1, 0], [0, 40]]);
egal(Object.keys(vues), ['2', '4'], 'une région hors du repère n’est pas proposée');
Object.keys(vues).forEach(id => { const m = vues[id].reduce((s, p) => [s[0] + p[0] / vues[id].length, s[1] + p[1] / vues[id].length], [0, 0]); egal(MEP.regionDuPoint([[1, 0], [0, 40]], m), id); });

// Des arrondis donnaient une région réduite à un coin du repère.
[[[-.4, -1.3], [.1, 1.2]], [[-.1, 2.9], [-.7, -.1]], [[.3, 2.8], ['x', 4]], [['x', 3], [-1.2, -.4]]].forEach(l => {
  const v = MEP.regionsRepere(MEP.cadreRepere({ x: { min: -5, max: 5 }, y: { min: -4, max: 4 } }), l), aire = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  assert(Object.keys(v).length === 3 && Object.keys(v).every(i => aire(v[i]) > .01) && Math.abs(Object.keys(v).reduce((s, i) => s + aire(v[i]), 0) - 80) < 1e-6, 'régions de ' + l.join(' et '));
});
egal([MEP.droitePasse('', [1, 1]), MEP.imageDroite('', 1), MEP.fautesCoordonnees([0, 3], [0, 3])], [false, null, 'juste']);

// Courbe à construire.
egal([[2, 7], [4, 7], [2, 3]].map(n => MEP.analyserCourbe('-6;-3 1;4 6;2', { nombre: n })), ['juste', 'nombre', 'juste'], 'nombre de points entre deux bornes');
const but = { nombre: 4, de: -6, a: 6, variations: { x: ['−6', '1', '6'], sens: ['monte', 'descend'] }, signes: { x: ['−6', '−2', '6'], signes: ['−', '+'] } };
[['-6;-3 -2;0 1;4 6;2', 'juste'], ['-6;-1 -2;0 1;0.5 6;0.5', 'variations'], ['6;2 1;4 -2;0 -6;-3', 'juste'], ['', 'vide'], ['-6;-3 1;4 6;2', 'nombre'], ['-6;-3 -2;0 -2;4 6;2', 'fonction'], ['-5;-3 -2;0 1;4 6;2', 'domaine'],
  ['-6;-3 -2;0 2;4 6;2', 'variations'], ['-6;-3 -1;0 1;4 6;2', 'signes'], ['-6;-3 -2;0 1;4 6;-2', 'signes'], ['-6;3 -2;0 1;-4 6;-2', 'tableaux']].forEach(c => egal(MEP.analyserCourbe(c[0], but), c[1], c[0]));
egal(MEP.tableauxDeCourbe('-4;2 0;0 4;2').signes, { x: ['-4', '0', '4'], signes: ['+', '+'] }, 'la courbe touche l’axe sans le traverser');
egal(MEP.tableauxDeCourbe('-4;0 0;3 4;0').signes, { x: ['-4', '4'], signes: ['+'] });
egal(MEP.tableauxDeCourbe('-4;1 0;1 4;3').variations, { x: ['-4', '0', '4'], sens: ['constante', 'monte'] });
egal(MEP.tableauxDeCourbe('-4;0 0;0 4;3').signes, { x: ['-4', '0', '4'], signes: ['0', '+'] });
egal(MEP.tableauxDeCourbe('-4;1 0;-1 4;0').signes, { x: ['-4', '?', '4'], signes: ['+', '−'] });
egal(MEP.tableauxDeCourbe('-4;-1 0;0 2;0 4;3').signes, { x: ['-4', '0', '2', '4'], signes: ['−', '0', '+'] });
// La courbe lisse passe par les points et reste monotone entre deux points.
for (let g = 0; g < 200; g++) {
  const alea = MEP.creerAlea(g), p = [-6, -3, 0, 2, 6].map(x => [x, alea.entier(-10, 10) / 2]), f = MEP.courbeLisse(p);
  p.forEach(q => assert(Math.abs(f(q[0]) - q[1]) < 1e-9));
  for (let i = 1; i < p.length; i++) for (let k = 1; k <= 40; k++) {
    const h = (p[i][0] - p[i - 1][0]) / 40, d = f(p[i - 1][0] + k * h) - f(p[i - 1][0] + (k - 1) * h);
    assert(d * Math.sign(p[i][1] - p[i - 1][1]) >= -1e-9 && (p[i][1] !== p[i - 1][1] || Math.abs(d) < 1e-9), 'courbe non monotone, graine ' + g);
  }
}

// Cadre : les nombres écrits ne se touchent pas et tout tient dans le dessin.
[[-5, 5, -5, 5], [0, 10, 0, 10], [-10, 9, -7, 6], [0, 24, 0, 200], [-1, 1, -1, 1], [0, 2.5, -1200, 300], [3, 9, 20, 60], [-3.5, 3.5, -40, 60]].forEach(l => {
  const c = MEP.cadreRepere({ x: { min: l[0], max: l[1] }, y: { min: l[2], max: l[3] } }), ou = l.join() + ' : ';
  assert(c.x.nombres.length > 1 && c.y.nombres.length > 1 && c.x.nombres.length < 25 && c.y.nombres.length < 25, ou + c.x.nombres.length + ' et ' + c.y.nombres.length + ' nombres');
  c.x.nombres.reduce((a, b) => { assert(c.ecran(b[0], 0)[0] - c.ecran(a[0], 0)[0] > 5 * (a[1].length + b[1].length), ou + a[1] + ' touche ' + b[1]); return b; });
  assert(c.large < 800 && c.haute < 660, ou + c.large + ' x ' + c.haute);
  const p = c.inverse(c.ecran(l[0], l[3]));
  assert(Math.abs(p[0] - l[0]) + Math.abs(p[1] - l[3]) < 1e-6);
});
console.log('repere : OK');
