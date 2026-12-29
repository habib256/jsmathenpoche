/*
 * tests/paquets/figure-dynamique.js — calculs du paquet « figure-dynamique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/figure-dynamique.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['figure-dynamique', 'nombres-reels'], i = 0; i < noms.length; i++) { require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
const egal = (a, b, t) => assert.deepStrictEqual(a, b, t), pres = (a, b, t) => assert(Math.abs(a - b) < 1e-6, (t || '') + ' ' + a + ' au lieu de ' + b);

// Position, réponse écrite, réponse illisible.
const seg = { objets: { A: ['point', 100, 300], B: ['point', 400, 300], s: ['segment', 'A', 'B'], M: ['sur', 's', .2] }, mobiles: ['M'] };
egal(MEP.ecrireFigure(seg, { M: .5 }), 'M:0.5');
egal(MEP.ecrireFigure(seg, { M: [250, 120] }), 'M:0.5', 'le point lié va au plus près');
egal(MEP.ecrireFigure(seg, { M: [900, 120] }), 'M:1');
assert(MEP.figureDe(seg, 'M:0.5').estMilieu('M', 'A', 'B') && !MEP.figureDe(seg, 'M:0.52').estMilieu('M', 'AB'));
['M', 'M:x', 'M=rien(A)', 'M:0.5;', 'I=milieu(A', '<b>'].forEach(t => assert(MEP.figureDe(seg, t).illisible, 'lu : ' + t));
assert(!MEP.figureDe(seg, '').illisible);
assert.throws(() => MEP.figureDe({ objets: seg.objets, mobiles: ['s'] }, ''));
assert.throws(() => MEP.figureDe({ A: ['truc', 1] }, ''), /objet inconnu/);

// Chaque type d'objet, dans un triangle rectangle 3-4-5 (A en haut à gauche).
const f = MEP.figureDe({
  A: ['point', 100, 100], B: ['point', 100, 220], C: ['point', 260, 100], t: ['polygone', 'A', 'B', 'C'], I: ['milieu', 'B', 'C'], H: ['projete', 'A', 'BC'], p: ['parallele', 'BC', 'A'], q: ['perpendiculaire', 'BC', 'A'],
  m: ['mediatrice', 'BC'], b: ['bissectrice', 'B', 'A', 'C'], c: ['circonscrit', 'A', 'B', 'C'], e: ['cercle', 'A', 'B'], k: ['cercle', 'A', 50], X: ['intersection', 'e', 'AC', 1], Y: ['intersection', 'e', 'AC', 2], Z: ['intersection', 'e', 'AC', 'X'],
  S: ['symetrique', 'B', 'A'], T: ['symetrique', 'A', 'I'], U: ['symetrique', 'B', 'AC'], R: ['image', 'B', 'rotation', 'A', 90], V: ['image', 'B', 'rotation', 'A', 90, 'indirect'], W: ['image', 'A', 'translation', 'B', 'C'], G: ['image', 'A', 'homothetie', 'I', 1 / 3],
  g: ['tangente', 'e', 'B'], L: ['intersection', 'p', 'BC'], j: ['image', 't', 'centrale', 'A']
}, '');
pres(f.distance('BC'), 200); pres(f.distance('A', 'BC'), 96); pres(f.angle('B', 'A', 'C'), 90); pres(f.angleRentrant('B', 'A', 'C'), 270);
pres(f.aire('A', 'B', 'C'), 9600); pres(f.aire('t'), 9600); pres(f.aire('j'), 9600); pres(f.perimetre('t'), 480); pres(f.aire('k'), 2500 * Math.PI);
assert(f.parallele('p', 'BC') && f.perpendiculaire('q', 'BC') && f.sur('H', 'q') && f.sur('H', 'BC') && f.egal('IA', 'IB') && f.sur('I', 'm') && f.sur('A', 'c') && f.sur('C', 'c'));
pres(f.angleDroites('b', 'AB'), 45); pres(f.angleDroites('g', 'AB'), 90);
assert(f.confondus('S', 'U') && f.confondus('Y', 'Z') && !f.confondus('X', 'Y') && f.confondus('R', [220, 100]) && f.confondus('V', [-20, 100]), 'sens direct : contraire des aiguilles');
assert(f.confondus('T', [260, 220]) && f.confondus('W', [260, -20]) && f.aligne('A', 'G', 'I', 'T') && !f.aligne('A', 'B', 'C'));
assert(!f.existe('L') && !f.aligne('A', 'L', 'I') && isNaN(f.distance('A', 'L')) && !f.sur('L', 'p') && !f.parallele('L', 'p'), 'objet absent : jamais une erreur');

// Mesures : arrondies une seule fois, puis exactes.
const carre = { objets: seg.objets, mobiles: ['M'], mesures: [{ nom: 'AM', valeur: g => g.distance('A', 'M'), unite: 'cm' }, { nom: 'aire', calcul: v => v.AM.fois(v.AM), unite: 'cm²', arrondi: 2 }, { nom: 'x', calcul: v => v.AM.fois(2), visible: false }] };
egal(MEP.figureDe(carre, 'M:0.333').mesures.map(m => m.texte), ['3,3 cm'.replace(' ', String.fromCharCode(160)), '10,89 cm²'.replace(' ', String.fromCharCode(160)), '6,6']);
egal(MEP.figureDe(carre, 'M:0.2').mesure('aire').texte(), '4');

// Relevés.
const rel = Object.assign({ releves: { colonnes: ['AM', 'aire'] } }, carre), texte = MEP.releverFigure(rel, [{ M: .1 }, { M: .25 }, { M: .5 }, { M: 1 }]);
egal(texte, '1|1 ; 2.5|6.25 ; 5|25 ; 10|100');
egal(MEP.lireReleves(texte)[1].map(x => x.texte()), ['2,5', '6,25']);
[[texte, 'juste'], ['', 'vide'], [undefined, 'vide'], ['1|1 ; 2|4 ; 3|9', 'incomplet'], ['1|1 ; 1|1 ; 2|4 ; 3|9', 'incomplet']].forEach(c => egal(MEP.verifierReleves(c[0]), c[1], c[0]));

// Constructions : mêmes figures obtenues autrement, à l'œil, fausses, mal écrites.
const tri = { objets: { A: ['point', 280, 80], B: ['point', 130, 330], C: ['point', 590, 310], t: ['polygone', 'A', 'B', 'C'] } };
const essai = (objets, condition, code, t) => egal(MEP.verifierConstruction(tri, typeof objets === 'string' ? objets : MEP.ecrireConstruction(objets), condition), code, t);
const O = g => !g.existe('O') ? 'absent' : g.egal('OA', 'OB') && g.egal('OA', 'OC'), vraiO = MEP.figureDe(tri, 'x=mediatrice(A,B) y=mediatrice(A,C) O=intersection(x,y)').point('O');
essai({ x: ['mediatrice', 'AB'], y: ['mediatrice', 'BC'], O: ['intersection', 'x', 'y'] }, O, 'juste');
essai({ I: ['milieu', 'A', 'B'], x: ['perpendiculaire', 'AB', 'I'], y: ['mediatrice', 'C', 'A'], O: ['intersection', 'y', 'x'] }, O, 'juste', 'autre méthode');
essai({ e: ['cercle', 'A', 'A', 'B'], k: ['cercle', 'B', 'A'], P: ['intersection', 'e', 'k', 1], Q: ['intersection', 'e', 'k', 2], x: ['droite', 'P', 'Q'], y: ['mediatrice', 'BC'], O: ['intersection', 'x', 'y'] }, O, 'juste', 'au compas');
essai({ O: ['point', vraiO[0], vraiO[1]] }, O, 'deforme');
essai({ x: ['mediatrice', 'AB'], O: ['sur', 'x', MEP.figureInterne.parametre(MEP.figureDe(tri, 'x=mediatrice(AB)').objet('x'), vraiO)] }, O, 'deforme', 'point posé sur une seule des deux droites');
essai({ O: ['milieu', 'A', 'C'] }, O, 'faux'); essai({ x: ['mediatrice', 'AB'] }, O, 'absent'); essai('', O, 'vide'); essai('A:200;90', O, 'vide', 'figure seulement déplacée'); essai('O=milieu(A', O, 'faux', 'illisible');
const H = g => g.existe('H') && g.perpendiculaire('AH', 'BC') && g.perpendiculaire('BH', 'AC');
essai('d1=perpendiculaire(BC,A) d2=perpendiculaire(AC,B) H=intersection(d1,d2)', H, 'juste');
essai('d1=perpendiculaire(BC,A) d2=perpendiculaire(AC,B) H=intersection(d1,d2) A:320;100', H, 'juste', 'après un déplacement');
const trace = g => g.unTrace(n => g.parallele(n, 'BC') && g.sur('A', n));
essai('d1=parallele(BC,A)', trace, 'juste'); essai('E=image(A,translation,B,C) d=droite(A,E)', trace, 'juste'); essai('d1=parallele(AB,C)', trace, 'faux');
essai('S=symetrique(A,B)', g => g.estMilieu('B', 'A', 'S'), 'juste'); essai('s=image(t,rotation,A,60,direct)', g => g.unTrace(n => Math.abs(g.aire(n) - g.aire('t')) < 1), 'juste');
essai('d1=parallele(d9,A)', trace, 'faux', 'objet inconnu cité');
// Relecture : petits triangles (l'autre point commun de deux cercles), mesure absente, support absent, positions permises, tangence.
const D = g => g.estMilieu(['milieu', 'A', 'C'], 'B', 'D');
[[[300, 200], [260, 260], [340, 262]], [[100, 100], [500, 120], [300, 150]]].forEach(p => {
  const petit = { objets: { A: ['point', p[0][0], p[0][1]], B: ['point', p[1][0], p[1][1]], C: ['point', p[2][0], p[2][1]] } }, codes = [1, 2].map(i => MEP.verifierConstruction(petit, 'e=cercle(C,A,B) f=cercle(A,B,C) D=intersection(e,f,' + i + ')', D)).sort();
  egal(codes, ['faux', 'juste'], 'parallélogramme au compas');
  const d = MEP.figureDe(petit, 'D=image(A,translation,B,C)').point('D');
  egal(MEP.verifierConstruction(petit, 'D=point(' + d.join(',') + ')', D), 'deforme');
});
const plat = { objets: { A: ['point', 0, 0], B: ['point', 30, 0], C: ['point', 0, 10], E: ['point', 30, 10], K: ['intersection', 'AB', 'CE'] }, mesures: [{ nom: 'AK', valeur: g => g.distance('A', 'K'), unite: 'cm' }, { nom: 'x', calcul: v => v.AK.fois(2) }, { nom: 'p', valeur: () => 50, unite: '%' }] };
egal(MEP.figureDe(plat, '').mesures.map(m => m.texte), ['…', '…', '50' + String.fromCharCode(160) + '%']);
egal(MEP.figureDe(plat, '').mesure('p').texte(), '50');
egal(typeof MEP.verifierConstruction(tri, 'M=sur(d9,0.3)', () => true), 'string', 'support absent');
egal(MEP.verifierConstruction(Object.assign({ accepte: g => g.distance('A', 'BC') > 200 }, tri), 'I=milieu(A,B)', g => g.distance('A', 'BC') > 199 && g.estMilieu('I', 'A', 'B')), 'juste', 'accepte respecté');
const calc = { objets: { G: ['calcul', g => { const p = ['A', 'B', 'C'].map(g.point); return [0, 1].map(i => (p[0][i] + p[1][i] + p[2][i]) / 3); }], A: ['point', 0, 0], B: ['point', 90, 0], C: ['point', 0, 60] } };
egal(MEP.figureDe(calc, '').point('G'), [30, 20], 'calcul : g est utilisable, même pour un objet écrit plus loin');
essai('x=perpendiculaire(BC,A) H=intersection(x,BC) e=cercle(A,H) K=intersection(e,BC,1)', g => g.confondus('K', 'H') && g.perpendiculaire('AK', 'BC'), 'juste', 'tangence');
console.log('Figure dynamique : OK');
