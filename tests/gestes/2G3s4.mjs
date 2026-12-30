/*
 * tests/gestes/2G3s4.mjs — points et flèches à placer, au compas pour la première question
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points, ouvrir, arc } from './6G3-outils.mjs';

const fleche = async (o, a, b, glisser) => {
  await o.outil('crayon');
  if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=segment]');
  if (glisser) await o.glisser(a, b); else { await o.toucher(a); await o.toucher(b); }
};
export async function construire(o, exo, q, { MEP, geo }) {
  const S = MEP.sommes2G3;
  await effacer(o);
  await toutRanger(o);
  if (!q.grille && [1, 8].includes(q.numero)) for (const e of exo.etapes(q)) for (const t of e.objets || []) if (t.type === 'arc') { // les arcs de la correction, au doigt
    const m = geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2);
    await ouvrir(o, geo, t.centre, m);
    await arc(o, geo, t.centre, m);
  }
  await toutRanger(o);
  if (q.D) await points(o, S.xy(q.D));
  else await fleche(o, S.xy(q.o), S.xy(S.fin(q)), q.numero % 2);
}
export async function rater(o, exo, q, { MEP }) {
  const S = MEP.sommes2G3;
  await effacer(o);
  await toutRanger(o);
  if (q.D) await points(o, S.xy(S.plus(q.D, [q.D[0] > 11 ? -2 : 2, 0])));
  else await fleche(o, S.xy(q.o), S.xy(S.plus(S.fin(q), [0, 1])), true);
}
