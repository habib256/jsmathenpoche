/*
 * tests/gestes/5G3s5.mjs — les étapes de la correction, faites au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger, poser, points, segments, droite, pointe, ouvrir, arc } from './6G3-outils.mjs';

export async function construire(o, exo, q, { geo }) {
  const noms = q.noms || q.cherches || [q.X];
  await effacer(o);
  await toutRanger(o);
  for (const e of exo.etapes(q)) {
    const i = e.instruments || {};
    for (const n of ['regle', 'equerre', 'rapporteur']) if (i[n] && !i.compas) { await toutRanger(o); await poser(o, geo, n, i[n]); }
    for (const t of e.objets || []) {
      if (t.type === 'droite' && t.bord === 'requerre') {
        const milieu = geo.milieu(t.a, t.b);
        await poser(o, geo, 'requerre', { x: i.requerre.x, y: i.requerre.y, rotation: i.requerre.rotation });
        const v = await o.inst('requerre'), but = geo.versInstrument(v, milieu)[0];
        if (Math.abs(v.glisse - but) > 0.5) await o.glisser(geo.versPlan(v, [v.glisse + 25, -40]), geo.versPlan(v, [but + 27, -40]));
        const f = await o.inst('requerre'), pied = geo.versPlan(f, [f.glisse, 0]);
        assert(Math.abs(f.glisse - but) < 0.5, 'équerre en ' + f.glisse + ' au lieu de ' + but);
        await o.outil('crayon');
        await o.appuyer('[data-mode=droite]');
        await o.glisser(geo.polaire(pied, 20, f.rotation - 90), geo.polaire(pied, 160, f.rotation - 90));
      } else if (t.type === 'droite') await droite(o, geo, t.a, t.b);
      else if (t.type === 'segment' && t.bord) { await o.outil('crayon'); await o.appuyer('[data-mode=segment]'); await o.glisser(t.a, t.b); }
      if (t.type !== 'arc') continue;
      await toutRanger(o);
      if (Math.abs((await o.inst('compas')).ecart - t.rayon) > 1) await ouvrir(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2));
      if (t.balayage === 360) { await pointe(o, geo, t.centre); await o.tracerArc(365); } else await arc(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2));
    }
  }
  await toutRanger(o);
  await points(o, ...noms.map(n => q.P[n]));
}
export async function rater(o, exo, q, { geo }) {
  const noms = q.noms || q.cherches || [q.X], n = noms[noms.length - 1];
  await effacer(o);
  await toutRanger(o);
  await points(o, ...noms.map(x => x === n ? geo.polaire(q.P[x], 24, geo.cap(q.P[x], [360, 210])) : q.P[x]));
}
