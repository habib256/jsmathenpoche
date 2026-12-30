/*
 * tests/gestes/4G2s3ex1.mjs — gestes de l’exercice
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, tracerDroite, parallele, mobiles, deplacer, remplir } from './4G2-outils.mjs';
const but = (exo, q) => { const m = exo.mobile(q); return m.points(m.but)[q.n[q.mobile]]; };
export async function construire(o, exo, q, outils) {
  const geo = outils.geo, P = q.P;
  if (q.rang === 1) { await effacer(o); await toutRanger(o); return parallele(o, geo, outils.MEP, P.I, P.B, P.C); }
  if (q.mobile) await deplacer(o, geo, q.n[q.mobile], but(exo, q));
  await remplir(o, exo, q, exo.solution(q), outils);
}
export async function rater(o, exo, q, outils) {
  if (q.rang === 1) { await effacer(o); return tracerDroite(o, outils.geo, q.P.I, outils.geo.polaire(q.P.I, 120, outils.geo.cap(q.P.B, q.P.C) + 15)); }
  const s = exo.solution(q);
  if (q.rang === 2) await remplir(o, exo, q, Object.assign({}, s, { AB: '1', IJ: '12' }), outils);
  if (q.rang === 3) await remplir(o, exo, q, { mot: 'égales' }, outils);
  if (q.rang === 5) await remplir(o, exo, q, Object.assign({}, s, { d2: s.d3, d3: s.d2 }), outils);
  if (q.mobile) { const p = (await mobiles(o))[q.n[q.mobile]], u = q.rang === 3 ? [14, 6] : [(q.P.B[0] - q.P.A[0]) * 0.05, (q.P.B[1] - q.P.A[1]) * 0.05]; await o.glisser(p, [p[0] + u[0], p[1] + u[1]]); }
}
