/*
 * tests/gestes/4G2s2ex2.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points, milieu, tracerDroite, parallele, mobiles, deplacer, remplir } from './4G2-outils.mjs';
export async function construire(o, exo, q, outils) {
  const geo = outils.geo, P = q.P;
  if (q.rang === 1) { await effacer(o); await toutRanger(o); await milieu(o, geo, P.A, P.B, P.I); return parallele(o, geo, outils.MEP, P.I, P.B, P.C); }
  if (q.vise) await deplacer(o, geo, q.n[q.mobile], P[q.mobile]);
  await remplir(o, exo, q, exo.solution(q), outils);
}
export async function rater(o, exo, q, outils) {
  if (q.rang === 1) { await effacer(o); await points(o, q.P.I); return tracerDroite(o, outils.geo, q.P.I, outils.geo.polaire(q.P.I, 120, outils.geo.cap(q.P.B, q.P.C) + 15)); }
  await remplir(o, exo, q, { r1: { 2: 'centre', 5: 'centre' }[q.rang] || 'non' }, outils);
  if (q.vise) { const p = (await mobiles(o))[q.n[q.mobile]]; await o.glisser(p, [p[0] + 14, p[1] + 6]); }
}
