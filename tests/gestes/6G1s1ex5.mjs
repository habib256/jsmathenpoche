/*
 * tests/gestes/6G1s1ex5.mjs — poser la règle contre des points, au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { poserRegle } from './6G1-outils.mjs';

const choisir = (o, v) => o.appuyer('.choix label', v === 'oui' ? 'Alignés' : 'Non alignés');
export async function construire(o, exo, q, { geo }) { await poserRegle(o, geo, exo.etapes(q)[0].instruments.regle); await choisir(o, exo.solution(q)); }
export async function rater(o, exo, q, { geo }) { await poserRegle(o, geo, exo.etapes(q)[0].instruments.regle); await choisir(o, exo.solution(q) === 'oui' ? 'non' : 'oui'); }
