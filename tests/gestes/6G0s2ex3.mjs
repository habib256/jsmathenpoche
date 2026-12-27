/*
 * tests/gestes/6G0s2ex3.mjs — étiquettes à placer, puis à retirer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const cible = nom => '.cible[data-champ="' + nom + '"]';
const valeur = (o, nom) => o.eval('document.querySelector(' + JSON.stringify(cible(nom)) + ').getAttribute("data-valeur")');
async function poser(o, nom, id) {
  if (await valeur(o, nom) === id) return;
  await o.appuyer('[data-etiquette="' + id + '"]');
  await o.appuyer(cible(nom));
}
async function retirer(o, nom) {
  if (!await valeur(o, nom)) return;
  await o.appuyer(cible(nom) + ' .etiquette');
  await o.geste([await o.eval("(()=>{const r=document.querySelector('.reserve').getBoundingClientRect();return [r.right-8,r.bottom-8];})()")]);
}
export async function repondre(o, exo, q, reponse) {
  if (reponse.retiree) { await poser(o, 'objet', 'etiquette'); await retirer(o, 'objet'); return; }
  for (const nom of ['quoi', 'objet']) if (nom in reponse) await (reponse[nom] ? poser(o, nom, reponse[nom]) : retirer(o, nom));
}
