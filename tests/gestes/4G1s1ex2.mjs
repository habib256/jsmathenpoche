/*
 * tests/gestes/4G1s1ex2.mjs — segments touchés du doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
export async function repondre(o, exo, q, reponse, outils) {
  if (typeof reponse !== 'string' || !/^([A-Z]{2}( [A-Z]{2})*)?$/.test(reponse) || !await o.eval("!!document.querySelector('[data-segment]')")) { await outils.ecrire(o, 'reponse', reponse); return; }
  const voulus = reponse.split(' ').filter(Boolean).reduce((l, s) => l.concat(s, s[1] + s[0]), []);
  const etat = await o.eval("[...document.querySelectorAll('[data-segment]')].map(e=>[e.getAttribute('data-segment'),e.getAttribute('aria-pressed')])");
  // On enlève d'abord ce qui ne va pas, puis on touche les segments voulus.
  for (const s of etat) if (s[1] === 'true' && !voulus.includes(s[0])) await o.appuyer('[data-segment=' + s[0] + ']');
  for (const s of etat) if (voulus.includes(s[0]) && await o.eval("document.querySelector('[data-segment=" + s[0] + "]').getAttribute('aria-pressed')") !== 'true') await o.appuyer('[data-segment=' + s[0] + ']');
}
