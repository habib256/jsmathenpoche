/*
 * 6N4s2ex3.js — « Fractions et critères de divisibilité »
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
    id: '6N4s2ex3',
    titre: 'Fractions et critères de divisibilité',
    essais: 2,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: {
      vide: 'Il faut choisir un nombre !',
      partiel: function (q, r) { return 'Bravo, mais ce n’est pas fini ! Après une simplification par ' + r + ', on peut encore simplifier : cherche un nombre plus grand.'; }
    },
    messages: {
      faux: function (q, r) {
        const e = q.e % r, f = q.f % r;
        return 'Faux ! ' + (e && f ? q.e + ' et ' + q.f + ' ne sont pas divisibles par ' + r + '.' : (e ? q.e : q.f) + ' n’est pas divisible par ' + r + '.');
      }
    },
    // Le plus grand diviseur commun est 2, 3 ou 5, puis 4, 6, 9 ou 10.
    tirer: function (numero, alea) {
      const F = MEP.fractions, max = numero < 6 ? 49 : 99, permis = numero < 6 ? [2, 3, 5] : [4, 6, 9, 10];
      const t = F.jusqua(function () { return [alea.entier(1, max), alea.entier(1, max)]; }, function (c) { return c[0] !== c[1] && permis.indexOf(F.pgcd(c[0], c[1])) >= 0; });
      return { e: t[0], f: t[1], g: F.pgcd(t[0], t[1]) };
    },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.g ? 'juste' : q.g % Number(r) === 0 ? 'partiel' : 'faux'; },
    solution: function (q) { return String(q.g); },
    explication: function (q) {
      const F = MEP.fractions, a = q.e / q.g, c = q.f / q.g;
      return [q.e + ' et ' + q.f + ' sont tous les deux divisibles par ' + q.g + '. ', F.fr(q.e, q.f), ' = ', F.produits(a, q.g, c, q.g), ' = ', F.fr(a, c)].concat(F.entier(a, c), ['. On ne peut plus simplifier.']);
    },
    consigne: function (q) {
      const F = MEP.fractions;
      return [F.p(['Par quel nombre peut-on simplifier la fraction ', F.fr(q.e, q.f), ' ?']), F.p('Choisis le plus grand nombre possible, pour la simplifier en une seule fois.')];
    },
    saisie: { type: 'choix', colonnes: 3, choix: [2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return [String(n), String(n)]; }) },
    exemples: function (q) {
      const petit = [2, 3, 5].filter(function (p) { return q.g % p === 0 && p !== q.g; })[0];
      return [['7', 'faux'], ['8', 'faux']].concat(petit ? [[String(petit), 'partiel']] : []);
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Un nombre entier est divisible :'), F.liste(['par 2 si son chiffre des unités est 0, 2, 4, 6 ou 8 ;', 'par 5 si son chiffre des unités est 0 ou 5 ;', 'par 10 si son chiffre des unités est 0 ;',
        'par 3 si la somme de ses chiffres est divisible par 3 ;', 'par 9 si la somme de ses chiffres est divisible par 9.']),
        F.p('Pour 4, 6, 7 et 8, pense aux tables. Un nombre divisible par 2 et par 3 est divisible par 6.'),
        F.p(['Exemple : ', F.fr(110, 170), '. 110 et 170 ont pour chiffre des unités 0 : ils sont divisibles par 2, par 5 et par 10. On choisit 10, le plus grand.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
