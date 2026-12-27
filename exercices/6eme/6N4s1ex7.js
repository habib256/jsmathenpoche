/*
 * 6N4s1ex7.js — « Placer une abscisse fractionnaire »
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
    id: '6N4s1ex7',
    titre: 'Placer une abscisse fractionnaire',
    essais: 2,
    modules: ['champs', 'nombres', 'droite-graduee', 'exercices/communs/6N4fractions', 'exercices/communs/6N4abscisses'],
    remarques: { vide: function (q) { return 'Il faut placer le point ' + q.nom + ' sur la droite graduée !'; } },
    tirer: function (numero, alea) { return MEP.abscisses.tirer(numero, alea); },
    solution: function (q) { const r = {}; r[q.nom] = String(MEP.abscisses.rang(q)); return r; },
    verifier: function (q, r) { return !r[q.nom] ? 'vide' : r[q.nom] === exo.solution(q)[q.nom] ? 'juste' : 'faux'; },
    fautes: function (q) { return [q.nom]; },
    explication: function (q) { return MEP.abscisses.expliquer(q, true); },
    consigne: function (q) { const s = MEP.abscisses.simple(q); return ['Place sur la droite graduée le point ' + q.nom + ' d’abscisse ', MEP.fractions.fr(s[0], s[1]), '.']; },
    saisie: function (q) { return { type: 'droite', droite: MEP.abscisses.dessin(q, false), points: [q.nom] }; },
    figure: function (q, zone, champ) { zone.append(champ('droite')); },
    aide: function (zone) { MEP.abscisses.aide(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
