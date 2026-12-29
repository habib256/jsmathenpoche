/*
 * tests/gestes/5N6s3ex4.mjs — remplir le tableau, puis régler les parts : un glissé, et les boutons pour le dernier degré
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const S = "document.querySelector('[data-manipuler=\"secteurs\"]')";

export async function repondre(o, exo, q, reponse, outils) {
  const noms = Object.keys(reponse).filter(n => /^s\d$/.test(n));
  for (const n of Object.keys(reponse)) if (noms.indexOf(n) < 0) await outils.ecrire(o, n, reponse[n]);
  if (!reponse[noms[0]]) return;
  const but = [0];
  noms.forEach((n, i) => but.push(but[i] + Number(reponse[n])));
  await o.eval(S + ".querySelector('svg').scrollIntoView({block:'center'})");
  const lues = () => o.eval(S + '.bornes()'), lieu = v => o.eval(S + '.position(' + v + ')');
  for (let passe = 0; passe < 4; passe++) for (let k = noms.length - 1; k > 0; k--) { // un trait peut être arrêté par son voisin : on recommence
    let b = await lues();
    if (b[k] === but[k]) continue;
    const points = [];
    if (Math.abs(b[k] - but[k]) > 5) for (let i = 0; i <= 8; i++) points.push(await lieu(b[k] + (but[k] - b[k]) * i / 8)); else points.push(await lieu(b[k]));
    await o.geste(points);
    b = await lues();
    for (let i = 0; i < 6 && b[k] !== but[k] && Math.abs(b[k] - but[k]) < 7; i++) { await o.appuyer('.commandes .touche', b[k] < but[k] ? '+' : '−'); b = await lues(); }
  }
  assert.deepStrictEqual(await lues(), but, 'parts du diagramme');
  const touche = () => o.eval("document.querySelector('[data-champ=\"" + noms[0] + "\"]').getAttribute('data-valeur')");
  if (!await touche()) { await o.appuyer('.commandes .touche', '+'); await o.appuyer('.commandes .touche', '−'); }
}
