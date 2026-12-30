/*
 * tests/gestes/4G2-outils.mjs — gestes communs du chapitre 4G2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, ranger, toutRanger, poser, points, segments, droite, pointe, ouvrir, arc } from './6G3-outils.mjs';
export { effacer, ranger, toutRanger, points };

export const tracerDroite = async (o, geo, a, b, mode) => { // en deux appuis, sur des points ou des croisements
  await o.outil('crayon');
  await o.appuyer('[data-mode=' + (mode || 'droite') + ']');
  await o.toucher(a);
  await o.toucher(b);
};
// Parallèle à (ab) passant par P, avec la règle-équerre que l'on fait coulisser.
export async function parallele(o, geo, MEP, P, a, b) {
  const r = MEP.g2.poseRequerre({ P, a, b });
  await poser(o, geo, 'requerre', r.pose);
  const e = await o.inst('requerre'), but = geo.versInstrument(e, P)[0];
  await o.glisser(geo.versPlan(e, [e.glisse + 25, -40]), geo.versPlan(e, [but + 27, -40]));
  const f = await o.inst('requerre');
  assert(Math.abs(f.glisse - but) < 1.2, 'l’équerre s’arrête contre le point : ' + f.glisse + ' au lieu de ' + but);
  await o.outil('crayon');
  await o.appuyer('[data-mode=droite]');
  const m = geo.versPlan(f, [f.glisse, 0]);
  await o.glisser(geo.polaire(m, 20, f.rotation - 90), geo.polaire(m, 160, f.rotation - 90));
  await ranger(o, 'requerre');
}
export async function arcVers(o, geo, c, p) { // arc de centre c passant par p, le compas s'ouvre si besoin
  if (Math.abs(((await o.inst('compas')) || {}).ecart - geo.distance(c, p)) > 1) await ouvrir(o, geo, c, p);
  await arc(o, geo, c, p);
}
// Un milieu à la règle graduée : la règle se pose, le crayon marque le point.
export async function milieu(o, geo, a, b, m) {
  const x = a[0] <= b[0] ? [a, b] : [b, a];
  await poser(o, geo, 'regle', { x: x[0][0], y: x[0][1], rotation: geo.cap(x[0], x[1]) });
  await points(o, m);
  await ranger(o, 'regle');
}
export const mobiles = o => o.eval("(()=>{const r={};document.querySelectorAll('[data-mobile]').forEach(g=>{r[g.getAttribute('data-mobile')]=g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number);});return r;})()");
export async function deplacer(o, geo, nom, but) {
  for (let i = 0; i < 5; i++) {
    const p = (await mobiles(o))[nom];
    if (geo.distance(p, but) <= 0.8) break;
    await o.glisser(p, but);
  }
  const fin = (await mobiles(o))[nom];
  assert(geo.distance(fin, but) < 1, nom + ' en ' + fin + ' au lieu de ' + but);
  await o.appuyer('.plan-reglages button', '→');
  await o.appuyer('.plan-reglages button', '←');
}
// Champs, listes et choix d'une question.
export async function remplir(o, exo, q, valeurs, { ecrire }) {
  for (const c of Object.keys(valeurs)) {
    const s = '[data-champ="' + c + '"]', genre = await o.eval('(()=>{const e=document.querySelector(' + JSON.stringify(s) + ');return e.tagName==="SELECT"?"liste":e.classList.contains("choix")?"choix":"champ";})()');
    if (genre === 'champ') await ecrire(o, c, valeurs[c]);
    else if (genre === 'liste') await o.eval('(()=>{const e=document.querySelector(' + JSON.stringify(s) + ');e.value=' + JSON.stringify(valeurs[c]) + ';e.dispatchEvent(new Event("change",{bubbles:true}));})()');
    else {
      const rang = await o.eval('[...document.querySelectorAll(' + JSON.stringify(s + ' input') + ')].findIndex(e=>e.value===' + JSON.stringify(valeurs[c]) + ')');
      await o.appuyer(s + ' label:nth-child(' + (rang + 1) + ')');
    }
  }
}
