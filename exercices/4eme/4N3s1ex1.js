/*
 * 4N3s1ex1.js — « Carré »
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
    id: '4N3s1ex1',
    titre: 'Carré',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { double: function (q) { return 'Tu as calculé le double de ' + q.a + ' et non pas son carré !'; }, e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', faux: 'Faux !' },
    // Questions 1 à 6 : huit chiffres différents, dont 1 parmi ceux des questions 3 à 6.
    preparer: function (alea) {
      for (;;) {
        const a = alea.parmi(8, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
        if (a.indexOf(1) > 3) return { a: a };
      }
    },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie.a, v = function (c) { return P.v(c); };
      if (numero === 1) return { genre: 'notation', modele: s[0], r1: s[1], r2: s[2] };
      if (numero < 7) {
        const a = s[numero + 1];
        return { genre: 'cases', a: a, corps: ['Calcule mentalement.', '$' + a + '² = {reponse}$'], t: { reponse: String(a * a) }, pieges: { double: String(2 * a) }, expl: ['$' + a + '² = ' + a + '×' + a + ' = ' + a * a + '$'] };
      }
      let a = numero === 10 ? 2 * alea.entier(2, 5) : alea.entier(1, 9), b = numero === 10 ? 2 : alea.entier(1, 10 - a);
      while (numero === 8 && a < b * b) { a = alea.entier(1, 9); b = alea.entier(1, 10 - a); }
      const op = '+−×÷'.charAt(numero - 7), l = [a + op + b + '²', '(' + a + op + b + ')²', a + '²' + op + b + '²'];
      if (numero === 10) l[0] = a + '²÷' + b; // l’original a changé la place du carré, pour que le quotient soit entier
      const detail = [numero === 10 ? a * a + '÷' + b : a + op + b * b, P.v(a + op + b) + '²', a * a + op + b * b];
      return { genre: 'cases', corps: ['Calcule mentalement.'].concat(l.map(function (c, i) { return '$' + c + ' = {r' + (i + 1) + '}$'; })), t: { r1: v(l[0]), r2: v(l[1]), r3: v(l[2]) }, expl: l.map(function (c, i) { return '$' + c + ' = ' + detail[i] + ' = ' + v(c) + '$'; }) };
    },
    cas: function (q) { return MEP.puissances4N3.genres.cases; },
    verifier: function (q, r) {
      if (q.genre === 'cases') return exo.cas(q).verifier(q, r);
      const l = [r.r1, r.r2], n = exo.fautes(q, r).length;
      if (!l[0] && !l[1]) return 'vide';
      if (!l[0] || !l[1]) return 'incomplet';
      if (l.some(function (t) { return !/^\d+²?$/.test(t); })) return 'ecriture';
      return l.some(function (t) { return /^0\d/.test(t); }) ? 'zeros' : n ? 'e' + n : 'juste';
    },
    fautes: function (q, r) { return q.genre === 'cases' ? exo.cas(q).fautes(q, r) : ['r1', 'r2'].filter(function (k) { return r[k] !== q[k] + '²'; }); },
    solution: function (q) { return q.genre === 'cases' ? exo.cas(q).solution(q) : { r1: q.r1 + '²', r2: q.r2 + '²' }; },
    exemples: function (q) {
      if (q.genre === 'cases') return exo.cas(q).exemples(q);
      const j = exo.solution(q);
      return [[{ r1: j.r2, r2: j.r2 }, 'e1'], [{ r1: j.r2, r2: j.r1 }, 'e2'], [{ r1: String(q.r1), r2: j.r2 }, 'e1'], [{ r1: j.r1, r2: '' }, 'incomplet'], [{ r1: '²', r2: j.r2 }, 'ecriture'], [{ r1: '0' + j.r1, r2: j.r2 }, 'zeros']];
    },
    consigne: function (q, champ) {
      const P = MEP.puissances4N3, x = function (n) { return P.produit(n, 2); };
      return q.genre === 'cases' ? exo.cas(q).consigne(q, champ) : P.corps(['Écris, sans calculer, chacun des produits en utilisant la notation « carré », comme dans l’exemple :', '$' + x(q.modele) + ' = ' + q.modele + '²$', 'À toi :', '$' + x(q.r1) + '$ = {r1}', '$' + x(q.r2) + '$ = {r2}'], champ);
    },
    saisie: function (q) {
      return q.genre === 'cases' ? exo.cas(q).saisie(q) : { type: 'champs', touches: '1234567890'.split('').concat([['²', '²', 'au carré']]), max: 4, champs: { r1: { etiquette: 'Premier produit' }, r2: { etiquette: 'Second produit' } } };
    },
    explication: function (q) {
      const P = MEP.puissances4N3;
      return q.genre === 'cases' ? exo.cas(q).explication(q) : P.corps([q.r1, q.r2].map(function (n) { return '$' + P.produit(n, 2) + ' = ' + n + '²$, qui se lit « ' + n + ' au carré ».'; }));
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('Pour tout nombre a, on note $a²$ le nombre égal à $a×a$. $a²$ se lit « a au carré » ou « a puissance 2 ». Exemples : $12² = 12×12 = 144$ et $11×11 = 11²$.'), P.p('Exemples de calculs :'), P.liste([
        '$20+11²$ est la somme de 20 et de $11²$ : on calcule d’abord le carré. $20+11² = 20+121 = 141$ ;',
        'dans $(20−8)²$, c’est le résultat de la parenthèse qui est élevé au carré : $(20−8)² = 12² = 144$ ;',
        '$20²÷5²$ est le quotient de $20²$ par $5²$ : $20²÷5² = 400÷25 = 16$.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
