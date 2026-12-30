/*
 * 2N8s1ex3.js — « Notations pour des fonctions » : reprend 3N7s1ex4, avec une nouvelle chance si une seule des deux réponses est juste
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const exo = racine.MEP.reprendre({
    id: '2N8s1ex3',
    titre: 'Notations pour des fonctions',
    copie_de: '3N7s1ex4',
    // Une seule des deux réponses est juste : l'élève peut corriger, sans perdre d'essai
    remarques: { vide: 'Il faut cocher une case !', deux: 'Il faut cocher deux cases, une sur chaque ligne !', une: 'Il n’y a qu’une seule bonne réponse ! Corrige l’autre.' },
    verifier: function (q, r) {
      if (q.ordres.length === 1) return !r ? 'vide' : r === q.ordres[0][0] ? 'juste' : 'faux';
      if (!r.r1 && !r.r2) return 'vide';
      if (!r.r1 || !r.r2) return 'deux';
      const bons = [r.r1 === q.ordres[0][0], r.r2 === q.ordres[1][0]];
      return bons[0] && bons[1] ? 'juste' : bons[0] || bons[1] ? 'une' : 'faux';
    },
    exemples: function (q) {
      if (q.ordres.length === 1) return [];
      const autre = function (o) { return o === 'ab' ? 'b' : 'a'; }, bon = [q.ordres[0][0], q.ordres[1][0]];
      return [[{ r1: 'a', r2: '' }, 'deux'], [{ r1: '', r2: 'b' }, 'deux'], [{ r1: bon[0], r2: autre(q.ordres[1]) }, 'une'], [{ r1: autre(q.ordres[0]), r2: bon[1] }, 'une'], [{ r1: autre(q.ordres[0]), r2: autre(q.ordres[1]) }, 'faux']];
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
