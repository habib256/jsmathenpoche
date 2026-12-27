/*
 * tests/gestes/6G4s2ex5.mjs — placer le rapporteur au doigt, puis lire la mesure sur le dessin
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import path from 'node:path';
import zlib from 'node:zlib';
import { readFileSync } from 'node:fs';
import { captures } from '../chrome.mjs';

const centre = "(()=>{const s=document.querySelector('.mobile'),m=s.getScreenCTM();return [m.a,m.e,m.f];})()";
const etat = "document.querySelector('.rapporteur').getAttribute('transform').match(/-?[\\d.]+/g).map(Number)";
// Lecture de la mesure sur le dessin lui-même : nombres imprimés et côtés tracés, positions à l'écran.
const lecture = `(()=>{
  const m=document.querySelector('.rapporteur').getScreenCTM(),c=[m.e,m.f];
  const dir=(x,y)=>Math.atan2(y-c[1],x-c[0])*180/Math.PI,ecart=(a,b)=>((a-b+540)%360+360)%360-180;
  const cotes=[...document.querySelectorAll('.mobile .cotes line')].slice(0,2).map(l=>{const q=l.getScreenCTM(),x=+l.getAttribute('x2'),y=+l.getAttribute('y2');return dir(q.a*x+q.e,q.d*y+q.f);});
  const lire=(classe,d)=>{const n=[...document.querySelectorAll('.mobile .rapporteur .'+classe)].map(t=>{const q=t.getScreenCTM();return [ecart(dir(q.e,q.f),d),+t.textContent];}).sort((a,b)=>Math.abs(a[0])-Math.abs(b[0]));
    return Math.abs(n[0][0])<.01?n[0][1]:n[0][1]+(n[1][1]-n[0][1])*n[0][0]/(n[0][0]-n[1][0]);};
  for(const k of ['exterieure','interieure']){const v=cotes.map(d=>lire(k,d));if(Math.abs(v[0])<.05)return v[1];if(Math.abs(v[1])<.05)return v[0];}
  return null;})()`;

async function placer(o, q, exo, MEP) {
  // 1. au doigt, jusqu'à 6 unités du sommet : l'aimant doit finir ; 2. poignée ; 3. boutons.
  await o.eval('scrollTo(0,0)');
  const [k, ex, ey] = await o.eval(centre), ecran = p => [ex + k * p[0], ey + k * p[1]];
  let [x, y, r] = await o.eval(etat);
  const but = [q.sommet[0] + 6, q.sommet[1] - 6], prise = [x + 60, y - 20];
  const trajet = [0, .3, .7, 1].map(t => ecran([prise[0] + t * (but[0] - x), prise[1] + t * (but[1] - y)]));
  await o.geste(trajet);
  [x, y, r] = await o.eval(etat);
  assert.deepStrictEqual([x, y], q.sommet, 'aimantation');
  const vise = MEP.normaliser(exo.rotationJuste(q)), presque = vise + 3;
  const arc = [];
  const tour = ((presque + 540) % 360) - 180;
  for (let i = 0; i <= 12; i++) arc.push(ecran(MEP.polaire(x, y, 100, ((tour > 0) === (y < 165) ? -25 : -155) + tour * i / 12)));
  await o.geste(arc);
  [x, y, r] = await o.eval(etat);
  assert(Math.abs(((r - presque + 540) % 360) - 180) <= 2, 'rotation à la poignée : ' + r + ' au lieu de ' + presque);
  for (let i = 0; i < 8 && r !== vise; i++) {
    await o.appuyer('.outils button', ((vise - r + 540) % 360) - 180 > 0 ? '↻ 1°' : '↺ 1°');
    [x, y, r] = await o.eval(etat);
  }
  assert.strictEqual(r, vise, 'rotation par boutons');
  const lu = await o.eval(lecture);
  assert(lu !== null && Math.abs(lu - q.mesure) < .02, 'lecture ' + lu + ' au lieu de ' + q.mesure);
}


// Compte les pixels bleus de la graduation intérieure (#0b4f9e) dans un rectangle d'une capture.
function bleus(fichier, zone) {
  const f = readFileSync(fichier), idat = [];
  let p = 8, large = 0, type = 0;
  while (p < f.length) {
    const n = f.readUInt32BE(p), t = f.toString('latin1', p + 4, p + 8);
    if (t === 'IHDR') { large = f.readUInt32BE(p + 8); type = f[p + 17]; }
    if (t === 'IDAT') idat.push(f.subarray(p + 8, p + 8 + n));
    p += 12 + n;
  }
  const o = type === 6 ? 4 : 3, d = zlib.inflateSync(Buffer.concat(idat)), pas = large * o, avant = Buffer.alloc(pas);
  let total = 0;
  for (let y = 0; y * (pas + 1) < d.length; y++) {
    const filtre = d[y * (pas + 1)], l = d.subarray(y * (pas + 1) + 1, (y + 1) * (pas + 1));
    for (let x = 0; x < pas; x++) {
      const a = x >= o ? l[x - o] : 0, b = avant[x], c = x >= o ? avant[x - o] : 0, q = a + b - c;
      const paeth = Math.abs(q - a) <= Math.abs(q - b) && Math.abs(q - a) <= Math.abs(q - c) ? a : Math.abs(q - b) <= Math.abs(q - c) ? b : c;
      l[x] = (l[x] + [0, a, b, (a + b) >> 1, paeth][filtre]) & 255;
    }
    l.copy(avant);
    if (y < zone[1] || y >= zone[3]) continue;
    for (let x = Math.ceil(zone[0]); x < zone[2]; x++) { const i = x * o; if (l[i] < 45 && l[i + 1] > 55 && l[i + 1] < 110 && l[i + 2] > 135) total++; }
  }
  return total;
}

export async function repondre(o, exo, q, reponse, outils) {
  if (reponse.position[0] === q.sommet[0] && reponse.position[1] === q.sommet[1]) {
    const [x, y] = await o.eval(etat);
    if (x !== q.sommet[0] || y !== q.sommet[1]) await placer(o, q, exo, outils.MEP);
  }
  await outils.ecrire(o, 'reponse', reponse.texte);
}

// Défaut corrigé : dans la loupe, la graduation intérieure doit rester bleue.
export async function controler(o, exo, q, nom) {
  await o.appuyer('.outils button', 'Loupe');
  const bord = "document.querySelector('.loupe .bord').getBoundingClientRect()", manche = "document.querySelector('.manche').getBoundingClientRect()";
  // La loupe va sur la graduation 90, au sommet du rapporteur.
  const [ox, oy] = await o.eval('(()=>{const m=document.querySelector(".rapporteur").getScreenCTM();return [m.a*0+m.c*-160+m.e,m.b*0+m.d*-160+m.f];})()');
  const [mx, my, bx, by] = await o.eval('(()=>{const a=' + manche + ',b=' + bord + ';return [a.left+a.width/2,a.top+a.height/2,b.left+b.width/2,b.top+b.height/2];})()');
  await o.geste([[mx, my], [mx + (ox - bx) / 2, my + (oy - by) / 2], [mx + ox - bx, my + oy - by]]);
  await o.photo(nom + '-loupe');
  const z = await o.eval('(()=>{const b=' + bord + ';return [b.left,b.top,b.right,b.bottom,devicePixelRatio];})()');
  // Défaut corrigé : près d'un bord, la loupe reste entière dans la feuille.
  for (const [dx, dy] of [[0, 0], [0, -400], [-900, 0], [900, 500]]) {
    if (dx || dy) { const [x, y] = await o.eval('(()=>{const a=' + bord + ';return [a.left+a.width/2,a.top+a.height/2];})()'); await o.geste([[x, y], [x + dx / 2, y + dy / 2], [x + dx, y + dy]]); }
    const d = await o.eval('(()=>{const b=' + bord + ',m=document.querySelector(".mobile"),k=m.getScreenCTM(),v=m.viewBox.baseVal;return [b.left-k.e,b.top-k.f,k.e+k.a*v.width-b.right,k.f+k.d*v.height-b.bottom];})()');
    assert(d.every(e => e > -.5), 'loupe rognée au bord : ' + d.map(Math.round));
  }
  const n = bleus(path.join(captures, nom + '-loupe.png'), z.slice(0, 4).map(v => v * z[4]));
  assert(n > 60, 'loupe : graduation bleue absente (' + n + ' pixels)');
  const couleurs = await o.eval("(()=>{const f=c=>getComputedStyle(document.querySelector('.rapporteur .'+c)).fill;return [f('interieure'),f('exterieure')];})()");
  assert.notStrictEqual(couleurs[0], couleurs[1]);
  await o.appuyer('.outils button', 'Loupe');
}
