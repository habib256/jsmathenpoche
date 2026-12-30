/*
 * tests/paquets/deroulement.gestes.mjs — gestes de test : forme au choix, liste réglable, durée
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const js = v => JSON.stringify(v), champ = n => '[data-champ="' + n + '"]', TROU = '…';
// Écrit dans une case ordinaire avec le pavé affiché.
async function taper(o, nom, texte) {
  const lu = () => o.eval('document.querySelector(' + js(champ(nom)) + ').getAttribute("data-valeur")');
  if (await lu() === texte) return;
  await o.appuyer(champ(nom));
  if (await lu()) await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  for (const c of texte) await o.appuyer('.reponse .pave .touche', c === ' ' ? 'espace' : c);
  assert.strictEqual(await lu(), texte, 'saisie de ' + nom);
}
async function cocher(o, nom, valeur) {
  const v = await o.eval('[...document.querySelectorAll(' + js(champ(nom) + ' input') + ')].map(e=>[e.value,e.checked])'), i = v.findIndex(e => e[0] === valeur);
  assert(i >= 0, 'choix absent : ' + valeur);
  if (!v[i][1]) await o.appuyer(champ(nom) + ' label:nth-child(' + (i + 1) + ')');
}
const lister = (o, nom, valeur) => o.eval('(()=>{const e=document.querySelector(' + js(champ(nom)) + ');e.value=' + js(valeur) + ';e.dispatchEvent(new Event("change",{bubbles:true}));})()');
const controler = async (o, nom, attendu) => assert.strictEqual(await o.eval('document.querySelector(' + js(champ(nom)) + ').getAttribute("data-valeur")'), attendu, 'réponse composée ' + nom);
const net = t => t === TROU ? '' : t;

export const gestes = {
  'deroulement:forme': async (o, r, d, { MEP }) => {
    const nom = d.nom || 'reponse', q = await o.eval('window.partie.question'), formes = (typeof d.formes === 'function' ? d.formes(q) : d.formes) || ['decimal', 'fraction'];
    if (!r[nom]) return;
    const x = MEP.rangerForme(r[nom], formes) || partielle(MEP, r[nom], formes);
    assert(x, 'aucune forme pour ' + r[nom]);
    if (formes.length > 1) await cocher(o, nom + '_forme', x.forme);
    const f = Object.assign({}, MEP.FORMES[x.forme], formes.find(y => y.id === x.forme)), cle = n => nom + '_' + x.forme.replace(/\W/g, '_') + '_' + n;
    for (const n of Object.keys(f.champs)) if (f.champs[n].choix) await lister(o, cle(n), net(x.valeurs[n])); else await taper(o, cle(n), net(x.valeurs[n]));
    await controler(o, nom, r[nom]);
  },
  'deroulement:liste': async (o, r, d, { MEP }) => {
    const nom = d.nom || 'reponse', l = MEP.elementsListe(r[nom]), noms = !d.lignes ? [''] : Array.isArray(d.lignes) ? d.lignes : Object.keys(d.lignes);
    if (!r[nom]) return;
    const nombre = () => o.eval('[...document.querySelectorAll(' + js(champ(nom) + ' .element-liste') + ')].filter(e=>!e.hidden).length');
    for (let i = 0; i < 30 && await nombre() !== l.length; i++) await o.appuyer(champ(nom) + (await nombre() < l.length ? ' .ajouter' : ' .enlever'));
    assert.strictEqual(await nombre(), l.length, 'nombre de cases');
    for (let i = 0; i < l.length; i++) for (let j = 0; j < noms.length; j++) await taper(o, nom + '_' + (i + 1) + (noms[j] ? '_' + noms[j] : ''), [].concat(l[i])[j]);
    await controler(o, nom, r[nom]);
  },
  'deroulement:duree': async (o, r, d, { MEP }) => {
    const nom = d.nom || 'reponse', q = await o.eval('window.partie.question'), val = v => typeof v === 'function' ? v(q) : v;
    if (!r[nom]) return;
    const v = MEP.lireDuree(r[nom]).valeurs, f = Object.keys(v).join('_');
    if (d.formes && val(d.formes).length > 1) await cocher(o, nom + '_forme', f);
    for (const u of Object.keys(v)) await taper(o, nom + '_' + f + '_' + u, net(v[u]));
    await controler(o, nom, r[nom]);
  }
};
// Réponse incomplète (« 3/… ») : seule la forme dont l'écriture redonne ce texte convient.
function partielle(MEP, texte, formes) {
  for (const y of formes) {
    const id = y.id || y, m = MEP.rangerForme(texte.replace(/…/g, '7'), [y]);
    if (!m) continue;
    const noms = Object.keys(m.valeurs);
    for (let k = 1; k < 1 << noms.length; k++) {
      const v = Object.assign({}, m.valeurs);
      noms.forEach((n, i) => { if (k >> i & 1) v[n] = ''; });
      if (MEP.ecrireForme(y, v) === texte) return { forme: id, valeurs: v };
    }
  }
  return null;
}
