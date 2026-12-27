/*
 * 6N3s5ex1.js — « Compléter des additions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const INCONNUE = [1, 2, 1, 2, 1, 2, 1, 2, 3, 2]; // rang du terme caché

  const exo = {
    id: '6N3s5ex1',
    titre: 'Compléter des additions',
    questions: 10,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['nombres', 'champs', 'exercices/communs/6N3posees'],
    tirer: function (numero, alea) {
      const C = MEP.completer, e = function (a, b) { return alea.entier(a, b); };
      let d, s;
      if (numero < 4) d = [e(0, 1), e(0, 1)];
      else if (numero < 7) do d = [e(0, 2), e(0, 2)]; while (d[0] + d[1] === 0 || Math.pow(10, d[0]) + Math.pow(10, d[1]) <= 10);
      else {
        do { d = [e(0, 3), e(0, 3)]; s = Math.pow(10, d[0]) + Math.pow(10, d[1]); } while (s <= 10 || s >= 2000);
        d.push(numero < 9 ? e(0, 1) : e(1, 2));
      }
      const max = numero > 3 && numero < 7 ? 1000 : 100, n = d.map(function (k) { return C.nombre(alea, 10, max, k); });
      return C.question(n, INCONNUE[numero - 1] - 1, '+', n.reduce(function (x, y) { return x.plus(y); }));
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    verifier: function (q, reponse) { return MEP.completer.exo.verifier(q, reponse); },
    solution: function (q) { return MEP.completer.exo.solution(q); },
    consigne: function (q, champ) { return MEP.completer.consigne('Calcule le terme manquant dans la somme.', q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.completer.exo.exemples(q); },
    explication: function (q) {
      const C = MEP.completer, l = C.connus(q), somme = l.reduce(function (x, y) { return MEP.nb(x).plus(y); }, MEP.nb(0)).texte();
      return (l.length > 1 ? 'On additionne d’abord les termes connus : ' + l.join(' + ') + ' = ' + somme + '. Puis ' : 'On soustrait le terme connu de la somme : ') +
        C.texte(q.resultat) + ' − ' + somme + ' = ' + C.texte(q.solution) + '.';
    },
    aide: function (zone) {
      const p = MEP.completer.p;
      zone.append(p('Pour trouver un terme, on part de la somme et on enlève le terme connu.'), p('Exemple : 2,2 + ? = 9,7. On calcule 9,7 − 2,2 = 7,5. On vérifie : 2,2 + 7,5 = 9,7.'),
        p('S’il y a trois termes, on additionne d’abord les deux termes connus.'), p('Exemple : 1,5 + ? + 4 = 8,3. 1,5 + 4 = 5,5, puis 8,3 − 5,5 = 2,8.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
