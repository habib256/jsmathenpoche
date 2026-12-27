/*
 * 6N3s5ex3.js — « Compléter des multiplications »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // À partir de la question 7 : bornes des trois facteurs, rang du facteur caché.
  const TROIS = [[[2, 10], [1, 100], [2, 10], 1], [[2, 10], [1, 100], [2, 10], 2], [[2, 10], [2, 10], [1, 100], 3], [[1, 100], [2, 10], [2, 10], 2]];

  const exo = {
    id: '6N3s5ex3',
    titre: 'Compléter des multiplications',
    questions: 10,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['nombres', 'champs', 'exercices/communs/6N3posees'],
    tirer: function (numero, alea) {
      const C = MEP.completer, trois = numero > 6, t = trois ? TROIS[numero - 7] : [[1, 16 * numero + 1], [1, 16 * numero + 1], numero % 2 ? 1 : 2], bornes = t.slice(0, -1);
      let d, somme;
      do {
        d = bornes.map(function () { return alea.entier(0, trois ? 3 : 2); });
        somme = d.reduce(function (x, y) { return x + y; });
      } while (somme < 2 || somme > 4);
      const n = bornes.map(function (b, i) { return C.nombre(alea, b[0], b[1], d[i]); });
      return C.question(n, t[t.length - 1] - 1, '×', n.reduce(function (x, y) { return x.fois(y); }));
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    verifier: function (q, reponse) { return MEP.completer.exo.verifier(q, reponse); },
    solution: function (q) { return MEP.completer.exo.solution(q); },
    consigne: function (q, champ) { return MEP.completer.consigne('Calcule le facteur manquant dans le produit.', q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.completer.exo.exemples(q); },
    explication: function (q) {
      const C = MEP.completer, l = C.connus(q), produit = l.reduce(function (x, y) { return MEP.nb(x).fois(y); }, MEP.nb(1)).texte();
      return (l.length > 1 ? 'On multiplie d’abord les facteurs connus : ' + l.join(' × ') + ' = ' + produit + '. Puis ' : 'On divise le produit par le facteur connu : ') +
        C.texte(q.resultat) + ' ÷ ' + produit + ' = ' + C.texte(q.solution) + '.';
    },
    aide: function (zone) {
      const p = MEP.completer.p;
      zone.append(p('Pour trouver un facteur, on part du produit et on le divise par le facteur connu.'), p('Exemple : 2,5 × ? = 8. On calcule 8 ÷ 2,5 = 3,2. On vérifie : 2,5 × 3,2 = 8.'),
        p('S’il y a trois facteurs, on multiplie d’abord les deux facteurs connus.'), p('Exemple : 0,5 × ? × 4 = 7. 0,5 × 4 = 2, puis 7 ÷ 2 = 3,5.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
