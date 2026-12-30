/*
 * tests/gestes/2G5s3.mjs — images par une rotation, construites au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, ouvrir, arc } from './6G3-outils.mjs';
const mode = async (o, m) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=' + m + ']'); };
export async function construire(o, exo, q, { geo, MEP }) {
  await effacer(o);
  await toutRanger(o);
  const O = q.O, I = q.images;
  for (let i = 0; i < q.pts.length; i++) {
    const A = q.pts[i], c = geo.cap(O, I[i]);
    if (!exo.seul) {
      await poser(o, geo, 'rapporteur', MEP.rot2G5.poseRapporteur(q, A));
      await mode(o, 'demi-droite');
      await o.glisser(O, geo.polaire(O, 150, c));
      await ranger(o, 'rapporteur');
    }
    await ouvrir(o, geo, O, A);
    await arc(o, geo, O, I[i]);
    if (exo.seul) await arc(o, geo, A, I[i]);
    await o.ecarter(geo.polaire([(await o.inst('compas')).x, (await o.inst('compas')).y], 60, exo.seul ? geo.cap(A, I[i]) : c));
    await ranger(o, 'compas');
    if (q.genre === 'triangle') await o.appuyer('[data-nom="' + q.nomsImages[i] + '"]');
    await points(o, I[i]);
  }
  if (q.genre === 'segment' || q.genre === 'droite') { await mode(o, q.genre); await o.toucher(I[0]); await o.toucher(I[1] || O); }
  if (q.genre === 'cercle') { await ouvrir(o, geo, q.pts[0], geo.polaire(q.pts[0], q.rayon, geo.cap(q.pts[0], O))); await o.amener('compas', I[0], [1, -1]); await o.tracerArc(359); await o.tracerArc(20); await ranger(o, 'compas'); }
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  await toutRanger(o);
  const F = q.images.map(p => geo.polaire(p, 26, geo.cap(p, q.O)));
  if (q.genre === 'cercle') { await ouvrir(o, geo, q.pts[0], geo.polaire(q.pts[0], q.rayon, geo.cap(q.pts[0], q.O))); await o.tracerArc(359); await o.tracerArc(20); await ranger(o, 'compas'); return; }
  if (q.genre === 'segment' || q.genre === 'droite') { await mode(o, q.genre); await o.toucher(q.pts[0]); await o.toucher(F[0]); return; }
  for (let i = 0; i < F.length; i++) { if (q.genre === 'triangle') await o.appuyer('[data-nom="' + q.nomsImages[i] + '"]'); await points(o, F[i]); }
}
