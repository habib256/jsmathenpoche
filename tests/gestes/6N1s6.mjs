/*
 * tests/gestes/6N1s6.mjs — la course aux nombres, au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const lu = o => o.eval('Number(document.querySelector("[data-effaces]").getAttribute("data-effaces"))');
const texte = o => o.eval('document.querySelector(".figure").textContent');
async function ecran(o, p) {
  return o.eval('(()=>{const m=document.querySelector(".surface svg").getScreenCTM();return [m.a*' + p[0] + '+m.e,m.d*' + p[1] + '+m.f];})()');
}
// Où est le cercle ? Il est relu dans le dessin.
const cercle = o => o.eval('(()=>{const c=document.querySelector(".surface .bord");return [+c.getAttribute("cx"),+c.getAttribute("cy")];})()');

export async function repondre(o, exo, q, reponse) {
  for (let i = await lu(o); i < reponse.effaces.length; i++) {
    const but = q.places[i], c = await cercle(o);
    if (i % 2 && Math.hypot(but[0] - c[0], but[1] - c[1]) > 90) await o.geste([await ecran(o, but)]); // un appui à côté amène le cercle
    else { // glisser depuis un coin : le cercle suit le mouvement
      const depart = [but[0] > c[0] ? 40 : 680, but[1] > c[1] ? 40 : 400], fin = [depart[0] + but[0] - c[0], depart[1] + but[1] - c[1]];
      await o.geste([await ecran(o, depart), await ecran(o, [(depart[0] + fin[0]) / 2, (depart[1] + fin[1]) / 2]), await ecran(o, fin)]);
    }
    assert(Math.hypot(...(await cercle(o)).map((v, k) => v - but[k])) < 3, 'cercle amené sur le nombre');
    if (i === 0 && !/erreurs : [1-9]/.test(await texte(o))) { // un autre nombre d'abord : refusé, et compté
      await o.photo(exo.id + '-cercle');
      await o.geste([await ecran(o, q.places[1])]);
      await o.geste([await ecran(o, q.places[1])]);
      assert(/plus grand que ce nombre/.test(await texte(o)) && /erreurs : 1/.test(await texte(o)), 'mauvais nombre : ' + await texte(o));
      await o.geste([await ecran(o, but)]);
      if (Math.hypot(...(await cercle(o)).map((v, k) => v - but[k])) > 3) await o.geste([await ecran(o, [but[0], but[1]])]);
    }
    if (await lu(o) === i) await o.geste([await ecran(o, but)]);
    assert.strictEqual(await lu(o), i + 1, 'nombre effacé');
  }
  // Partie arrêtée : premier appui, la remarque ; le test donne le second.
  if (reponse.demandes === 2 && !/encore une fois/.test(await o.message())) {
    repondre.passe = (repondre.passe || 0) + 1;
    if (repondre.passe % 2 === 0) { await o.appuyer('.actions button', 'Valider'); assert(/encore une fois/.test(await o.message())); }
  }
}
