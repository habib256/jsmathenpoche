/*
 * tests/gestes/5G4s2ex2.mjs — placer le symétrique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const placer = async (o, p) => { const i = (await o.etat()).objets.find(x => x.nom === 'B’'); if (i) { await o.outil('gomme'); await o.toucher(i.p); } await o.outil('crayon'); await o.toucher(p); };
export async function construire(o, exo, q) { await placer(o, q.S); }
export async function rater(o, exo, q) { await placer(o, [q.S[0] + 5, q.S[1] + 60]); }
