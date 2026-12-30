/*
 * 3N7s3ex5.js — « Tableau de valeurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const T = function () { return MEP.calculs3N7.tableau; };
  const exo = {
    id: '3N7s3ex5',
    titre: 'Tableau de valeurs',
    questions: 10,
    essais: 2,
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !' },
    toujoursExpliquer: true,
    // Une seule fonction pour les dix questions : une case du tableau par question
    preparer: function (alea) {
      const s = alea.signe(), a = s * alea.entier(1, 3), b = -s * alea.entier(2, 5), forme = alea.entier(0, 1), P = { c: [a * a + b, 2 * a, 1], d: 0 }, signe = function (n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); };
      return { f: alea.un(['f', 'g', 'h']), a: a, b: b, forme: forme, P: P, formule: forme ? F().ecrirePoly(P) : '(x' + signe(a) + ')²' + signe(b), x: [-6, -4, -2, -1, 0, 1, 2, 4, 6, 8].map(function (n) { return n - 2 * a; }),
        cadre: { x: { min: Math.min(-1, -a - 4), max: Math.max(2, -a + 5) }, y: { min: Math.min(-2, b - 1), max: 17 + b } } };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ i: numero - 1 }, partie.serie); },
    verifier: function (q, r) { return T().verifier(q, r); },
    solution: function (q) { return T().image(q, q.i).texte(); },
    exemples: function (q) { const v = T().image(q, q.i); return [[v.plus(1).texte(), 'faux'], [v.plus('0,1').texte(), 'faux'], ['−', 'signes']]; },
    explication: function (q) {
      const x = T().abscisse(q, q.i), y = exo.solution(q), p = MEP.calculs3N7.par(x), signe = function (n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); }, d = q.P.c[0];
      return ['Calcul : ', MEP.formule(q.f + '(' + x + ') = ' + (q.forme ? p + '²' + signe(2 * q.a) + '×' + p + (d ? signe(d) : '') : '(' + x + signe(q.a) + ')²' + signe(q.b)) + ' = ' + y), '.'];
    },
    consigne: function (q, champ) { return T().consigne(q, champ); },
    saisie: function (q) { return T().saisie(q); },
    figure: function (q, zone) { return T().figure(q, zone); },
    aide: function (zone) {
      F().blocs(['Pour compléter le tableau, on calcule l’image de chaque nombre de la première ligne : on remplace $x$ par ce nombre.', 'Exemple : si $k(x) = (x − 7)² + 6$, alors $k(4) = (4 − 7)² + 6 = (−3)² + 6 = 15$.', 'Exemple : si $k(x) = x² − 3x + 6$, alors $k(−4) = (−4)² − 3×(−4) + 6 = 16 + 12 + 6 = 34$.', 'Le carré d’un nombre négatif est positif.', 'Au cours de l’exercice, chaque couple ($x$ ; image) donne un point de la courbe représentative de la fonction.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
