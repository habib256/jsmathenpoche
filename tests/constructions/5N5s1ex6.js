/*
 * tests/constructions/5N5s1ex6.js — droite mal placée
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const l = [[{ droite: '' }, 'vide'], [{ droite: MEP.ecrireDroite([0, 1], [q.i, q.j === 1 ? 2 : 1]) }, 'origine'], [{ droite: MEP.ecrireDroite([1, 0], [0, 1]) }, 'origine'], [{ droite: MEP.ecrireDroite([0, 0], [1, 0]) }, 'faux'], [{ droite: MEP.ecrireDroite([0, 0], [0, 1]) }, 'faux']];
    // Droites voisines : l'écart relatif des pentes est calculé exactement, en entiers.
    for (let x = 1; x <= 10; x++) for (let y = 1; y <= 8; y++) if (y * q.i !== x * q.j) l.push([{ droite: MEP.ecrireDroite([0, 0], [x, y]) }, 10 * Math.abs(y * q.i - x * q.j) <= x * q.j ? 'precis' : 'faux']);
    return l;
  }
};
