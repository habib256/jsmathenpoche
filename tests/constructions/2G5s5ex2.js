/*
 * tests/constructions/2G5s5ex2.js — point mal construit, phrases mal complétées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero > 1) return exo.exemples(q).filter(c => c[1] === 'faux').concat(q.numero < 4 ? [[{ m: 'parallèles' }, 'faux'], [{ m: 'hauteur' }, 'faux']] : []);
    const n = q.n, c1 = ['cercle', n[3], n[0]], l = q.D[0] - q.F[0], G = [q.D[0] - l * (1 + Math.sqrt(3)) / 2, q.D[1] + l * (Math.sqrt(3) - 1) / 2], c = o => ({ figure: MEP.ecrireConstruction(o) });
    return [[{ figure: exo.construction(q, 'envers') }, 'sens'], [c({ c1, c2: ['cercle', n[1], n[3]], [n[6]]: ['intersection', 'c1', 'c2', 1] }), 'faux'], [c({ [n[6]]: ['point', G[0], G[1]] }), 'deforme'], [c({ c1, c2: ['cercle', n[0], n[3]] }), 'absent']];
  }
};
