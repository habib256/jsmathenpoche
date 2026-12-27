/*
 * 6G1s2ex3.js — « Retrouver une droite, demi-droite ou un segment »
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
    const g1 = MEP.g1;
    return g1.repasserLigne({
      id: '6G1s2ex3',
      titre: 'Retrouver une droite, demi-droite ou un segment',
      tirer: function (numero, alea) {
        const p = alea.parmi(2, 'ABCDEFGHIJ'.split('')), d = alea.parmi(2, 'tuvwxyz'.split(''));
        const l = { noms: [d[0], p[0], p[1], d[1]], p: [45, 240, 465, 675].map(function (x) { return [x, 200]; }) };
        const partie = alea.un([[0, 3], [1, 2], alea.un([[0, 1], [0, 2], [1, 3], [2, 3]])]), forme = numero < 5 ? 'signes' : numero < 8 ? 'partie' : 'mots';
        // En toutes lettres, on ne nomme que des points : la demi-droite part d'un point et passe par l'autre.
        const ij = forme === 'mots' && partie[0] === 0 && partie[1] === 1 ? [0, 2] : forme === 'mots' && partie[0] === 2 ? [1, 3] : partie;
        const noms = g1.ecritures(l, ij[0], ij[1]).filter(function (e) { return forme !== 'mots' || p.indexOf(e[1]) >= 0 && p.indexOf(e[2]) >= 0; });
        return { lignes: [l], ligne: 0, i: ij[0], j: ij[1], ecriture: alea.un(noms), forme: forme };
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
