/*
 * tests/paquets/equations.fausser.js — réponses fausses fabriquées pour les équations, l’axe et la balance
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const val = (v, q) => typeof v === 'function' ? v(q) : v, texte = (juste, nom) => typeof juste === 'string' ? juste : juste[nom];
module.exports = {
  'equations:pas': (d, q, juste, { MEP }) => {
    const nom = d.nom || 'pas', l = texte(juste, nom).split(' ; '), r = MEP.lireRelation(l[l.length - 1]);
    return { [nom]: [l.slice(0, -1).concat(r.g + ' ' + r.s + ' ' + MEP.polynome(r.d).plus(1).texte()).join(' ; '), l.slice(0, -1).join(' ; ') || r.g + '+1 ' + r.s + ' ' + r.d] };
  },
  'equations:solutions': (d, q, juste) => { // seulement ce qu'un élève peut faire : les champs cachés restent vides. Sans solution attendue, l'exercice donne ses exemples
    const n = juste.nombre, r = {};
    if (n === undefined) return r;
    r.nombre = d.toutes && n === '0' ? ['toutes'] : n === 'toutes' && d.aucune !== false ? ['0'] : [];
    if (n !== '0') Object.keys(juste).filter(c => /^s\d+$/.test(c) && !(Number(c.slice(1)) <= Number(n))).forEach(c => { r[c] = []; });
    return r;
  },
  'equations:axe': (d, q, juste) => {
    const nom = d.nom || 'axe', t = texte(juste, nom), envers = c => c === '[' ? ']' : '[';
    if (t === '∅') return { [nom]: [']-∞;+∞['] };
    return { [nom]: [t.replace(/(\[|\])([^;∞]+;)|(;[^;∞]+)(\[|\])/, (m, a, b, c, e) => a ? envers(a) + b : c + envers(e))].filter(x => x !== t) };
  },
  'equations:balance': (d, q, juste, { MEP }) => { // avec ensemble : une masse retirée de moins, des deux côtés
    const nom = d.nom || 'balance', l = texte(juste, nom).split('|');
    return { [nom]: [MEP.developper(l[0] + (d.plateaux ? '+x' : '+1')) + '|' + (d.ensemble ? MEP.polynome(l[1]).plus(1).texte() : l[1])] };
  }
};
