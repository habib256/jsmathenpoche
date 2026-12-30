/*
 * 4G1s3ex1.js — « Une démonstration du théorème »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer', 'exercices/communs/4G1egalites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const mot = function (juste, a, b) { return ['mot', juste, [juste, a, b]]; };
  const ETAPES = [
    { texte: '1) Dans la figure 1 : Aire(MNOP) = {a}. Dans la figure 2 : Aire(ARST) = {b} et Aire(CISJ) = {c}.', champs: { a: ['expression', 'c²'], b: ['expression', 'a²'], c: ['expression', 'b²'] },
      corrige: '1) L’aire du carré MNOP est égale à c². L’aire du carré ARST est égale à a². L’aire du carré CISJ est égale à b².', explication: 'L’aire d’un carré est le carré de la longueur de son côté.' },
    { texte: '2) D’après la figure 1, on a : Aire(ABCD) − 4 × Aire(triangle) = Aire( {a} ) = {b}.', champs: { a: ['polygone', 'MNOP'], b: ['expression', 'c²'] }, autres: [{ a: 'OPMN' }],
      corrige: '2) D’après la figure 1 : Aire(ABCD) − 4 × Aire(triangle) = Aire(MNOP) = c².', explication: 'Quand on enlève les quatre triangles rectangles, il reste le carré de côté c.' },
    { texte: '3) D’après la figure 2, on a : Aire(ABCD) − 4 × Aire(triangle) = Aire( {a} ) + Aire( {b} ) = {c}.', champs: { a: ['polygone', 'ARST'], b: ['polygone', 'CISJ'], c: ['expression', 'a²+b²'] }, echange: ['a', 'b'], autres: [{ c: 'b²+a²' }],
      corrige: '3) D’après la figure 2 : Aire(ABCD) − 4 × Aire(triangle) = Aire(ARST) + Aire(CISJ) = a² + b².', explication: 'Quand on enlève les quatre triangles rectangles, il reste les carrés de côtés a et b.' },
    { texte: '4) En comparant les deux égalités précédentes, on déduit que : {a} = {b} + {c}.', champs: { a: ['expression', 'c²'], b: ['expression', 'a²'], c: ['expression', 'b²'] }, echange: ['b', 'c'],
      corrige: '4) Ainsi, on déduit que : c² = a² + b².', explication: 'Les deux grands carrés ont la même aire et on enlève les mêmes triangles : les aires qui restent sont égales.' },
    { texte: '5) Autrement dit : « Si un triangle est {a}, alors le carré de la longueur de son {b} est égal à la {c} des carrés des longueurs des deux autres côtés. »', champs: { a: mot('rectangle', 'isocèle', 'équilatéral'), b: mot('hypoténuse', 'aire', 'médiane'), c: mot('somme', 'différence', 'moitié') },
      corrige: '5) Si un triangle est rectangle, alors le carré de la longueur de son hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.', explication: 'C’est le théorème de Pythagore.' }
  ];

  const definir = function () {
    const g3 = MEP.g3;
    return MEP.g41.exerciceDemonstration({
      id: '4G1s3ex1',
      titre: 'Une démonstration du théorème',
      etapes: ETAPES,
      touches: ['a', 'b', 'c', '²', '+'],
      lettres: 'ABCDIJMNOPRST'.split(''),
      debut: function () { return 0; },
      enTete: function () {
        return ['Les quatre triangles rectangles de chaque figure ont les mêmes dimensions a, b et c.', 'On admet que les quadrilatères ABCD, MNOP (figure 1), ARST et CISJ (figure 2) sont des carrés.'];
      },
      dessiner: function (zone) { // côté du grand carré : a + b = 95 + 185
        const svg = g3.feuille(zone, [0, 0, 760, 370], 'Le même carré ABCD, découpé de deux façons', 'schema');
        g3.dessiner(svg, { points: { A: [50, 40], B: [330, 40], C: [330, 320], D: [50, 320], M: [145, 40], N: [330, 135], O: [235, 320], P: [50, 225] }, polygones: ['ABCD', 'MNOP'],
          mesures: { AM: 'a', MB: 'b', BN: 'a', NC: 'b', CO: 'a', OD: 'b', DP: 'a', PA: 'b' }, dedans: { MN: 'c', NO: 'c', OP: 'c', PM: 'c' } });
        g3.dessiner(svg, { points: { A: [430, 40], B: [710, 40], C: [710, 320], D: [430, 320], R: [525, 40], S: [525, 135], T: [430, 135], I: [710, 135], J: [525, 320] }, polygones: ['ABCD'], segments: ['RJ', 'TI', 'RI', 'TJ'],
          mesures: { AR: 'a', RB: 'b', BI: 'a', IC: 'b', CJ: 'b', JD: 'a', DT: 'b', TA: 'a' }, lettres: { S: [15, 17] } });
        g3.ecrire([190, 358], 'Figure 1', svg);
        g3.ecrire([570, 358], 'Figure 2', svg);
        g3.ecrire([628, 78], 'c', svg);
        g3.ecrire([488, 222], 'c', svg);
      },
      aide: function (zone) {
        MEP.g41.paragraphes(zone, ['L’aire d’un carré de côté 5 cm est 5 × 5 = 5², soit 25 cm². L’aire d’un carré de côté k est k².',
          'Repère les lettres a, b et c sur les figures. Dans chaque grand carré, enlève les quatre triangles rectangles et regarde ce qui reste.', 'Nomme un quadrilatère en tournant autour de lui, sans croiser.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
