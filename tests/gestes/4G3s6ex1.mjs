/*
 * tests/gestes/4G3s6ex1.mjs — gestes de 4G3s6ex1
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Le numéro d'une région en forme de bande dépend du dernier chiffre d'un calcul : il peut différer entre Node et Chrome.
// On touche donc la feuille au centre calculé, sans se servir du numéro.
import { createRequire } from 'node:module';
const { MEP } = createRequire(import.meta.url)('../commun.js');
export async function repondre(o, exo, q, reponse) {
  if (reponse.regions === undefined) return;
  const champ = '[data-champ="regions"]';
  if (await o.eval('document.querySelector(' + JSON.stringify(champ) + ').getAttribute("data-valeur")')) await o.appuyer('.figure button', 'Tout effacer');
  const voulues = reponse.regions.split(' ').filter(Boolean);
  for (const r of MEP.regions(exo.plan(q)).filter(x => voulues.includes(x.id))) {
    const p = await o.eval('(()=>{const s=document.querySelector(".figure svg");s.scrollIntoView({block:"center"});const p=s.createSVGPoint();p.x=' + r.centre[0] + ';p.y=' + r.centre[1] + ';const c=p.matrixTransform(s.getScreenCTM());return [c.x,c.y];})()');
    await o.geste([p]);
  }
}
