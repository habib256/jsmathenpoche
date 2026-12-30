/*
 * tests/constructions/4N7s1ex3.js — barres et parts mal réglées, choix faux
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo }) => {
    const avec = o => Object.assign({}, juste, o), noms = Object.keys(juste);
    if (q.rang === 0) {
      const rater = n => { const r = Object.assign({}, juste); noms.slice(0, n).forEach(b => { r[b] = String(Number(juste[b]) + 2); }); return r; };
      return noms.map((n, i) => [rater(i + 1), 'b' + (4 - i)]).concat([[avec({ b0: '' }), 'incomplet']]);
    }
    if (q.rang === 2) {
      const rater = (i, j) => avec({ [noms[i]]: String(Number(juste[noms[i]]) - 1), [noms[j]]: String(Number(juste[noms[j]]) + 1) }), rien = {};
      noms.forEach(n => { rien[n] = ''; });
      return [[rater(0, 1), 'faux'], [rater(2, 1), 'faux'], [rien, 'vide']];
    }
    return exo.exemples(q);
  }
};
