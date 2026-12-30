/*
 * tests/constructions/2G3s5ex6.js — milieu, symétrique, translations
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    if (q.numero !== 1 && q.numero !== 3) return exo.exemples(q);
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(exo.departDe(q), juste.figure), oeil = n => ['point'].concat(g.point(n).map(x => Math.round(x * 10) / 10));
    if (q.numero === 1) return [
      [c({ I: ['milieu', 'AB'], D: ['symetrique', 'A', 'I'] }), 'malI'], [c({ I: ['milieu', 'BC'], D: ['symetrique', 'B', 'I'] }), 'malD'], [c({ I: ['milieu', 'BC'], D: ['symetrique', 'I', 'A'] }), 'malD'],
      [c({ I: ['milieu', 'BC'] }), 'pasD'], [c({ D: ['milieu', 'BC'] }), 'pasI'], [c({ I: oeil('I'), D: ['symetrique', 'A', 'I'] }), 'deforme'], [{ figure: '' }, 'vide']];
    const t = (n, u) => ['image', n, 'translation'].concat(u.split(''));
    return [[c({ N: t('C', 'CA'), M: t('N', 'BA') }), 'juste'], [c({ M: t('A', 'BA') }), 'juste'], [c({ M: t('C', 'BA') }), 'malM'], [c({ N: t('C', 'AB'), M: t('N', 'CA') }), 'malM'], [c({ N: t('C', 'BA') }), 'pasM'], [c({ M: oeil('M') }), 'deforme'], [{ figure: '' }, 'vide']];
  }
};
