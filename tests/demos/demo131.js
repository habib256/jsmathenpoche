/*
 * tests/demos/demo131.js — inéquation pas à pas, puis solutions sur l’axe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo131',
    titre: 'Résoudre une inéquation',
    questions: 4,
    modules: ['equations'],
    tirer: function (numero, alea) {
      const s = alea.un(['<', '>', '≤', '≥']), a = alea.entier(2, 9) * (numero % 2 ? 1 : -1), b = alea.entier(1, 9) * alea.signe(), c = alea.entier(-20, 20);
      return { e: MEP.developper(M(a) + 'x+(' + M(b) + ')') + ' ' + s + ' ' + M(c) };
    },
    temps: function () {
      return [
        { essais: 2, consigne: 'Résous cette inéquation. Attention au sens de l’inégalité !', saisie: { type: 'equations:pas', equation: function (q) { return q.e; }, controle: true },
          remarques: { vide: 'Il faut écrire au moins une ligne !', ecriture: 'Une ligne est mal écrite !', inacheve: 'C’est juste, continue !' }, messages: { faux: 'Faux !', non_equivalente: 'Faux !', sens: 'Regarde bien le sens de l’inégalité !' },
          verifier: function (q, r) { return MEP.verifierPas(r, q.e).code; }, fautes: function (q, r) { return MEP.fautesPas(r, q.e); },
          solution: function (q) { return { pas: MEP.solutionPas(q.e) }; }, explication: function () { return 'Diviser par un nombre négatif change le sens de l’inégalité.'; } },
        { essais: 2, consigne: 'Représente les solutions sur l’axe.', saisie: { type: 'equations:axe', bornes: function (q) { return [MEP.resoudre(q.e).valeur]; } },
          remarques: { vide: 'Il faut tourner le crochet et colorier une partie de l’axe !', incomplet: 'Il manque le crochet ou la partie à colorier !' }, messages: { faux: 'Faux !', cote: 'Ce n’est pas la bonne partie de l’axe !', crochets: 'Le crochet est dans le mauvais sens !' },
          verifier: function (q, r) { return MEP.comparerIntervalles(r.axe, MEP.resoudre(q.e).intervalle); },
          solution: function (q) { return { axe: MEP.resoudre(q.e).intervalle }; }, explication: function (q) { return 'Les solutions : x ' + MEP.resoudre(q.e).signe + ' ' + MEP.resoudre(q.e).valeur + '.'; } }];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'On divise par un nombre négatif : le sens change. Exemple :'), MEP.expliquerPas('−2x+1 < 7'), MEP.axe(']-3;+∞[')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
