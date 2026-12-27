/*
 * tests/gestes/6G4s2ex6.mjs — rapporteur, comme 6G4s2ex5, avec une mesure en dixièmes de degré
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { repondre as mesurer } from './6G4s2ex5.mjs';

export function repondre(o, exo, q, reponse, outils) {
  return mesurer(o, exo, Object.assign({ mesure: q.dixiemes / 10 }, q), reponse, outils); // relit la mesure sur le dessin
}
