/*
 * tests/gestes/6G1s1ex6.mjs — aligner un point avec deux autres, au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { poserRegle } from './6G1-outils.mjs';

const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await o.outil('regle');
  await poserRegle(o, geo, exo.pose(q));
  await o.outil('crayon');
  await o.toucher(exo.A(q));
}
export async function rater(o, exo, q) { // sans la règle
  await effacer(o);
  await o.outil('crayon');
  await o.toucher(exo.A(q));
}
