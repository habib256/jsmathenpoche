/*
 * tests/constructions/5N6s3ex1.js — points mal placés ou oubliés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const bons = MEP.lirePoints(juste.points).sort((a, b) => a[0] - b[0]), ecrire = l => ({ points: MEP.ecrirePoints(l) });
    const rater = n => ecrire(bons.map((p, i) => i < n ? [p[0], p[1] ? p[1] - 1 : 1] : p));
    return [1, 2, 3, 4, 5].map(n => [rater(n), 'p' + (5 - n)]).concat([[ecrire(bons.slice(1)), 'incomplet']]);
  }
};
