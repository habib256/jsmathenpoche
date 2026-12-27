/*
 * tests/gestes/6G2s1ex10.mjs — coder les droites au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { coder } from './6G2-outils.mjs';
export const repondre = (o, exo, q, reponse, { MEP }) => coder(o, q.figure.droites, reponse, MEP.g2);
