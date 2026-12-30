/*
 * 3N5s2ex5.js — « Représenter les solutions (bis) »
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
    id: '3N5s2ex5',
    titre: 'Représenter les solutions (bis)',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il manque le crochet ou la partie à colorier !' },
    messages: { cote: 'Faux ! Ce n’est pas la bonne partie de l’axe !', crochets: 'Faux ! Regarde bien le sens du crochet !' },
    tirer: function (numero, alea) {
      const i = I(), a = i.d(alea.signe() * alea.entier(4, 70), 1), s = alea.un(i.SIGNES), gauche = alea.entier(0, 1) === 0, x = i.lettre(alea), bon = gauche ? s : i.contraire(s);
      return { a: a, bon: bon, i: i.intervalle(bon, a), bas: ['Représente les solutions de l’inéquation $' + (gauche ? x + ' ' + s + ' ' + a : a + ' ' + s + ' ' + x) + '$ : tourne le crochet et colorie la bonne partie de l’axe.'],
        corr: ['Les solutions sont les nombres ' + i.phrase(bon, a) + '. ' + (i.famille(bon)[0] === '<' ? '$' + a + '$ n’est pas une solution : le crochet tourne le dos à la partie coloriée.' : '$' + a + '$ est une solution : le crochet est tourné vers la partie coloriée.')] };
    },
    saisie: { type: 'equations:axe', bornes: function (q) { return [q.a]; } },
    figure: function (q, zone, champ) { zone.append(champ('axe')); },
    verifier: function (q, r) { const c = MEP.comparerIntervalles(r.axe, q.i); return c === 'faux' ? 'cote' : c; }, // 'faux' : tout l'axe est colorié
    fautes: function (q, r) { return exo.verifier(q, r) === 'juste' ? [] : ['axe']; },
    solution: function (q) { return { axe: q.i }; },
    autresJustes: function () { return []; },
    exemples: function (q) {
      const i = I(), f = i.famille(q.bon), large = f[0] === '<' ? ['≤', '≥'] : ['<', '>'], autre = i.contraire(q.bon);
      return [[{ axe: i.intervalle(autre, q.a) }, 'cote'], [{ axe: i.intervalle(large[f.indexOf(q.bon)], q.a) }, 'crochets']];
    },
    aide: function (zone) { I().aide(zone, ['On place la valeur limite sur l’axe, puis on colorie la partie des solutions : à gauche, les nombres plus petits ; à droite, les nombres plus grands.', 'Le crochet est tourné vers la partie coloriée si la valeur limite est une solution ($≤$ ou $≥$). Il lui tourne le dos si elle n’est pas une solution ($<$ ou $>$).', 'Exemple : $t > −83$', { axe: ']-83;+∞[' }, 'Exemple : $t ≤ 95$', { axe: ']-∞;95]' }]); }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
