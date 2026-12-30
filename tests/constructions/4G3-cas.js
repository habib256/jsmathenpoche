/*
 * tests/constructions/4G3-cas.js — cas de test communs au chapitre 4G3
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
// Réponse complète : la figure et, s'il y en a une, la réponse écrite. Sans geste, rien n'est écrit non plus.
exports.reponse = (plan, q, { exo }) => {
  const m = exo.mobile(q), texte = plan.gestes && exo.solution(q) || '';
  return m ? { gestes: plan.gestes, etat: m.but, texte } : Object.assign({}, plan, { texte });
};
const droite = (geo, a, b, type) => ({ type: type || 'droite', a, b, bord: null });
exports.droites = (q, juste, { geo, avec }, cible) => {
  const n = cible.n || 1, type = cible.type, d = cible.droites, l = [];
  const trace = (...t) => avec(juste, {}, t.map(x => droite(geo, x[0], x[1], type)));
  const decale = (x, e) => { const c = geo.cap(x[0], x[1]) + 90; return x.map(p => geo.polaire(p, e, c)); };
  const tourne = (x, a) => [x[0], geo.polaire(x[0], 150, geo.cap(x[0], x[1]) + a)];
  const parfait = d.slice(0, n), sauf = (i, x) => parfait.map((y, k) => k === i ? x : y);
  const demi = type === 'demi-droite', faute = n === 1 ? null : 'une';
  l.push([trace(...parfait), 'juste'], [trace(...sauf(0, decale(parfait[0], 2))), 'juste']);
  if (!demi) l.push([trace(...parfait.map(x => [x[1], x[0]]).reverse()), 'juste']);
  d.slice(n).forEach(x => l.push([trace(...sauf(0, x)), 'juste']));
  l.push([trace(...sauf(0, decale(parfait[0], 12))), null], [trace(...sauf(0, tourne(parfait[0], 9))), faute], [trace(...parfait.slice(1)), 'vide'], [trace(...sauf(0, decale(parfait[0], 30)), ...parfait), 'juste']);
  if (n > 1) l.push([trace(...parfait.map(x => tourne(x, 9))), ['', '', 'deux', 'trois'][n]], [trace(...sauf(0, parfait[1])), 'une']);
  if (n === 3) l.push([trace(tourne(d[0], 9), tourne(d[1], 9), d[2]), 'deux']);
  return l.map(c => c[1] === null ? [c[0], n === 1 ? undefined : 'une'] : c);
};
exports.cercles = (q, juste, { geo, avec }, cible) => {
  const k = cible.cercles[0], c = (centre, rayon, balayage) => avec(juste, {}, [{ type: 'arc', centre, rayon, depart: 20, balayage: balayage || 360 }]);
  const l = [[c(geo.polaire(k.c, 2, 40), k.r + 1.5), 'juste'], [c(k.c, k.r + 9), 'rayon'], [c(k.c, k.r, 200), 'partiel'], [avec(juste, {}, []), 'vide']];
  const loin = [30, 120, 210, 300].map(a => geo.polaire(k.c, 14, a)).find(p => cible.cercles.every(x => geo.distance(p, x.c) > 5));
  l.push([c(loin, k.r), 'centre'], [avec(juste, {}, [{ type: 'arc', centre: k.c, rayon: k.r, depart: 0, balayage: 190 }, { type: 'arc', centre: k.c, rayon: k.r, depart: 185, balayage: 190 }]), 'juste']);
  cible.cercles.slice(1).forEach(x => l.push([c(x.c, x.r), 'juste']));
  return l;
};
exports.cas = (q, juste, outils) => {
  const cible = outils.exo.cible(q);
  return (cible.cercles ? exports.cercles : exports.droites)(q, juste, outils, cible).map(c => c[1] === undefined ? [c[0], outils.exo.verifier(q, c[0]) === 'juste' ? 'faux' : outils.exo.verifier(q, c[0])] : c);
};
// mobiles : { genre: (q, m, outils) => [[changement d'état, code], …] }, à partir de la figure juste.
exports.tout = mobiles => ({
  reponse: exports.reponse,
  cas: (q, juste, outils) => {
    const { exo } = outils, m = exo.mobile(q), l = [], texte = exo.solution(q);
    if (exo.point(q)) { // un point à placer
      const p = exo.point(q), un = (d, a) => outils.avec(juste, {}, [{ type: 'point', p: outils.geo.polaire(p, d, a), nom: exo.nomPoint(q) }]);
      l.push([un(3, 40), 'juste'], [outils.avec(juste, {}, []), 'absent']);
      if (!q.caps) l.push([un(8, q.cap + 90), 'faux'], [un(30, q.cap), 'juste']); else l.push([un(40, q.caps[0] + 90), 'perp']);
      if (q.caps && q.caps.length === 1) l.push([un(12, q.caps[0]), 'faux']); else if (q.caps) l.push([un(12, q.caps[0]), 'perp']);
    }
    if (exo.cible(q)) l.push(...exports.cas(q, juste, outils));
    exo.ecrits(q).forEach(e => l.push([Object.assign({}, juste, { texte: e[0] }), e[1]]));
    if (exo.ecrits(q).length) l.push([Object.assign({}, juste, { gestes: 7 }), 'juste']);
    if (mobiles && mobiles[q.genre]) mobiles[q.genre](q, m, outils).forEach(e => l.push([{ gestes: 3, texte: e[2] === undefined ? texte || '' : e[2], etat: Object.assign({}, m.but, e[0]) }, e[1]]));
    return l;
  }
});
