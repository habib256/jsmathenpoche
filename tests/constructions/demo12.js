/*
 * tests/constructions/demo12.js — pièces mal placées de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const avec = o => Object.assign({}, juste, o), ids = Object.keys(juste);
    if (q.genre === 'tangram') return [[avec({ p1: '0.5;0.5;0;0' }), 'dehors'], [avec({ g1: juste.g2 }), 'dessus'], [avec({ carre: '' }), 'incomplet'],
      [avec({ g1: juste.g2, g2: juste.g1 }), 'juste'], [avec({ p1: juste.p2, p2: juste.p1 }), 'juste']];
    const bon = ids.find(n => juste[n]), p = juste[bon].split(';').map(Number), l = [[avec({ [bon]: [p[0] + 1, p[1], p[2], p[3]].join(';') }), 'place']];
    if (!q.choix) return l.concat([[{ fleur: [p[0], p[1], (p[2] + 2) % 8, p[3]].join(';') }, 'sens'], [{ fleur: [p[0], p[1], p[2], 1 - p[3]].join(';') }, 'sens']]);
    ids.forEach((n, i) => { if (n !== bon) l.push([avec({ [bon]: '', [n]: [p[0], p[1]].concat(q.fleurs[i]).join(';') }), 'sens']); });
    return l;
  }
};
