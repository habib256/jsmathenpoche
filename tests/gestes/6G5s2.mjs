/*
 * tests/gestes/6G5s2.mjs — symétriques construits au doigt (6G5s2 et 6G5s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, droite, ouvrir, arc } from './6G3-outils.mjs';
// L'équerre restée au bord de la feuille revient d'abord au milieu, prise par un endroit visible.
async function ramener(o, geo) {
  await o.outil('equerre');
  for (const l of [[70, -15], [20, -100], [35, -50], [15, -140]]) {
    const e = await o.inst('equerre'), p = geo.versPlan(e, l);
    if (geo.distance([e.x, e.y], [330, 210]) < 60) return;
    if (p[0] > 15 && p[0] < 705 && p[1] > 15 && p[1] < 405) await o.glisser(p, [p[0] + 330 - e.x, p[1] + 210 - e.y]);
  }
}
export async function construire(o, exo, q, { geo, MEP }) {
  await effacer(o);
  await toutRanger(o);
  const axe = q.axes[q.cible], ordre = q.points.map((p, i) => i).reverse(); // le dernier sommet d'abord
  for (const i of ordre) {
    const A = q.points[i], S = q.images[i], M = geo.projete(A, axe.a, axe.b);
    if (exo.methode === 'seul') {
      for (const P of q.reperes) { await ouvrir(o, geo, P, A); await arc(o, geo, P, S); await o.ecarter(geo.polaire(P, 60, geo.cap(P, S))); } // refermé : la poignée reste dans la feuille
    } else {
      await ramener(o, geo);
      await poser(o, geo, 'equerre', MEP.g5.poseEquerre(A, M));
      await droite(o, geo, M, A);
      await ranger(o, 'equerre');
      if (exo.methode === 'regle') await poser(o, geo, 'regle', { x: M[0], y: M[1], rotation: geo.cap(M, S) });
      else { // la pointe va au croisement réellement tracé
        const trait = (await o.etat()).objets.filter(t => t.type === 'droite').pop(), C = geo.intersections(trait, { type: 'droite', a: axe.a, b: axe.b })[0];
        await ouvrir(o, geo, C, A);
        await arc(o, geo, C, S);
      }
    }
    if (exo.methode !== 'regle') await ranger(o, 'compas');
    if (q.points.length > 1) await o.appuyer('[data-nom="' + q.nomsImages[i] + '"]');
    await points(o, S);
    if (exo.methode === 'regle') await ranger(o, 'regle');
  }
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  await points(o, ...q.images.map((p, i) => geo.polaire(p, 24, 200)));
}
