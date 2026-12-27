/*
 * 6N3s5ex2.js — « Compléter des soustractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Plus grand entier de départ du terme soustrait, puis de la différence.
  const MAX = [[100, 100], [100, 100], [1000, 100], [1000, 100], [100, 1000], [100, 1000], [1000, 1000], [1000, 1000], [1000, 1000], [1000, 1000]];

  const exo = {
    id: '6N3s5ex2',
    titre: 'Compléter des soustractions',
    questions: 10,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['nombres', 'champs', 'exercices/communs/6N3posees'],
    tirer: function (numero, alea) {
      const C = MEP.completer, m = MAX[numero - 1];
      let d, s;
      do { d = [alea.entier(0, 3), alea.entier(0, 3)]; s = Math.pow(10, d[0]) + Math.pow(10, d[1]); } while (s <= 10 || s >= 2000);
      const a = C.nombre(alea, 10, m[0], d[0]), b = C.nombre(alea, 10, m[1], d[1]), grand = a.plus(b);
      return numero % 2 ? C.question([grand, a], 0, '−', b) : C.question([grand, a], 1, '−', b);
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    verifier: function (q, reponse) { return MEP.completer.exo.verifier(q, reponse); },
    solution: function (q) { return MEP.completer.exo.solution(q); },
    consigne: function (q, champ) { return MEP.completer.consigne('Calcule le terme manquant dans la différence.', q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.completer.exo.exemples(q); },
    explication: function (q) {
      const C = MEP.completer, connu = C.connus(q)[0], r = C.texte(q.resultat), s = C.texte(q.solution);
      return q.place ? 'On cherche ce qu’on a enlevé à ' + connu + ' : ' + connu + ' − ' + r + ' = ' + s + '.' : 'On ajoute ce qu’on a enlevé : ' + r + ' + ' + connu + ' = ' + s + '.';
    },
    aide: function (zone) {
      const p = MEP.completer.p;
      zone.append(p('Si le premier terme manque, on ajoute ce qui a été enlevé.'), p('Exemple : ? − 2,2 = 7,5. On calcule 7,5 + 2,2 = 9,7. On vérifie : 9,7 − 2,2 = 7,5.'),
        p('Si le deuxième terme manque, on cherche ce qui a été enlevé.'), p('Exemple : 9,7 − ? = 7,5. On calcule 9,7 − 7,5 = 2,2. On vérifie : 9,7 − 2,2 = 7,5.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
