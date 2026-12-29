/*
 * tests/constructions/5G2s5ex7.js — réponses fausses des figures
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const e = p => ({ figure: MEP.ecrireFigure(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie, p) }), c = o => ({ figure: MEP.ecrireConstruction(o) });
    if (q.n === 1) return [[e({ M: .4 }), 'faux'], [e({ M: .55 }), 'faux'], [e({ M: .2 }), 'faux'], [{ figure: '' }, 'vide']];
    if (q.n === 2) return [[e({ X: [130, 370] }), 'juste'], [e({ X: [120, 330] }), 'faux'], [e({ X: [550, 40] }), 'faux'], [{ figure: '' }, 'vide']];
    if (q.n === 3 && juste.figure) return [[c({ d1: ['droite', 'A', 'O'] }), 'definition'], [c({ P: ['milieu', 'B', 'C'], d1: ['droite', 'P', 'O'] }), 'definition'], [c({ P: ['milieu', 'B', 'C'] }), 'droite'], [c({ P: ['milieu', 'B', 'C'], d1: ['droite', 'P', 'A'] }), 'juste'],
      [c({ P: ['milieu', 'A', 'O'], d1: ['droite', 'P', 'B'] }), 'milieu'], [c({ P: ['milieu', 'B', 'C'], d1: ['droite', 'P', 'M'] }), 'faux'], [c({ P: ['milieu', 'B', 'C'], d1: ['droite', 'P', 'A'], d2: ['droite', 'M', 'N'] }), 'plusieurs'], [{ figure: '' }, 'vide']];
    return [];
  }
};
