/*
 * 6G7s2ex1.js — « Associer le pavé droit au patron »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGE = 800, HAUT = 400;
  const net = function (type, rang) { return MEP.patrons.PATRONS[type][rang]; };

  const exo = {
    id: '6G7s2ex1',
    titre: 'Associer le pavé droit au patron',
    essais: 1,
    modules: ['instruments', 'nombres', 'exercices/communs/6G7solides', 'exercices/communs/6G7patrons'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut désigner un patron !' },
    messages: { partiel: function () { return MEP.patrons.associer.messages.partiel; }, faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], types = alea.melange([type].concat(MEP.patrons.associer.intrus(type, 1, alea)));
      return { type: type, types: types, rangs: [alea.entier(0, 2), alea.entier(0, 2)] };
    },
    verifier: function (q, r) { return MEP.patrons.associer.verifier(q, r); },
    solution: function (q) { return MEP.patrons.associer.solution(q); },
    explication: function (q) { return MEP.patrons.associer.explication(q); },
    // Le pavé à gauche, les deux patrons à droite.
    place: function (q) { const P = MEP.patrons, t = P.taille(P.PAVES[q.type]); return [30 + (130 - t[0]) / 2, (HAUT + t[1]) / 2]; },
    nets: function (q) {
      const P = MEP.patrons;
      return q.types.map(function (t, i) { const b = P.bornes(net(t, q.rangs[i])); return P.deplacer(net(t, q.rangs[i]), 190 + 300 * i + (300 - b[2]) / 2, (HAUT - 30 - b[3]) / 2 + 30); });
    },
    etapes: function (q) { return MEP.patrons.associer.etapes(q, exo.place(q), exo.nets(q)[q.types.indexOf(q.type)]); },
    consigne: function () { return [MEP.html('p', {}, 'Désigne un patron de ce pavé.'), MEP.html('p', { 'class': 'mode' }, MEP.patrons.associer.note)]; },
    saisie: { type: 'choix', choix: [['A', 'Patron A'], ['B', 'Patron B']] },
    figure: function (q, zone) {
      const P = MEP.patrons, A = P.associer;
      return A.plan(zone, q, LARGE, HAUT, function (g) {
        const p = exo.place(q);
        P.pave(g, P.PAVES[q.type], p[0], p[1]);
        exo.nets(q).forEach(function (r, i) { P.dessiner(g, r); A.nom(g, 340 + 300 * i, 18, 'Patron ' + A.LETTRES[i]); });
      }, exo.etapes);
    },
    aide: function (zone) { MEP.patrons.associer.aide(zone, 'Élimine le patron où une longueur ne convient pas.'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
