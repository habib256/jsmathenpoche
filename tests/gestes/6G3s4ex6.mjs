/*
 * tests/gestes/6G3s4ex6.mjs — poser la règle, puis toucher un croquis
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const choisir = (o, n) => o.appuyer('[data-champ="reponse"] label:nth-child(' + n + ')');

export async function construire(o, exo, q) {
  const pose = exo.etapes(q).slice(-1)[0].instruments.regle;
  await o.outil('regle');
  await o.amener('regle', [pose.x, pose.y]);
  await choisir(o, exo.numero(q, 'juste'));
}
export async function rater(o, exo, q) { await choisir(o, exo.numero(q, 'trop')); }
