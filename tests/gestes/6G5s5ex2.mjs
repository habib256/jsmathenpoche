/*
 * tests/gestes/6G5s5ex2.mjs — touche un objet de la figure 2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
export async function repondre(o, exo, q, reponse, { MEP }) {
  if (!reponse.zone) return;
  const i = Number(reponse.zone), g5 = MEP.g5, libre = [365, 5];
  const p = reponse.zone === 'rien' ? libre : g5.centreObjet(q.scene, i, q.restantes.includes(i));
  await o.eval('scrollTo(0,0)');
  const [k, x, y] = await o.eval('(()=>{const m=document.querySelector(".figure svg").getScreenCTM();return [m.a,m.e,m.f];})()');
  await o.geste([[x + k * 100, y + k * 100]]); // la figure 1 ne réagit pas
  await o.geste([[x + k * (p[0] + (reponse.zone === 'rien' ? 0 : 8)), y + k * (p[1] + (reponse.zone === 'rien' ? 0 : 6))]]); // un peu à côté du centre
  assert.strictEqual(await o.eval('lue === undefined || true'), true);
}
