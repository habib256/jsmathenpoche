/*
 * tests/gestes/5G1s5ex4.mjs — milieu à la règle, ou croisement de deux droites
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  if (q.methode === 'regle') await poser(o, geo, 'regle', { x: q.P[0][0], y: q.P[0][1], rotation: geo.cap(q.P[0], q.S[0]) });
  else for (const i of q.paires) {
    await o.outil('crayon');
    await o.appuyer('[data-mode=droite]');
    await o.toucher(q.P[i]);
    await o.toucher(q.S[i]);
  }
  await points(o, q.O);
  if (q.methode === 'regle') await ranger(o, 'regle');
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await points(o, geo.polaire(q.O, 30, geo.cap(q.O, q.P[0])));
}
