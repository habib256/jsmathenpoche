/*
 * tests/constructions/5G3s8ex2.js — points mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const l = q.noms.slice(3), avec = o => Object.assign({}, juste, o), voisin = n => { const p = juste[n].split(';').map(Number); return (p[0] - 1) + ';' + p[1]; };
    const deplacer = noms => avec(noms.reduce((r, n) => { r[n] = voisin(n); return r; }, {}));
    for (const n of q.noms) if (q.P[n][0] < 1 || q.P[n][0] > 19 || q.P[n][1] < 1 || q.P[n][1] > 15) throw new Error(n + ' hors du quadrillage');
    // Chaque quadrilatère demandé est un parallélogramme : côtés opposés de même chemin, dans l'ordre du nom.
    for (const nom of q.quads) {
      const [a, b, c, d] = nom.split('').map(n => q.P[n]);
      if (b[0] - a[0] !== c[0] - d[0] || b[1] - a[1] !== c[1] - d[1]) throw new Error(nom + ' n’est pas un parallélogramme');
    }
    return [[deplacer([l[0]]), 'deux'], [deplacer([l[0], l[2]]), 'un'], [deplacer(l), 'faux'], [avec({ [l[0]]: juste[l[1]], [l[1]]: juste[l[0]] }), 'un'], [avec({ [l[1]]: '' }), 'incomplet']];
  }
};
