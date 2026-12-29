/*
 * tests/paquets/choix.fausser.js — réponses fausses fabriquées pour les choix
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Comme dans tests/commun.js ; en plus, un choix caché par un autre (selon) n'est pas faussé.
'use strict';
const { selon } = require('./champs.fausser.js');
const choix = (d, q, juste, { MEP }) => {
  const val = v => typeof v === 'function' ? v(q) : v, g = val(d.groupes) || { reponse: {} }, r = {};
  Object.keys(g).forEach(n => { r[n] = val(g[n].choix || d.choix).map(c => c[0]); });
  if (d.selon) selon(d, juste, MEP).forEach(n => { r[n] = [juste[n]]; });
  return r;
};
module.exports = { choix, cases: choix };
