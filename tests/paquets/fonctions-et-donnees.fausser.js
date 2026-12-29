/*
 * tests/paquets/fonctions-et-donnees.fausser.js — réponses fausses fabriquées pour les composants du paquet
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const chiffre = t => t.replace(/\d(?=\D*$)/, c => String((Number(c) + 1) % 10));
// nonUnique: true dans la saisie : aucune case n'est faussée au hasard, l'exercice donne ses cas dans « exemples ».
const tableau = (d, q, juste) => {
  const r = {};
  Object.keys(juste).forEach(n => {
    if (!/^(nb|[svxi]\d+)$/.test(n)) return;
    const libre = 'nb' in juste, cachee = libre && n !== 'nb' && Number(n.slice(1)) >= Number(juste.nb) + (/^[xi]/.test(n) ? 1 : 0);
    r[n] = d.nonUnique || cachee || n === 'nb' ? [juste[n]] : n[0] === 's' ? ['+', '−'] : n[0] === 'v' ? ['monte', 'descend'].concat(d.constante === false ? [] : 'constante') : [chiffre(juste[n]), juste[n] + '7'].filter(x => x !== juste[n]);
  });
  return r;
};
module.exports = {
  'fonctions-et-donnees:signes': tableau,
  'fonctions-et-donnees:variations': tableau,
  'fonctions-et-donnees:colonnes': (d, q, juste) => { const n = d.nom || 'colonnes', v = juste[n]; return { [n]: d.nonUnique ? [v] : [chiffre(v), v.replace(/\d/, '9')] }; },
  'fonctions-et-donnees:histogramme': (d, q, juste) => {
    const r = {}, val = x => typeof x === 'function' ? x(q) : x, max = val(d.max), pas = d.pas || 1;
    val(d.classes).forEach((c, i) => { const v = Number(juste['h' + i]); r['h' + i] = d.nonUnique ? [juste['h' + i]] : [String(v + pas > max ? v - pas : v + pas), String(v >= 2 * pas ? v - 2 * pas : max)]; });
    return r;
  }
};
