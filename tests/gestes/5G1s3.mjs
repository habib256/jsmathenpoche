/*
 * tests/gestes/5G1s3.mjs — symétrique d’un point ou d’un triangle, à la règle ou au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, ouvrir, arc } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const liste = q.but ? [{ A: q.A, S: q.S, but: q.but }] : exo.cherches(q).map(i => ({ A: q.points[i], S: q.images[i], but: q.images[i], nom: q.nomsImages[i] })).reverse(); // le dernier sommet d'abord
  for (const t of liste) {
    const fixe = geo.distance(t.A, q.O) < 1; // le centre est son propre symétrique
    if (!fixe && q.methode === 'regle') await poser(o, geo, 'regle', q.milieu ? { x: t.A[0], y: t.A[1], rotation: geo.cap(t.A, t.S) } : { x: q.O[0], y: q.O[1], rotation: geo.cap(q.O, t.S) });
    if (!fixe && q.methode === 'compas') {
      await o.outil('crayon');
      await o.appuyer('[data-mode=droite]');
      await o.toucher(t.A);
      await o.toucher(q.O);
      await ouvrir(o, geo, q.O, t.A);
      await arc(o, geo, q.O, t.S);
      await ranger(o, 'compas');
    }
    if (t.nom && liste.length > 1) await o.appuyer('[data-nom="' + t.nom + '"]');
    await points(o, t.but);
    if (q.methode === 'regle') await ranger(o, 'regle');
  }
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  await points(o, ...(q.but ? [q.but] : exo.cherches(q).map(i => q.images[i])).map(p => geo.polaire(p, 24, 200)));
}
