/*
 * tests/gestes/6G8-mesures.mjs — poser la règle sur une longueur à mesurer, puis écrire la réponse (6G8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
async function remplir(o, r, ecrire) {
  if (typeof r === 'string') return ecrire(o, 'reponse', r);
  for (const n of Object.keys(r)) await ecrire(o, n, r[n]);
}
export async function construire(o, exo, q, { ecrire }) {
  const pose = exo.etapes(q).map(e => (e.instruments || {}).regle).filter(Boolean)[0];
  if (pose) {
    await o.outil('regle');
    if (!(await o.etat()).instruments.regle.visible) await o.outil('regle');
    await o.amener('regle', [pose.x, pose.y]);
    await o.tourner('regle', pose.rotation);
  }
  await remplir(o, exo.solution(q), ecrire);
}
export async function rater(o, exo, q, { ecrire }) {
  await remplir(o, exo.textes(q).find(e => e[1] !== 'juste' && e[1] !== 'vide' && !(e[1] in exo.remarques) && !/ /.test(JSON.stringify(e[0])))[0], ecrire); // sans la touche « espace »
}
