/*
 * tests/gestes/6G4s1ex10.mjs — colorier les angles au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const etat = "[...document.querySelectorAll('[data-angle]')].reduce((r,g)=>{const m=/couleur (\\d)/.exec(g.getAttribute('aria-label'));if(m)r['c'+m[1]]=g.getAttribute('data-angle');return r;},{c1:'',c2:'',c3:''})";

export async function repondre(o, exo, q, reponse, { MEP }) {
  const f = MEP.figuresAngles.figure(q.figure);
  for (const c of ['c1', 'c2', 'c3']) {
    if ((await o.eval('(' + etat + ')'))[c] === reponse[c]) continue;
    await o.appuyer('[data-rang="' + c[1] + '"]');
    const a = f.angles[reponse[c] - 1], s = '[data-angle="' + reponse[c] + '"]';
    // Un appui là où le numéro s'affichera ; ce doit être le bon secteur, et non un voisin.
    const p = MEP.figuresAngles.milieuSecteur(f, a, a.r - 14);
    const e = await o.eval('(()=>{const g=document.querySelector(' + JSON.stringify(s) + ');if(g.ownerSVGElement.getBoundingClientRect().bottom>innerHeight)scrollTo(0,1e4);const m=g.ownerSVGElement.getScreenCTM(),x=m.a*' + p[0] + '+m.e,y=m.d*' + p[1] + '+m.f;return [x,y,g.contains(document.elementFromPoint(x,y)),m.a];})()');
    assert(e[2], 'le secteur ' + reponse[c] + ' est caché');
    await o.geste([e.slice(0, 2)]);
  }
  assert.deepStrictEqual(await o.eval('(' + etat + ')'), reponse, 'angles coloriés');
}

// Tous les secteurs restent assez larges pour le doigt : 40 px au moins d'un bord à l'autre de la partie visible.
export async function controler(o, exo, q) {
  const n = await o.eval("[...document.querySelectorAll('[data-angle]')].map(g=>{const s=g.ownerSVGElement,m=s.getScreenCTM(),b=g.firstChild.getBBox();let v=0;for(let x=b.x;x<b.x+b.width;x+=4)for(let y=b.y;y<b.y+b.height;y+=4)if(g.contains(document.elementFromPoint(m.a*x+m.e,m.d*y+m.f)))v++;return [g.getAttribute('data-angle'),Math.sqrt(v*16)*m.a];})");
  n.forEach(([k, cote]) => assert(cote >= 44, 'secteur ' + k + ' trop petit : ' + Math.round(cote) + ' px'));
}
