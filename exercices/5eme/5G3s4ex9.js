/*
 * 5G3s4ex9.js — « Avec le centre : symétrie centrale »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const C = MEP.g5c, G = MEP.g3;
    const PAIRES = ['43', '31', '12', '24']; // sommets à construire, dans le nom L1 L2 L4 L3 de l'original
    return C.construire({
      id: '5G3s4ex9',
      titre: 'Avec le centre : symétrie centrale',
      preparer: function (alea) { return alea.melange([0, 1, 2, 3]).concat(alea.entier(0, 3)); },
      // Questions 1 et 2 : les deux diagonales sont tracées ; ensuite, trois points seulement.
      tirer: function (numero, alea, partie) {
        for (;;) {
          const q = C.tirer(alea, ['1243', PAIRES[partie.serie[numero - 1]]], G.lettres(alea, 5, 5)), d = q.nom.split('').map(function (n) { return G.distance(q.P[n], q.centre); });
          if (Math.abs(d[0] - d[1]) < 15) continue; // presque un rectangle : les deux cercles se confondraient
          return Object.assign(q, { aide: numero < 3 ? 'diagonales' : '', tracer: true, outils: ['regle', 'compas'] });
        }
      },
      etapes: C.etapesCentre,
      consigne: function (q) { return [MEP.html('p', {}, 'Construis les points ' + q.manque.join(' et ') + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme de centre ' + q.O + ', puis trace le quadrilatère ' + q.nom + '.'), MEP.html('p', { 'class': 'mode' }, G.ordre(q.manque))]; },
      explication: function (q) { const o = q.manque.map(function (n) { return C.tour(q.nom, n)[1]; }); return 'Les points ' + q.manque.join(' et ') + ' sont les symétriques des points ' + o.join(' et ') + ' par rapport à ' + q.O + '.'; },
      aide: C.aideCentre
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
