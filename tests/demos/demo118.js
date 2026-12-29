/*
 * tests/demos/demo118.js — lire une échelle, comparer deux niveaux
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
    id: 'demo118',
    titre: 'Lire un niveau',
    questions: 5,
    essais: 2,
    modules: ['zones'],
    remarques: { vide: 'Il faut répondre !' },
    messages: { signe: 'Erreur de signe !' },
    tirer: function (numero, alea) { const l = alea.parmi(2, [-9, -7, -6, -4, -3, -2, 2, 3, 5, 6, 8]); return { a: String(l[0]), b: String(l[1]), genre: numero % 3 }; },
    consigne: function (q) { return q.genre === 1 ? 'Écris le numéro de l’étage colorié : {n}' : q.genre === 2 ? 'Écris la température en °C : {n}' : 'La température A est {n} la température B.'; },
    saisie: function (q) { return q.genre ? { type: 'champs', touches: '1234567890'.split('').concat('−'), champs: { n: { max: 3 } } } : { type: 'champs', champs: { n: { choix: [['<', 'plus basse que'], ['>', 'plus haute que']] } } }; },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 420 560', role: 'img', 'aria-label': 'Échelle à lire' });
      if (q.genre === 1) MEP.dessinerEchelle(svg, { habit: 'etages', min: -10, max: 9, niveau: q.a });
      if (q.genre === 2) MEP.dessinerEchelle(svg, { min: -10, max: 10, niveau: q.a, unite: '°C' });
      if (q.genre === 0) { MEP.dessinerEchelle(svg, { min: -10, max: 10, niveau: q.a, x: 90, titre: 'A' }); MEP.dessinerEchelle(svg, { min: -10, max: 10, niveau: q.b, x: 300, titre: 'B' }); }
      zone.append(svg);
    },
    verifier: function (q, r) { return !r.n ? 'vide' : r.n === exo.solution(q).n ? 'juste' : q.genre && r.n === MEP.ecrireNiveau(String(-Number(q.a))) ? 'signe' : 'faux'; },
    solution: function (q) { return { n: q.genre ? MEP.ecrireNiveau(q.a) : Number(q.a) < Number(q.b) ? '<' : '>' }; },
    explication: function (q) { return q.genre ? 'On compte les graduations à partir de 0.' : 'Le liquide monte plus haut quand la température est plus élevée.'; },
    exemples: function (q) { return q.genre ? [[{ n: MEP.ecrireNiveau(String(-Number(q.a))) }, 'signe']] : []; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Repère d’abord le 0, puis compte les graduations. Au-dessous de 0, le nombre est négatif. Exemple : deux graduations sous 0, c’est −2.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
