/*
 * tests/gestes/3G1s2ex1.mjs — champs, figure qui bouge, construction et cases
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const champ = n => '[data-champ="' + n + '"]', JS = v => JSON.stringify(v);
export async function repondre(o, exo, q, reponse, outils) {
  const r = Array.isArray(reponse) ? { reponse } : reponse, defs = [].concat(exo.saisie(q)).filter(d => /^figure-dynamique/.test(d.type));
  // L'essai commun du bouton « Annuler » suppose des points A et C ; ici les lettres changent : il est refait plus bas.
  const d = defs.map(x => x.outils ? Object.assign({}, x, { outils: x.outils.filter(n => n !== 'milieu') }) : x), faits = d.length ? await outils.repondreAuDoigt(o, d, r) : new Set();
  if (q.numero === 5 && r.figure) {
    const lu = () => o.eval('document.querySelector(' + JS('.figure-dynamique' + champ('figure')) + ').getAttribute("data-valeur")'), avant = await lu();
    await o.appuyer('[data-outil="milieu"]');
    for (const x of [q.n.A, q.n.C]) await o.appuyer('.fd-noms [data-objet="' + x + '"]');
    assert.notStrictEqual(await lu(), avant, 'milieu ajouté');
    await o.appuyer('.commandes .touche', 'Annuler');
    assert.strictEqual(await lu(), avant, 'annuler');
  }
  for (const n of Object.keys(r)) {
    if (faits.has(n)) continue;
    const cases = await o.eval('[...document.querySelectorAll(' + JS(champ(n) + ' input') + ')].map(e=>[e.value,e.checked,e.type])');
    if (!cases.length) { await outils.ecrire(o, n, r[n]); continue; }
    const voulus = [].concat(r[n]);
    for (let i = 0; i < cases.length; i++) { const [v, coche, type] = cases[i]; if (type === 'checkbox' ? coche !== voulus.includes(v) : voulus.includes(v) && !coche) await o.appuyer(champ(n) + ' label:nth-child(' + (i + 1) + ')'); }
  }
}
