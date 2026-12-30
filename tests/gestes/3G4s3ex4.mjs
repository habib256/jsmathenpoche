/*
 * tests/gestes/3G4s3ex4.mjs — angle de la rotation réglé avec les boutons, puis construction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
export async function repondre(o, exo, q, reponse, outils) {
  const r = typeof reponse === 'string' ? { reponse } : reponse, defs = [].concat(exo.saisie(q)).filter(d => /^figure-dynamique/.test(d.type));
  const voulu = Number((/rotation,O,([\d.]+)/.exec(r.figure || '') || [])[1]), lu = () => o.eval('parseInt(document.querySelector("[data-angle]").textContent,10)');
  if (defs.length && voulu) {
    for (let a = await lu(), n = 0; a !== voulu; a = await lu()) {
      assert(n++ < 40, 'angle non atteint : ' + a);
      const d = voulu - a, pas = Math.abs(d) >= 10 ? 10 : 1;
      await o.appuyer('[data-tourner="' + (d > 0 ? pas : -pas) + '"]');
    }
    assert((await o.eval('document.querySelector(".figure-dynamique").textContent')).includes('Rotation de ' + voulu + '°'), 'la consigne donne l’angle choisi');
  }
  const faits = defs.length ? await outils.repondreAuDoigt(o, defs, r) : new Set();
  for (const n of Object.keys(r)) if (!faits.has(n)) await outils.ecrire(o, n, r[n]);
}
