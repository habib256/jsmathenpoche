/*
 * 6G1s3ex3.js — « Retrouver le(s) bon(s) point(s) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const X = [101.3, 193.8, 250.5, 322.2, 412.2, 455, 564.2, 664.9], LIGNES = [[1, 2, 3, 4, 5, 6, 7, 8]];
  const S = 'segment', D = 'demi-droite';
  // Une ligne par question, comme dans l'original (points numérotés de gauche à droite).
  const QUESTIONS = [
    { mode: 'et', pris: [[S, 1, 4], [S, 2, 5]], sauf: [] },
    { mode: '', pris: [[D, 1, 2]], sauf: [[D, 3, 6]] },
    { mode: 'et', pris: [[D, 6, 4], [D, 4, 8]], sauf: [] },
    { mode: 'et', pris: [[D, 4, 8], [D, 5, 3]], sauf: [] },
    { mode: '', pris: [[D, 3, 7]], sauf: [[D, 4, 5]] },
    { mode: 'et', pris: [[D, 7, 6], [D, 2, 4]], sauf: [[S, 3, 5]] },
    { mode: 'ou', pris: [[S, 1, 2], [S, 5, 6]], sauf: [] },
    { mode: 'ou', pris: [[S, 3, 5], [D, 6, 8]], sauf: [[S, 4, 7]] },
    { mode: '', pris: [[D, 7, 2]], sauf: [[D, 5, 6], [D, 2, 1]] },
    { mode: 'ou', pris: [[D, 6, 4], [D, 5, 8]], sauf: [[S, 2, 1], [S, 6, 7]] }
  ];
  const definir = function () {
    const g1 = MEP.g1;
    const exo = g1.retrouver({
      id: '6G1s3ex3',
      titre: 'Retrouver le(s) bon(s) point(s)',
      modules: ['figures', 'exercices/communs/6G1'],
      tirer: function (numero, alea) { return { question: QUESTIONS[numero - 1], lettres: alea.lettres(8) }; },
      solution: function (q) { return g1.points(q.question, LIGNES).map(function (k) { return q.lettres[k - 1]; }).sort(); },
      saisie: { type: 'cases', colonnes: 4, choix: function (q) { return q.lettres.slice().sort().map(function (l) { return [l, l]; }); } },
      figure: function (q, zone) {
        const svg = g1.feuille(zone, 720, 130, 'Ligne qui porte les points ' + q.lettres.join(', ') + ', dans cet ordre'), fond = MEP.svg('g', {}, svg);
        MEP.trait([15, 80], [705, 80], svg);
        X.forEach(function (x, i) { MEP.trait([x, 71], [x, 89], svg); g1.ecrire(svg, x, 46, q.lettres[i]); });
        return { corriger: function () { exo.solution(q).forEach(function (l) { g1.entourer(svg, [X[q.lettres.indexOf(l)], 80], 15); }); } };
      }
    });
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
