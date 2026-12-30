/*
 * 3N1s2ex5.js — « Détermination de PGCD »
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
    id: '3N1s2ex5',
    titre: 'Détermination de PGCD',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', diviseur: 'Faux ! Ton nombre est bien un diviseur commun, mais ce n’est pas le plus grand.' },
    tirer: function (numero, alea, partie) {
      const A = MEP.arithmetique3N1;
      let n, m, d, s;
      if (numero === 10) { n = alea.entier(700, 949); return { n: n + 1, m: n, numero: 10 }; }
      do {
        if (numero === 1 || numero === 5) {
          const p = alea.parmi(2, [3, 5, 7, 11]), k = alea.entier(2, 7);
          n = k * Math.max(p[0], p[1]); m = k * Math.min(p[0], p[1]);
          if (partie.precedentes.every(function (q) { return q.n !== n || q.m !== m; })) break;
          continue;
        }
        n = alea.entier(100, 999); m = alea.entier(100, 999); d = A.euclide(n, m).length; s = A.soustractions(n, m).length;
        if (n > m && A.pgcd(n, m) > 10 && (numero === 4 || numero === 9 ? d < 4 && s >= 8 && s <= 10 : d >= 4 && d <= 6 && s >= 4 && s <= 8)) break;
      } while (true);
      return { n: n, m: m, numero: numero };
    },
    attendu: function (q) { return { g: [MEP.arithmetique3N1.pgcd(q.n, q.m), 'PGCD'] }; },
    consigne: function (q, champ) { return MEP.arithmetique3N1.ps(['Détermine, par la méthode de ton choix, le PGCD de ' + q.n + ' et de ' + q.m + '.', 'PGCD(' + q.n + ' ; ' + q.m + ') = {g}'], champ); },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) {
      const c = MEP.arithmetique3N1.juger(r, exo.attendu(q)).code, x = Number(r.g);
      return c === 'faux' && x > 0 && q.n % x === 0 && q.m % x === 0 ? 'diviseur' : c;
    },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { const g = MEP.arithmetique3N1.pgcd(q.n, q.m); return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(g > 1 ? [[{ g: '1' }, 'diviseur']] : []); },
    explication: function (q) {
      const A = MEP.arithmetique3N1;
      return A.parEuclide(q.n, q.m).concat(q.numero === 10 ? A.p('Avec les soustractions successives, il faudrait ' + q.n + ' soustractions pour arriver à 0 ! Le PGCD est 1 : ' + q.m + ' et ' + q.n + ' sont premiers entre eux.') : A.parSoustractions(q.n, q.m));
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Tu connais trois méthodes. Avec de petits nombres, tu peux lister les diviseurs. Avec de grands nombres, l’algorithme d’Euclide est souvent le plus rapide.'));
      A.aideEuclide(zone); A.aideSoustractions(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
