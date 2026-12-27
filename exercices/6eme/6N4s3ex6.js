/*
 * 6N4s3ex6.js — « Avec un trou… »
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
    id: '6N4s3ex6',
    titre: 'Avec un trou…',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', autre: 'Faux ! Tu as écrit l’autre nombre.' },
    // Toutes les questions reposent sur d × n/d = n ; forme : place des nombres et du trou.
    tirer: function (numero, alea) {
      const t = alea.entier(2, 99), n = MEP.fractions.jusqua(function () { return alea.entier(2, 99); }, function (v) { return v !== t; });
      return { n: n, d: t, forme: ['numGauche', 'facteurGauche', 'denGauche', 'numDroite', 'facteurDroite'][numero < 9 ? Math.floor((numero - 1) / 2) : 4], den: numero === 10 };
    },
    genre: function (q) { return q.den ? 'denDroite' : q.forme; },
    attendu: function (q) { return /^num/.test(exo.genre(q)) ? q.n : q.d; },
    verifier: function (q, r) {
      const code = MEP.fractions.verifierNombre(r, exo.attendu(q));
      return code === 'faux' && MEP.nb(r).egale(exo.attendu(q) === q.n ? q.d : q.n) ? 'autre' : code;
    },
    solution: function (q) { return String(exo.attendu(q)); },
    egalite: function (q, trou) { // trou : ce qui remplace le nombre cherché
      const g = exo.genre(q), n = /^num/.test(g) ? trou : String(q.n), b = /^den/.test(g) ? trou : String(q.d), d = /^facteur/.test(g) ? trou : String(q.d), f = MEP.fraction(n, b);
      return (/Gauche$/.test(g) ? [d, ' × ', f] : [f, ' × ', d]).concat(' = ' + q.n);
    },
    explication: function (q) { return ['Quand on multiplie une fraction par son dénominateur, on obtient son numérateur : '].concat(exo.egalite(q, String(exo.attendu(q)))); },
    consigne: function (q, champ) { return [MEP.fractions.p('Complète par le nombre manquant :'), MEP.fractions.p(exo.egalite(q, champ('reponse')))]; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 },
    exemples: function (q) { const a = exo.attendu(q); return [[String(a === q.n ? q.d : q.n), 'autre'], ['0' + a, 'zeros'], ['100', 'faux']]; },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Le quotient de 101 par 7 est le nombre qui, multiplié par 7, donne 101. On le note ', F.fr(101, 7), '.']), F.p(['Donc 7 × ', F.fr(101, 7), ' = 101 et ', F.fr(101, 7), ' × 7 = 101.']),
        F.p('Quand on multiplie une fraction par son dénominateur, on obtient son numérateur.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
