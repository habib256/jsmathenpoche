/*
 * tests/gestes/5G3s4.mjs — sommets manquants d’un parallélogramme, en suivant la correction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger, poser, points, segments, droite, ouvrir, arc } from './6G3-outils.mjs';

export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  let poses = {};
  for (const e of exo.etapes(q)) {
    const i = e.instruments || {};
    poses = Object.assign({}, poses, i);
    for (const n of ['regle', 'rapporteur']) if (i[n] && !(q.ac && poses.fait && n === 'regle')) { poses.fait = true; await toutRanger(o); await poser(o, geo, n, i[n]); }
    for (const t of e.objets || []) {
      if (t.type === 'droite' && t.bord === 'requerre') {
        await poser(o, geo, 'requerre', { x: poses.requerre.x, y: poses.requerre.y, rotation: poses.requerre.rotation });
        const v = await o.inst('requerre'), but = geo.versInstrument(v, t.a)[0];
        await o.glisser(geo.versPlan(v, [v.glisse + 25, -40]), geo.versPlan(v, [but + 27, -40]));
        const f = await o.inst('requerre'), pied = geo.versPlan(f, [f.glisse, 0]);
        assert(Math.abs(f.glisse - but) < 0.5, 'équerre en ' + f.glisse + ' au lieu de ' + but);
        await o.outil('crayon');
        await o.appuyer('[data-mode=droite]');
        await o.glisser(geo.polaire(pied, 20, f.rotation - 90), geo.polaire(pied, 160, f.rotation - 90));
      } else if (t.type === 'droite') await droite(o, geo, t.a, t.b);
      if (t.type !== 'arc') continue;
      await toutRanger(o);
      const m = geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2);
      if (Math.abs((await o.inst('compas')).ecart - t.rayon) > 1) await ouvrir(o, geo, t.centre, m);
      await arc(o, geo, t.centre, m);
    }
  }
  await toutRanger(o);
  await points(o, ...(q.ac ? ['O'] : []).concat(q.manque).map(n => q.P[n]));
  if (q.tracer) await segments(o, q.P, q.nom);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const n = q.manque[q.manque.length - 1];
  await points(o, ...(q.ac ? ['O'] : []).concat(q.manque).map(x => x === n ? geo.polaire(q.P[x], 24, geo.cap(q.P[x], [360, 210])) : q.P[x]));
}
