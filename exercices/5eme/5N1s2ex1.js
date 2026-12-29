/*
 * 5N1s2ex1.js — « Règles de priorités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PHRASES = [ // affirmation, vraie ou non, correction
    ['Si un calcul contient des parenthèses, alors on commence par effectuer les calculs situés dans les parenthèses les plus intérieures.', true,
      'Les parenthèses les plus intérieures sont toujours prioritaires.'],
    ['Si aucune parenthèse n’indique de calcul prioritaire, alors on effectue les multiplications et les divisions avant les additions et les soustractions.', true,
      'Par exemple, 4 + 6 × 5 = 4 + 30 = 34.'],
    ['Si aucune opération n’est prioritaire, alors on peut effectuer les calculs dans l’ordre d’écriture, de gauche à droite.', true,
      'Par exemple, 25 − 5 + 14 = 20 + 14 = 34.'],
    ['Si un calcul sans parenthèses ne contient que des additions et des soustractions, alors les additions sont prioritaires.', false,
      'On calcule de gauche à droite : 20 − 5 + 3 = 15 + 3 = 18. Commencer par l’addition donnerait 20 − 8 = 12, ce qui est faux.'],
    ['Si un calcul sans parenthèses ne contient que des multiplications et des divisions, alors les multiplications sont prioritaires.', false,
      'On calcule de gauche à droite : 40 ÷ 5 × 2 = 8 × 2 = 16. Commencer par la multiplication donnerait 40 ÷ 10 = 4, ce qui est faux.']
  ];

  const exo = {
    id: '5N1s2ex1',
    titre: 'Règles de priorités',
    questions: 5,
    essais: 1,
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    tirer: function (numero, alea, partie) { return { n: partie.serie[numero - 1] }; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return PHRASES[q.n][1] ? 'vrai' : 'faux'; },
    explication: function (q) { return 'Cette affirmation est ' + (PHRASES[q.n][1] ? 'vraie' : 'fausse') + '. ' + PHRASES[q.n][2]; },
    consigne: function (q) { return [MEP.html('p', {}, 'Cette affirmation est-elle vraie ou fausse ?'), MEP.html('p', {}, MEP.html('strong', {}, PHRASES[q.n][0]))]; },
    saisie: { type: 'choix', choix: [['vrai', 'Vrai'], ['faux', 'Faux']], colonnes: 2 },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Observe dans quel ordre ces calculs sont effectués, puis compare avec l’affirmation :'), MEP.html('ul', {}, [
        '20 − (19 − (3 × 4)) = 20 − (19 − 12) = 20 − 7 = 13', '40 − 35 ÷ 7 = 40 − 5 = 35', '25 − 6 + 14 = 19 + 14 = 33', '78 ÷ 13 × 2 = 6 × 2 = 12'
      ].map(function (t) { return MEP.html('li', {}, t); })), MEP.html('p', {}, 'Une affirmation est fausse dès qu’un seul exemple la contredit.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
