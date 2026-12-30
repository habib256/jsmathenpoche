/*
 * 4N1s4ex2.js — « Sommes et produits (bis) »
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
    id: '4N1s4ex2',
    titre: 'Sommes et produits (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { confusion: 'Attention de ne pas confondre l’addition et la multiplication !', soustrait: 'Tu soustrais les distances à zéro au lieu de les additionner !', ajoute: 'Tu additionnes les distances à zéro au lieu de les soustraire !',
      signe: function (q) { return q.op === '+' ? 'Attention, tu te trompes de signe !' : 'Attention, revois la règle des signes !'; }, faux: 'Faux !' },
    preparer: function (alea) { return MEP.calculs4N1.series(alea, 1); },
    tirer: function (numero, alea, partie) { return MEP.calculs4N1.paire(numero, alea, partie, true); },
    verifier: function (q, r) {
      const C = MEP.calculs4N1, l = C.lire(r), v = C.valeur(q);
      return l.code || (l.valeur === v ? 'juste' : l.valeur === -v ? 'signe' : C.confusion(q, Math.abs(l.valeur)) || 'faux');
    },
    solution: function (q) { return MEP.saisi(MEP.calculs4N1.valeur(q)); },
    explication: function (q) { return MEP.calculs4N1.expliquer(q); },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Calcule :'), MEP.html('p', { 'class': 'bilan' }, [MEP.calculs4N1.ecrire(q) + ' = ', champ('reponse')])]; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5 },
    exemples: function (q) {
      const C = MEP.calculs4N1, v = C.valeur(q), a = Math.abs(q.a), b = Math.abs(q.b), l = [[MEP.saisi(-v), 'signe'], ['999', 'faux'], ['−−3', 'ecriture'], ['012', 'zeros']];
      [a + b, Math.abs(a - b), a * b].forEach(function (d) { if (d !== Math.abs(v)) l.push(['−' + d, C.confusion(q, d) || 'faux']); });
      return v > 0 ? l.concat([['+' + v, 'juste']]) : l;
    },
    aide: function (zone) { MEP.calculs4N1.regleSomme(zone); MEP.calculs4N1.regleProduit(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
