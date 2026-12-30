/*
 * 4N1s1ex1.js — « Somme (assistée) »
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
    id: '4N1s1ex1',
    titre: 'Somme (assistée)',
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: function (q) { return q.choix ? 'Il faut choisir une réponse !' : 'Il faut tout compléter !'; }, incomplet: 'Il faut tout compléter !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !' },
    // Cinq sommes ; chacune sert à deux questions : comparer les signes, puis calculer.
    preparer: function (alea) {
      const paire = function (min1, min2, s1, s2) { // de min à min + 6, deux nombres différents
        const a = alea.entier(min1, min1 + 6), b = alea.entier(min2, min2 + 6), c = b === a ? b - 1 : b;
        return [s1 * a, s2 * c, s1 * a + s2 * c];
      };
      return [paire(2, 2, 1, -1), paire(10, 10, alea.signe(), alea.signe()), paire(10, 10, -1, 1), paire(20, 10, alea.signe(), alea.signe()), paire(10, 20, alea.signe(), alea.signe())];
    },
    tirer: function (numero, alea, partie) { return MEP.relatifs4N1.assiste.tirer(numero, partie, '+'); },
    verifier: function (q, r) { return MEP.relatifs4N1.assiste.verifier(q, r); },
    solution: function (q) { return MEP.relatifs4N1.assiste.solution(q); },
    explication: function (q) { return MEP.relatifs4N1.assiste.explication(q); },
    consigne: function (q, champ) { return MEP.relatifs4N1.assiste.consigne(q, champ); },
    saisie: function (q) { return MEP.relatifs4N1.assiste.saisie(q); },
    exemples: function (q) { return MEP.relatifs4N1.assiste.exemples(q); },
    aide: function (zone) { MEP.sommesRelatifs.aideDeux(zone, ['(−40) + (−35) = −75, car 40 + 35 = 75.', '(+12) + (−50) = −38, car 50 est plus grand que 12 et 50 − 12 = 38.', '(+60) + (−45) = +15, car 60 est plus grand que 45 et 60 − 45 = 15.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
