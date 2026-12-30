/*
 * tests/gestes/4G1s5ex1.mjs — gestes de 4G1s5ex1
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Les relevés dépendent des gestes : les quotients justes se calculent avec les relevés lus dans la page.
export async function repondre(o, exo, q, reponse, { MEP, ecrire, repondreAuDoigt }) {
  const lire = n => o.eval('document.querySelector(\'[data-champ="' + n + '"]\').getAttribute("data-valeur")'), r = typeof reponse === 'string' ? { reponse } : Object.assign({}, reponse);
  const saisies = [].concat(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie);
  const faits = await repondreAuDoigt(o, saisies.filter(d => /^figure-dynamique/.test(d.type)), r);
  if (q.genre === 'releve') {
    const s = exo.solution(q);
    MEP.lireReleves(await lire('releves')).forEach((l, i) => { if (r['k' + i] === s['k' + i]) r['k' + i] = MEP.saisi(MEP.arrondiReel(MEP.saisi(l[1]) + '÷' + MEP.saisi(l[0]), 3)); });
  }
  for (const n of Object.keys(r)) if (!faits.has(n) && await lire(n) !== r[n]) await ecrire(o, n, r[n]);
}
