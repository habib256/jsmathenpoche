/*
 * 3N5s2ex4.js — « Représenter les solutions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s2ex4',
    titre: 'Représenter les solutions',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux', 'cote', 'crochets']); },
    tirer: function (numero, alea) {
      const i = I(), a = i.d(alea.signe() * alea.entier(4, 70), 1), s = alea.un(i.SIGNES), gauche = alea.entier(0, 1) === 0, x = i.lettre(alea), bon = gauche ? s : i.contraire(s), diag = {};
      const inferieur = function (t) { return t === '<' || t === '≤'; };
      i.SIGNES.forEach(function (t) { diag[t] = inferieur(t) !== inferieur(bon) ? 'cote' : 'crochets'; });
      return { bas: ['Sélectionne l’axe où sont coloriées les solutions de l’inéquation $' + (gauche ? x + ' ' + s + ' ' + a : a + ' ' + s + ' ' + x) + '$.'], colonnes: 2,
        choix: alea.melange(i.SIGNES).map(function (t) { return [t, { axe: i.intervalle(t, a) }]; }), bon: bon, diag: diag,
        corr: ['Les solutions sont les nombres ' + i.phrase(bon, a) + '. ' + (i.famille(bon)[0] === '<' ? '$' + a + '$ n’est pas une solution : le crochet tourne le dos à la partie coloriée.' : '$' + a + '$ est une solution : le crochet est tourné vers la partie coloriée.'), { axe: i.intervalle(bon, a) }] };
    },
    aide: function (zone) { I().aide(zone, ['On place la valeur limite sur l’axe, puis on colorie la partie des solutions : à gauche, les nombres plus petits ; à droite, les nombres plus grands.', 'Le crochet est tourné vers la partie coloriée si la valeur limite est une solution ($≤$ ou $≥$). Il lui tourne le dos si elle n’est pas une solution ($<$ ou $>$).', 'Exemple : $t > −83$', { axe: ']-83;+∞[' }, 'Exemple : $t ≤ 95$', { axe: ']-∞;95]' }]); }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
