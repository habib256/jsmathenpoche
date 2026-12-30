/*
 * 3N7s3ex7.js — « Tableau de valeurs (ter) »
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
    id: '3N7s3ex7',
    titre: 'Tableau de valeurs (ter)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !', arrondi: 'Faux ! Vérifie l’arrondi au centième.' },
    toujoursExpliquer: true,
    // Une seule fonction pour les dix questions : une case du tableau par question
    preparer: function (alea) {
      const s = F().jusqua(function () { return { a: alea.signe() * alea.entier(2, 7), b: alea.un([1, 1, 3, -1]) }; }, function (v) { return v.a !== v.b; });
      const signe = function (n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); }, haut = Math.abs(1 + 2 * (s.a - s.b)), bas = Math.abs(1 - 2 * (s.a - s.b)), h = Math.max(haut, bas) + 2;
      return { f: alea.un(['f', 'g', 'h']), a: s.a, b: s.b, formule: '(x' + signe(s.a) + ')/(x' + signe(s.b) + ')', x: [-8, -6, -4, -2, -1, 1, 2, 4, 6, 8].map(function (n) { return n - 2 * s.b; }),
        cadre: { x: { min: Math.min(-1, -s.b - 5), max: Math.max(2, -s.b + 5) }, y: { min: -h, max: h, pas: h > 8 ? 5 : 2, petit: 1 } } };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ i: numero - 1 }, partie.serie); },
    verifier: function (q, r) { return T().verifier(q, r); },
    solution: function (q) { return T().image(q, q.i).texte(); },
    exemples: function (q) { const v = T().image(q, q.i); return [[v.plus(1).texte(), 'faux'], [v.plus('0,01').texte(), 'arrondi'], [v.plus('0,1').texte(), 'faux'], ['−', 'signes']]; },
    explication: function (q) {
      const x = T().abscisse(q, q.i), n = q.x[q.i], E = function (v) { return F().ecrit(5 * v, 1); }, signe = function (v) { return (v < 0 ? ' − ' : ' + ') + Math.abs(v); }, num = n + 2 * q.a, den = n + 2 * q.b;
      const exact = !(100 * num % den);
      return ['Calcul : ', MEP.formule(q.f + '(' + x + ') = (' + x + signe(q.a) + ')/(' + x + signe(q.b) + ') = (' + E(num) + ')/(' + E(den) + ') ' + (exact ? '=' : '≈') + ' ' + exo.solution(q)), '.'];
    },
    consigne: function (q, champ) { return T().consigne(q, champ); },
    saisie: function (q) { return T().saisie(q); },
    figure: function (q, zone) { return T().figure(q, zone); },
    aide: function (zone) {
      F().blocs(['Pour compléter le tableau, on calcule l’image de chaque nombre de la première ligne : on remplace $x$ par ce nombre, au numérateur et au dénominateur.', 'Exemple : si $k(x) = (x + 9)/(x − 8)$, alors $k(2) = (2 + 9)/(2 − 8) = 11/(−6) ≈ −1,83$.', 'Pour arrondir au centième, on regarde le troisième chiffre après la virgule : s’il est 0, 1, 2, 3 ou 4, on garde le chiffre des centièmes ; sinon, on l’augmente de 1.', 'Au cours de l’exercice, chaque couple ($x$ ; image) donne un point de la courbe représentative de la fonction.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
