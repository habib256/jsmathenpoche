/*
 * tests/paquets/transformations.fausser.js — réponses fausses fabriquées pour le calque, le vecteur et le compas de proportion
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const texte = (juste, nom) => typeof juste === 'string' ? juste : juste[nom], val = (v, q) => typeof v === 'function' ? v(q) : v;
module.exports = {
  'transformations:calque': (d, q, juste) => {
    const nom = d.nom || 'calque', t = texte(juste, nom), pas = val(d.pas, q) || 5;
    if (d.glisser) { const [x, y] = t.split(';').map(Number); return { [nom]: [(x > 0 ? x - 1 : x + 1) + ';' + y] }; }
    const a = Number(t), saut = Math.max(pas, 15);
    return { [nom]: [String(a > 0 ? a - 2 * saut : a + 2 * saut)] };
  },
  'transformations:vecteur': (d, q, juste) => {
    const nom = d.nom || 'vecteur', [a, b] = texte(juste, nom).split(' '), [x, y] = b.split(';').map(Number);
    return { [nom]: [a + ' ' + (x > 1 && x - 1 !== Number(a.split(';')[0]) ? x - 1 : x + 1) + ';' + y, b + ' ' + a] };
  },
  'transformations:segments': () => ({}), // jamais notés
  'transformations:compas-de-proportion': (d, q, juste) => {
    const nom = d.nom || 'compas', v = texte(juste, nom).split(';'), pas = d.pas || 10;
    return { [nom]: [v[0] + ';' + v[1] + ';' + (Number(v[2]) > pas ? Number(v[2]) - pas : Number(v[2]) + pas)] };
  }
};
