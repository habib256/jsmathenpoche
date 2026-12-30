/*
 * 4N4s5ex1.js — « Exprimer en fonction d'un nombre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Phrase, traduction, étapes de la correction ; la dernière est la réponse.
  const PHRASES = [
    ['Le produit de ', 'n', ' par l’entier qui suit ', 'n', ' :'],
    ['Le produit du double de ', 'n', ' par l’entier qui précède ', 'n', ' :'],
    ['La différence entre le triple de ', 'n', ' et l’entier qui précède ', 'n', ' :'],
    ['Le produit de l’entier qui précède ', 'n', ' par l’entier qui suit ', 'n', ' :'],
    ['La différence entre le double de l’entier qui suit ', 'n', ' et le produit des deux entiers qui précèdent ', 'n', ' :']
  ];
  const CALCULS = [
    ['n(n+1)', 'n×n+n×1', 'n²+n'],
    ['2n(n−1)', '2n×n−2n×1', '2n²−2n'],
    ['3n−(n−1)', '3n−n+1', '2n+1'],
    ['(n−1)(n+1)', 'n×n+n×1−1×n−1×1', 'n²−1'],
    ['2(n+1)−(n−1)(n−2)', '2n+2−(n²−3n+2)', '2n+2−n²+3n−2', '−n²+5n']
  ];
  // Les deux entiers voisins confondus : suivant pris pour précédent, ou l'inverse.
  const VOISINS = ['n²−n', '2n²+2n', '2n−1', '', ''];

  const exo = {
    id: '4N4s5ex1',
    titre: 'Exprimer en fonction d’un nombre',
    questions: 5,
    essais: 2,
    modules: ['exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !',
      non_reduite: 'C’est juste, mais il faut réduire l’expression !', non_developpee: 'C’est juste, mais il faut développer l’expression !' },
    messages: { faux: 'Faux !', voisin: 'Faux ! L’entier qui suit n est n + 1, et celui qui le précède est n − 1.' },
    tirer: function (numero) { return { numero: numero }; },
    attendu: function (q) { const c = CALCULS[q.numero - 1]; return c[c.length - 1]; },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const v = VOISINS[q.numero - 1];
      return MEP.comparerExpressions(r, exo.attendu(q), { forme: 'reduite', pieges: v ? { voisin: v } : {} }).code;
    },
    solution: function (q) { return exo.attendu(q); },
    explication: function (q) { return ['On traduit la phrase, on développe, puis on réduit :', MEP.resultat4N4s5.lignes('E', CALCULS[q.numero - 1])]; },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5;
      return [R.p(['La lettre ', R.F('n'), ' désigne un nombre entier quelconque. Exprime en fonction de ', R.F('n'), ', sous forme développée et réduite :']),
        R.p(MEP.html('strong', {}, PHRASES[q.numero - 1].map(function (t, i) { return i % 2 ? R.F(t) : t; }))), R.p(['E = ', champ('reponse')])];
    },
    saisie: { type: 'expressions', lettres: ['n'], max: 16 },
    exemples: function (q) {
      const c = CALCULS[q.numero - 1], v = VOISINS[q.numero - 1];
      return [[exo.attendu(q) + '+n−n', 'non_reduite'], [c[0], 'non_developpee'], ['n+', 'ecriture'], ['7n', 'faux']].concat(v ? [[v, 'voisin']] : []);
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p(['Exemple : exprimer, en fonction de ', F('n'), ', le produit de l’entier qui suit ', F('n'), ' par le triple de l’entier qui précède ', F('n'), '.']),
        R.liste([['L’entier qui suit ', F('n'), ' est ', F('n+1'), '.'], ['L’entier qui précède ', F('n'), ' est ', F('n−1'), ' ; son triple est ', F('3(n−1)'), '. Les parenthèses sont nécessaires.'], 'Un produit est une multiplication, une différence est une soustraction.']),
        R.p('On écrit le calcul, on développe, puis on réduit :'), R.lignes('E', ['(n+1)×3(n−1)', '(n+1)(3n−3)', '3n²−3n+3n−3', '3n²−3']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
