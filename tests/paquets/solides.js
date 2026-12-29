/*
 * tests/paquets/solides.js — calculs du paquet « solides »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/solides.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['solides'], i = 0; i < noms.length; i++) { require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
const egal = (a, b, t) => assert.deepStrictEqual(a, b, t), pres = (a, b, t) => assert(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), (t || '') + ' : ' + a + ' au lieu de ' + b);
const nombre = t => Function('cos', 'sin', 'tan', 'V', 'return ' + t.replace(/√(\d+(?:,\d+)?|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))/g, 'V($1)').replace(/(\d+),(\d+)/g, '$1.$2').replace(/³/g, '**3').replace(/²/g, '**2').replace(/×/g, '*').replace(/−/g, '-').replace(/π/g, 'Math.PI'))(...['cos', 'sin', 'tan'].map(f => x => Math[f](x * Math.PI / 180)), Math.sqrt);

// Volumes et aires, comparés à un calcul indépendant.
const tous = [['pave', { longueur: 5, largeur: 3, hauteur: '2,5' }], ['cube', { cote: 4 }], ['prisme', { base: [[0, 0], [4, 0], [0, 3]], hauteur: 6 }], ['prisme', { cotes: 6, cote: 2, hauteur: 5 }], ['pyramide', { cotes: 4, cote: 6, hauteur: 4 }], ['pyramide', { base: [[0, 0], [4, 0], [4, 3], [0, 3]], sommet: [0, 0, 5] }],
  ['tetraedre', { arete: 3 }], ['octaedre', { arete: 2 }], ['dodecaedre', { arete: 2 }], ['icosaedre', { arete: 2 }], ['cylindre', { rayon: 2, hauteur: 5 }], ['cone', { rayon: 3, hauteur: 4 }], ['tronc', { rayon: 4, petit: 2, hauteur: 3 }], ['sphere', { rayon: 3 }], ['demi-boule', { rayon: 3 }]];
const V = MEP.vecteurs3;
tous.forEach(([g, d]) => {
  const s = MEP.solide(g, d), n = s.sommets.length;
  if (!n) return;
  egal(n - s.aretes.length + s.faces.length, 2, 'Euler ' + g);
  const c = V.moyenne(s.sommets), aire = s.faces.reduce((a, f) => a + V.norme(V.normale(f.map(i => s.sommets[i]))) / 2, 0);
  const vol = s.faces.reduce((v, f) => { const p = f.map(i => s.sommets[i]); return v + Math.abs(V.scalaire(V.normale(p), V.moins(p[0], c))) / 6; }, 0);
  pres(nombre(s.volume), vol, 'volume ' + g);
  if (s.aire) pres(nombre(s.aire), aire, 'aire ' + g);
});
pres(nombre(MEP.solide('cone', { rayon: 3, hauteur: 4 }).aire), Math.PI * 24);
pres(nombre(MEP.solide('tronc', { rayon: 4, petit: 2, hauteur: 3 }).volume), Math.PI * 28);
egal(MEP.solide('cylindre', { rayon: 2, hauteur: '4,5' }).volume, 'π×2²×4,5');
assert.throws(() => MEP.solide('patate'), /inconnu/);

// Sections.
const cube = MEP.solide('cube', { cote: 4, noms: 'ABCDEFGH' }), nature = (s, p) => MEP.sectionSolide(s, p).map(x => x.nature + (x.sommets ? x.sommets.length : ''));
egal([nature(cube, { hauteur: 1 }), nature(cube, { points: ['A', 'C', 'H'] }), nature(cube, { hauteur: 9 })], [['polygone4'], ['polygone3'], []]);
egal(nature(cube, { point: 'centre', normale: [1, 1, 1] }), ['polygone6'], 'hexagone');
const cone = MEP.solide('cone', { rayon: 3, hauteur: 6 });
pres(MEP.sectionSolide(cone, { hauteur: 4 })[0].rayon, 1);
pres(MEP.sectionSolide(MEP.solide('sphere', { rayon: 5 }), { hauteur: 8 })[0].rayon, 4);
egal(nature(cone, { points: ['sommet', 'base', ['cercle', 'base', 0]] }), ['polygone3']);
egal(nature(MEP.solide('cylindre', { rayon: 2, hauteur: 5 }), { point: [1, 0, 0], normale: [1, 0, 0] }), ['polygone4']);
const pts = { I: ['milieu', 'A', 'E'], J: ['milieu', 'B', 'F'], K: ['milieu', 'C', 'G'], L: ['milieu', 'D', 'H'], M: ['milieu', 'A', 'B'] };
[['I J K L', 'juste'], ['K J I L', 'juste'], ['L I J K', 'juste'], ['I K J L', 'croise'], ['I J K', 'incomplet'], ['', 'vide'], ['I J K M', 'plan'], ['A B C D', 'faux']].forEach(([r, c]) => egal(MEP.verifierSection(cube, r, ['IJKL'], pts), c, r));
[['A C', 'juste'], ['C A', 'juste'], ['A', 'manque'], ['A C D', 'trop'], ['A D', 'faux'], ['', 'vide']].forEach(([r, c]) => egal(MEP.comparerElements(r, 'A C'), c, r));

// Patrons : les faces gardent leurs longueurs, l'ouverture à t = 0 rend le solide, l'angle du cône est exact.
const dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
[cube, MEP.solide('prisme', { base: [[0, 0], [4, 0], [1, 3]], hauteur: 5 }), MEP.solide('pyramide', { cotes: 5, cote: 3, hauteur: 4 }), MEP.solideInscrit(cube, 'ABCE'), MEP.solide('octaedre', { arete: 2 }), MEP.solide('dodecaedre', { arete: 2 }), MEP.solide('tronc', { cotes: 4, cote: 4, hauteur: 2, rapport: '1/2' })].forEach(s => {
  const arbre = MEP.arbrePatron(s), f = MEP.ouvertureSolide(s, arbre), p = MEP.patron(s);
  s.faces.forEach((x, i) => x.forEach((k, j) => {
    pres(dist(f(0)[i][j], s.sommets[k]), 0, 'fermé');
    const l = x[(j + 1) % x.length];
    [.3, 1].forEach(t => pres(dist(f(t)[i][j], f(t)[i][(j + 1) % x.length]), dist(s.sommets[k], s.sommets[l]), 'longueur ' + s.genre));
    pres(dist(p.pieces[i].contour[j], p.pieces[i].contour[(j + 1) % x.length]), dist(s.sommets[k], s.sommets[l]), 'patron ' + s.genre);
    pres(V.scalaire(f.normale, V.moins(f(1)[i][j], f(1)[arbre.indexOf(null)][0])), 0, 'à plat ' + s.genre);
  }));
  // Aucune face posée sur une autre : le centre de chacune n'est dans aucune autre.
  const dedans = (c, q) => { let o = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if (c[i][1] > q[1] !== c[j][1] > q[1] && q[0] < (c[j][0] - c[i][0]) * (q[1] - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) o = !o; return o; };
  if (s.genre !== 'dodecaedre') p.pieces.forEach((a, i) => { const q = [0, 1].map(k => a.contour.reduce((v, x) => v + x[k], 0) / a.contour.length); p.pieces.forEach((b, j) => assert(i === j || !dedans(b.contour, q), 'faces superposées : ' + s.genre)); });
});
egal(MEP.patron(cube, { arbre: { EFGH: 'BCGF' } }).pieces.length, 6);
assert.throws(() => MEP.patron(cube, { arbre: { EFGH: 'ABCD' } }), /sans arête commune/);
assert.throws(() => MEP.patron(MEP.solide('sphere')), /Pas de patron/);
let m = MEP.mesuresPatron(MEP.solide('cone', { rayon: 3, hauteur: 4 }));
pres(m.generatrice, 5); pres(m.angle, 216);
m = MEP.mesuresPatron(MEP.solide('tronc', { rayon: 4, petit: 2, hauteur: Math.sqrt(12) }));
pres(m.generatrice, 8); pres(m.interieur, 4); pres(m.angle, 180);
pres(MEP.mesuresPatron(MEP.solide('cylindre', { rayon: 3, hauteur: 2 })).longueur, 6 * Math.PI);
egal(MEP.mesuresPatron(MEP.solide('cone', { rayon: 3, hauteur: 4 }), { angle: 100 }).angle, 100);

// Réglages.
const att = { AB: '3', BC: '4', CA: '5', hauteur: '6' }, regl = (r, o) => MEP.comparerReglages(r, att, o), perm = { permutables: [['AB', 'BC', 'CA']] };
egal(regl({ AB: '3', BC: '4', CA: '5', hauteur: '6' }).code, 'juste');
egal(regl({ AB: '4', BC: '5', CA: '3', hauteur: '6' }), { code: 'faux', justes: ['hauteur'], fautes: ['AB', 'BC', 'CA'] });
egal(regl({ AB: '4', BC: '5', CA: '3', hauteur: '6' }, perm).code, 'juste');
egal(regl({ AB: '4', BC: '4', CA: '3', hauteur: '6' }, perm), { code: 'faux', justes: ['AB', 'CA', 'hauteur'], fautes: ['BC'] });
egal([regl({}).code, regl({ AB: '3' }).code], ['vide', 'incomplet']);
egal(['18.8', '18.9', '18.7', '19'].map(v => MEP.comparerReglages({ longueur: v }, { longueur: '18.8' }, { tolerance: { longueur: '0.1' } }).code), ['juste', 'juste', 'juste', 'faux']);

// Perspective à tracer.
const pave = MEP.traitsSolide(['pave', { longueur: 4, largeur: 2, hauteur: 3 }], { origine: [2, 8], fuyante: [1, -.5] });
egal(pave.length, 12); egal(pave.filter(t => t[0] === 'c').length, 3, 'trois arêtes cachées');
egal(MEP.ecrireTraits(pave.filter(t => t[0] === 'c')), 'c:2;8_4;7 c:4;4_4;7 c:4;7_8;7');
egal(MEP.ecrireTraits([['p', [3, 4], [1, 2]]]), 'p:1;2_3;4');
egal(MEP.ecrireTraits(MEP.lireTraits('c:3;4_4;5 p:1;2_3;4')), 'p:1;2_3;4 c:3;4_4;5');
const but = 'p:0;0_4;0 c:0;0_0;3';
[['', 'vide'], [but, 'juste'], ['c:0;0_0;3 p:0;0_4;0', 'juste'], ['p:0;0_2;0 p:2;0_4;0 c:0;0_0;3', 'juste'], ['p:0;0_4;0', 'incomplet'], ['p:0;0_4;0 p:0;0_0;3', 'style'], [but + ' p:1;1_2;2', 'trop'], ['p:0;0_4;0 c:0;0_1;3', 'faux'], ['p:0;0_2;0 c:0;0_0;3', 'faux']].forEach(([r, c]) => egal(MEP.comparerTraits(r, but).code, c, r));
egal(MEP.comparerTraits('p:5;5_6;6', [but, 'p:5;5_6;6']).code, 'juste', 'autre perspective prévue');

// Globe.
egal([MEP.coordonneesTerre(-20, 55), MEP.coordonneesTerre(0, -180), MEP.ecrireLatitude(-20), MEP.ecrireLongitude('55'), MEP.ecrireLongitude(-70), MEP.ecrireLatitude(0)], ['-20;55', '0;180', '20° Sud', '55° Est', '70° Ouest', '0°']);
const T = (latitude, ns, longitude, eo) => ({ latitude, ns, longitude, eo });
[[T('20', 'S', '55', 'E'), 'juste'], [T('20°', 'S', '55°', 'E'), 'juste'], [T('', '', '', ''), 'vide'], [T('20', '', '55', 'E'), 'incomplet'], [T('20', 'S', '', 'E'), 'incomplet'], [T('20', 'N', '55', 'E'), 'hemisphere'], [T('55', 'S', '20', 'E'), 'inverse'], [T('20', 'S', '45', 'E'), 'longitude'], [T('30', 'S', '55', 'E'), 'latitude'], [T('30', 'N', '45', 'E'), 'faux'], [T(',5', 'S', '55', 'E'), 'ecriture']].forEach(([r, c]) => egal(MEP.comparerCoordonneesTerre(r, [-20, 55]), c, JSON.stringify(r)));
egal(['O', 'W', 'E'].map(l => MEP.comparerCoordonneesTerre(T('30', 'N', '70', l), [30, -70])), ['juste', 'juste', 'hemisphere']);
egal(MEP.comparerCoordonneesTerre(T('0', '', '180', 'O'), [0, 180]), 'juste');

// Liquide : débit constant.
pres(MEP.niveauLiquide(MEP.solide('cylindre', { rayon: 2, hauteur: 6 }), .5), 3);
assert(Math.abs(MEP.niveauLiquide(MEP.solide('cone', { rayon: 3, hauteur: 6, renverse: true }), 1 / 8) - 3) < .02);
assert(Math.abs(MEP.niveauLiquide(MEP.solide('sphere', { rayon: 3 }), .5) - 3) < .02);
assert(Math.abs(MEP.niveauLiquide(MEP.solide('pyramide', { cotes: 4, cote: 3, hauteur: 6 }), 7 / 8) - 3) < .02);

// Relecture : cas trouvés faux.
const S = MEP.solide, perce = S('assemblage', { parties: [{ genre: 'cube', cote: 4 }, { genre: 'cylindre', rayon: 1, hauteur: 2, place: [2, 2, 0], creux: true }] });
assert(Math.abs(MEP.niveauLiquide(perce, (16 - Math.PI) * 2 / (64 - 2 * Math.PI)) - 2) < .02, 'le trou se retire');
egal(MEP.sectionSolide(perce, { hauteur: 1 }).map(x => !!x.creux), [false, true]);
const hexa = S('pyramide', { cotes: 6, cote: 3, hauteur: 5, noms: 'ABCDEFS' }), tiers = {};
['I', 'J', 'K', 'L', 'M', 'N'].forEach((n, i) => { tiers[n] = ['sur', 'S', 'ABCDEF'[i], 1 / 3]; });
egal([['A', 'D', 'S', 'I', 'L'], ['I', 'J', 'D', 'E'], ['I', 'J', 'C', 'D']].map(l => MEP.coplanaires(hexa, l, tiers)), [true, true, false]);
pres(S('pave', { longueur: '7/3', largeur: 3, hauteur: 2 }).sommets[1][0], 7 / 3);
pres(nombre(S('pave', { longueur: '7/3', largeur: 3, hauteur: 2 }).volume), 14);
egal([MEP.comparerReglages({ a: '0' }, { a: 0 }).code, MEP.comparerElements('AB AB', 'AB AC')], ['juste', 'manque']);
egal([T('20', 'Sud', '55', 'Est'), T('20', 's', '55', 'e'), T('−20', 'S', '55', 'E')].map(r => MEP.comparerCoordonneesTerre(r, [-20, 55])), ['juste', 'juste', 'ecriture']);
egal(MEP.comparerCoordonneesTerre(T('90', 'N', '40', 'E'), [90, 0]), 'juste');
console.log('Solides : OK');
