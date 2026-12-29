/*
 * 5N2s2ex3.js — « Comparer à l’unité »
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
    id: '5N2s2ex3',
    titre: 'Comparer à l’unité',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    // haut/bas proche de 1 ; en dixièmes à partir de la question 4
    tirer: function (numero, alea) {
      const dix = numero > 3;
      const t = MEP.fractions.jusqua(function () { return dix ? [alea.entier(2, 1000), alea.entier(2, 999)] : [alea.entier(2, 100), alea.entier(2, 99)]; },
        function (c) { return Math.abs(c[0] - c[1]) * 100 <= (dix ? 2 : 8) * c[1]; });
      return { haut: MEP.decimal(t[0], dix ? 1 : 0).texte(), bas: MEP.decimal(t[1], dix ? 1 : 0).texte(), decimaux: dix };
    },
    solution: function (q) { return MEP.fractions5.SIGNES[MEP.nb(q.haut).compare(q.bas) + 1]; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    saisie: { type: 'choix', colonnes: 3, choix: ['<', '=', '>'].map(function (s) { return [s, s]; }) },
    explication: function (q) {
      const s = exo.solution(q), quoi = q.decimaux ? 'Ce nombre' : 'La fraction';
      return [{ '<': 'Le numérateur est plus petit que le dénominateur', '=': 'Le numérateur est égal au dénominateur', '>': 'Le numérateur est plus grand que le dénominateur' }[s] + ' : ' + q.haut + ' ' + s + ' ' + q.bas + '. ' + quoi + ' est donc ' + { '<': 'plus petit que 1', '=': 'égal' + (q.decimaux ? '' : 'e') + ' à 1', '>': 'plus grand' + (q.decimaux ? '' : 'e') + ' que 1' }[s].replace('petit que', q.decimaux ? 'petit que' : 'petite que') + ' : ',
        MEP.fractions.ensemble([MEP.fraction(q.haut, q.bas), ' ' + s + ' 1.'])];
    },
    consigne: function (q) {
      const F = MEP.fractions;
      return [F.p('Choisis le bon symbole pour comparer ' + (q.decimaux ? 'ce nombre en écriture fractionnaire' : 'cette fraction') + ' à 1 :'), MEP.html('p', { 'class': 'bilan' }, [MEP.fraction(q.haut, q.bas), ' … 1'])];
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour comparer une fraction à 1, on compare son numérateur et son dénominateur.'),
        F.liste([['Si le numérateur est plus petit que le dénominateur, la fraction est plus petite que 1. Exemple : ', F.fr(3, 5), ' < 1, car 3 < 5.'],
          ['Si le numérateur est plus grand que le dénominateur, la fraction est plus grande que 1. Exemple : ', F.fr(8, 5), ' > 1, car 8 > 5.'],
          ['S’ils sont égaux, la fraction est égale à 1. Exemple : ', F.fr(5, 5), ' = 1.']]),
        F.p(['La règle est la même avec des nombres décimaux : ', F.fr('2,4', '2,35'), ' > 1, car 2,4 > 2,35.']), F.p('Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
