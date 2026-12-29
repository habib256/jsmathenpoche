/*
 * tests/demos/demo86.js — histogramme, bâtons (valeurs négatives) et points reliés à lire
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
    id: 'demo86',
    titre: 'Lire un histogramme, des bâtons, une courbe',
    questions: 5,
    essais: 2,
    modules: ['fonctions-et-donnees'],
    remarques: { vide: 'Il faut donner une réponse !' },
    tirer: function (numero, alea) {
      const n = numero === 3 ? 12 : 7, v = [];
      for (let i = 0; i < n; i++) v.push(numero === 3 ? alea.entier(-9, 12) || 4 : numero === 4 ? (v[i - 1] || 0) + alea.entier(1, 5) : alea.entier(1, 14));
      return { genre: ['bornes', 'intervalles', 'batons', 'points', 'etiquettes'][numero - 1], v: v, rang: alea.entier(0, n - 1) };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === String(q.v[q.rang]).replace('-', '−') ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.v[q.rang]).replace('-', '−'); },
    explication: function (q) { return 'On lit la hauteur sur l’axe vertical : ' + exo.solution(q) + '.'; },
    consigne: function (q) {
      const k = q.rang;
      return q.genre === 'batons' ? 'Quelle est la température du mois n° ' + (k + 1) + ' ? {reponse} °C' : q.genre === 'points' ? 'Quel est l’effectif cumulé pour ' + k + ' but' + (k > 1 ? 's' : '') + ' ? {reponse}' : q.genre === 'etiquettes' ? 'Combien d’élèves ont eu la note ' + k + ' ? {reponse}' : 'Quel est l’effectif de la classe [' + (150 + 5 * k) + ' ; ' + (155 + 5 * k) + '[ ? {reponse}';
    },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 3 },
    figure: function (q, zone) {
      const classes = q.v.map(function (n, i) { return [150 + 5 * i, 155 + 5 * i, n]; });
      zone.append(q.genre === 'batons' ? MEP.batons({ valeurs: q.v.map(function (n, i) { return [String(i + 1), n]; }), min: -10, max: 14, graduation: 2, titreX: 'mois', titreY: 'température (en °C)' })
        : q.genre === 'points' ? MEP.batons({ genre: 'points', valeurs: q.v.map(function (n, i) { return [String(i), n]; }), graduation: 5, titreX: 'buts', titreY: 'effectif cumulé' })
        : MEP.histogramme(q.genre === 'etiquettes' ? { classes: q.v.map(function (n, i) { return [i, i + 1, n]; }), etiquettes: q.v.map(function (n, i) { return String(i); }), titreX: 'note', titreY: 'effectif', graduation: 5 }
          : { classes: classes, intervalles: q.genre === 'intervalles', unite: 'cm', titreX: 'taille', titreY: 'effectif', graduation: 5 }));
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : 3 élèves mesurent entre 140 cm et 145 cm.'), MEP.histogramme({ classes: [[140, 145, 3], [145, 150, 5]], unite: 'cm', titreX: 'taille', titreY: 'effectif', valeurs: true })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
