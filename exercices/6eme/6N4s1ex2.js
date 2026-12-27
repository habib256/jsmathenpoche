/*
 * 6N4s1ex2.js — « Écrire sous forme de fraction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : dénominateurs possibles, plus petit et plus grand numérateur ;
  // 'petite' : fraction inférieure à 1 ; 'grande' : supérieure à 1.
  const SITUATIONS = [
    [[2, 3, 4], 1, 3, 'petite'], [[5, 6, 7, 8, 9], 1, 1], [[10, 100, 1000, 10000, 1000000], 1, 1], [[11, 12, 13, 14, 15, 16], 3, 15, 'petite'],
    [[5, 6, 7, 8, 9], 10, 15, 'grande'], [[10, 100, 1000], 3, 25], [[2, 3, 4], 5, 16, 'grande'], [[13, 14, 19, 22, 29], 9, 30],
    [[16, 17, 18, 19, 20], 7, 15, 'petite'], [[7, 8, 11, 13, 40], 6, 32]
  ];
  // « quinzièmes », « tiers », « dix-millièmes »…
  function nommer(den, pluriel) {
    if (den === 2) return pluriel ? 'demis' : 'demi';
    if (den === 3) return 'tiers';
    const base = den === 4 ? 'quart' : den === 1000000 ? 'millionième'
      : MEP.enLettres(den).replace(/ /g, '-').replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv').replace(/e$/, '') + 'ième';
    return base + (pluriel ? 's' : '');
  }

  const exo = {
    id: '6N4s1ex2',
    titre: 'Écrire sous forme de fraction',
    essais: 1,
    modules: ['choix', 'nombres'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    nommer: nommer,
    tirer: function (numero, alea) {
      const s = SITUATIONS[numero - 1], den = alea.un(s[0]);
      let min = s[1], max = s[2];
      if (s[3] === 'petite') max = Math.min(max, den - 1);
      if (s[3] === 'grande') min = Math.max(min, den + 1);
      let num;
      do num = alea.entier(min, max); while (num === den);
      return { num: num, den: den, ordre: alea.melange(['fraction', 'inverse', 'produit']) };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : q.ordre['abc'.indexOf(reponse)] === 'fraction' ? 'juste' : 'faux'; },
    solution: function (q) { return 'abc'[q.ordre.indexOf('fraction')]; },
    explication: function (q) {
      return ['« ' + MEP.enLettres(q.num) + ' » est le numérateur, en haut ; « ' + nommer(q.den, q.num > 1) + ' » donne le dénominateur, en bas : ', MEP.fraction(MEP.nb(q.num).texte(), MEP.nb(q.den).texte())];
    },
    consigne: function (q) { return 'Le nombre « ' + MEP.enLettres(q.num) + ' ' + nommer(q.den, q.num > 1) + ' » s’écrit :'; },
    saisie: {
      type: 'choix',
      choix: function (q) {
        const n = MEP.nb(q.num).texte(), d = MEP.nb(q.den).texte(), vues = { fraction: MEP.fraction(n, d), inverse: MEP.fraction(d, n), produit: MEP.nb(q.num).fois(q.den).texte() };
        return q.ordre.map(function (o, i) { return ['abc'[i], vues[o]]; });
      }
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['« Deux cinquièmes » s’écrit ', MEP.fraction('2', '5'), '.']),
        h('ul', {}, ['Le numérateur, en haut, dit combien on prend de parts : deux.', 'Le dénominateur, en bas, dit en combien de parts égales l’unité est partagée : cinq, donc des cinquièmes.',
          'Trois noms sont à connaître : demi (2), tiers (3) et quart (4).'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
