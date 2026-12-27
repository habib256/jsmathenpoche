/*
 * tests/gestes/6G2s4ex2.mjs — coder les données puis la conclusion au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { toucherDroite, libre } from './6G2-outils.mjs';
export async function repondre(o, exo, q, reponse, { MEP }) {
  const g2 = MEP.g2, lu = () => o.eval("JSON.parse(document.querySelector('[data-codes]').getAttribute('data-codes'))");
  for (let i = 0; i < 3; i++) await o.appuyer('[data-place="' + i + '"]');
  assert.deepStrictEqual(await lu(), { donnees: '', conclusion: '' }, 'codages effacés');
  const codes = reponse.donnees.split(' ').concat(reponse.conclusion).filter(Boolean);
  for (const c of codes) {
    const [n, p] = c.split(':');
    await o.appuyer('[data-outil="' + n + '"]');
    for (const i of p.split('-')) await toucherDroite(o, libre(q.figure.droites, Number(i), g2).p);
  }
  assert.deepStrictEqual(await lu(), reponse, 'codages');
}
