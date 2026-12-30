/*
 * 4N4s1ex2.js — « Substitution (par des entiers) »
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
    id: '4N4s1ex2',
    titre: 'Substitution (par des entiers)',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4substituer'],
    tirer: function (numero, alea) {
      const L = MEP.litteral, x = L.lettre(alea), n = function () { return alea.entier(2, 9); };
      const t = L.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), e: n() }; }, function (t) {
        return numero === 1 || Math.abs(MEP.substituer4N4.FORMES[numero].valeur(t, t.c)) < 100;
      });
      return Object.assign({ numero: numero, x: x, nom: L.nom(alea, [x]), valeurs: { v0: 0, v1: 1, vc: t.c } }, t);
    },
    remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit ! Écris un nombre entier, avec le signe − devant s’il est négatif.' },
    verifier: function (q, r) { return MEP.litteral.entiers(r, MEP.substituer4N4.attendus(q)).code; },
    fautes: function (q, r) { return MEP.litteral.entiers(r, MEP.substituer4N4.attendus(q)).fautes; },
    solution: function (q) { return MEP.substituer4N4.solution(q); },
    explication: function (q) { return MEP.substituer4N4.explication(q); },
    consigne: function (q, champ) { return MEP.substituer4N4.consigne(q, champ); },
    exemples: function (q) { return MEP.substituer4N4.exemples(q); },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 6, champs: { v0: { etiquette: 'Première valeur' }, v1: { etiquette: 'Deuxième valeur' }, vc: { etiquette: 'Troisième valeur' } } },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On remplace la lettre par le nombre donné. On écrit les signes × qui étaient sous-entendus, puis on calcule en respectant les priorités.'),
        L.p(['Exemple 1 : ', E('E = 5k - 13'), ' pour ', E('k = 11'), '.']), L.p(L.lignes(['E = 5 × 11 - 13', 'E = 55 - 13', 'E = 42'])),
        L.p(['Exemple 2 : ', E('G = 10n² - 3n'), ' pour ', E('n = 2'), '.']), L.p(L.lignes(['G = 10 × 2² - 3 × 2', 'G = 10 × 4 - 3 × 2', 'G = 40 - 6', 'G = 34'])),
        L.p(['Attention : ', E('10n²'), ' veut dire ', E('10 × n × n'), '. Seul ', E('n'), ' est au carré.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
