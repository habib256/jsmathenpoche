/*
 * tests/demos/demo43.js — calcul numérique non effectué : ordre des termes et des facteurs libre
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
    id: 'demo43',
    titre: 'Écrire un calcul sans l’effectuer',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut écrire un calcul !', ecriture: 'Ton calcul est mal écrit !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', effectue: 'Écris le calcul sans l’effectuer !' },
    messages: { autre_calcul: 'Ton calcul donne le bon résultat, mais ce n’est pas celui de l’énoncé !', oubli_parentheses: 'Tu as oublié les parenthèses !' },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 9), b = alea.entier(11, 19), c = alea.entier(2, 9), d = alea.entier(3, 8);
      return numero % 2 ? { texte: a + ' cahiers à ' + b + ' euros et ' + c + ' livres à ' + (b + 1) + ' euros', but: a + '×' + b + '+' + c + '×' + (b + 1) }
        : { texte: d + ' lots formés chacun d’un cahier à ' + a + ' euros et d’un livre à ' + b + ' euros', but: d + '×(' + a + '+' + b + ')' };
    },
    verifier: function (q, r) { return MEP.comparerExpressions(r, q.but, { forme: 'calcul' }).code; },
    solution: function (q) { return q.but; },
    explication: function (q) { return ['Le prix en euros est ', MEP.formule(q.but), '.']; },
    consigne: function (q) { return 'On achète ' + q.texte + '. Écris en une seule expression le calcul du prix total, sans l’effectuer : {reponse}'; },
    saisie: { type: 'expressions', avec: ['÷'], sans: ['²'] },
    exemples: function (q) {
      const v = MEP.developper(q.but);
      return [[v, 'effectue'], [q.but + '+0', 'autre_calcul'], [q.but + '+', 'ecriture'], [q.but.replace('+', '×'), 'faux'], ['(' + q.but, 'parenthese'], [q.but + '×−1', 'signes']].concat(/\(/.test(q.but) ? [[q.but.replace(/[()]/g, ''), 'oubli_parentheses']] : []);
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : 2 stylos à 4 euros et 3 gommes à 1 euro coûtent, en euros, ', MEP.formule('2×4+3×1'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
