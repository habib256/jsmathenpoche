/*
 * 4N3s1ex2.js — « Cube »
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
    id: '4N3s1ex2',
    titre: 'Cube',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { triple: function (q) { return 'Tu as calculé le triple de ' + q.a + ' et non pas son cube !'; }, e1: 'Une erreur !', e2: 'Deux erreurs !', faux: 'Faux !' },
    // Question 1 : trois nombres de 6 à 9. Questions 2 à 5 : quatre nombres différents de 1 à 5, dont 1 aux questions 3 à 5.
    preparer: function (alea) {
      for (;;) {
        const a = alea.parmi(3, [6, 7, 8, 9]).concat(alea.parmi(4, [1, 2, 3, 4, 5]));
        if (a.indexOf(1) > 3) return { a: a };
      }
    },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie.a, v = function (c) { return P.v(c); };
      if (numero === 1) return { genre: 'notation', modele: s[0], r1: s[1], r2: s[2] };
      const a = s[numero + 1];
      return { genre: 'cases', a: a, corps: ['Calcule mentalement.', '$' + a + '³ = {reponse}$'], t: { reponse: v(a + '^(3)') }, pieges: { triple: String(3 * a) }, expl: ['$' + a + '³ = ' + a + '×' + a + '×' + a + ' = ' + a * a + '×' + a + ' = ' + a * a * a + '$'] };
    },
    cas: function (q) { return MEP.puissances4N3.genres.cases; },
    verifier: function (q, r) {
      if (q.genre === 'cases') return exo.cas(q).verifier(q, r);
      const l = [r.r1, r.r2], n = exo.fautes(q, r).length;
      if (!l[0] && !l[1]) return 'vide';
      if (!l[0] || !l[1]) return 'incomplet';
      if (l.some(function (t) { return !/^\d+³?$/.test(t); })) return 'ecriture';
      return l.some(function (t) { return /^0\d/.test(t); }) ? 'zeros' : n ? 'e' + n : 'juste';
    },
    fautes: function (q, r) { return q.genre === 'cases' ? exo.cas(q).fautes(q, r) : ['r1', 'r2'].filter(function (k) { return r[k] !== q[k] + '³'; }); },
    solution: function (q) { return q.genre === 'cases' ? exo.cas(q).solution(q) : { r1: q.r1 + '³', r2: q.r2 + '³' }; },
    exemples: function (q) {
      if (q.genre === 'cases') return exo.cas(q).exemples(q);
      const j = exo.solution(q);
      return [[{ r1: j.r2, r2: j.r2 }, 'e1'], [{ r1: j.r2, r2: j.r1 }, 'e2'], [{ r1: String(q.r1), r2: j.r2 }, 'e1'], [{ r1: j.r1, r2: '' }, 'incomplet'], [{ r1: '³', r2: j.r2 }, 'ecriture'], [{ r1: '0' + j.r1, r2: j.r2 }, 'zeros']];
    },
    consigne: function (q, champ) {
      const P = MEP.puissances4N3, x = function (n) { return P.produit(n, 3); };
      return q.genre === 'cases' ? exo.cas(q).consigne(q, champ) : P.corps(['Écris, sans calculer, chacun des produits en utilisant la notation « cube », comme dans l’exemple :', '$' + x(q.modele) + ' = ' + q.modele + '³$', 'À toi :', '$' + x(q.r1) + '$ = {r1}', '$' + x(q.r2) + '$ = {r2}'], champ);
    },
    saisie: function (q) {
      return q.genre === 'cases' ? exo.cas(q).saisie(q) : { type: 'champs', touches: '1234567890'.split('').concat([['³', '³', 'au cube']]), max: 4, champs: { r1: { etiquette: 'Premier produit' }, r2: { etiquette: 'Second produit' } } };
    },
    explication: function (q) {
      const P = MEP.puissances4N3;
      return q.genre === 'cases' ? exo.cas(q).explication(q) : P.corps([q.r1, q.r2].map(function (n) { return '$' + P.produit(n, 3) + ' = ' + n + '³$, qui se lit « ' + n + ' au cube ».'; }));
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('Pour tout nombre a, on note $a³$ le nombre égal à $a×a×a$. $a³$ se lit « a au cube » ou « a puissance 3 ».'), P.p('Exemples :'), P.liste(['$11×11×11 = 11³$ ;', '$10³ = 10×10×10 = 100×10 = 1 000$ : ce n’est pas $10×3$.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
