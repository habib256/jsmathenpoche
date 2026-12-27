/*
 * 6G8s1ex5.js — « Reconnaître les figures de même aire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G8s1ex5',
    titre: 'Reconnaître les figures de même aire',
    questions: 5,
    essais: 2,
    modules: ['figures', 'choix', 'quadrillage', 'exercices/communs/numeration', 'nombres', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut désigner deux figures !', incomplet: 'Ta réponse est incomplète !', trop: 'Désigne seulement deux figures !' },
    // Deux figures ont N carreaux ; les autres N − k, N + k et N + k + 1. Carreaux plus étroits, puis plus petits, à la fin.
    tirer: function (numero, alea) {
      const n = 10 + numero % 5, k = alea.entier(1, 3);
      return { figures: alea.melange(MEP.aires.deuxFigures.tirer(alea, [n, n, n - k, n + k, n + k + 1])), px: numero > 2 ? 16 : 26, py: numero > 4 ? 16 : 26 };
    },
    valeur: function (cases) { return cases.length; },
    verifier: function (q, r) { return MEP.aires.deuxFigures.verifier(q, r, exo.valeur); },
    solution: function (q) { return MEP.aires.deuxFigures.paires(q, exo.valeur, true)[0]; },
    exemples: function (q) { return MEP.aires.deuxFigures.paires(q, exo.valeur, false).slice(0, 2).map(function (r) { return [r, 'faux']; }).concat([[['1'], 'incomplet'], [['1', '2', '3'], 'trop']]); },
    explication: function (q) {
      const s = exo.solution(q);
      return 'Les figures ' + s[0] + ' et ' + s[1] + ' ont chacune ' + q.figures[s[0] - 1].length + ' carreaux. Nombre de carreaux, dans l’ordre des figures : ' + q.figures.map(exo.valeur).join(', ') + '.';
    },
    consigne: function (q, champ) { return MEP.aires.deuxFigures.consigne(champ, 'la même aire'); },
    saisie: { type: 'cases', choix: [1, 2, 3, 4, 5].map(function (i) { return [String(i), 'Figure ' + i]; }), colonnes: 2 },
    figure: function (q, zone, champ) { return MEP.aires.deuxFigures.figure(q, zone, champ, exo.valeur, 'carreaux'); },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:520px' }), a = [[0, 0], [1, 0], [0, 1], [1, 1]], b = [[0, 0], [1, 0], [2, 0], [3, 0]];
      zone.append(A.p('Exemple : ces deux figures n’ont pas la même forme. Ont-elles la même aire ?'), d);
      const g = A.quadriller(d, { colonnes: 10, lignes: 4, gauche: 0, formes: A.contours(a).concat([A.contours(b)[0].map(function (p) { return [p[0] + 4, p[1]]; })]), titre: 'Un carré de 4 carreaux et une bande de 4 carreaux' });
      A.numeroter(g, a);
      A.numeroter({ groupe: g.groupe, place: function (x, y) { return g.place(x + 4, y); } }, b);
      zone.append(A.liste(['Compte les carreaux de chaque figure, rangée par rangée, et note le résultat.', 'Le carré et la bande ont chacun 4 carreaux : ils ont la même aire.', 'Cherche ensuite deux figures qui ont le même nombre de carreaux.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
