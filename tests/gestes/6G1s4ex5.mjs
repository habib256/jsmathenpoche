/*
 * tests/gestes/6G1s4ex5.mjs — chercher un point du cercle à la règle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { poserRegle } from './6G1-outils.mjs';

export async function construire(o, exo, q, { geo, ecrire }) { await poserRegle(o, geo, exo.etapes(q)[1].instruments.regle); await ecrire(o, 'reponse', q.noms[2]); }
export async function rater(o, exo, q, { ecrire }) { await ecrire(o, 'reponse', q.noms[4]); }
