/*
 * tests/paquets/transformations.js — essais des calculs sur les transformations
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/transformations.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
for (let noms = ['transformations'], i = 0; i < noms.length; i++) { require('../../' + noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
let n = 0;
const egal = (vu, but, ou) => { n++; assert.deepStrictEqual(vu, but, ou); };
const O = [100, 100];
egal(MEP.image([150, 100], ['rotation', O, 90, 'direct']), [100, 50], 'quart de tour direct : vers le haut de l’écran');
egal(MEP.image([150, 100], ['rotation', O, 90, 'indirect']), [100, 150]);
egal(MEP.image([150, 120], ['centrale', O]), [50, 80]);
egal(MEP.image([5, 6], ['translation', [1, 1], [4, -1]]), [8, 4]);
egal(MEP.image([5, 6], ['axiale', [0, 0], [0, 9]]), [-5, 6]);
egal(MEP.image([5, 6], ['axiale', [0, 0], [3, 3]]), [6, 5]);
egal(MEP.image([5, 6], ['axiale', [0, 0], [0, 9]], 0.5), [0, 6]);
const R = (a, s, c) => ['rotation', c || O, a, s];
[[R(270, 'direct'), R(90, 'indirect'), true], [R(180, 'direct'), ['centrale', O], true], [R(60, 'direct'), R(60, 'indirect'), false], [['translation', [0, 0], [1, 2]], ['translation', [5, 5], [6, 7]], true], [['axiale', [0, 0], [1, 1]], ['axiale', [5, 5], [2, 2]], true], [R(0, 'direct'), R(360, 'direct'), true]]
  .forEach(([t, u, v]) => egal(MEP.memeTransformation(t, u), v, JSON.stringify([t, u])));
[[R(60, 'direct'), 'juste'], [R(300, 'indirect'), 'juste'], [R(60, 'indirect'), 'sens'], [R(50, 'direct'), 'angle'], [R(60, 'direct', [0, 0]), 'centre'], [R(50, 'direct', [0, 0]), 'faux'], [['centrale', O], 'angle'], [['axiale', O, [0, 0]], 'genre'], [R('', 'direct'), 'vide'], [null, 'vide']]
  .forEach(([t, c]) => egal(MEP.comparerTransformation(t, R(60, 'direct')), c, JSON.stringify(t)));
egal(MEP.comparerTransformation(['translation', [1, 2], [0, 0]], ['translation', [0, 0], [1, 2]]), 'sens');
egal(MEP.comparerTransformation(['translation', [1, 3], [0, 0]], ['translation', [0, 0], [1, 2]]), 'vecteur');
egal(MEP.comparerTransformation(['axiale', [1, 3], [0, 0]], ['axiale', [0, 0], [1, 2]]), 'axe');
[['60', 60, 'juste'], ['-60', 60, 'sens'], ['', 60, 'vide'], ['0', 60, 'faux'], ['-90', 270, 'juste'], ['180', -180, 'juste'], ['3;-2', '3;-2', 'juste'], ['-3;2', '3;-2', 'sens'], ['3;2', '3;-2', 'faux']].forEach(([r, a, c]) => egal(MEP.comparerCalque({ calque: r }, a), c, r));
egal([MEP.comparerCalque('150', 60, { ordre: 4 }), MEP.comparerCalque('62', 60, { tolerance: 2 })], ['juste', 'juste']);
const V = { vecteur: [3, 1], origine: [1, 2] };
[['1;2 4;3', 'juste'], ['2;2 5;3', 'origine'], ['4;3 1;2', 'sens'], ['1;2 4;4', 'faux'], ['', 'vide'], ['1;2 1;2', 'nul']].forEach(([r, c]) => egal(MEP.comparerVecteurTrace({ vecteur: r }, V), c, r));
egal(MEP.comparerVecteurTrace('2;2 5;3', { vecteur: [3, 1] }), 'juste');
egal(MEP.comparerVecteurTrace('1.1;2 4;3.1', V, { tolerance: 0.2 }), 'juste');
[['8;100;40', 'juste'], ['8;100;50', 'faux'], ['6;100;40', 'ecartement'], ['16;50;20', 'juste'], ['8;100;', 'incomplet'], ['', 'vide']].forEach(([r, c]) => egal(MEP.verifierCompas({ compas: r }, { longueur: 8, cible: 3.2 }), c, r));
egal(MEP.imageFormes([['polygone', [[100, 50], [150, 100]]], ['cercle', [150, 100], 10]], R(90, 'direct')), [['polygone', [[50, 100], [100, 50]]], ['cercle', [100, 50], 10]]);
egal(MEP.comparerTransformation(R('22,5', 'direct'), R(22.5, 'direct')), 'juste', 'angle tapé avec une virgule');
console.log('transformations : ' + n + ' essais, OK');
