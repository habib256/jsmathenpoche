/*
 * 5N3s7ex3.js — « Entre deux abscisses (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const DROITES = ['zero', 'dizaines', 'unites', 'dixiemes', 'dizaines2', 'milliers', 'deux', 'cinq'];

  const exo = {
    id: '5N3s7ex3',
    titre: 'Entre deux abscisses (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s7distances'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { negatif: 'Faux ! Une distance est positive !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const D = MEP.distances;
      if (numero !== 6 && numero < 9) return D.tirer(DROITES[numero - 1], numero, alea);
      if (numero === 6) { const g = 1000 * alea.entier(1, 10), p = D.places(alea, 5); return { noms: D.noms(6), a: String(p[0] - g), b: String(p[1] - g) }; }
      // Questions 9 et 10 : abscisses à cinq décimales au plus, distance en millièmes.
      const g = alea.entier(1, 9) * 1000 + (numero === 10 ? alea.entier(0, 1) * alea.entier(1, 9) * 100 : 0) + alea.entier(0, 1) * alea.entier(1, 9) + 1;
      const p = D.places(alea, numero === 9 ? 0 : 8).map(function (n) { return MEP.decimal(100 * n - g, 5).texte(0, false); });
      return { noms: D.noms(numero), a: p[0], b: p[1] };
    },
    verifier: function (q, r) { return MEP.distances.verifier(q, r); },
    solution: function (q) { return MEP.saisi(MEP.distances.distance(q)); },
    explication: function (q) { const D = MEP.distances; return 'On calcule la plus grande abscisse moins la plus petite : ' + D.difference(q) + ' = ' + D.calcul(q) + '.'; },
    consigne: function (q, champ) {
      return MEP.distances.enonce(q).concat(MEP.html('p', { 'class': 'bilan' }, ['La longueur ' + q.noms.join('') + ' est : ', champ('reponse')]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 9 },
    exemples: function (q) { return MEP.distances.exemples(q); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Distance = plus grande abscisse − plus petite abscisse.')), h('p', {}, 'Exemple : V a pour abscisse −0,8 et Y a pour abscisse +0,1. Pour trouver VY :'), h('ol', {}, [
        l('+0,1 est plus grand que −0,8, donc VY = (+0,1) − (−0,8).'), l('On supprime les parenthèses. Deux signes « − » qui se suivent donnent « + » : VY = 0,1 + 0,8.'), l('VY = 0,9. Une distance est toujours positive.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
