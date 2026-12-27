/*
 * tests/gestes/6G7s1ex6.mjs — touche les segments sur la figure
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { choisirSegments } from './6G7-toucher.mjs';

export async function repondre(o, exo, q, reponse, { ecrire }) {
  if (Array.isArray(reponse)) await choisirSegments(o, reponse);
  else await ecrire(o, 'reponse', reponse);
}
