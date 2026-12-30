/*
 * 4N4s1ex3.js — « Substitution (par des relatifs) »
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
    id: '4N4s1ex3',
    titre: 'Substitution (par des relatifs)',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4substituer'],
    // a (sauf à la question 4) et d peuvent être négatifs ; c, la seconde valeur de la lettre, l'est toujours.
    tirer: function (numero, alea) {
      const L = MEP.litteral, x = L.lettre(alea), n = function () { return alea.entier(2, 9); };
      const t = L.jusqua(function () { return { a: numero === 4 ? n() : n() * alea.signe(), b: n(), c: -n(), d: n() * alea.signe(), e: n() }; }, function (t) {
        return numero === 1 || Math.abs(MEP.substituer4N4.FORMES[numero].valeur(t, t.c)) < 100;
      });
      return Object.assign({ numero: numero, x: x, nom: L.nom(alea, [x]), valeurs: { v1: -1, vc: t.c } }, t);
    },
    remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit ! Écris un nombre entier, avec le signe − devant s’il est négatif.' },
    verifier: function (q, r) { return MEP.litteral.entiers(r, MEP.substituer4N4.attendus(q)).code; },
    fautes: function (q, r) { return MEP.litteral.entiers(r, MEP.substituer4N4.attendus(q)).fautes; },
    solution: function (q) { return MEP.substituer4N4.solution(q); },
    explication: function (q) { return MEP.substituer4N4.explication(q); },
    consigne: function (q, champ) { return MEP.substituer4N4.consigne(q, champ); },
    exemples: function (q) { return MEP.substituer4N4.exemples(q); },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 6, champs: { v1: { etiquette: 'Première valeur' }, vc: { etiquette: 'Seconde valeur' } } },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On remplace la lettre par le nombre donné. On écrit les signes × sous-entendus et on met les nombres négatifs entre parenthèses.'),
        L.p(['Exemple 1 : ', E('E = 5k - 13'), ' pour ', E('k = -10'), '.']), L.p(L.lignes(['E = 5 × (-10) - 13', 'E = -50 - 13', 'E = -63'])),
        L.p(['Exemple 2 : ', E('G = 3n² - 4n'), ' pour ', E('n = -10'), '.']), L.p(L.lignes(['G = 3 × (-10)² - 4 × (-10)', 'G = 3 × 100 - (-40)', 'G = 300 + 40', 'G = 340'])),
        L.p(['Attention : ', E('(-10)² = (-10) × (-10) = 100'), '. Le carré d’un nombre négatif est positif.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
