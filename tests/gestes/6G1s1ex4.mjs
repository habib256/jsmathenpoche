/*
 * tests/gestes/6G1s1ex4.mjs — déplacer le point au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { placer, photoLoupe } from './6G1-outils.mjs';

export const repondre = (o, exo, q, r) => placer(o, r, { glisser: true });
export const controler = (o, exo, q, nom) => photoLoupe(o, exo.reponseJuste(q), nom);
