/*
 * 6G0s2ex4.js — « La calculatrice »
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
    id: '6G0s2ex4',
    titre: 'La calculatrice',
    questions: 3,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G0logiciel'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', ouverte: 'C’est le bon résultat. Ferme la calculatrice, puis valide.' },
    messages: { faux: 'Résultat faux !' },
    // a en centièmes à partir de la question 2.
    tirer: function (numero, alea) { return numero === 1 ? { a: 100 * alea.entier(101, 999), b: alea.entier(101, 999), signe: '+' } : { a: alea.entier(100, 999), b: alea.entier(11, 100), signe: '×', fermer: numero === 3 }; },
    resultat: function (q) { const a = MEP.decimal(q.a, 2); return q.signe === '+' ? a.plus(q.b) : a.fois(q.b); },
    calcul: function (q) { return MEP.decimal(q.a, 2).texte() + ' ' + q.signe + ' ' + q.b; },
    verifier: function (q, r) {
      const code = MEP.decimaux.verifier(r.resultat, exo.resultat(q));
      return code === 'juste' && q.fermer && r.ouverte ? 'ouverte' : code;
    },
    solution: function (q) { return { resultat: MEP.saisi(exo.resultat(q)) }; },
    explication: function (q) { return 'La calculatrice affiche : ' + exo.calcul(q) + ' = ' + exo.resultat(q).texte() + '.'; },
    exemples: function (q) {
      const r = exo.solution(q).resultat;
      return MEP.decimaux.malEcrits(exo.resultat(q)).map(function (e) { return [{ resultat: e[0] }, e[1]]; }).concat(q.fermer ? [[{ resultat: r, ouverte: true }, 'ouverte'], [{ resultat: r, ouverte: false }, 'juste']] : [[{ resultat: r, ouverte: true }, 'juste']]);
    },
    consigne: function (q, champ) {
      return MEP.logiciel.paragraphes([q.fermer ? 'Ouvre la calculatrice et fais le calcul. Écris le résultat, puis ferme la calculatrice avant de valider.' : q.signe === '+' ? 'Touche le bouton « Calculatrice » pour l’ouvrir. Fais le calcul, puis écris le résultat dans la zone de saisie.' : 'Utilise la calculatrice pour faire ce calcul, puis écris le résultat.',
        [exo.calcul(q) + ' = ', champ('resultat')]]);
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, champs: { resultat: { etiquette: 'Résultat' } } },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      zone.hidden = true;
      return { lire: function (r) { return { resultat: r.resultat, ouverte: !!document.querySelector('.outil:not([hidden])') }; } };
    },
    aide: function (zone) {
      MEP.logiciel.puces(zone, ['Touche « Calculatrice » pour l’ouvrir. Tape le calcul, puis touche « = » : le résultat s’affiche.', 'Pour écrire un nombre décimal, utilise la touche « , ».', '« C » efface tout le calcul. « ⌫ » efface le dernier signe.',
        'La calculatrice n’écrit pas la réponse à ta place : recopie le résultat dans la zone de saisie.', 'Pour la fermer, touche « Fermer », ou de nouveau le bouton « Calculatrice ».', 'Exemple : pour 2,5 × 12, tape 2 , 5 × 1 2 = et lis 30.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
