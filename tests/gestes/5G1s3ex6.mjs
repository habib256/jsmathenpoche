/*
 * tests/gestes/5G1s3ex6.mjs — quatre points libres, puis leurs symétriques à la règle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points } from './6G3-outils.mjs';
const nommer = (o, n) => o.appuyer('[data-nom="' + n + '"]');
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  await points(o, ...q.points, q.O); // dans l'ordre proposé
  for (const i of [2, 0, 1]) {
    await poser(o, geo, 'regle', { x: q.O[0], y: q.O[1], rotation: geo.cap(q.O, q.images[i]) });
    await nommer(o, q.nomsImages[i]);
    await points(o, q.images[i]);
    await ranger(o, 'regle');
  }
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await points(o, ...q.points, q.O, ...q.images.map(p => geo.polaire(p, 24, 200)));
}
