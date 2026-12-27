/*
 * tests/gestes/6N1s5ex4.mjs — poser la flèche, puis la déplacer d'un appui
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { repondreAuDoigt } from '../manipuler.mjs';

// Flèche encore au départ : gestes communs. Flèche déjà posée (deuxième essai) : on touche la bonne graduation.
export async function repondre(o, exo, q, reponse) {
  const lire = () => o.eval('document.querySelector(\'[data-champ="' + q.nom + '"]\').getAttribute("data-valeur")');
  if (!await lire()) return repondreAuDoigt(o, [exo.saisie(q)], reponse);
  if (await lire() === reponse[q.nom]) return;
  const p = await o.eval('document.querySelector(\'[data-manipuler="droite"]\').position(' + Number(reponse[q.nom]) + ')');
  await o.geste([[p[0], p[1] + 14]]);
  assert.strictEqual(await lire(), reponse[q.nom], 'flèche déplacée');
}
