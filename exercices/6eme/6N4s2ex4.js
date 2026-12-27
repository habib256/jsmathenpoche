/*
 * 6N4s2ex4.js — « Diviseur(s) commun(s) »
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
    id: '6N4s2ex4',
    titre: 'Diviseur(s) commun(s)',
    essais: 2,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut choisir au moins un nombre !' },
    messages: { faux: 'Faux ! Un diviseur commun doit être dans les deux listes.', manque: 'Il manque au moins un diviseur commun !' },
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = F.jusqua(function () { return [alea.entier(1, 99), alea.entier(1, 99)]; }, function (c) {
        return c[0] !== c[1] && F.pgcd(c[0], c[1]) >= 12 && c[0] !== 2 * c[1] && c[1] !== 2 * c[0];
      });
      return { c: t[0], d: t[1] };
    },
    communs: function (q) { return MEP.fractions.diviseurs(MEP.fractions.pgcd(q.c, q.d)).map(String); },
    verifier: function (q, r) {
      if (!r.length) return 'vide';
      const bons = exo.communs(q);
      if (r.some(function (n) { return bons.indexOf(n) < 0; })) return 'faux';
      return r.length === bons.length ? 'juste' : 'manque';
    },
    solution: function (q) { return exo.communs(q); },
    explication: function (q) {
      const l = exo.communs(q);
      return 'Les nombres présents dans les deux listes sont ' + l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] + '. Le plus grand, ' + l[l.length - 1] + ', permet de simplifier la fraction en une seule fois.';
    },
    consigne: function (q) {
      const F = MEP.fractions, ligne = function (n) { return 'Les diviseurs de ' + n + ' : ' + F.diviseurs(n).join(', ') + '.'; };
      return [F.p(['Coche tous les diviseurs communs au numérateur et au dénominateur de ', F.fr(q.c, q.d), ' :']), F.liste([ligne(q.c), ligne(q.d)])];
    },
    saisie: {
      type: 'cases', colonnes: 4,
      choix: function (q) { // les diviseurs de l'un ou de l'autre, dans l'ordre
        const F = MEP.fractions, l = F.diviseurs(q.c);
        return l.concat(F.diviseurs(q.d).filter(function (n) { return l.indexOf(n) < 0; })).sort(function (a, b) { return a - b; }).map(function (n) { return [String(n), String(n)]; });
      }
    },
    exemples: function (q) { return [[exo.communs(q).slice(1), 'manque'], [['1', String(Math.max(q.c, q.d))], 'faux']]; },
    regles: function (zone) { zone.append(MEP.fractions.p('Il peut y avoir plusieurs nombres à cocher. N’oublie pas 1 : il divise tous les nombres entiers.')); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Un diviseur commun à deux nombres est un nombre qui divise à la fois le premier et le second.'),
        F.liste(['Les diviseurs de 42 : 1, 2, 3, 6, 7, 14, 21, 42.', 'Les diviseurs de 30 : 1, 2, 3, 5, 6, 10, 15, 30.', 'Les nombres écrits dans les deux listes sont 1, 2, 3 et 6 : ce sont les diviseurs communs à 42 et 30.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
