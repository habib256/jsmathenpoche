/*
 * tests/gestes/5G3s8ex3.mjs — parallèles à la règle-équerre ou arcs au compas, puis les trois points
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger, poser, points, segments, ouvrir, arc } from './6G3-outils.mjs';

export async function construire(o, exo, q, { MEP, geo }) {
  await effacer(o);
  await toutRanger(o);
  if (q.outil === 'compas') {
    for (const t of exo.paralleles(q)) {
      await ouvrir(o, geo, t.a, t.b);
      for (const n of t.sur) await arc(o, geo, t.P, q.P[n]);
    }
  } else {
    await segments(o, q.P, q.noms.slice(0, 3).join(''));
    for (const t of exo.paralleles(q)) {
      const r = MEP.g2.poseRequerre(t);
      await poser(o, geo, 'requerre', r.pose);
      const e = await o.inst('requerre'), but = geo.versInstrument(e, t.P)[0];
      await o.glisser(geo.versPlan(e, [e.glisse + 25, -40]), geo.versPlan(e, [but + 27, -40])); // l'équerre s'arrête contre le point
      const f = await o.inst('requerre');
      assert(Math.abs(f.glisse - but) < 0.5, 'équerre en ' + f.glisse + ' au lieu de ' + but);
      await o.outil('crayon');
      await o.appuyer('[data-mode=droite]');
      await o.glisser(geo.polaire(geo.versPlan(f, [f.glisse, 0]), 20, f.rotation - 90), geo.polaire(geo.versPlan(f, [f.glisse, 0]), 160, f.rotation - 90));
    }
  }
  await toutRanger(o);
  await points(o, ...q.noms.slice(3).map(n => q.P[n]));
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  await points(o, ...q.noms.slice(3).map((n, i) => i ? geo.polaire(q.P[n], 22, 200 * i) : q.P[n]));
}
