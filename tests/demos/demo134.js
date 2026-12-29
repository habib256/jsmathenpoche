/*
 * tests/demos/demo134.js — système de deux équations, couple solution et correction pas à pas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo134',
    titre: 'Résoudre un système',
    questions: 5,
    essais: 2,
    modules: ['equations'],
    remarques: { vide: 'Il faut donner un couple !', incomplet: 'Il manque un nombre !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !', non_simplifie: 'Simplifie tes résultats !', denominateur: 'Écris un dénominateur positif !' },
    messages: { faux: 'Faux !', inverse: 'Tu as échangé x et y !', une_fausse: 'Un seul des deux nombres est juste !' },
    tirer: function (numero, alea) {
      let a, b, c, d;
      do { a = alea.entier(1, 5); b = alea.entier(1, 5) * alea.signe(); c = alea.entier(1, 5); d = alea.entier(1, 5) * alea.signe(); } while (a * d === b * c);
      const x = alea.entier(-6, 6), y = x + alea.entier(1, 6), f = function (u, v) { return MEP.developper(u + 'x+(' + M(v) + ')y') + ' = ' + M(u * x + v * y); };
      return { s: [f(a, b), f(c, d)], methode: numero % 2 ? 'combinaison' : 'substitution' };
    },
    consigne: function (q, champ) { return ['Résous ce système : ', MEP.systeme(q.s), MEP.html('p', {}, ['Le couple solution est ( ', champ('x'), ' ; ', champ('y'), ' ).'])]; },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',−/'); }, champs: { x: { max: 6, etiquette: 'x' }, y: { max: 6, etiquette: 'y' } } },
    verifier: function (q, r) { return MEP.verifierCouple(r, q.s); },
    fautes: function (q, r) { return MEP.fautesCouple(r, q.s); },
    solution: function (q) { return MEP.resoudreSysteme(q.s).textes; },
    explication: function (q) { return MEP.expliquerSysteme(q.s, { methode: q.methode }); },
    exemples: function (q) { const s = MEP.resoudreSysteme(q.s).textes; return [[{ x: s.y, y: s.x }, 'inverse'], [{ x: s.x, y: '' }, 'incomplet'], [{ x: s.x, y: '99' }, 'une_fausse'], [{ x: '98', y: '99' }, 'faux']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'On fait disparaître une inconnue. Exemple :'), MEP.systeme(['3x+y = 7', '2x−y = 3']), MEP.expliquerSysteme(['3x+y = 7', '2x−y = 3'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
