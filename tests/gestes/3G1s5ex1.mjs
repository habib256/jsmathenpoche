/*
 * tests/gestes/3G1s5ex1.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, points, tracerDroite, arcVers } from './4G2-outils.mjs';
import { poser } from './6G3-outils.mjs';
// L'équerre coulisse à la main jusqu'au croisement P, qui n'est pas un point marqué : elle ne s'y accroche pas toute seule.
async function parallele(o, geo, MEP, P, a, b) {
  await poser(o, geo, 'requerre', MEP.g2.poseRequerre({ P, a, b }).pose);
  let e = await o.inst('requerre');
  const but = geo.versInstrument(e, P)[0];
  for (let i = 0; i < 4 && Math.abs(e.glisse - but) > 0.8; i++) {
    await o.glisser(geo.versPlan(e, [e.glisse + 25, -40]), geo.versPlan(e, [but + 25, -40]));
    e = await o.inst('requerre');
  }
  if (Math.abs(e.glisse - but) > 1.5) throw new Error('équerre en ' + e.glisse + ' au lieu de ' + but);
  await o.outil('crayon');
  await o.appuyer('[data-mode=droite]');
  const m = geo.versPlan(e, [e.glisse, 0]);
  await o.glisser(geo.polaire(m, 20, e.rotation - 90), geo.polaire(m, 160, e.rotation - 90));
  await ranger(o, 'requerre');
}
export async function construire(o, exo, q, { geo, MEP }) {
  await effacer(o);
  await toutRanger(o);
  const P = q.P, a = q.num, b = q.den;
  if (q.rang < 3) {
    if (q.rang === 2) await tracerDroite(o, geo, P.A, P.C, 'demi-droite');
    for (let i = 1; i <= b; i++) await arcVers(o, geo, q.G[i - 1], q.G[i]);
    await ranger(o, 'compas');
    await tracerDroite(o, geo, P.K, P.B);
    await parallele(o, geo, MEP, P.H, P.K, P.B);
    return points(o, P.M);
  }
  if (q.rang === 5) {
    for (let i = 1; i <= a; i++) await arcVers(o, geo, q.GA[i - 1], q.GA[i]);
    for (let i = 1; i <= b; i++) { await arcVers(o, geo, q.GB[i - 1], q.GB[i]); await arcVers(o, geo, q.GB[1 - i], q.GB[-i]); }
    await ranger(o, 'compas');
  }
  await tracerDroite(o, geo, q.GA[a], q.GB[-b]);
  await tracerDroite(o, geo, q.GA[a], q.GB[b]);
  await points(o, P.M, P.N);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  const m = geo.milieu(q.P.A, q.P.B);
  await points(o, ...(q.rang < 3 ? [m] : [m, q.P.N]));
}
