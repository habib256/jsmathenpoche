/*
 * 3N4s2ex1.js — « Couple solution ? »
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
    id: '3N4s2ex1',
    titre: 'Couple solution ?',
    questions: 5,
    essais: 1,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet']); },
    get messages() { return S().messages(['premiere', 'seconde', 'systeme']); },
    tirer: function (numero, alea) {
      const s = S(), l = s.voisines(alea), e = function (a, b) { return alea.entier(a, b); };
      const t = [null, [e(2, 9), e(5, 9), e(3, 4), e(4, 7), e(3, 4), e(2, 5)], [e(2, 9), -e(2, 8), e(2, 3), e(3, 5), e(3, 9), e(4, 9)], [-e(3, 7), -e(2, 8), -e(2, 3), e(3, 5), -e(3, 9), e(3, 7)], [-e(3, 7), e(8, 14), -e(2, 3), e(3, 5), 0, e(3, 7)], [alea.signe() * e(2, 8), alea.signe() * e(2, 6), e(2, 4), -e(3, 5), e(3, 9), e(4, 9)]][numero];
      const situation = alea.entier(1, 3), m = t[4], n = t[5], bon = [situation !== 3, situation !== 2], v = {}, O = [['oui', 'oui'], ['non', 'non']];
      const gauche = [s.l([[t[0], l[0]], [t[1], l[1]]]), s.l([[t[2], l[0]], [t[3], l[1]]])], vrai = [t[0] * m + t[1] * n, t[2] * m + t[3] * n], droite = [vrai[0] + (bon[0] ? 0 : t[0]), vrai[1] + (bon[1] ? 0 : t[2])];
      v[l[0]] = s.n(m); v[l[1]] = s.n(n);
      const dit = function (i) { return ['Équation ' + (i + 1) + ' :', { l: [[null, MEP.substituer(gauche[i], v) + ' = ' + s.n(vrai[i])]] }, bon[i] ? 'Oui, le couple est solution : on trouve le membre de droite.' : 'Non, le couple n’est pas solution : le membre de droite est ' + s.n(droite[i]) + '.']; }, tous = bon[0] && bon[1];
      return { lettres: l, bas: [{ s: gauche.map(function (g, i) { return g + ' = ' + s.n(droite[i]); }) }, 'Le couple (' + s.n(m) + ' ; ' + n + ') est-il solution', 'de la première équation ? {e1}', 'de la seconde équation ? {e2}', 'du système ? {t}'],
        champs: [{ n: 'e1', g: 'c', v: bon[0] ? 'oui' : 'non', o: O, e: 'Première équation', f: 'premiere' }, { n: 'e2', g: 'c', v: bon[1] ? 'oui' : 'non', o: O, e: 'Seconde équation', f: 'seconde' }, { n: 't', g: 'c', v: tous ? 'oui' : 'non', o: O, e: 'Système', f: 'systeme' }],
        textes: { premiere: 'La réponse pour la première équation est fausse !', seconde: 'La réponse pour la seconde équation est fausse !', systeme: 'La réponse pour le système est fausse !' },
        corr: [].concat(dit(0), dit(1), tous ? 'Le couple vérifie les deux équations : il est solution du système.' : 'Le couple ne vérifie pas les deux équations : il n’est pas solution du système.') };
    },
    aide: function (zone) {
      S().aide(zone, ['Un couple est solution d’un système s’il est solution des deux équations à la fois.', 'Exemple avec le couple (2 ; −1) :', { s: ['10m+11n = 9', '12m+13n = 10'] }, { l: [[null, '10×2+11×(−1) = 9'], [null, '12×2+13×(−1) = 11']] }, 'Il est solution de la première équation, mais pas de la seconde : il n’est donc pas solution du système.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
