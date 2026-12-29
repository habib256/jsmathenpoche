/*
 * 6N5mesurer.js — mesurer à la règle sur un plan, puis écrire un nombre (6N5s2ex4 et 6N5s2ex5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « instruments », « nombres » et « 6N4fractions ». q.a et q.b : extrémités du segment à mesurer (30 unités = 1 cm).
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const M = MEP.mesurer6N5 = {
    DEPART: { x: 90, y: 340, rotation: 0 },
    segment: function (a, b, nom, lettre) { return { type: 'segment', a: a, b: b, nom: nom, lettre: lettre }; },
    // Longueur du segment en millimètres.
    millimetres: function (q) { return Math.round(MEP.geo.distance(q.a, q.b) / 3); },
    // Réponse : { texte, plan }. Seul le nombre écrit compte ; la règle est là pour mesurer.
    verifier: function (q, r, attendu) {
      if (!r || !r.texte) return 'vide';
      return MEP.fractions.verifierNombre(r.texte, attendu);
    },
    etapes: function (q) {
      const geo = MEP.geo;
      return [{ texte: 'Le zéro de la règle va sur une extrémité.', instruments: { regle: { x: q.a[0], y: q.a[1] } } },
        { texte: 'Le bord de la règle suit le segment. On lit ' + MEP.decimal(M.millimetres(q), 1).texte() + ' cm.', instruments: { regle: { rotation: geo.cap(q.a, q.b) } } }];
    },
    figure: function (exo, q, zone, objets) {
      const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], objets: objets, instruments: { regle: M.DEPART } });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(M.etapes(q)); }, bloquer: plan.bloquer };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
