/*
 * tests/constructions/2G3s4.js — cas des sommes de vecteurs : points et flèches
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP, avec }) => {
    const S = MEP.sommes2G3;
    if (juste && juste.objets) {
      const p = c => S.xy(c), en = o => avec(juste, {}, o);
      if (q.D) { // un point à placer
        const nom = q.l[3], pt = c => en([{ type: 'point', p: c, nom }]), D = p(q.D);
        const l = [[pt([D[0] + 4, D[1] - 3]), 'juste'], [pt([D[0] + 30, D[1]]), 'faux'], [pt([D[0], D[1] - 9]), 'faux'], [en([]), 'vide']], c = exo.confusions(q);
        Object.keys(c).forEach(k => c[k].forEach(m => l.push([pt(p(m)), k])));
        return l;
      }
      const f = (a, b) => en([{ type: 'segment', a, b }]), o = p(q.o), e = p(S.fin(q)), d = (m, x, y) => [m[0] + x, m[1] + y];
      return [[f(d(o, 2, 3), d(e, -2, 1)), 'juste'], [f(d(o, 30, 0), d(e, 30, 0)), 'origine'], [f(e, o), 'sens'], [f(o, d(e, 0, 10)), 'faux'], [f(o, d(o, e[1] - o[1] + 40, e[0] - o[0] + 30)), 'faux'], [en([]), 'vide']];
    }
    if (juste.point) {
      const [x, y] = juste.point.split(';').map(Number);
      return [[{ point: x + 1 + ';' + y }, 'faux'], [{ point: x + ';' + (y - 1) }, 'faux'], [{ point: '' }, 'vide']];
    }
    const [a, b] = MEP.lireVecteur(juste.vecteur), t = (u, v) => ({ vecteur: u.join(';') + ' ' + v.join(';') });
    return [[t(b, a), 'sens'], [t(a, [b[0] + 1, b[1]]), 'faux'], [t(a, [b[0], b[1] - 1]), 'faux'], [t(S.plus(a, [0, 1]), S.plus(b, [0, 1])), q.O ? 'origine' : 'juste'], [{ vecteur: '' }, 'vide']];
  }
};
