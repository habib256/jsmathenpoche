/*
 * tests/gestes/4G5s2ex5.mjs — régler le patron du cône : la poignée de la génératrice se tire vers la gauche
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

export async function repondre(o, exo, q, reponse) {
  const js = JSON.stringify, noeud = n => '[data-champ="' + n + '"]';
  const vue = n => o.eval('parseFloat(document.querySelector(' + js(noeud(n) + ' .pat-valeur') + ').textContent.replace(",","."))');
  const bouton = (n, t) => o.appuyer(noeud(n) + ' .touche', t);
  await o.eval('document.querySelector(".surface svg").scrollIntoView({block:"center"})');
  for (const n of Object.keys(reponse)) {
    const but = Number(reponse[n]), pas = n === 'angle' ? 1 : .1, avant = await vue(n), sens = but > avant ? 1 : -1;
    if (Math.abs(but - avant) > 15 * pas) { // la poignée, puis les boutons
      const p = await o.eval('(()=>{const b=document.querySelector(' + js('[data-prise="' + n + '"]') + ').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];})()');
      const d = n === 'generatrice' ? [-14 * sens, 6 * sens] : n === 'angle' ? [12 * sens, -12 * sens] : [10 * sens, 0];
      await o.geste([p, [p[0] + d[0] / 2, p[1] + d[1] / 2], [p[0] + d[0], p[1] + d[1]]]);
      assert((await vue(n) - avant) * sens > 0, 'la poignée « ' + n + ' » va dans le mauvais sens : ' + avant + ' → ' + await vue(n) + ', but ' + but);
    }
  }
  for (const n of Object.keys(reponse)) {
    const but = Number(reponse[n]), pas = n === 'angle' ? 1 : .1, gros = n === 'rayon' ? 5 : 10;
    for (let i = 0; i < 80; i++) {
      const e = Math.round((but - await vue(n)) / pas);
      if (!e) break;
      await bouton(n, Math.abs(e) >= gros ? e > 0 ? '++' : '−−' : e > 0 ? '+' : '−');
    }
  }
  const premier = Object.keys(reponse)[0], lire = () => o.eval('document.querySelector(' + js(noeud(premier)) + ').getAttribute("data-valeur")');
  if (!await lire()) { await bouton(premier, '+'); await bouton(premier, '−'); }
  for (const n of Object.keys(reponse)) assert.strictEqual(await o.eval('document.querySelector(' + js(noeud(n)) + ').getAttribute("data-valeur")'), reponse[n], n);
}
