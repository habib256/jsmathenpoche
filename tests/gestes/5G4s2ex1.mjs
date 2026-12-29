/*
 * tests/gestes/5G4s2ex1.mjs — tracer une hauteur à l’équerre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const effacer = async o => { for (const t of (await o.etat()).objets.filter(x => x.type === 'droite')) { await o.outil('gomme'); const k = (388 - t.a[1]) / (t.b[1] - t.a[1]); await o.toucher([t.a[0] + k * (t.b[0] - t.a[0]), 388]); } };
export async function construire(o, exo, q, { geo }) {
  const d = exo.defini.exercice.demande(q);
  await effacer(o);
  await o.outil('equerre');
  await o.amener('equerre', d.p);
  await o.tourner('equerre', geo.cap(d.p, d.s) + 90);
  await o.outil('crayon');
  await o.glisser(d.p, d.s);
}
export async function rater(o, exo, q) { const d = exo.defini.exercice.demande(q); await effacer(o); await o.outil('crayon'); await o.glisser([d.p[0] + 45, d.p[1] + 10], [d.s[0] + 45, d.s[1]]); }
