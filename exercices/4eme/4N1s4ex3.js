/*
 * 4N1s4ex3.js — « Sommes et produits (chronométré) »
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
    id: '4N1s4ex3',
    titre: 'Sommes et produits (chronométré)',
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    essais: 1,
    duree: 9, // secondes
    presentation: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Tu vas effectuer de tête dix additions ou multiplications, en neuf secondes au plus pour chacune.'),
        h('p', {}, 'Exemple : −7 × (+6) = −42'), h('p', {}, 'Tu peux valider avant la fin du temps. Pour revoir les règles, touche le bouton « Consignes ».'));
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return MEP.calculs4N1.series(alea, 3); },
    tirer: function (numero, alea, partie) { return MEP.calculs4N1.paire(numero, alea, partie, false); },
    verifier: function (q, r) { return MEP.calculs4N1.verifier(r, MEP.calculs4N1.valeur(q)); },
    solution: function (q) { return MEP.saisi(MEP.calculs4N1.valeur(q)); },
    explication: function (q) { return MEP.calculs4N1.expliquer(q); },
    consigne: function (q, champ) { return MEP.html('p', { 'class': 'bilan' }, [MEP.calculs4N1.ecrire(q) + ' = ', champ('reponse')]); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5 },
    exemples: function (q) { return MEP.calculs4N1.exemples(MEP.calculs4N1.valeur(q)); },
    regles: function (zone) { MEP.calculs4N1.regleSomme(zone); MEP.calculs4N1.regleProduit(zone); },
    aide: function (zone) { MEP.calculs4N1.regleSomme(zone); MEP.calculs4N1.regleProduit(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
