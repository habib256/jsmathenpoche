/*
 * 6N4s1ex6.js — « Lire une abscisse fractionnaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6N4s1ex6',
    titre: 'Lire une abscisse fractionnaire',
    essais: 2,
    modules: ['champs', 'nombres', 'droite-graduee', 'exercices/communs/6N4fractions', 'exercices/communs/6N4abscisses'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Il faut écrire un numérateur !', sansDen: 'Il faut écrire un dénominateur !', zeros: 'Supprime les zéros inutiles !', zerosNum: 'Supprime les zéros inutiles !', zerosDen: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', zero: 'Faux ! Le dénominateur ne peut pas être 0 !' },
    preparer: function (alea) { return MEP.abscisses.serie(alea); },
    tirer: function (numero, alea, partie) { return MEP.abscisses.tirer(numero, alea, partie.serie); },
    verifier: function (q, r) { return MEP.fractions.verifierFraction(r, q.sol, q.den); },
    solution: function (q) { return { num: String(q.sol), den: String(q.den) }; },
    explication: function (q) { return MEP.abscisses.expliquer(q, false); },
    consigne: function (q, champ) {
      const F = MEP.fractions;
      return [F.p('Observe bien la position du point ' + q.nom + ' sur la droite graduée. Écris son abscisse sous la forme d’une fraction. Il n’est pas obligatoire de la simplifier.'), F.p(['Le point ' + q.nom + ' a pour abscisse : ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function () { return { type: 'champs', touches: MEP.TOUCHES.entier, champs: { num: { max: 3, etiquette: 'Numérateur' }, den: { max: 3, etiquette: 'Dénominateur' } } }; },
    figure: function (q, zone) { MEP.dessinerDroite(zone, MEP.abscisses.dessin(q, true)); },
    exemples: function (q) {
      const n = String(q.sol), d = String(q.den), s = MEP.abscisses.simple(q), f = function (a, b) { return { num: String(a), den: String(b) }; };
      return [[f('', d), 'sansNum'], [f(n, ''), 'sansDen'], [f(n, 0), 'zero'], [f(q.sol + 1, d), 'faux'], [f(n, q.den + 1), 'faux'], [f('01', '02'), 'zeros'], [f('01', '2'), 'zerosNum'], [f('1', '02'), 'zerosDen'],
        [f(s[0], s[1]), 'juste'], [f(3 * q.sol, 3 * q.den), 'juste']];
    },
    aide: function (zone) { MEP.abscisses.aide(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
