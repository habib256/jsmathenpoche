/*
 * tests/gestes/3G1s5ex5.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Q1-2 : une longueur ; Q3 à 5 : le compas se règle au doigt, puis aux boutons.
import assert from 'node:assert';
const lire = o => o.eval('document.querySelector(".figure svg.mobile").getAttribute("data-etat")');
const prise = (o, nom) => o.eval('(()=>{const r=document.querySelector(\'[data-prise="' + nom + '"]\').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()');
const echelle = o => o.eval('document.querySelector(".figure svg.mobile").getScreenCTM().a');
let etat = null;
export async function repondre(o, exo, q, reponse, outils) {
  if (q.numero < 3) { await outils.ecrire(o, 'r', (reponse && reponse.r) || ''); return; }
  await o.eval("document.querySelector('.figure svg.mobile').scrollIntoView({block:'center'})");
  const but = exo.lire(reponse), k = await echelle(o), lu = async () => { const t = await lire(o); etat = t ? exo.lire(t) : Object.assign({}, q.depart); return etat; };
  const tirer = async (nom, dx, dy) => { const a = await prise(o, nom); await o.geste([a, [a[0] + dx * k / 2, a[1] + dy * k / 2], [a[0] + dx * k, a[1] + dy * k]]); return lu(); };
  await lu();
  if (but.w < etat.w) await tirer('ecart', but.w - etat.w, 0);
  for (let i = 0; i < 9 && etat.g !== but.g; i++) {
    const A = exo.sommets(etat).A, Z = exo.sommets(Object.assign({}, etat, { g: but.g })).A;
    if (i === 0 && exo.large(but.g) >= etat.w) await tirer('pivot', Z[0] - A[0], Z[1] - A[1]);
    else { await o.appuyer('.commandes button', etat.g < but.g ? 'Pivot +' : 'Pivot −'); await lu(); }
  }
  for (let i = 0; i < 4 && (etat.x !== but.x || etat.y !== but.y); i++) await tirer('pointe', but.x - etat.x, but.y - etat.y);
  for (let i = 0; i < 4 && etat.w !== but.w; i++) await tirer('ecart', but.w - etat.w, 0);
  if (but.t) await o.appuyer('.commandes button', 'Tracer le segment du haut');
  if (reponse !== exo.ecrire(q.depart)) assert.strictEqual(await lire(o), reponse);
}
