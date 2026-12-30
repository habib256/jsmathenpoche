/*
 * tests/gestes/2G5s2ex5.mjs — deux médiatrices au compas, puis le centre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, points, ouvrir, arc } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  for (const [P, Q] of exo.paires(q)) {
    const x = exo.croisements(P, Q);
    await ouvrir(o, geo, P, geo.polaire(P, geo.distance(P, x[0]), geo.cap(P, x[0])));
    for (const c of [P, Q]) for (const y of x) await arc(o, geo, c, y);
    await ranger(o, 'compas');
    await o.outil('crayon');
    await o.appuyer('[data-mode=droite]');
    await o.toucher(x[0]);
    await o.toucher(x[1]);
  }
  await points(o, q.O);
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  await toutRanger(o);
  await points(o, geo.polaire(q.O, 26, geo.cap(geo.milieu(q.A, q.I), q.O) + 45));
}
