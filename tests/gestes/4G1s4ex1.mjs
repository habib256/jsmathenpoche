/*
 * tests/gestes/4G1s4ex1.mjs — gestes de 4G1s4ex1
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Les relevés dépendent des gestes : la réponse lue est jugée, sans être comparée à la réponse prévue.
export async function repondre(o, exo, q, reponse, { ecrire, repondreAuDoigt }) {
  const saisies = [].concat(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie), choix = saisies.find(d => d.type === 'choix');
  if (choix) { if (reponse) await o.appuyer('.choix label:nth-child(' + (choix.choix.findIndex(c => c[0] === reponse) + 1) + ')'); return; }
  const faits = await repondreAuDoigt(o, saisies.filter(d => /^figure-dynamique/.test(d.type)), reponse);
  for (const n of Object.keys(reponse)) if (!faits.has(n) && await o.eval('document.querySelector(\'[data-champ="' + n + '"]\').getAttribute("data-valeur")') !== reponse[n]) await ecrire(o, n, reponse[n]);
}
