/*
 * tests/constructions/3G1s3ex1.js — réponses fausses de la conjecture
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const f = exo.fig(q), m = exo.mobile(q), e = t => MEP.ecrireFigure(f, { [m]: exo.dehors(q) ? t / 82 : t / 100 }), autre = juste.c === 'oui' ? 'non' : 'oui';
    return [[{ figure: juste.figure, c: autre }, 'faux'], [{ figure: e(q.k + .2), c: autre }, 'faux'], [{ figure: e(q.k + .2), c: juste.c }, 'juste'], [{ figure: juste.figure, c: '' }, 'choix'], [{ figure: '', c: juste.c }, 'vide'], [{ figure: e(q.k + 6), c: juste.c }, 'rapports'], [{ figure: e(q.k - 6), c: autre }, 'rapports']];
  }
};
