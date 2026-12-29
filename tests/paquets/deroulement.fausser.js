/*
 * tests/paquets/deroulement.fausser.js — réponses fausses fabriquées pour les composants du paquet
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const nom = d => d.nom || 'reponse', lire = (d, juste) => juste && typeof juste === 'object' ? juste[nom(d)] : juste;
const autreChiffre = t => t.replace(/\d(?=\D*$)/, c => String(c === '9' ? 8 : Number(c) + 1)), premier = t => t.replace(/\d/, c => String(c === '9' ? 8 : Number(c) + 1));
module.exports = {
  'deroulement:forme': (d, q, juste) => ({ [nom(d)]: lire(d, juste) ? [autreChiffre(lire(d, juste)), premier(lire(d, juste))] : [''] }),
  'deroulement:liste': (d, q, juste) => { const v = lire(d, juste); return { [nom(d)]: v ? [autreChiffre(v), premier(v)] : [''] }; },
  'deroulement:duree': (d, q, juste) => { const v = lire(d, juste); return { [nom(d)]: v ? [autreChiffre(v), premier(v)] : [''] }; },
  'deroulement:mot': (d, q, juste) => {
    const r = {};
    Object.keys((typeof d.champs === 'function' ? d.champs(q) : d.champs) || { [nom(d)]: {} }).forEach(n => {
      const c = ((typeof d.champs === 'function' ? d.champs(q) : d.champs) || {})[n] || {}, v = juste && typeof juste === 'object' ? juste[n] : juste;
      r[n] = c.choix ? c.choix.map(x => x[0]) : v ? ['z' + v.slice(1), v + 'x'] : [''];
    });
    return r;
  }
};
