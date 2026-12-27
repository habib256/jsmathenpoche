/*
 * tests/gestes/6G5s1ex1.mjs — un point placé au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
export async function construire(o, exo, q) { await effacer(o); await o.toucher(q.S); }
export async function rater(o, exo, q, { geo }) { await effacer(o); await o.toucher(geo.polaire(q.S, (q.rayon || q.tolerance) + 12, geo.cap(q.S, [360, 210]))); }
