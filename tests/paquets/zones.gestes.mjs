/*
 * tests/paquets/zones.gestes.mjs — gestes de test des zones à toucher (chargés par tests/manipuler.mjs)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Le doigt et le clavier alternent ; la valeur est relue dans la page à chaque fois.
import assert from 'node:assert';
const js = v => JSON.stringify(v), liste = t => t ? t.split(' ') : [];
const focus = (o, s) => o.eval('(()=>{const e=document.querySelector(' + js(s) + ');e.focus();return document.activeElement===e;})()');
const nomDe = (d, defaut) => d.nom || defaut;

// Une figure : on enlève ce qui est en trop, puis on touche ce qui manque.
const figure = defaut => async (o, r, d, { lire, place, suivant }) => {
  const nom = nomDe(d, defaut), type = d.type;
  if (r[nom] === undefined) return;
  const lues = async () => liste(await lire(o, nom)), voulues = liste(r[nom]), seule = d.nombre === 1 || d.nombre === undefined && type === 'zones';
  const prendre = async id => {
    if (suivant(4) === 3) { // au clavier : flèches jusqu'à la zone, puis Espace
      assert(await focus(o, '[data-champ=' + js(nom) + '] .zone[tabindex="0"]'), 'aucune zone ne reçoit le focus');
      for (let i = 0; i < 99 && await o.eval('document.activeElement.getAttribute("data-zone")') !== id; i++) await o.touche('ArrowRight');
      await o.touche(' ');
      await o.eval('document.activeElement.blur()');
    } else {
      const p = await place(o, type, id);
      if (suivant(2)) await o.geste([p]); else await o.geste([[p[0] + 60, p[1] + 40], [p[0] + 30, p[1] + 20], p]); // visée en glissant
    }
  };
  const encre = async m => { const c = m.split(':')[1]; if (c) { const rang = d.couleurs.findIndex((x, i) => (Array.isArray(x) ? x[0] : String(i + 1)) === c); await o.appuyer('[data-champ=' + js(nom) + '] .zone-pinceau.zone-c' + (rang + 1)); } };
  if (!seule || d.couleurs || !voulues.length) for (const m of await lues()) if (!voulues.includes(m)) { await encre(m); await prendre(m.split(':')[0]); }
  for (const m of voulues) if (!(await lues()).includes(m)) { await encre(m); await prendre(m.split(':')[0]); }
  assert.strictEqual(await lire(o, nom), r[nom], 'zones, ' + nom);
};
// Des boutons dans une formule, une liste ou un tableau.
const boutons = async (o, r, d, { lire, suivant }) => {
  const nom = nomDe(d, 'zones');
  if (r[nom] === undefined) return;
  const lues = async () => liste(await lire(o, nom)), voulues = liste(r[nom]), ici = id => '[data-champ=' + js(nom) + '] [data-zone=' + js(id) + ']';
  const appuyer = async id => { if (suivant(3)) await o.appuyer(ici(id)); else { assert(await focus(o, ici(id))); await o.touche(' '); await o.eval('document.activeElement.blur()'); } };
  for (const id of await lues()) if (!voulues.includes(id) && (await lues()).includes(id)) await appuyer(id);
  for (const id of voulues) if (!(await lues()).includes(id)) await appuyer(id);
  assert.strictEqual(await lire(o, nom), r[nom], 'éléments touchés, ' + nom);
};
export const gestes = {
  zones: figure('zones'), 'zones:regions': figure('regions'),
  'zones:expression': boutons, 'zones:barrer': boutons, 'zones:tableau': boutons,
  'zones:liste': async () => {}, // jamais notée : rien à répondre
  'zones:echelle': async (o, r, d, { lire, place, glisser, suivant }) => {
    const nom = nomDe(d, 'niveau');
    if (!r[nom] || await lire(o, nom) === r[nom]) return;
    const p = await place(o, 'zones:echelle', r[nom]), facon = suivant(3);
    if (facon) await o.geste([[p[0] + 20, p[1] + (facon === 1 ? 0 : 16)]]); else await glisser(o, [p[0], p[1] + (p[1] > 300 ? -80 : 80)], p);
    for (let i = 0; i < 12 && await lire(o, nom) !== r[nom]; i++) { // les graduations sont serrées : on finit aux boutons ou au clavier
      const plus = Number(await lire(o, nom)) < Number(r[nom]);
      if (facon === 2) await o.touche(plus ? 'ArrowUp' : 'ArrowDown'); else await o.appuyer('.commandes .touche', plus ? '▲' : '▼');
    }
    assert.strictEqual(await lire(o, nom), r[nom], 'échelle, ' + nom);
  }
};
