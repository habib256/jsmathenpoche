/*
 * tests/gestes/4G3s2ex2.mjs — gestes de 4G3s2ex2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const but = q => { const a = q.pente * Math.PI / 180; return [q.P[0] - q.h * Math.sin(a), q.P[1] + q.h * Math.cos(a)]; };
const placer = async (o, p) => {
  const vu = (await o.etat()).objets.find(x => x.nom === 'M’');
  if (vu) { await o.outil('gomme'); await o.toucher(vu.p); }
  await o.outil('crayon');
  const mode = await o.eval('[...document.querySelectorAll(".plan button")].map(b=>b.textContent.trim()).filter(t=>/^Point/.test(t))[0]||""');
  if (mode) await o.appuyer('.plan button', mode);
  await o.toucher(p);
};
export async function construire(o, exo, q) { await placer(o, but(q)); }
export async function rater(o, exo, q) { const p = but(q); await placer(o, [p[0] + (q.P[0] - p[0]) * .4, p[1] + (q.P[1] - p[1]) * .4]); }
