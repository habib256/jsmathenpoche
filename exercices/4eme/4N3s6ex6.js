/*
 * 4N3s6ex6.js — « Reconnaître une écriture scientifique »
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
    id: '4N3s6ex6',
    titre: 'Reconnaître une écriture scientifique',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    remarques: { vide: 'Il faut choisir au moins une écriture !' },
    messages: { faux: 'Faux !' },
    saisie: { type: 'cases', choix: function (q) { return q.choix.map(function (c) { return [c[0], MEP.formule(c[1])]; }); } },
    // Quatre écritures : a est toujours scientifique, b l'est aux questions 4, 5, 9 et 10.
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, k = (numero - 1) % 5 + 1, s = k === 5 ? -1 : 1, grand = function (d) { return alea.signe() * alea.entier(d, 9); }, petit = function () { return alea.entier(0, 4); };
      const e = function (m, p, n) { return E.ecrire(E.v(s * m, p), n); }, cent = function () { return alea.entier(101, 999); }, dizaine = function () { return alea.entier(11, 99); }, reste = function () { return alea.entier(2, 99); };
      const textes = E.chercher(function () {
        if (k === 1) return [e(alea.entier(2, 9), 0, grand(2)), e(alea.entier(2, 9), -1, grand(2)), e(alea.entier(2, 9), 1, grand(2)), e(alea.entier(2, 9), -2, grand(2))];
        if (k === 2) return [e(dizaine(), -1, grand(2)), e(dizaine(), 0, grand(2)), e(reste(), 1, grand(2)), e(reste(), -2, grand(2))];
        return [e(cent(), -2, petit()), k === 3 ? e(cent(), 0, alea.signe() * alea.entier(1, 8)) : e(dizaine(), -1, petit()), e(reste(), 2, grand(1)), e(reste(), -3, grand(2))];
      }, function (l) { return l[0] !== l[1]; });
      return { definition: numero < 6, choix: alea.melange(textes.map(function (t, i) { return ['abcd'[i], t]; })), bons: k > 3 ? ['a', 'b'] : ['a'] };
    },
    consigne: function (q) { const E = MEP.ecritures4N3; return MEP.puissances4N3.corps((q.definition ? [E.DEFINITION, E.ENTIER] : []).concat('Coche toutes les écritures scientifiques :')); },
    verifier: function (q, r) { return !r.length ? 'vide' : r.length === q.bons.length && q.bons.every(function (b) { return r.indexOf(b) >= 0; }) ? 'juste' : 'faux'; },
    solution: function (q) { return q.choix.map(function (c) { return c[0]; }).filter(function (c) { return q.bons.indexOf(c) >= 0; }); },
    exemples: function (q) { return [[['c'], 'faux'], [q.choix.map(function (c) { return c[0]; }), 'faux']]; },
    explication: function (q) {
      return [MEP.puissances4N3.liste(q.choix.map(function (c, i) {
        const d = c[1].split('×')[0], x = MEP.nb(d.replace('−', '')), bon = q.bons.indexOf(c[0]) >= 0;
        const raison = bon ? 'est une écriture scientifique : ' + d + ' a un seul chiffre avant la virgule, différent de 0' : 'n’en est pas une : ' + d + (x.compare(1) < 0 ? ' a pour seul chiffre 0 avant la virgule' : ' a plus d’un chiffre avant la virgule');
        return '$' + c[1] + '$ ' + raison + (i < 3 ? ' ;' : '.');
      }))];
    },
    aide: function (zone) { MEP.ecritures4N3.aideScientifique(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
