/*
 * 4N5s5ex5.js — « Ordre et opérations (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // [membre de gauche, membre de droite, signe de c ('' : quelconque), l'ordre est inversé]
  const CAS = [['a + c', 'b + c', ''], ['a − c', 'b − c', ''], ['a × c', 'b × c', 'positif'], ['a × c', 'b × c', 'négatif', true], ['a ÷ c', 'b ÷ c', 'positif'], ['a ÷ c', 'b ÷ c', 'négatif', true]];

  const exo = {
    id: '4N5s5ex5',
    titre: 'Ordre et opérations (bis)',
    questions: 5,
    essais: 1,
    modules: ['choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return alea.entier(0, 5); },
    tirer: function (numero, alea, partie) { return { n: (partie.serie + numero) % 6 }; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return CAS[q.n][3] ? 'inverse' : 'meme'; },
    explication: function (q) {
      const c = CAS[q.n];
      return MEP.eq.blocs([!c[2] ? 'Ajouter ou soustraire un même nombre ne change pas l’ordre.' : (c[0].indexOf('×') > 0 ? 'Multiplier' : 'Diviser') + ' par un même nombre strictement ' + c[2] + (c[3] ? ' change l’ordre.' : ' ne change pas l’ordre.'),
        'Si $a < b$, alors $' + c[0] + (c[3] ? ' > ' : ' < ') + c[1] + '$.']);
    },
    consigne: function (q) {
      const E = MEP.eq, c = CAS[q.n];
      return [E.para('Choisis la bonne proposition pour compléter la phrase.'),
        E.para('$a$ et $b$ sont deux nombres relatifs différents, $c$ est un nombre relatif ' + (c[2] ? 'strictement ' + c[2] : 'quelconque') + '. Les nombres $' + c[0] + '$ et $' + c[1] + '$ sont…')];
    },
    saisie: { type: 'choix', choix: function () {
      return [['meme', 'rangés dans le même ordre que les nombres $a$ et $b$.'], ['inverse', 'rangés dans l’ordre inverse des nombres $a$ et $b$.']].map(function (c) { return [c[0], MEP.eq.libelle(c[1])]; });
    } },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Essaie avec des nombres : $a = 1$ et $b = 6$, donc $a < b$. Choisis une valeur de $c$ qui convient, calcule, puis compare les deux résultats.'),
        E.para('Exemple avec $c = −2$ et une addition : $1 + (−2) = −1$ et $6 + (−2) = 4$. $−1 < 4$ : les résultats sont rangés comme $1$ et $6$.'),
        E.para('Pour une multiplication ou une division, regarde le signe de $c$. Souviens-toi : de deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
