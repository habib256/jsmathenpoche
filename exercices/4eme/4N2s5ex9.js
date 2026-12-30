/*
 * 4N2s5ex9.js — « Notation en ligne et notation fractionnaire »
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
    id: '4N2s5ex9',
    titre: 'Notation en ligne et notation fractionnaire',
    questions: 5,
    modules: ['choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    remarques: { vide: 'Il faut choisir une autre notation avant de valider !' },
    messages: { faux: 'Faux !' },

    // [écriture avec des barres, avec les choix : sans parenthèses, juste, autre erreur] ; s et t : signes contraires.
    ecritures: function (n, l, s) {
      const a = l[0], b = l[1], c = l[2], d = l[3], e = l[4], t = s === '+' ? '−' : '+';
      return [
        ['(' + a + s + b + '/' + c + ')/(' + d + '/' + e + ')', a + s + b + '/' + c + '÷' + d + '/' + e, '(' + a + s + b + '/' + c + ')÷' + d + '/' + e, a + s + b + '/' + c + '×' + e + '/' + d],
        ['(' + a + '/' + b + ')/(' + c + '/' + d + s + c + '/' + e + ')', a + '/' + b + '÷' + c + '/' + d + s + c + '/' + e, a + '/' + b + '÷(' + c + '/' + d + s + c + '/' + e + ')', a + '/' + b + '×(' + c + '/' + d + s + c + '/' + e + ')'],
        ['(' + a + '/' + b + s + c + ')/(' + c + t + a + '/' + b + ')', a + '/' + b + s + c + '÷' + c + t + a + '/' + b, '(' + a + '/' + b + s + c + ')÷(' + c + t + a + '/' + b + ')', '(' + a + '/' + b + s + c + ')÷' + c + t + a + '/' + b],
        [a + '/(' + b + s + c + '/' + d + ')', a + '÷' + b + s + c + '/' + d, a + '÷(' + b + s + c + '/' + d + ')', a + '×(1/' + b + s + d + '/' + c + ')'],
        ['(' + a + '/' + b + s + c + '/' + d + ')/' + e, a + '/' + b + s + c + '/' + d + '÷' + e, '(' + a + '/' + b + s + c + '/' + d + ')÷' + e, a + '/' + b + s + c + '/' + d + '×1/' + e]
      ][n - 1];
    },
    // La bonne notation vaut le nombre donné, les deux autres une autre valeur (ou rien du tout).
    convient: function (n, l, s) {
      const v = exo.ecritures(n, l, s).map(function (t) { return MEP.reel(t); });
      return !v[0].erreur && !v[2].erreur && v[0].egale(v[2]) && [v[1], v[3]].every(function (x) { return x.erreur || !x.egale(v[0]); });
    },
    // Les cinq mêmes nombres servent dans toute la partie.
    preparer: function (alea) {
      let l;
      const r = function () { return alea.entier(2, 11); }, bon = function () {
        const a = l[0], b = l[1], c = l[2], d = l[3], e = l[4];
        return a !== b && a !== c && a !== d && b !== c && b !== d && c !== d && e !== d && e !== b && [1, 2, 3, 4, 5].every(function (n) { return exo.convient(n, l, '+') && exo.convient(n, l, '−'); });
      };
      do l = [alea.entier(1, 10), r(), r(), r(), r()]; while (!bon());
      return l;
    },
    tirer: function (numero, alea, partie) { return { numero: numero, nom: MEP.divisions4N2.lettre(alea), l: partie.serie, s: alea.un(['+', '−']), ordre: alea.melange(['1', '2', '3']) }; },
    verifier: function (q, r) { return !r ? 'vide' : r === '2' ? 'juste' : 'faux'; },
    solution: function () { return '2'; },
    exemples: function () { return [['1', 'faux'], ['3', 'faux']]; },
    consigne: function (q) { return [MEP.html('p', {}, 'Sélectionne une autre notation du nombre :'), MEP.lignesFormules([[q.nom, exo.ecritures(q.numero, q.l, q.s)[0]]])]; },
    saisie: function (q) { const e = exo.ecritures(q.numero, q.l, q.s); return { type: 'choix', colonnes: 1, choix: q.ordre.map(function (n) { return [n, MEP.formule(q.nom + ' = ' + e[Number(n)])]; }) }; },
    explication: function (q) {
      const D = MEP.divisions4N2, e = exo.ecritures(q.numero, q.l, q.s), haut = q.numero === 2 || q.numero === 4 ? 'du dénominateur' : q.numero === 3 ? 'du numérateur et du dénominateur' : 'du numérateur';
      return ['La barre de fraction la plus longue indique la division. On calcule d’abord les opérations ' + haut + ' : en ligne, il faut donc des parenthèses. ', D.ensemble(q.nom + '=' + e[0] + '=' + e[2]), '.'];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2;
      zone.append(D.p('Une barre de fraction remplace un signe ÷ et des parenthèses : on calcule le numérateur, puis le dénominateur, et on divise.'),
        MEP.lignesFormules([['K', '(20+13)/(17−14)'], ['', '(20+13)÷(17−14)']]),
        D.p('Quand il y a plusieurs barres, la plus longue, à la hauteur du signe =, indique la dernière division à faire :'),
        MEP.lignesFormules([['L', '(1+13/14)/(15/16)'], ['', '(1+13/14)÷15/16']]),
        D.p('Sans les parenthèses, la multiplication et la division passeraient avant l’addition et la soustraction : ce serait un autre calcul.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
