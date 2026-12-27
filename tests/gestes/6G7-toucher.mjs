/*
 * tests/gestes/6G7-toucher.mjs — choisit des segments en les touchant sur la figure
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

// Point du segment le plus loin des autres, à l'écran, puis un appui réel. Une fois sur deux, on coche dans la liste.
let tour = 0;
export async function choisirSegments(o, noms) {
  const etats = () => o.eval('[...document.querySelectorAll("[data-champ=reponse] input")].map(e=>[e.value,e.checked])');
  const parFigure = tour++ % 2 === 0;
  for (const [nom, coche] of await etats()) {
    if (coche === noms.includes(nom)) continue;
    if (!parFigure) { await o.appuyer('[data-champ=reponse] label:nth-child(' + ((await etats()).findIndex(e => e[0] === nom) + 1) + ')'); continue; }
    await o.eval('(()=>{const r=document.querySelector(".figure svg").getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)document.querySelector(".figure svg").scrollIntoView({block:"center"});})()');
    const p = await o.eval('(()=>{const s=document.querySelector(".figure svg"),S=s.segments,m=s.getScreenCTM(),n=' + JSON.stringify(nom) + ',[a,b]=S[n];let best=null,d=-1;' +
      'for(let t=.1;t<.95;t+=.05){const p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],e=Math.min(...Object.keys(S).filter(k=>k!==n).map(k=>MEP.distanceSegment(p,S[k][0],S[k][1])));if(e>d){d=e;best=p;}}' +
      'return [m.a*best[0]+m.e+2,m.d*best[1]+m.f-2];})()');
    await o.geste([p]);
  }
  assert.deepStrictEqual((await etats()).filter(e => e[1]).map(e => e[0]).sort(), noms.slice().sort(), 'segments choisis');
}
