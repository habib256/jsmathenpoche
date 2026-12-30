/*
 * tests/gestes/4G2s2ex1.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points, milieu, mobiles, deplacer, remplir } from './4G2-outils.mjs';
export async function construire(o, exo, q, outils) {
  const geo = outils.geo, P = q.P;
  if (q.rang === 1) { await effacer(o); await toutRanger(o); await milieu(o, geo, P.A, P.B, P.I); return milieu(o, geo, P.A, P.C, P.J); }
  if (q.vise) await deplacer(o, geo, q.n[q.mobile], P[q.mobile]);
  await remplir(o, exo, q, exo.solution(q), outils);
}
export async function rater(o, exo, q, outils) {
  if (q.rang === 1) { await effacer(o); return points(o, q.P.I, outils.geo.polaire(q.P.J, 25, 80)); }
  await remplir(o, exo, q, { 2: { rel: 'secantes', ij: '3', nom: 'AB' }, 5: { w1: 'sécantes', w2: 'longueur' } }[q.rang] || { r1: 'non', r2: 'oui' }, outils);
  if (q.vise) { const p = (await mobiles(o))[q.n[q.mobile]]; await o.glisser(p, [p[0] + 14, p[1] + 6]); }
}
