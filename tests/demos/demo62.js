/*
 * tests/demos/demo62.js — brouillon de calcul avec fractions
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
    id: 'demo62',
    titre: 'Brouillon de calcul',
    questions: 5,
    essais: 2,
    modules: ['nombres'],
    outils: ['brouillon'],
    brouillon: { lettres: ['x'], sans: ['√'] },
    remarques: { vide: 'Il faut compléter la fraction !', incomplet: 'Il manque un nombre !' },
    messages: { faux: 'Faux !', denominateurs: 'On n’ajoute pas les dénominateurs !' },
    tirer: function (numero, alea) { const d = alea.entier(3, 9); return { a: alea.entier(1, 9), b: alea.entier(1, 9), d: d, k: alea.entier(2, 5) }; },
    verifier: function (q, r) {
      if (!r.num && !r.den) return 'vide';
      if (!r.num || !r.den || !Number(r.den)) return 'incomplet';
      const s = MEP.quotient(q.a * q.k + q.b, q.d * q.k);
      return MEP.quotient(Number(r.num), Number(r.den)).egale(s) ? 'juste' : Number(r.den) === q.d + q.d * q.k ? 'denominateurs' : 'faux';
    },
    solution: function (q) { return { num: String(q.a * q.k + q.b), den: String(q.d * q.k) }; },
    explication: function (q) { return [MEP.fraction(String(q.a), String(q.d)), ' = ', MEP.fraction(String(q.a * q.k), String(q.d * q.k)), ' ; la somme est ', MEP.fraction(String(q.a * q.k + q.b), String(q.d * q.k)), '.']; },
    consigne: function (q, champ) { return [MEP.fraction(String(q.a), String(q.d)), ' + ', MEP.fraction(String(q.b), String(q.d * q.k)), ' = ', MEP.fraction(champ('num'), champ('den'))]; },
    saisie: { type: 'champs', champs: { num: { max: 3, etiquette: 'Numérateur' }, den: { max: 3, etiquette: 'Dénominateur' } } },
    exemples: function (q) { return [[{ num: String(q.a + q.b), den: String(q.d + q.d * q.k) }, 'denominateurs']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Écris les deux fractions avec le même dénominateur. Exemple : ', MEP.fraction('1', '10'), ' + ', MEP.fraction('3', '20'), ' = ', MEP.fraction('2', '20'), ' + ', MEP.fraction('3', '20'), ' = ', MEP.fraction('5', '20'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
