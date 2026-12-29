/*
 * 5G2s2ex1.js — « Triangles quelconques »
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
    id: '5G2s2ex1',
    titre: 'Triangles quelconques',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    get remarques() { return MEP.t5.remarques; },
    get messages() { return Object.assign({ somme: 'Ton calcul est incomplet !' }, MEP.t5.messages); },
    tirer: function (numero, alea) {
      const a = alea.entier(60, 129), b = alea.entier(10, 170 - a), n = MEP.g3.lettres(alea, 3, 3), angles = alea.melange([a, b, 180 - a - b]);
      return { lettres: n, angles: angles, cherche: alea.entier(0, 2), figure: numero < 6, tour: alea.entier(-12, 12), miroir: alea.signe() };
    },
    connus: function (q) { return [0, 1, 2].filter(function (i) { return i !== q.cherche; }).map(function (i) { return q.angles[i]; }); },
    bon: function (q) { return q.angles[q.cherche]; },
    partiels: function (q) { const c = exo.connus(q); return { somme: c[0] + c[1] }; },
    saisie: function () { return MEP.t5.saisie; },
    verifier: function (q, r) { return MEP.t5.juger(exo.bon(q), r, exo.partiels(q)); },
    solution: function (q) { return exo.bon(q) + '°'; },
    exemples: function (q) { return MEP.t5.exemples(exo.bon(q), exo.partiels(q)); },
    dessin: function (q, tout) {
      const textes = {};
      q.angles.forEach(function (a, i) { textes[i] = i !== q.cherche || tout ? a + '°' : '?'; });
      return { noms: q.lettres, angles: q.angles, tour: q.tour, miroir: q.miroir, textes: textes };
    },
    explication: function (q) {
      const c = exo.connus(q), s = c[0] + c[1], l = [MEP.t5.dire('La somme des mesures des trois angles d’un triangle est égale à 180°. ' + c[0] + ' + ' + c[1] + ' = ' + s + ' et 180 − ' + s + ' = ' + exo.bon(q) + '. ' + (q.figure ? 'L’angle ' + MEP.t5.angle(q.lettres, q.cherche) : 'Le troisième angle') + ' mesure ' + exo.bon(q) + '°.')];
      return q.figure ? l : l.concat(MEP.t5.schema(exo.dessin(q, true), 'Triangle dont les angles mesurent ' + q.angles.join(', ') + ' degrés'));
    },
    consigne: function (q, champ) {
      const c = exo.connus(q);
      return q.figure ? MEP.g3.phrase('La mesure de l’angle ' + MEP.t5.angle(q.lettres, q.cherche) + ' est : {reponse}', champ)
        : MEP.g3.phrase('Si deux des angles d’un triangle mesurent ' + c[0] + '° et ' + c[1] + '°, alors la mesure du troisième angle est : {reponse}', champ);
    },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return; }
      const nom = 'Triangle ' + q.lettres.join('');
      MEP.t5.triangle(zone, exo.dessin(q), nom);
      return { corriger: function () { MEP.vider(zone); MEP.t5.triangle(zone, exo.dessin(q, true), nom); } };
    },
    aide: function (zone) {
      MEP.t5.triangle(zone, { noms: ['R', 'S', 'T'], angles: [80, 65, 35], textes: { 0: '?', 1: '65°', 2: '35°' } }, 'Triangle RST : 65 degrés en S, 35 degrés en T', 'schema');
      MEP.t5.phrases(zone, ['Dans un triangle, la somme des mesures des trois angles est égale à 180°.', 'Exemple : on cherche la mesure de l’angle ^SRT^. D’abord, on ajoute les deux angles connus : 65 + 35 = 100.', 'Ensuite, on cherche ce qui manque pour aller jusqu’à 180 : 180 − 100 = 80. L’angle ^SRT^ mesure 80°.', 'N’oublie pas l’unité : le degré (°).']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
