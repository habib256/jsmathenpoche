/*
 * 3N7s3ex6.js — « Tableau de valeurs (bis) »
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
    id: '3N7s3ex6',
    titre: 'Tableau de valeurs (bis)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !' },
    toujoursExpliquer: true,
    // Une seule fonction pour les dix questions : une case du tableau par question
    preparer: function (alea) {
      return F().jusqua(function () {
        const s = alea.signe(), P = { c: [10 * s * alea.entier(2, 6), 10 * s * alea.un([1, 3]), -5 * s * alea.un([3, 5, 7]), 10 * s], d: 1 }, f = F().js(P), bon = function (n) { return Math.abs(f(n / 2)) <= 20; }, e = [];
        for (let n = -4; n <= 4; n++) if (bon(2 * n)) e.push(2 * n);
        if (e.length < 5 || e[e.length - 1] - e[0] !== 2 * (e.length - 1)) return null;
        // Des entiers, et des milieux pour arriver à dix abscisses
        let x = [];
        const milieux = function (de, fin) { for (let i = de; i <= fin; i++) x.push(e[i], (e[i] + e[i + 1]) / 2); };
        if (e.length >= 7) { x = e.slice(0, 2); milieux(2, 4); x.push(e[5], e[6]); }
        else if (e.length === 6) milieux(0, 4);
        else if (bon(e[0] - 1)) { x = [e[0] - 1]; milieux(0, 3); x.push(e[4]); }
        else if (bon(e[4] + 1)) { milieux(0, 3); x.push(e[4], e[4] + 1); }
        else return null;
        return { f: alea.un(['f', 'g', 'h']), P: P, formule: F().ecrirePoly(P), x: x, cadre: { x: { min: -5, max: 5 }, y: { min: -21, max: 21, pas: 5 } } };
      });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ i: numero - 1 }, partie.serie); },
    verifier: function (q, r) { return T().verifier(q, r); },
    solution: function (q) { return T().image(q, q.i).texte(); },
    exemples: function (q) { const v = T().image(q, q.i); return [[v.plus(1).texte(), 'faux'], [v.plus('0,1').texte(), 'faux'], ['−', 'signes']]; },
    explication: function (q) {
      const x = T().abscisse(q, q.i), p = MEP.calculs3N7.par(x);
      let t = '';
      [3, 2, 1, 0].forEach(function (i) {
        const c = q.P.c[i], n = F().ecrit(Math.abs(c), 1);
        t += (t ? c < 0 ? ' − ' : ' + ' : c < 0 ? '−' : '') + (i ? (n === '1' ? '' : n + '×') + p + ['', '', '²', '³'][i] : n);
      });
      return ['Calcul : ', MEP.formule(q.f + '(' + x + ') = ' + t + ' = ' + exo.solution(q)), '.'];
    },
    consigne: function (q, champ) { return T().consigne(q, champ); },
    saisie: function (q) { return T().saisie(q); },
    figure: function (q, zone) { return T().figure(q, zone); },
    aide: function (zone) {
      F().blocs(['Pour compléter le tableau, on calcule l’image de chaque nombre de la première ligne : on remplace $x$ par ce nombre.', 'Exemple : si $k(x) = x³ − 4,5x² + 2x − 7$, alors $k(−1) = (−1)³ − 4,5×(−1)² + 2×(−1) − 7 = −1 − 4,5 − 2 − 7 = −14,5$.', 'Le carré d’un nombre négatif est positif ; son cube est négatif.', 'Au cours de l’exercice, chaque couple ($x$ ; image) donne un point de la courbe représentative de la fonction.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
