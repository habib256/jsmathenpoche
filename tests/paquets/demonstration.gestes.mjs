/*
 * tests/paquets/demonstration.gestes.mjs — gestes de test : livre de propriétés, calcul ligne par ligne, priorités
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const js = v => JSON.stringify(v), champ = n => '[data-champ="' + n + '"]';
const lu = (o, nom) => o.eval('document.querySelector(' + js(champ(nom)) + ').getAttribute("data-valeur")');
async function taper(o, nom, texte) {
  if (await lu(o, nom) === texte) return;
  await o.appuyer(champ(nom));
  if (await lu(o, nom)) await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  for (const c of texte) if (await o.eval('!!document.querySelector(' + js('.reponse .pave [data-touche="' + c + '"]') + ')')) await o.appuyer('.reponse .pave [data-touche="' + c + '"]'); else await o.appuyer('.reponse .pave .touche', c);
  assert.strictEqual(await lu(o, nom), texte, 'saisie de ' + nom);
}
async function choisirEntree(o, r) { // toucher la place, ouvrir la bonne page, toucher l'entrée
  for (const n of Object.keys(r)) {
    if (!r[n] || await lu(o, n) === r[n]) continue;
    await o.appuyer(champ(n));
    const la = '.bloc-ouvrage [data-entree="' + r[n] + '"]', visible = () => o.eval('!!document.querySelector(' + js(la) + ')');
    const pages = await o.eval('document.querySelectorAll(".bloc-ouvrage .onglet-ouvrage").length');
    for (let i = 1; i <= pages && !await visible(); i++) await o.appuyer('.bloc-ouvrage .onglet-ouvrage:nth-child(' + i + ')');
    await o.appuyer(la);
    assert.strictEqual(await lu(o, n), r[n], 'choix dans le livre : ' + n);
  }
}
export const gestes = {
  'demonstration:propriete': choisirEntree,
  'demonstration:dictionnaire': choisirEntree,
  'demonstration:lignes': async (o, r, d) => {
    const nom = d.nom || 'reponse';
    if (!r[nom] || await lu(o, nom) === r[nom]) return;
    const l = r[nom].split(' ; ').map(t => t === '…' ? '' : t), nombre = () => o.eval('[...document.querySelectorAll(' + js(champ(nom) + ' .rangee-ligne [data-champ]') + ')].filter(e=>e.offsetWidth).length');
    for (let i = 0; i < 12 && await nombre() !== l.length; i++) {
      const n = await nombre();
      if (n > l.length && await o.eval('document.querySelector(' + js(champ(nom) + ' .enlever') + ').disabled')) break; // au moins « min » lignes
      await o.appuyer(champ(nom) + (n < l.length ? ' .ajouter' : ' .enlever'));
    }
    for (let i = await nombre(); i > l.length; i--) await taper(o, nom + '_' + i, '');
    for (let i = 0; i < l.length; i++) await taper(o, nom + '_' + (i + 1), l[i]);
    assert.strictEqual(await lu(o, nom), r[nom], 'calcul ligne par ligne');
  },
  'demonstration:priorites': async (o, r, d) => {
    const nom = d.nom || 'ordre', fait = await lu(o, nom);
    if (!r[nom] || fait === r[nom]) return;
    const debut = d.une || !fait ? [] : fait.split(' '), but = r[nom].split(' ');
    assert.deepStrictEqual(but.slice(0, debut.length), debut, 'opérations déjà faites');
    for (const rang of but.slice(debut.length)) await o.appuyer(champ(nom) + ' button[data-rang="' + rang + '"]');
    assert.strictEqual(await lu(o, nom), r[nom], 'opérations touchées');
  }
};
