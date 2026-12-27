/*
 * tests/gestes/6G1s3ex2.mjs — choisir le symbole ; règle posée aux questions 9 et 10
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { poserRegle } from './6G1-outils.mjs';

const repondre = async (o, exo, q, r, geo) => {
  if (q.numero > 8) await poserRegle(o, geo, exo.pose(q));
  await o.appuyer('.choix label', r === 'oui' ? '∈ (appartient à)' : '∉ (n’appartient pas à)');
};
export const construire = (o, exo, q, { geo }) => repondre(o, exo, q, exo.solution(q), geo);
export const rater = (o, exo, q, { geo }) => repondre(o, exo, q, exo.solution(q) === 'oui' ? 'non' : 'oui', geo);
