/*
 * 6G4s3ex3.js — « Reconnaître la nature d’un angle avec l’équerre »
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
    id: '6G4s3ex3',
    titre: 'Reconnaître la nature d’un angle avec l’équerre',
    questions: 5,
    essais: 2,
    modules: ['rapporteur', 'instruments', 'choix', 'exercices/communs/6G4equerre'],
    styles: ['instruments'],
    remarques: { vide: 'Pose l’équerre sur l’angle, puis choisis une réponse !' },
    messages: { place: 'L’équerre est mal placée !', faux: 'Faux !' },
    // Chaque nature sort au moins une fois ; les deux dernières questions ont deux natures différentes.
    preparer: function (alea) { return alea.melange(['aigu', 'droit', 'obtus'].concat(alea.melange(['aigu', 'droit', 'obtus']).slice(0, 2))); },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1];
      return { cote: alea.signe() * alea.entier(5, 170), sens: alea.signe(), mesure: n === 'aigu' ? alea.entier(81, 85) : n === 'droit' ? 90 : alea.entier(95, 99) };
    },
    verifier: function (q, r) {
      const E = MEP.angleEquerre;
      if (!r || !r.texte) return 'vide';
      if (!E.bienPosee(q, E.SOMMET, r.plan.instruments.equerre)) return 'place';
      return r.texte === E.nature(q.mesure) ? 'juste' : 'faux';
    },
    solution: function (q) { return MEP.angleEquerre.nature(q.mesure); },
    etapes: function (q) {
      const E = MEP.angleEquerre;
      return [{ texte: 'Le coin de l’équerre est sur le sommet et un de ses bords suit un côté : cet angle ' + E.phrase(q.mesure) + '.', instruments: { equerre: E.pose(q, E.SOMMET) } }];
    },
    explication: function (q) { return 'Cet angle ' + MEP.angleEquerre.phrase(q.mesure) + '.'; },
    consigne: function () { return 'À l’aide de l’équerre, on peut dire que cet angle semble :'; },
    saisie: { type: 'choix', choix: [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']] },
    figure: function (q, zone) {
      const plan = MEP.angleEquerre.plan(zone, q, false); // sans le codage : il donnerait la réponse
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) { MEP.angleEquerre.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
