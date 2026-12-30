/*
 * 3N4s1ex4.js — « Couple solution »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s1ex4',
    titre: 'Couple solution',
    questions: 5,
    essais: 1,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques([]); },
    get messages() { return S().messages(['faux']); },
    // Le couple proposé est (m ; n), solution, ou (m + 1 ; n), qui ne l'est pas.
    tirer: function (numero, alea) {
      const s = S(), l = s.voisines(alea), e = function (a, b) { return alea.entier(a, b); };
      const t = [null, [e(2, 9), e(5, 9), e(3, 9), e(4, 9)], [e(2, 9), -e(2, 8), e(3, 9), e(4, 9)], [-e(3, 7), -e(2, 8), -e(3, 9), e(3, 7)], [-e(3, 7), e(8, 14), 0, e(3, 7)], [alea.signe() * e(2, 8), alea.signe() * e(2, 6), e(3, 9), e(4, 9)]][numero];
      const oui = numero === 4 || alea.entier(0, 1) === 1, m = t[2] + (oui ? 0 : 1), c = t[0] * t[2] + t[1] * t[3], gauche = s.l([[t[0], l[0]], [t[1], l[1]]]), v = {};
      v[l[0]] = s.n(m); v[l[1]] = s.n(t[3]);
      return { lettres: l, bas: ['On donne l’équation :', { l: [[null, gauche + ' = ' + s.n(c)]] }, 'Le couple (' + s.n(m) + ' ; ' + t[3] + ') est-il solution de cette équation ?'], choix: [['oui', 'oui'], ['non', 'non']], colonnes: 2, bon: oui ? 'oui' : 'non',
        corr: ['On remplace $' + l[0] + '$ par ' + s.n(m) + ' et $' + l[1] + '$ par ' + t[3] + ' dans le membre de gauche :', { l: [[null, MEP.substituer(gauche, v) + ' = ' + s.n(t[0] * m + t[1] * t[3])]] }, oui ? 'On trouve le membre de droite : oui, le couple est solution.' : 'Le membre de droite est ' + s.n(c) + ' : non, le couple n’est pas solution.'] };
    },
    aide: function (zone) {
      S().aide(zone, ['Dans le couple (2 ; −1), le premier nombre remplace la première lettre dans l’ordre alphabétique, le second remplace l’autre lettre.', 'Exemple : (2 ; −1) est-il solution de $10m+11n = 9$ ?', { l: [[null, '10×2+11×(−1) = 20−11 = 9']] }, 'Les deux membres sont égaux : ce couple est solution. S’ils étaient différents, il ne le serait pas.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
