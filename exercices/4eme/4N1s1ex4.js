/*
 * 4N1s1ex4.js — « Calculs à trous (bis) »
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
    id: '4N1s1ex4',
    titre: 'Calculs à trous (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', simplifier: 'Tu dois utiliser l’écriture simplifiée : pas de signe + au début d’un calcul ni devant un résultat positif !', incomplet: 'Il faut un signe entre les deux nombres !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { a: R.permutation(alea, 16).slice(0, 10), b: R.permutation(alea, 16).slice(0, 10) }; },
    tirer: function (numero, alea, partie) {
      const a = partie.serie.a[numero - 1], somme = alea.entier(0, 1) === 0, b = partie.serie.b[numero - 1] + (!somme && partie.serie.b[numero - 1] === a ? 1 : 0);
      return { gauche: [{ s: 'signe1', d: a }, { s: 'signe2', d: b }], droite: { s: 'signe3', d: somme ? a + b : Math.abs(a - b) }, strict: true, sol: { signe1: '', signe2: somme ? '+' : '−', signe3: !somme && a < b ? '−' : '' } };
    },
    verifier: function (q, r) { return MEP.relatifs4N1.trous.verifier(q, r); },
    solution: function (q) { return q.sol; },
    explication: function (q) { const T = MEP.relatifs4N1.trous; return 'Il y a deux solutions : ' + [q.sol].concat(T.autres(q)).map(function (r) { return T.egalite(q, r); }).join(' et ') + '.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Place les signes pour que l’égalité soit vraie. Il y a deux solutions, une seule suffit.'), h('p', {}, 'Si aucun signe n’est nécessaire, laisse la case vide.'), MEP.relatifs4N1.trous.consigne(q, champ)];
    },
    saisie: function (q) { return MEP.relatifs4N1.trous.saisie(q); },
    autresJustes: function (q) { return MEP.relatifs4N1.trous.autres(q); },
    exemples: function (q) { return MEP.relatifs4N1.trous.exemples(q); },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Compare le résultat, sans son signe, avec les deux nombres.', ['… 50 … 20 = … 70 : 70 est la somme de 50 et de 20, donc les deux nombres ont le même signe. 50 + 20 = 70 convient, et −50 − 20 = −70 aussi.',
        '… 20 … 50 = … 30 : 30 est la différence de 50 et de 20, donc les deux nombres sont de signes contraires. 20 − 50 = −30 convient, et −20 + 50 = 30 aussi.'],
      'Un nombre positif s’écrit sans signe au début du calcul et après le signe =.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
