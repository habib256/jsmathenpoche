/*
 * 3N6s1fractions.js — fraction irréductible à écrire, dans des calculs avec des puissances (3N6, série 1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres-reels », « formules » et « exercices/communs/3N1s1arithmetique ». Entiers naturels seulement.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const A = function () { return MEP.arithmetique3N1; };
  const F = MEP.quotients3N6 = {
    REMARQUES: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !' },
    // Puissance : l'exposant 1 ne s'écrit pas.
    pw: function (b, n) { return n === 1 ? String(b) : b + '^(' + (n < 0 ? '−' : '') + Math.abs(n) + ')'; },
    // Champs vides, puis zéros inutiles ; sinon ''.
    ecriture: function (r, noms) {
      const vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : noms.some(function (n) { return /^−?0\d/.test(r[n]); }) ? 'zeros' : '';
    },
    saisie: function () { return { type: 'champs', touches: A().CHIFFRES, champs: { num: { max: 6, etiquette: 'Numérateur', passe: { '/': 'den' } }, den: { max: 6, etiquette: 'Dénominateur' } } }; },
    // f : [numérateur, dénominateur] de la fraction irréductible attendue
    verifier: function (r, f) {
      const c = F.ecriture(r, ['num', 'den']), n = Number(r.num), d = Number(r.den);
      return c || (n === f[0] && d === f[1] ? 'juste' : d && n * f[1] === d * f[0] ? 'non_simplifie' : 'faux');
    },
    fautes: function (r, f) { return ['num', 'den'].filter(function (n, i) { return Number(r[n]) !== f[i]; }); },
    solution: function (f) { return { num: String(f[0]), den: String(f[1]) }; },
    exemples: function (f) {
      const s = F.solution(f), a = function (o) { return Object.assign({}, s, o); };
      return [[{ num: s.den, den: s.num }, 'faux'], [{ num: String(2 * f[0]), den: String(2 * f[1]) }, 'non_simplifie'], [a({ den: '' }), 'incomplet'], [a({ num: '0' + s.num }), 'zeros'], [a({ den: '0' }), 'faux']];
    },
    messages: { faux: 'Faux !', non_simplifie: 'Faux ! Ta fraction est égale à celle de départ, mais elle n’est pas irréductible.' }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
