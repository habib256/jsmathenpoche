/*
 * 6G7s3ex4.js — « Conversions des unités de capacités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de chiffres, puissances de dix, écarts (en unités), puis les limites de l'original.
  // Unités de 1 (mL) à 7 (kL). On garde un tirage si i + p < haut et bas < p + i - j < sommet.
  const REGLES = [null,
    { n: 1, p: [-1, 1], double: true, d: [1], haut: 7, bas: -2, sommet: 99 }, { n: 2, p: [-1, 1], d: [1], haut: 6, bas: -2, sommet: 99 },
    { n: 2, p: [-2, 2], d: [1, 2], haut: 5, bas: -2, sommet: 3 }, { n: 2, p: [-3, 1], d: [2], haut: 6, bas: -4, sommet: 3 },
    { n: 3, p: [-2, 1], d: [1, 2], haut: 5, bas: -4, sommet: 3 }, { n: 3, p: [-3, 2], d: [2], haut: 5, bas: -4, sommet: 4 },
    { n: 3, p: [-4, 2], d: [2, 3], haut: 5, bas: -6, sommet: 4 }, { n: 4, p: [-5, 2], d: [3], haut: 5, bas: -6, sommet: 3 },
    { n: 3, p: [-5, 3], d: [3, 4], haut: 5, bas: -6, sommet: 4 }, { n: 3, p: [-5, 3], d: [4], haut: 5, bas: -6, sommet: 4 }];

  const exo = {
    id: '6G7s3ex4',
    titre: 'Conversions des unités de capacités',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const V = MEP.volumes, r = REGLES[numero];
      for (;;) {
        const i = alea.entier(1, 7), p = alea.entier(r.p[0], r.p[1]), j = i + alea.signe() * alea.un(r.d);
        if (j >= 1 && j <= 7 && i + p < r.haut && p + i - j > r.bas && p + i - j < r.sommet) return V.question(V.chiffres(r.n, alea), r.double ? 2 * p : p, V.CAPACITES[i - 1], V.CAPACITES[j - 1]);
      }
    },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-capacites'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    explication: function (q) { return MEP.volumes.explication(q); },
    aide: function (zone) {
      const h = MEP.html, un = function (t) { return [t, 1]; };
      zone.append(h('p', {}, 'Une unité de capacité vaut dix fois l’unité juste plus petite. Dans le tableau, chaque unité a une seule colonne.'),
        h('p', {}, 'Exemple : convertir 4,06 L en mL.'),
        MEP.volumes.tableau([['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'].map(un)], ['', '', '', '4', '0', '6', '0'], 3),
        h('ol', {}, ['Place le chiffre des unités, 4, dans la colonne de l’unité de départ : L.', 'Écris les autres chiffres, un par colonne, et complète avec des zéros jusqu’à la colonne de l’unité demandée.', 'La virgule se place à droite de l’unité demandée.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, ['On lit ', h('strong', {}, '4,06 L = 4 060 mL'), '. Dans l’autre sens, 4 060 mL = 4,06 L.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
