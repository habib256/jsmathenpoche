/*
 * 4N3s2ex1.js — « Puissance d’exposant n (découverte) »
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
    id: '4N3s2ex1',
    titre: 'Puissance d’exposant n (découverte)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', inutiles: 'Ces parenthèses sont inutiles !', egale: 'L’égalité est vraie, mais écris une puissance du nombre qui est répété dans le produit !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', nombre: 'Le nombre de facteurs est incorrect !', faux: function (q) { return q.genre === 'liste' ? 'Corrige tes erreurs !' : 'Faux !'; }, echange: 'Attention, tu confonds la base et l’exposant !' },
    preparer: function (alea) {
      const d = function () { let k; do k = alea.entier(11, 99); while (k % 10 === 0); return MEP.saisi(MEP.decimal(k, 1)); };
      // Deux puissances aⁿ sans nombre commun : bases de 2 à 9, exposants de 5 à 10.
      const deux = function () { for (;;) { const a = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), n = alea.parmi(2, [5, 6, 7, 8, 9, 10]); if (a[0] !== n[0] && a[1] !== n[1]) return { a: a, n: n }; } };
      const s = { p: alea.entier(4, 5), x: deux(), y: deux(), d3: d() };
      do s.a = alea.entier(2, 9); while (s.a === s.p);
      do s.d4 = d(); while (s.d4 === s.d3);
      do s.d10 = d(); while (s.d10 === s.d3 || s.d10 === s.d4);
      return s;
    },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie, d = P.DEFINITION;
      if (numero === 1) return { genre: 'cases', corps: [d, 'Complète :', 'La notation $' + s.a + '^(' + s.p + ')$ se lit « {r1} puissance {r2} » et elle correspond à un produit comportant {r3} facteurs, tous égaux à {r4}.'], t: { r1: String(s.a), r2: String(s.p), r3: String(s.p), r4: String(s.a) }, max: 2, expl: ['$' + s.a + '^(' + s.p + ')$ se lit « ' + s.a + ' puissance ' + s.p + ' ». C’est un produit de ' + s.p + ' facteurs, tous égaux à ' + s.a + '.'] };
      if (numero < 5) {
        const b = [String(s.a), s.d3, s.d4][numero - 2], n = numero === 3 ? 9 - s.p : s.p, t = {}, l = [];
        for (let i = 1; i <= n; i++) { t['r' + i] = b; l.push('{r' + i + '}'); }
        return { genre: 'cases', corps: [d, 'Complète :', '$' + b + '^(' + n + ') = ' + l.join('×') + '$'], t: t, plus: ',', max: 4, expl: ['L’exposant est ' + n + ' : il y a ' + n + ' facteurs, tous égaux à ' + b + '.', '=' + b + '^(' + n + ') = ' + P.produit(b, n)] };
      }
      if (numero === 5) { let b, n; do { b = alea.entier(2, 9); n = alea.entier(6, 9); } while (b === n); return { genre: 'liste', b: String(b), n: n, maxi: 11, definition: d }; }
      if (numero < 8) {
        const b = s.x.a[numero - 6], n = s.x.n[numero - 6];
        return { genre: 'cases', corps: [d, 'Complète :', '$' + P.produit(b, n) + ' = ' + b + '^({reponse})$'], t: { reponse: String(n) }, max: 3, expl: ['Il y a ' + n + ' facteurs égaux à ' + b + ' : l’exposant est ' + n + '.', '=' + P.produit(b, n) + ' = ' + b + '^(' + n + ')'] };
      }
      return numero < 10 ? { genre: 'puissance', b: String(s.y.a[numero - 8]), n: s.y.n[numero - 8], definition: d } : { genre: 'puissance', b: s.d10, n: alea.entier(4, 7), definition: d };
    },
    aide: function (zone) { MEP.puissances4N3.aidePuissance(zone); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
