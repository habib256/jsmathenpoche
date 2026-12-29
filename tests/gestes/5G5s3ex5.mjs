/*
 * tests/gestes/5G5s3ex5.mjs — coder les données puis la conclusion au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
export async function repondre(o, exo, q, reponse) {
  const lu = () => o.eval("JSON.parse(document.querySelector('[data-codes]').getAttribute('data-codes'))");
  for (let i = 0; i < 3; i++) await o.appuyer('[data-place="' + i + '"]');
  assert.deepStrictEqual(await lu(), { donnees: '', conclusion: '' }, 'codages effacés');
  for (const c of reponse.donnees.split(' ').concat(reponse.conclusion).filter(Boolean)) {
    const [genre, rangs] = c.split(':');
    await o.appuyer('[data-outil="' + genre + '"]');
    for (const i of rangs.split('-')) {
      const p = await o.eval('(()=>{const e=document.querySelector("[data-element=\\"' + (genre === 'ang' ? 'ang' : 'droite') + i + '\\"]"),s=e.ownerSVGElement;s.scrollIntoView({block:"center"});const m=s.getScreenCTM(),p=e.getAttribute("data-ici").split(",").map(Number);return [m.a*p[0]+m.e,m.d*p[1]+m.f];})()');
      await o.geste([p]);
    }
  }
  assert.deepStrictEqual(await lu(), reponse, 'codages');
}
