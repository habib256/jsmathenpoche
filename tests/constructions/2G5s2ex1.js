/*
 * tests/constructions/2G5s2ex1.js — cas de la découverte des rotations
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero === 1) return [[{ figure: String(-q.angle) }, 'sens'], [{ figure: String(q.angle + (q.angle > 0 ? -10 : 10)) }, 'faux'], [{ figure: '' }, 'vide']];
    if (q.numero !== 3) return exo.exemples(q);
    const d = exo.saisie(q)[0], g = MEP.figureDe(d, ''), e = p => ({ figure: MEP.ecrireFigure(d, { M: p }) }), p = i => g.point('V' + i % 6);
    return [[e(p(q.pos + 1)), 'sommet'], [e([p(q.pos)[0] + 9, p(q.pos)[1]]), 'faux'], [e([p(q.pos)[0] + 3, p(q.pos)[1] - 3]), 'juste'], [{ figure: '' }, 'vide']];
  }
};
