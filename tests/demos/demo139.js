/*
 * tests/demos/demo139.js — compas de proportion réglé sur un segment, pour en tracer une fraction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo139',
    titre: 'Le compas de proportion',
    questions: 4,
    essais: 2,
    remarques: { vide: 'Il faut régler le compas !', incomplet: 'Place aussi le segment à tracer !' },
    messages: { faux: 'Faux ! Ce n’est pas la bonne graduation.', ecartement: 'Le segment donné doit toucher les deux branches !' },
    tirer: function (numero, alea) { return { L: alea.entier(5, 12), g: alea.entier(2, 8) }; },
    consigne: function (q) { return 'Règle le compas sur le segment de ' + q.L + ' cm, puis place un segment qui mesure ' + MEP.saisi(MEP.decimal(q.L * q.g, 1)) + ' cm.'; },
    modules: ['nombres'],
    saisie: { type: 'transformations:compas-de-proportion', longueur: function (q) { return q.L; } },
    figure: function (q, zone, champ) { zone.append(champ('compas')); },
    verifier: function (q, r) { return MEP.verifierCompas(r, { longueur: q.L, cible: q.L * q.g / 10 }); },
    solution: function (q) { return { compas: q.L + ';100;' + 10 * q.g }; },
    explication: function (q) { return 'Le segment de ' + q.L + ' cm est sur la graduation 100. Sur la graduation ' + 10 * q.g + ', la longueur est multipliée par ' + MEP.saisi(MEP.decimal(q.g, 1)) + '.'; },
    exemples: function (q) { return [[{ compas: (q.L - 1) + ';100;' + 10 * q.g }, 'ecartement'], [{ compas: q.L + ';100;' }, 'incomplet']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Un segment de 6 cm touche les branches sur la graduation 100. Sur la graduation 50, l’écart est la moitié : 3 cm.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
