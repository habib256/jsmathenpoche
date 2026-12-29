/*
 * tests/constructions/5G5s3ex1.js — réponses de contrôle : déplacer B ou D
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero > 2) return [];
    const d = exo.description(q), e = p => ({ figure: MEP.ecrireFigure(d, p) }), b = exo.placer(q);
    return [[e({ D: [b[0], b[1] + 25] }), 'inegaux'], [e({ D: [b[0], b[1] + 12] }), 'inegaux'], [{ figure: '' }, 'bouger']];
  }
};
