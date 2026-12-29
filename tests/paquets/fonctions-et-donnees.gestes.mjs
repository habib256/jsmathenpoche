/*
 * tests/paquets/fonctions-et-donnees.gestes.mjs — gestes de test : tableaux et histogramme
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const js = v => JSON.stringify(v), champ = n => '[data-champ="' + n + '"]';
let clavier = 0;
async function taper(o, nom, texte, lire) {
  if (await lire(o, nom) === texte) return;
  await o.appuyer(champ(nom));
  if (await lire(o, nom)) await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  for (const c of texte) await o.appuyer('.reponse .pave .touche', c);
  assert.strictEqual(await lire(o, nom), texte, 'saisie de ' + nom);
}
// Un bouton change d'état à chaque appui ; une fois sur quatre, avec le clavier.
async function alterner(o, nom, but, lire) {
  if (!but || await lire(o, nom) === but) return;
  const touche = { '+': '+', '−': '-', monte: 'ArrowUp', descend: 'ArrowDown', constante: 'ArrowRight' }[but];
  if (clavier++ % 4 === 3) {
    await o.eval('document.querySelector(' + js(champ(nom)) + ').focus()');
    await o.touche(touche);
  } else for (let i = 0; i < 4 && await lire(o, nom) !== but; i++) await o.appuyer(champ(nom));
  assert.strictEqual(await lire(o, nom), but, 'case ' + nom);
}
const tableau = async (o, r, d, { lire }) => {
  if (r.nb && await lire(o, 'nb') !== r.nb) await o.appuyer('.nombre-colonnes .touche', r.nb);
  if ('nb' in r) assert.strictEqual(await lire(o, 'nb'), r.nb, 'nombre de colonnes');
  for (const n of Object.keys(r)) if (/^[sv]\d+$/.test(n)) await alterner(o, n, r[n], lire);
  for (const n of Object.keys(r)) if (/^[xi]\d+$/.test(n) && (r[n] || await lire(o, n))) await taper(o, n, r[n], lire);
};
export const gestes = {
  'fonctions-et-donnees:signes': tableau,
  'fonctions-et-donnees:variations': tableau,
  'fonctions-et-donnees:colonnes': async (o, r, d, { lire, MEP }) => {
    const nom = d.nom || 'colonnes', l = r[nom] ? r[nom].split(' ; ').map(c => c.split('|')) : [], q = await o.eval('window.partie.question');
    const cles = MEP.clesColonnes(typeof d.lignes === 'function' ? d.lignes(q) : d.lignes), nombre = () => o.eval('[...document.querySelectorAll(' + js(champ(nom) + ' tr:first-child td') + ')].filter(e=>!e.hidden).length');
    for (let i = 0; i < 9 && await nombre() !== l.length; i++) await o.appuyer(champ(nom) + (await nombre() < l.length ? ' .ajouter' : ' .enlever'));
    for (let i = 0; i < l.length; i++) for (let j = 0; j < cles.length; j++) await taper(o, nom + '_' + (i + 1) + '_' + cles[j], l[i][j] === '…' ? '' : l[i][j], lire);
    assert.strictEqual(await lire(o, nom), r[nom], 'colonnes');
  },
  'fonctions-et-donnees:histogramme': async (o, r, d, { lire, place, glisser, suivant }) => {
    for (const nom of Object.keys(r)) {
      const vu = await lire(o, nom);
      if (!r[nom] || vu === r[nom]) continue;
      const i = Number(nom.slice(1)), a = await place(o, d.type, i, Number(vu || 0)), b = await place(o, d.type, i, Number(r[nom]));
      if (suivant(2) || Math.abs(a[1] - b[1]) < 24) await glisser(o, [a[0], a[1] + 5], [b[0], b[1] + 5]); else await o.geste([b]);
      for (let k = 0; k < 6 && await lire(o, nom) !== r[nom]; k++) await o.appuyer('.commandes .touche', Number(await lire(o, nom)) < Number(r[nom]) ? '+' : '−');
      assert.strictEqual(await lire(o, nom), r[nom], 'barre ' + nom);
    }
  }
};
