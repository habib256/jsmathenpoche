/*
 * 5N1s4ex3.js — « Problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pour chaque problème : le tirage, l'énoncé, l'expression juste, les deux autres et ce qu'il faut comprendre.
  // simplifiable : la deuxième expression est juste, mais elle a des parenthèses inutiles.
  const euros = function (centimes) { return MEP.decimal(centimes, 2).texte(centimes % 100 ? 2 : 0, false); };
  const PROBLEMES = [
    {
      tirer: function (R) { let a, b; do { a = R(5, 20); b = R(7, 25); } while (a === b); return { a: a, b: b }; },
      enonce: function (v) { return 'Dans une salle, il y a ' + v.a + ' couples et ' + v.b + ' personnes seules. Combien y a-t-il de personnes dans cette salle ?'; },
      calculs: function (v) { return [v.b + '+2×' + v.a, v.b + '+(2×' + v.a + ')', '(' + v.a + '+' + v.b + ')×2']; },
      simplifiable: true, texte: 'Un couple compte 2 personnes : on ajoute 2 fois le nombre de couples aux personnes seules.'
    },
    {
      tirer: function (R) { return { a: MEP.decimal(R(10, 80), 1).texte(), b: 5 * R(2, 4) }; },
      enonce: function (v) { return 'Une bobine contient ' + v.b + ' m de fil. On utilise ' + v.a + ' m de fil, puis on partage tout le reste en 5 morceaux de même longueur. Quelle est la longueur d’un morceau, en mètres ?'; },
      calculs: function (v) { return ['(' + v.b + '−' + v.a + ')÷5', v.b + '−' + v.a + '÷5', v.b + '−(' + v.a + '÷5)']; },
      texte: 'On calcule d’abord la longueur qui reste, avec des parenthèses, puis on la divise par 5.'
    },
    {
      tirer: function (R) { let b, c; do { b = R(5, 15); c = R(5, 15); } while (b === c); return { a: 5 * R(4, 9), b: b, c: c }; },
      enonce: function (v) { return 'Paul avait ' + v.a + ' €. Il a dépensé ' + v.b + ' €, puis il a gagné ' + v.c + ' €. Quelle somme a-t-il maintenant, en euros ?'; },
      calculs: function (v) { return [v.a + '−' + v.b + '+' + v.c, '(' + v.a + '−' + v.b + ')+' + v.c, v.a + '−(' + v.b + '+' + v.c + ')']; },
      simplifiable: true, texte: 'On enlève la dépense, puis on ajoute le gain : le calcul se fait de gauche à droite.'
    },
    {
      tirer: function (R) {
        const v = {};
        do { v.a = R(2, 7); v.b = R(3, 9); v.c = 10 * R(2, 9) + 5; v.d = 100 + 10 * R(2, 8); } while (v.a === v.b || v.a * v.c + v.b * v.d >= 2000); // prix en centimes, moins de 20 €
        return v;
      },
      enonce: function (v) { return 'Lucie achète ' + v.a + ' crayons à ' + euros(v.c) + ' € l’un et ' + v.b + ' feutres à ' + euros(v.d) + ' € l’un. Elle paie avec un billet de 20 €. Combien d’euros lui rend-on ?'; },
      calculs: function (v) {
        const x = v.a + '×' + euros(v.c), y = v.b + '×' + euros(v.d);
        return ['20−' + x + '−' + y, '(20−' + x + ')−' + y, '20−' + x + '+' + y];
      },
      simplifiable: true, texte: 'On enlève le prix des crayons, puis celui des feutres.'
    },
    {
      tirer: function (R) { const v = {}; do { v.a = R(2, 9); v.b = R(10, 19); v.c = R(1, 6); v.d = R(2, 9); } while (v.a === v.c || v.a === v.d || v.c === v.d); return v; },
      enonce: function (v) {
        return ['Voici un programme de calcul :', '• choisir un nombre ;', '• multiplier ce nombre par ' + v.a + ' ;', '• ajouter ' + v.c + ' ;', '• multiplier le résultat par ' + v.d + '.',
          'Quelle expression donne le résultat pour le nombre ' + v.b + ' ?'];
      },
      calculs: function (v) {
        return ['(' + v.a + '×' + v.b + '+' + v.c + ')×' + v.d, '[(' + v.a + '×' + v.b + ')+' + v.c + ']×' + v.d, v.a + '×' + v.b + '+' + v.c + '×' + v.d];
      },
      simplifiable: true, texte: 'La dernière étape multiplie tout le résultat précédent : il faut le mettre entre parenthèses.'
    }
  ];

  const exo = {
    id: '5N1s4ex3',
    titre: 'Problèmes',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: { vide: 'Il faut choisir une expression !' },
    messages: { faux: 'Faux !', simplifier: 'Cette expression est correcte, mais elle contient des parenthèses inutiles !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1];
      return Object.assign(PROBLEMES[n].tirer(alea.entier), { n: n, ordre: alea.melange(['0', '1', '2']) });
    },
    calculs: function (q) { return PROBLEMES[q.n].calculs(q); },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === '0' ? 'juste' : reponse === '1' && PROBLEMES[q.n].simplifiable ? 'simplifier' : 'faux'; },
    solution: function () { return '0'; },
    explication: function (q) { return PROBLEMES[q.n].texte + ' L’expression est ' + MEP.calculs.montrer(exo.calculs(q)[0]) + '.'; },
    consigne: function (q) {
      return [].concat(PROBLEMES[q.n].enonce(q)).map(function (t, i) { return MEP.html('p', q.n === 4 && i ? { style: 'margin:2px 0' } : {}, t); })
        .concat(MEP.html('p', {}, MEP.html('strong', {}, 'Choisis l’expression correcte, sans parenthèses inutiles.')));
    },
    saisie: { type: 'choix', choix: function (q) { const t = exo.calculs(q); return q.ordre.map(function (n) { return [n, MEP.calculs.montrer(t[n])]; }); } },
    exemples: function (q) { return [['1', PROBLEMES[q.n].simplifiable ? 'simplifier' : 'faux'], ['2', 'faux']]; },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); };
      p('Exemple : Jacques a 6 billets de 20 €. Il achète 2 jeux à 22 € l’un et 5 livres à 10 € l’un. Combien lui reste-t-il ?');
      p('• Ce qu’il a : 6 × 20');
      p('• Le prix des jeux : 2 × 22');
      p('• Le prix des livres : 5 × 10');
      p('On enlève les deux prix : 6 × 20 − 2 × 22 − 5 × 10.');
      p('On n’écrit pas (6 × 20) − (2 × 22) − (5 × 10) : les multiplications sont prioritaires, ces parenthèses sont inutiles.');
      p('Si l’on veut faire une addition ou une soustraction avant une multiplication ou une division, les parenthèses sont nécessaires.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
