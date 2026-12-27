/*
 * tests/gestes/6G2-outils.mjs — toucher des droites : colorier, coder
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

// Un appui sur la droite, au point p de la feuille.
export async function toucherDroite(o, p) {
  const e = await o.eval('(()=>{const s=document.querySelector("[data-droite]").ownerSVGElement;s.scrollIntoView({block:"center"});const m=s.getScreenCTM();return [m.a*' + p[0] + '+m.e,m.d*' + p[1] + '+m.f];})()');
  await o.geste([e]);
}
const lireCouleurs = o => o.eval("[...document.querySelectorAll('[data-droite]')].reduce((r,g)=>{const m=/couleur (\\d)/.exec(g.getAttribute('aria-label'));r['l'+g.getAttribute('data-droite')]=m?m[1]:'';return r;},{})");

export async function colorier(o, exo, q, reponse) {
  const vu = await lireCouleurs(o);
  for (let i = 0; i < q.lignes.length; i++) {
    const c = reponse['l' + i], avant = vu['l' + i];
    if (c === avant) continue;
    await o.appuyer('[data-couleur="' + (c || avant) + '"]'); // la même couleur efface
    await toucherDroite(o, q.lignes[i].places[0]);
  }
  assert.deepStrictEqual(await lireCouleurs(o), reponse, 'droites coloriées');
}

// Un point de la droite i loin des autres.
export function libre(droites, i, g2) {
  let mieux = null, d = -1;
  for (let t = 0; t <= 1.0001; t += 0.02) {
    const p = g2.sur(droites[i], t), e = Math.min(...droites.map((m, k) => k === i ? 99 : g2.loin(p, m)));
    if (e > d) { d = e; mieux = p; }
  }
  return { p: mieux, ecart: d };
}
const lireCodes = o => o.eval("JSON.parse(document.querySelector('[data-codes]').getAttribute('data-codes'))");
export async function coder(o, droites, reponse, g2) {
  await o.appuyer('[data-effacer]');
  for (const outil of Object.keys(reponse)) {
    if (await o.eval('document.querySelectorAll("[data-outil]").length') > 1) await o.appuyer('[data-outil="' + outil + '"]');
    for (const c of g2.lirePaires(reponse[outil])) for (const i of c) await toucherDroite(o, libre(droites, i, g2).p);
  }
  assert.deepStrictEqual(await lireCodes(o), reponse, 'codages');
}
