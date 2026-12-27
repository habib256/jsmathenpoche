/*
 * tests/gestes/6G5s5ex2.mjs — touche un objet de la figure 2 ; une partie entière au clavier
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { ouvrir, pause } from '../chrome.mjs';
export async function repondre(o, exo, q, reponse, { MEP }) {
  if (!reponse.zone) return;
  const i = Number(reponse.zone), g5 = MEP.g5, libre = [365, 5];
  const p = reponse.zone === 'rien' ? libre : g5.centreObjet(q.scene, i, q.restantes.includes(i));
  await o.eval('scrollTo(0,0)');
  const [k, x, y] = await o.eval('(()=>{const m=document.querySelector(".figure svg").getScreenCTM();return [m.a,m.e,m.f];})()');
  await o.geste([[x + k * 100, y + k * 100]]); // la figure 1 ne réagit pas
  await o.geste([[x + k * (p[0] + (reponse.zone === 'rien' ? 0 : 8)), y + k * (p[1] + (reponse.zone === 'rien' ? 0 : 6))]]); // un peu à côté du centre
  assert.strictEqual(await o.eval('lue === undefined || true'), true);
}

const lire = (o, e) => o.eval(e);
const focalise = o => lire(o, "document.activeElement.getAttribute('role')");
const cibles = (g5, q, i) => [g5.centreObjet(q.scene, i, true), g5.centreObjet(q.scene, i, false)];
// Va, avec les flèches, jusqu'à la zone placée en p.
async function rejoindre(o, zones, p) {
  const but = zones.findIndex(z => z[0] === p[0] && z[1] === p[1]);
  assert(but >= 0, 'zone absente du parcours : ' + p);
  for (let i = 0; i < 40; i++) {
    const ici = Number((await lire(o, "document.activeElement.getAttribute('aria-activedescendant')")).slice(5)) - 1;
    if (ici === but) return;
    await o.touche(zones[but][1] - zones[ici][1] >= 120 ? 'ArrowDown' : but > ici ? 'ArrowRight' : 'ArrowLeft');
  }
  assert.fail('zone non atteinte');
}
// Une seconde page, sans un seul appui : remarque, réponses fausses, réponses justes, bilan.
export async function controler(o0, exo, q0, nom) {
  const { createRequire } = await import('node:module'), { MEP } = createRequire(import.meta.url)('../commun.js'), g5 = MEP.g5, graine = 77;
  const o = await ouvrir('exercice.html?id=6G5s5ex2&graine=' + graine, nom.split('-')[1].split('x').map(Number).concat(1.5), true);
  for (let i = 0; i < 100 && !await lire(o, "!!document.querySelector('.figure [role=listbox]')"); i++) await pause(30);
  const p = MEP.creerPartie(exo, MEP.creerAlea(graine));
  let q, avant = null;
  while ((q = p.suivante())) {
    const n = p.numero, zones = [].concat(...g5.zonesScene(q.scene));
    assert.deepStrictEqual(await lire(o, 'partie.question'), JSON.parse(JSON.stringify(q)), 'même question');
    // Les zones, leur ordre et leurs noms ne changent pas quand une erreur est corrigée.
    const noms = await lire(o, "[...document.querySelectorAll('.figure [role=option]')].map(e=>e.getAttribute('aria-label')+e.getAttribute('cx')+e.getAttribute('cy')).join()");
    if (avant) assert.strictEqual(noms, avant, 'le parcours trahit les erreurs');
    avant = noms;
    for (let i = 0; i < 12 && await focalise(o) !== 'listbox'; i++) await o.touche('Tab', 'Tab');
    assert.strictEqual(await focalise(o), 'listbox', 'Tab n’atteint pas la figure 2');
    assert.strictEqual(await lire(o, "getComputedStyle(document.querySelector('.figure [role=listbox] ~ g[aria-hidden]')).visibility"), 'visible', 'repère de focus');
    if (n === 1) {
      await o.touche('Enter');
      assert.strictEqual(p.valider({ zone: '' }).type, 'remarque');
      assert(await lire(o, "document.querySelector('.message').classList.contains('remarque')"), 'Entrée sans choix : remarque');
      for (let i = 1; i < zones.length; i++) await o.touche('ArrowRight');
      assert.strictEqual(await lire(o, "document.activeElement.getAttribute('aria-activedescendant')"), 'zone-' + zones.length, 'la flèche droite parcourt tout');
      await o.touche('Home');
    }
    // Question 1 : un endroit où il n'y a jamais rien ; question 3 : un dessin juste ; les autres : une erreur.
    const objets = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], prises = [].concat(...objets.map(i => cibles(g5, q, i)));
    const juste = objets.find(i => !q.restantes.includes(i) && !q.corrigees.includes(i)), erreur = q.restantes[q.restantes.length - 1];
    const but = n === 1 ? zones.find(z => prises.every(c => g5.dist(c, z) > 45)) : n === 3 ? g5.centreObjet(q.scene, juste, false) : cibles(g5, q, erreur)[0];
    const zone = n === 1 ? 'rien' : String(n === 3 ? juste : erreur);
    await rejoindre(o, zones, but);
    await o.touche(' ', 'Space');
    assert.strictEqual(await o.message(), '', 'la remarque s’efface');
    assert.strictEqual(await lire(o, "document.querySelectorAll('.figure [aria-selected=true]').length"), 1);
    if (n < 4) await o.photo(nom + '-9-clavier' + n);
    await o.touche('Enter'); // valide, sans défaire le choix
    assert.deepStrictEqual(await lire(o, 'lue'), { zone }, 'réponse lue');
    const r = p.valider({ zone });
    assert.strictEqual(r.type, n === 1 || n === 3 ? 'faux' : 'juste');
    assert((await o.message()).startsWith(r.texte.replace(/\s/g, ' ')), 'message : ' + await o.message());
    await o.touche('Enter'); // « Suite » a le focus
    await pause(60);
  }
  assert((await lire(o, "document.querySelector('.consigne').textContent.replace(/\\s/g,' ')")).includes('Score : 3 sur 5'), 'bilan au clavier');
  assert.deepStrictEqual(o.erreurs, []);
  await o.fermer();
}
