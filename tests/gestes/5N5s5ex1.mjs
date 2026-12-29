/*
 * tests/gestes/5N5s5ex1.mjs — tirer le point au doigt, relever, puis choisir
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const js = v => JSON.stringify(v), figure = 'document.querySelector(".figure-dynamique[data-champ=figure]")';
const lus = async o => ((await o.eval('document.querySelector("[data-champ=releves]").getAttribute("data-valeur")')) || '').split(' ; ').filter(t => t).length;

export async function repondre(o, exo, q, r, { MEP }) {
  const d = exo.description(q), n = d.mobiles[0], places = exo.places(q), voulus = r.releves.split(' ; ').filter(t => t).length;
  while (await lus(o) > voulus) await o.appuyer('.commandes .touche', 'Effacer le relevé');
  while (await lus(o) < voulus) {
    const avant = await lus(o), but = MEP.figureDe(d, MEP.ecrireFigure(d, places[avant])).point(n);
    await o.eval(figure + '.querySelector("svg").scrollIntoView({block:"center"})');
    const ou = p => o.eval(figure + '.position(' + p[0] + ',' + p[1] + ')'), ici = () => o.eval(figure + '.point(' + js(n) + ')');
    for (let i = 0; i < 3; i++) {
      const p = await ici();
      if (Math.hypot(p[0] - but[0], p[1] - but[1]) < 4) break;
      const a = await ou(p), b = await ou(but);
      await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
    }
    const p = await ici();
    assert(Math.hypot(p[0] - but[0], p[1] - but[1]) < 8, 'point ' + n + ' : ' + p + ' au lieu de ' + but);
    await o.appuyer('.commandes .touche', 'Relever');
    if (await lus(o) === avant) { await o.appuyer('[data-fleche="►"]'); await o.appuyer('[data-fleche="▲"]'); await o.appuyer('.commandes .touche', 'Relever'); } // valeur déjà relevée
    assert.strictEqual(await lus(o), avant + 1, 'nombre de relevés');
  }
  if (r.prop) await o.appuyer('[data-champ="prop"] label:nth-child(' + (r.prop === 'oui' ? 1 : 2) + ')');
}
