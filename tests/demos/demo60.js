/*
 * tests/demos/demo60.js — calculatrice scientifique complète (cos, sin, tan et réciproques)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo60',
    titre: 'Calculatrice scientifique',
    essais: 2,
    modules: ['nombres-reels'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { faux: 'Faux ! As-tu bien arrondi au dixième ?' },
    tirer: function (numero, alea) { return { f: alea.un(['cos', 'sin', 'tan']), k: alea.entier(2, 60), a: alea.entier(5, 80), n: alea.entier(1, 9), inverse: numero % 2 === 0 }; },
    calcul: function (q) { return q.inverse ? q.f + '⁻¹(' + q.n + '÷10)' : q.k + '×' + q.f + '(' + q.a + ')'; },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r);
      return lu.code === 'vide' ? 'vide' : !lu.valeur ? 'ecriture' : lu.valeur.egale(MEP.arrondiReel(exo.calcul(q), 1)) ? 'juste' : 'faux';
    },
    solution: function (q) { return MEP.saisi(MEP.arrondiReel(exo.calcul(q), 1)); },
    explication: function (q) { return ['Tu tapes ', MEP.formule(exo.calcul(q)), ' : la calculatrice donne ', MEP.formule(MEP.calculerScientifique(exo.calcul(q)).texte), '. Au dixième, c’est ' + exo.solution(q) + '.']; },
    consigne: function (q) { return ['Calcule avec la calculatrice et donne l’arrondi au dixième : ', MEP.formule(exo.calcul(q) + ' ≈ ')]; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', ' '), max: 8 },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('7×cos(20)'), ' donne 6,578… Le chiffre des centièmes est 7 : l’arrondi au dixième est 6,6.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
