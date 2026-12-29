/*
 * tests/gestes/demo26.mjs — gestes de la démonstration 26
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const placer = async (o, p) => { if ((await o.etat()).objets.some(x => x.nom === 'I')) { await o.outil('gomme'); const i = (await o.etat()).objets.find(x => x.nom === 'I'); await o.toucher(i.p); } await o.outil('crayon'); await o.toucher(p); };
export async function construire(o, exo, q, { MEP }) { await placer(o, MEP.geo.milieu(q.A, q.B)); }
export async function rater(o, exo, q, { MEP }) { const m = MEP.geo.milieu(q.A, q.B); await placer(o, [m[0] + 45, m[1]]); }
