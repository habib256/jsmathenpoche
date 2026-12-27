/*
 * 6G1s3ex4.js — « Retrouver le(s) bon(s) point(s) (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Figure d'après les mesures du fichier d'origine : 23 points à l'intersection de neuf droites.
  const LIGNES = [[1, 2, 3, 4, 6, 7], [1, 8, 9, 10, 11, 13], [1, 14, 15, 16, 17, 18], [1, 19, 20, 21, 22], [23, 19, 14, 8, 2], [23, 20, 15, 9, 3], [23, 21, 16, 10, 4, 5], [23, 22, 17, 11, 12, 7], [18, 13, 12, 6, 5]];
  const BOUTS = [[[72.3, 40.6], [690, 77.7]], [[72.3, 40.6], [696, 149]], [[72.3, 40.6], [672, 216.2]], [[72.3, 40.6], [404.8, 200.1]], [[95, 211.2], [315.5, 32.1]], [[95, 211.2], [433.8, 32.9]], [[95, 211.2], [578.5, 32.4]], [[95, 211.2], [678, 58.1]], [[441, 217.6], [554, 32.6]]];
  const S = 'segment', D = 'demi-droite', T = 'droite';
  const QUESTIONS = [
    { mode: 'et', pris: [[S, 1, 4], [S, 2, 7]], sauf: [] },
    { mode: 'et', pris: [[D, 8, 9], [D, 13, 11]], sauf: [] },
    { mode: '', pris: [[T, 23, 2]], sauf: [[S, 19, 8]] },
    { mode: '', pris: [[S, 15, 18]], sauf: [[T, 23, 5]] },
    { mode: 'et', pris: [[T, 14, 17], [D, 23, 21]], sauf: [] },
    { mode: '', pris: [[T, 20, 9]], sauf: [[S, 20, 9]] },
    { mode: '', pris: [[D, 12, 23]], sauf: [[S, 17, 12]] },
    { mode: 'ou', pris: [[D, 17, 18], [D, 11, 13]], sauf: [[S, 22, 12]] },
    { mode: '', pris: [[T, 9, 10]], sauf: [[D, 8, 1], [S, 11, 13]] },
    { mode: 'ou', pris: [[D, 13, 5], [D, 13, 1]], sauf: [[T, 22, 7], [T, 19, 2]] }
  ];
  const definir = function () {
    const g1 = MEP.g1, droites = BOUTS.map(function (d) { return d.map(function (p) { return [p[0] * 1.06 - 45, p[1] * 1.9 - 30]; }); }), points = [null];
    for (let n = 1; n <= 23; n++) {
      const l = LIGNES.map(function (x, i) { return x.indexOf(n) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; });
      points.push(g1.croisement(droites[l[0]], droites[l[1]]));
    }
    const exo = g1.retrouver({
      id: '6G1s3ex4',
      titre: 'Retrouver le(s) bon(s) point(s) (bis)',
      modules: ['figures', 'exercices/communs/6G1'],
      droites: droites, lieux: points, lignes: LIGNES,
      preparer: function (alea) { return alea.lettres(23); }, // les mêmes noms pendant toute la partie
      tirer: function (numero, alea, partie) { return { question: QUESTIONS[numero - 1], lettres: partie.serie }; },
      solution: function (q) { return g1.points(q.question, LIGNES).map(function (k) { return q.lettres[k - 1]; }).sort(); },
      saisie: { type: 'cases', colonnes: 4, choix: function (q) { return q.lettres.slice().sort().map(function (l) { return [l, l]; }); } },
      figure: function (q, zone) {
        const svg = g1.feuille(zone, 720, 400, 'Neuf droites et leurs 23 points d’intersection, tous nommés'), traits = droites.map(function (d) { return { a: d[0], b: d[1] }; }), noms = [];
        traits.forEach(function (t) { MEP.trait(t.a, t.b, svg); });
        points.slice(1).forEach(function (p, i) {
          const l = g1.placer(g1.autour(p, 15).concat(g1.autour(p, 19), g1.autour(p, 23)), traits.concat(noms), [0, 0, 720, 400], 14);
          noms.push({ p: l });
          MEP.svg('circle', { cx: p[0], cy: p[1], r: 3.2, fill: '#1c2733' }, svg);
          g1.ecrire(svg, l[0], l[1], q.lettres[i], { style: 'font-size:19px' });
        });
        return { corriger: function () { exo.solution(q).forEach(function (l) { g1.entourer(svg, points[q.lettres.indexOf(l) + 1], 11); }); } };
      }
    });
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
