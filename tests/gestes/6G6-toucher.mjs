/*
 * tests/gestes/6G6-toucher.mjs — toucher des droites proposées ou des cartes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { createRequire } from 'node:module';
createRequire(import.meta.url)('../../exercices/communs/6G6axes.js');

const lu = o => o.eval("document.querySelector('[data-choix]').getAttribute('data-choix')");
let tour = 0;
// Droites : une fois sur le dessin, une fois avec le bouton. reponse : '13'.
export async function droites(o, exo, q, reponse, { MEP }) {
  const vu = await lu(o), d = exo.modele(q).droites;
  for (let n = 1; n <= d.length; n++) {
    if (vu.includes(n) === reponse.includes(n)) continue;
    if (tour++ % 2) await o.appuyer('[data-axe="' + n + '"]');
    else {
      const b = MEP.g6.boutAxe(d[n - 1], tour % 4 === 1 ? 1 : -1, 40);
      await o.geste([await o.eval('(()=>{const s=document.querySelector(".figure svg[data-choix]");const r=s.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)s.scrollIntoView({block:"center"});const m=s.getScreenCTM();return [m.a*' + b[0] + '+m.e,m.d*' + b[1] + '+m.f];})()')]);
    }
  }
  assert.strictEqual(await lu(o), reponse, 'droites choisies');
}
export async function carte(o, exo, q, reponse) {
  if (await lu(o) !== reponse) await o.appuyer('[data-carte="' + reponse + '"]');
  assert.strictEqual(await lu(o), reponse, 'carte choisie');
}
