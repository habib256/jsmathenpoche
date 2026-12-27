/*
 * 6G7s2ex2.js — « Associer le patron au pavé droit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGE = 860, HAUT = 350;

  const exo = {
    id: '6G7s2ex2',
    titre: 'Associer le patron au pavé droit',
    essais: 1,
    modules: ['instruments', 'nombres', 'exercices/communs/6G7solides', 'exercices/communs/6G7patrons'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut désigner un pavé !' },
    messages: { partiel: function () { return MEP.patrons.associer.messages.partiel; }, faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1];
      return { type: type, rang: alea.entier(0, 2), types: alea.melange([type].concat(MEP.patrons.associer.intrus(type, 2, alea))) };
    },
    verifier: function (q, r) { return MEP.patrons.associer.verifier(q, r); },
    solution: function (q) { return MEP.patrons.associer.solution(q); },
    explication: function (q) { return MEP.patrons.associer.explication(q); },
    // Le patron à gauche, couché comme dans l'original ; les trois pavés à droite.
    net: function (q) { const P = MEP.patrons, r = P.tourner(P.PATRONS[q.type][q.rang]), b = P.bornes(r); return P.deplacer(r, 25 + (345 - b[2]) / 2, (HAUT - b[3]) / 2); },
    place: function (q, i) { const P = MEP.patrons, t = P.taille(P.PAVES[q.types[i]]); return [405 + 150 * i + (140 - t[0]) / 2, (HAUT + t[1]) / 2]; },
    etapes: function (q) { return MEP.patrons.associer.etapes(q, exo.place(q, q.types.indexOf(q.type)), exo.net(q)); },
    consigne: function () { return [MEP.html('p', {}, 'Voici un patron d’un pavé droit. Désigne ce pavé.'), MEP.html('p', { 'class': 'mode' }, MEP.patrons.associer.note)]; },
    saisie: { type: 'choix', choix: [['A', 'Pavé A'], ['B', 'Pavé B'], ['C', 'Pavé C']] },
    figure: function (q, zone) {
      const P = MEP.patrons, A = P.associer;
      return A.plan(zone, q, LARGE, HAUT, function (g) {
        P.dessiner(g, exo.net(q));
        q.types.forEach(function (t, i) { const p = exo.place(q, i); P.pave(g, P.PAVES[t], p[0], p[1]); A.nom(g, 475 + 150 * i, 40, 'Pavé ' + A.LETTRES[i]); });
      }, exo.etapes);
    },
    aide: function (zone) { MEP.patrons.associer.aide(zone, 'Élimine les pavés dont une longueur ne se retrouve pas sur le patron.'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
