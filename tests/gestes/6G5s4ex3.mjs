/*
 * tests/gestes/6G5s4ex3.mjs — les réponses barrées de la correction ne recouvrent rien, mesuré dans la page
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
// Dessine la question dans la page, la corrige, puis regarde ce qui se trouve sous chaque réponse barrée.
export async function mesurer(o, exo, q, toutes) {
  const saisie = exo.saisie(q);
  if (toutes) Object.keys(saisie.champs).forEach(n => { saisie.champs[n].initial = n[0] === 'a' ? '179°' : '12,55'; }); // six réponses fausses, les plus larges
  return o.eval('(' + (async (q, saisie, solution, rangs) => {
    const vraie = document.querySelector('.figure'), zone = document.createElement('div');
    zone.className = vraie.className;
    vraie.parentNode.insertBefore(zone, vraie);
    vraie.style.display = 'none';
    const s = MEP.creerSaisie(saisie, q, () => {}), tous = f => rangs.map(f);
    const svg = MEP.g5.dessinerConserver(zone, q, { cotes: tous(i => MEP.g5.ecrireCm(q.millimetres[i]) + ' cm'), angles: tous(i => q.degres[i] + '°') }, { cotes: tous(i => s.champ('c' + i)), angles: tous(i => s.champ('a' + i)) }, { points: rangs, images: rangs });
    svg.parentNode.placer();
    s.corriger(solution);
    MEP.g5.rangerBarrees(svg, q);
    scrollTo(0, 0);
    const defauts = [], loin = zone.querySelectorAll('[data-libre=loin]').length, l = [...zone.querySelectorAll('.ancienne')], bord = svg.getBoundingClientRect();
    l.forEach(e => {
      const r = e.getBoundingClientRect(), vus = new Set();
      if (r.left < bord.left || r.right > bord.right || r.top < bord.top || r.bottom > bord.bottom) vus.add('hors de la figure');
      for (let i = 0; i <= 12; i++) for (let j = 0; j <= 6; j++) document.elementsFromPoint(r.left + r.width * i / 12, r.top + r.height * j / 6).forEach(x => { if (x !== e && x !== e.parentNode && x !== svg && !x.contains(svg)) vus.add(x.tagName + '.' + x.getAttribute('class')); });
      if (vus.size) defauts.push(e.textContent + ' sur ' + [...vus].join());
    });
    zone.remove();
    vraie.style.display = '';
    return { nombre: l.length, defauts, loin };
  }).toString() + ')(' + [q, saisie, exo.solution(q), [0, 1, 2]].map(v => JSON.stringify(v)).join() + ')');
}
export async function controler(o, exo, q, nom, tirages = 60) {
  const { createRequire } = await import('node:module'), { MEP } = createRequire(import.meta.url)('../commun.js'), alea = MEP.creerAlea(3);
  for (let i = 0; i < tirages; i++) for (const toutes of [false, true]) {
    const t = exo.tirer(1 + i % 10, alea), r = await mesurer(o, exo, t, toutes);
    assert.strictEqual(r.nombre, toutes ? 6 : 1, nom + ' : réponses barrées');
    assert.deepStrictEqual(r.defauts, [], nom + ' : réponse barrée cachée, tirage ' + i + ' ' + JSON.stringify(t.images));
  }
}
