/*
 * tests/constructions/6G5s5ex3.js — fleurs mal placées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const bon = Object.keys(juste).find(n => juste[n]), p = juste[bon].split(';').map(Number), avec = o => Object.assign({}, juste, o);
    const l = [[avec({ [bon]: [p[0] + (p[0] > 6 ? -1 : 1), p[1], p[2], p[3]].join(';') }), 'place'], [avec({ [bon]: q.modele.split(';').slice(0, 2).concat(p.slice(2)).join(';') }), 'place']];
    if (!q.fleurs) return l.concat([[{ fleur: [p[0], p[1], (p[2] + 1) % 8, p[3]].join(';') }, 'sens'], [{ fleur: [p[0], p[1], p[2], 1 - p[3]].join(';') }, 'sens']]);
    q.fleurs.forEach((f, i) => { const n = 'f' + (i + 1); if (n !== bon) l.push([avec({ [bon]: '', [n]: [p[0], p[1]].concat(f).join(';') }), 'sens']); });
    return l;
  }
};
