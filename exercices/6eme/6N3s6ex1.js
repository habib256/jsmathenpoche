/*
 * 6N3s6ex1.js — « La bonne question »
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
    id: '6N3s6ex1',
    titre: 'La bonne question',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3problemes'],
    remarques: { vide: 'Il faut choisir une question !' },
    tirer: function (numero, alea) { return { niveau: numero - 1, probleme: alea.entier(0, 4), ordre: alea.melange(['0', '1', '2']) }; },
    donnees: function (q) { return MEP.problemes.QUESTIONS[q.niveau][q.probleme]; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === '0' ? 'juste' : 'faux'; },
    solution: function () { return '0'; },
    explication: function (q) { return 'On peut calculer : ' + MEP.problemes.calcul(exo.donnees(q)[3]) + '. Pour les autres questions, il manque des renseignements.'; },
    consigne: function (q) { return MEP.problemes.paragraphes([exo.donnees(q)[0], 'Coche la question à laquelle on peut répondre avec cet énoncé.']); },
    saisie: { type: 'choix', choix: function (q) {
      const p = exo.donnees(q), textes = [p[1]].concat(p[2]);
      return q.ordre.map(function (n) { return [n, MEP.problemes.coller(textes[n])]; });
    } },
    aide: function (zone) { MEP.problemes.aideQuestion(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
