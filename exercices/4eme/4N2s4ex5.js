/*
 * 4N2s4ex5.js — « Simplifications »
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
    id: '4N2s4ex5',
    titre: 'Simplifications',
    essais: 2,
    modules: ['zones', 'deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier', 'exercices/communs/4N2s3sommes', 'exercices/communs/4N2s4produits'],
    styles: ['exercices/communs/5N2fractions'],
    gratuites: { non_simplifie: 2, denominateur: 2, moins_un: 2 },
    remarques: {
      vide: 'Il faut choisir la forme de ta réponse et compléter les cases !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
      non_simplifie: function (q, r, reste) { return 'C’est égal, mais tu n’as pas simplifié au maximum !' + (reste ? '' : ' Dernière chance : il faut simplifier le plus possible !'); },
      denominateur: function (q, r, reste) { return 'C’est égal, mais le dénominateur doit être positif !' + (reste ? '' : ' Dernière chance !'); },
      moins_un: function (q, r, reste) { return 'C’est égal, mais supprime les deux signes « − » !' + (reste ? '' : ' Dernière chance !'); }
    },
    messages: {
      faux: 'Faux !', signe: 'Faux ! Le signe de ta réponse n’est pas correct !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !',
      non_simplifie: 'La fraction n’est pas simplifiée au maximum !', denominateur: 'Le dénominateur doit être positif !', moins_un: 'Il fallait supprimer les deux signes « − » !'
    },
    // Deux fractions aux questions 1 à 5 (à la question 5, le numérateur devient 1), trois ensuite.
    tirer: function (numero, alea) {
      const P = MEP.produits4N2, S = MEP.sommes4N2, g = S.pgcd, m = [alea.entier(0, 1) === 1, alea.entier(0, 1) === 1];
      let l;
      if (numero < 6) l = P.deux(alea, numero < 5 ? 'deux' : 'unite');
      else {
        m.push(alea.entier(0, 1) === 1);
        const pair = function () { return 2 * alea.entier(1, 16); }, cinq = function () { return 5 + 10 * alea.entier(0, 5); }, trois = function () { return 3 + 6 * alea.entier(0, 5); };
        l = S.jusqua(function () { return [[pair(), cinq()], [cinq(), trois()], [trois(), pair()]]; }, function (t) {
          const e = t[0][0], f = t[0][1], a = t[1][0], h = t[1][1], b = t[2][0], n = t[2][1], x = g(e, n) * g(a, f) * g(b, h);
          return f !== a && e !== n && b !== h && S.irreductibles(t) && g(e, h) === 1 && g(a, n) === 1 && g(b, f) === 1 && e * a * b <= 150 * x && f * h * n <= 150 * x && f * h * n !== x;
        });
      }
      return { nom: S.nom(alea), l: l.map(function (f, i) { return P.signer(alea, f, !m[i]); }), m: m };
    },
    verifier: function (q, r) { const t = MEP.produits4N2.total(q); return MEP.produits4N2.verifier(r.res, t[0], t[1]); },
    solution: function (q) { const t = MEP.produits4N2.total(q); return { res: MEP.produits4N2.solution(t[0], t[1]) }; },
    autresJustes: function (q) { const t = MEP.produits4N2.total(q); return MEP.produits4N2.dans(MEP.produits4N2.autresJustes(t[0], t[1])); },
    exemples: function (q) { const t = MEP.produits4N2.total(q); return MEP.produits4N2.dans(MEP.produits4N2.exemples(t[0], t[1])); },
    explication: function (q) { return MEP.produits4N2.expliquer(q); },
    consigne: function (q, champ) { return MEP.produits4N2.consigne(q, champ); },
    saisie: function (q) { return MEP.produits4N2.saisie(q); },
    aide: function (zone) {
      const P = MEP.produits4N2, S = MEP.sommes4N2;
      zone.append(S.p('Compte d’abord les signes « − » du produit : s’ils sont en nombre pair, le résultat est positif ; s’ils sont en nombre impair, il est négatif.'),
        S.p('Ensuite, simplifie avant de multiplier : cherche un numérateur et un dénominateur qui ont un diviseur commun, barre-les et écris ce qui reste.'),
        S.p('Exemple : trois signes « − », donc un résultat négatif.'));
      zone.append(MEP.html('p', { 'class': 'calcul5' }, ['A = ', P.barre({ l: [[-9, 14], [7, 25], [10, 27]], m: [true, true, false] })]), S.lignes('A', ['−(1×1×2)/(2×5×3)', '−1/15']),
        S.p('Il reste encore 2 en haut et 2 en bas : on simplifie une dernière fois.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
