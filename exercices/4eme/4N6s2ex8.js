/*
 * 4N6s2ex8.js — « Réunion de pourcentages »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  // a : quantité dont t % ; b : quantité dont u % ; k : diviseur de a et b dans l'énoncé (10 pour des dixièmes)
  const part = function (a, t, k) { return MEP.nb(a * t).divise(100 * k); };
  const classe = function (alea, partie) { return Object.assign({}, partie.serie[0]); };
  const donnees = function (q) { return 'Dans une classe, il y a ' + q.a + ' filles et ' + q.b + ' garçons. ' + q.t + ' % des filles et ' + q.u + ' % des garçons aiment le football.'; };
  const reunir = function (o) { // une seule question : le pourcentage de l'ensemble
    const k = o.k || 1, total = function (q) { return MEP.nb(q.a + q.b).divise(k); }, somme = function (q) { return part(q.a, q.t, k).plus(part(q.b, q.u, k)); };
    const n = function (v) { return T(MEP.nb(v).divise(k)); };
    return {
      tirer: o.tirer,
      texte: function (q) { return o.enonce(q, n).concat('Réponse : {reponse} %'); },
      reponses: function (q) { return { reponse: [somme(q).fois(100).divise(total(q))] }; },
      dire: function (q) {
        const x = part(q.a, q.t, k), y = part(q.b, q.u, k), s = somme(q), v = total(q), c = s.divise(v);
        return [[MEP.fractions.fr(q.t, 100), ' × ' + n(q.a) + ' = ' + T(x) + '. ' + o.phrases[0].replace('#', T(x))], [MEP.fractions.fr(q.u, 100), ' × ' + n(q.b) + ' = ' + T(y) + '. ' + o.phrases[1].replace('#', T(y))],
          'En tout : ' + T(x) + ' + ' + T(y) + ' = ' + T(s) + ', sur ' + n(q.a) + ' + ' + n(q.b) + ' = ' + T(v) + '.', 'On divise : ' + T(s) + ' ÷ ' + T(v) + ' = ' + T(c) + '. ' + o.phrases[2].replace('#', T(c.fois(100)))];
      }
    };
  };

  const PROBLEMES = [
    {
      tirer: classe,
      texte: function (q) { return [donnees(q), 'a) Combien de filles aiment le football ? {un}', 'b) Combien de garçons aiment le football ? {deux}']; },
      reponses: function (q) { return { un: [part(q.a, q.t, 1), 'Nombre de filles'], deux: [part(q.b, q.u, 1), 'Nombre de garçons'] }; },
      dire: function (q) { return [['a) ', MEP.fractions.fr(q.t, 100), ' × ' + q.a + ' = ' + T(part(q.a, q.t, 1)) + ' : ' + T(part(q.a, q.t, 1)) + ' filles aiment le football.'], ['b) ', MEP.fractions.fr(q.u, 100), ' × ' + q.b + ' = ' + T(part(q.b, q.u, 1)) + ' : ' + T(part(q.b, q.u, 1)) + ' garçons aiment le football.']]; }
    },
    {
      tirer: classe,
      texte: function (q) { return [donnees(q), 'À la question précédente, on a trouvé que ' + T(part(q.a, q.t, 1)) + ' filles et ' + T(part(q.b, q.u, 1)) + ' garçons aiment le football.', 'a) Dans cette classe, combien d’élèves aiment le football ? {un}', 'b) Quel pourcentage des élèves de la classe représentent-ils ? {deux} %']; },
      reponses: function (q) { const s = part(q.a, q.t, 1).plus(part(q.b, q.u, 1)); return { un: [s, 'Nombre d’élèves'], deux: [s.fois(100).divise(q.a + q.b), 'Pourcentage'] }; },
      dire: function (q) { const x = part(q.a, q.t, 1), y = part(q.b, q.u, 1), s = x.plus(y), v = q.a + q.b; return ['a) ' + T(x) + ' + ' + T(y) + ' = ' + T(s) + ' : ' + T(s) + ' élèves aiment le football.', 'b) Il y a ' + q.a + ' + ' + q.b + ' = ' + v + ' élèves dans la classe. ' + T(s) + ' ÷ ' + v + ' = ' + T(s.divise(v)) + ' : ils représentent ' + T(s.fois(100).divise(v)) + ' % de la classe.']; }
    },
    reunir({ phrases: ['# élèves de 4e possèdent un ordinateur.', '# élèves de 3e possèdent un ordinateur.', '# % des élèves de 4e et de 3e réunis possèdent un ordinateur.'],
      tirer: function (alea) { return jusqua(function () { const a = 2 * alea.entier(34, 42); return { a: a, b: 10 * alea.entier(13, 17) - a, t: 5 * alea.entier(12, 16), u: 5 * alea.entier(14, 19) }; }, function (q) { const s = q.a * q.t + q.b * q.u; return q.u > q.t && q.a !== q.b && q.a * q.t % 100 === 0 && q.b * q.u % 100 === 0 && s % (q.a + q.b) === 0; }); },
      enonce: function (q) { return ['Au collège Beausoleil, il y a ' + q.a + ' élèves de 4e et ' + q.b + ' élèves de 3e. ' + q.t + ' % des élèves de 4e et ' + q.u + ' % des élèves de 3e possèdent un ordinateur.', 'Si on réunit les élèves de 4e et de 3e, quel pourcentage de ces élèves possèdent un ordinateur ?']; } }),
    reunir({ k: 10, phrases: ['Le jus Yabon apporte # L de jus d’orange.', 'Le jus Miamiam apporte # L de jus d’orange.', 'Le mélange contient # % de jus d’orange.'],
      tirer: function (alea) { return jusqua(function () { const a = 5 * alea.entier(1, 3); return { a: a, b: 5 * alea.entier(4, 8) - a, t: 4 * alea.entier(5, 15), u: 4 * alea.entier(5, 15) }; }, function (q) { return q.t !== q.u && q.a !== q.b && q.a * q.t % 100 === 0 && q.b * q.u % 100 === 0 && (q.a * q.t + q.b * q.u) % (q.a + q.b) === 0; }); },
      enonce: function (q, n) { return ['On mélange ' + n(q.a) + ' L de jus Yabon, qui contient ' + q.t + ' % de jus d’orange, et ' + n(q.b) + ' L de jus Miamiam, qui contient ' + q.u + ' % de jus d’orange.', 'Quel est le pourcentage de jus d’orange dans ce mélange ?']; } }),
    reunir({ k: 10, phrases: ['Il y a # kg de carbone dans le bloc de fonte.', 'Il y a # kg de carbone dans le bloc d’acier.', 'Le nouvel alliage contient # % de carbone.'],
      tirer: function (alea) { return jusqua(function () { const a = alea.entier(20, 60); return { a: a, b: alea.entier(60, 100) - a, t: alea.entier(3, 6), u: alea.entier(1, 2) }; }, function (q) { return q.b > 0 && q.a !== q.b && q.a * q.t % 10 === 0 && q.b * q.u % 10 === 0 && 10 * (q.a * q.t + q.b * q.u) % (q.a + q.b) === 0; }); },
      enonce: function (q, n) { return ['La fonte et l’acier sont des alliages de fer et de carbone. On fait fondre ensemble un bloc de ' + n(q.a) + ' kg de fonte, qui contient ' + q.t + ' % de carbone, et un bloc de ' + n(q.b) + ' kg d’acier, qui contient ' + q.u + ' % de carbone.', 'Quel est le pourcentage de carbone dans le nouvel alliage ?']; } })
  ];

  const exo = {
    id: '4N6s2ex8',
    titre: 'Réunion de pourcentages',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Il faut répondre à chaque question.', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      return [jusqua(function () { const v = alea.un([20, 25]), f = alea.un([10, 15, 20]); return { a: f, b: v - f, t: 10 * alea.entier(1, 3), u: 10 * alea.entier(5, 9) }; }, function (c) { const x = c.a * c.t, y = c.b * c.u; return c.b > 0 && c.a !== c.b && x % 100 === 0 && y % 100 === 0 && x > 100 && y > 100; })];
    },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('On ne peut pas ajouter deux pourcentages qui ne portent pas sur la même quantité. On revient aux quantités.'),
        p('Exemple : un club réunit 40 enfants et 60 adultes. 45 % des enfants et 20 % des adultes savent jouer aux échecs. Quel est le pourcentage de joueurs d’échecs dans le club ?'),
        liste(['Enfants : 40 × 0,45 = 18.', 'Adultes : 60 × 0,2 = 12.', 'En tout : 18 + 12 = 30 joueurs, sur 40 + 60 = 100 personnes.', '30 ÷ 100 = 0,3, soit 30 % des membres du club.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
