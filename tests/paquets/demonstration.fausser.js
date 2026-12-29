/*
 * tests/paquets/demonstration.fausser.js — réponses fausses fabriquées pour les composants du paquet demonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const val = (v, q) => typeof v === 'function' ? v(q) : v, lire = (nom, juste) => juste && typeof juste === 'object' ? juste[nom] : juste;
const autre = t => /\d/.test(t) ? t.replace(/\d(?=\D*$)/, c => c === '9' ? '8' : String(Number(c) + 1)) : t + '+1';
const entrees = ids => (d, q) => { const r = {}; Object.keys(val(d.champs, q) || { [d.nom || 'reponse']: {} }).forEach(n => { r[n] = ids(d, q); }); return r; };
module.exports = {
  'demonstration:propriete': entrees((d, q) => val(d.proprietes, q)),
  'demonstration:dictionnaire': entrees((d, q) => val(d.mots, q).map(m => m.id || m.mot)),
  'demonstration:lignes': (d, q, juste) => { // la première ou la dernière ligne fausse
    const nom = d.nom || 'reponse', l = lire(nom, juste).split(' ; ');
    return { [nom]: [l.slice(0, -1).concat(autre(l[l.length - 1])).join(' ; '), [autre(l[0])].concat(l.slice(1)).join(' ; ')] };
  },
  'demonstration:priorites': (d, q, juste, { MEP }) => { // la première opération interdite que l'on peut toucher
    const nom = d.nom || 'ordre', p = MEP.priorites(val(d.calcul, q), d), debut = String(val(d.faits, q) || '').split(' ').filter(Boolean), but = lire(nom, juste).split(' ');
    for (let i = 0; i < but.length; i++) {
      const e = p.suivre(debut.concat(but.slice(0, i)).join(' ')).etats.pop(), non = e.jetons.filter(j => j.t === 'op' && !e.permises.includes(j.rang)).map(j => String(j.rang));
      if (non.length) return { [nom]: non.slice(0, 2).map(x => but.slice(0, i).concat(x).join(' ')) };
    }
    return { [nom]: [] };
  }
};
