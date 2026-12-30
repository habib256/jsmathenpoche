/*
 * tests/gestes/5N6s3ex5.mjs — remplir le tableau, poser le rapporteur et déplacer les traits du diagramme
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const etat = "(()=>{const m=document.querySelector('.mobile').getScreenCTM();return [m.a,m.e,m.f];})()";
const position = "document.querySelector('.rapporteur').getAttribute('transform').match(/-?[\\d.]+/g).map(Number)";
// Direction d'un trait lue sur le dessin, en degrés depuis le départ du diagramme.
const lire = (k, demi) => "(()=>{const t=document.querySelector('[data-trait=\"" + k + "\"]').getAttribute('transform').match(/-?[\\d.]+/g).map(Number);return ((Math.atan2(t[1]-250,t[0]-250)*180/Math.PI-(" + (demi ? 180 : -90) + "))%360+360)%360;})()";

export async function repondre(o, exo, q, reponse, outils) {
  const demi = q.rang % 2 === 1, depart = demi ? 180 : -90;
  for (const nom of Object.keys(reponse)) if (nom !== 'angles') await outils.ecrire(o, nom, reponse[nom]);
  if (!reponse.angles) return;
  await o.eval("document.querySelector('.mobile').scrollIntoView({block:'center'})");
  let [k, x, y] = await o.eval(etat);
  const ecran = p => [x + k * p[0], y + k * p[1]];
  const [px, py] = await o.eval(position);
  if (px !== 250 || py !== 250) { // l'aimant pose le centre du rapporteur sur celui du diagramme
    // Sur un petit écran, la zone sensible des ronds numérotés (44 px au moins) couvre une partie du rapporteur : on le prend là où il est libre, comme l'élève.
    const libre = await o.eval("(()=>{const m=" + JSON.stringify([k, x, y]) + ",p=[" + px + "," + py + "];for(const r of [47,90,130,170])for(const a of [-32,-60,-90,-120,-148]){const d=[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],v=document.elementFromPoint(m[1]+m[0]*(p[0]+d[0]),m[2]+m[0]*(p[1]+d[1]));if(v&&v.closest('.rapporteur')&&!v.closest('.poignee'))return d;}return null;})()");
    assert(libre, 'aucune partie du rapporteur n’est accessible au doigt');
    await o.geste([[px + libre[0], py + libre[1]], [px + libre[0] + 40, py + libre[1] - 35], [250 + libre[0] + 5, 250 + libre[1] - 5]].map(ecran));
    assert.deepStrictEqual((await o.eval(position)).slice(0, 2), [250, 250], 'aimantation du rapporteur');
  }
  const parts = reponse.angles.split(' ').map(Number), buts = parts.slice(0, -1).map((v, i) => parts.slice(0, i + 1).reduce((a, b) => a + b, 0));
  const reglerTrait = async (i, but) => {
    let d = Math.round(await o.eval(lire(i + 1, demi)));
    const bouton = async (texte) => { await o.appuyer('.commandes button', texte); d = Math.round(await o.eval(lire(i + 1, demi))); };
    const chemin = [];
    for (let j = 0; j <= 10; j++) { const a = (depart + d + (but - d) * j / 10) * Math.PI / 180; chemin.push(ecran([250 + 226 * Math.cos(a), 250 + 226 * Math.sin(a)])); }
    await o.geste(chemin);
    d = Math.round(await o.eval(lire(i + 1, demi)));
    for (let j = 0; j < 6 && d !== but && Math.abs(d - but) <= 5; j++) await bouton(d < but ? '+' : '−');
    return d;
  };
  for (let essai = 0; essai < 3; essai++) { // un trait peut être arrêté par son voisin : on recommence
    const lus = [];
    for (let i = buts.length - 1; i >= 0; i--) lus[i] = await reglerTrait(i, buts[i]);
    if (lus.every((d, i) => d === buts[i])) return;
  }
  assert.fail('traits mal placés : ' + buts.join(' '));
}
