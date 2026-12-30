/*
 * 5N6s1ex7.js — « Vocabulaire (synthèse) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  const SUJETS = [
    { legende: 'Taille T (en cm)', noms: ['T < 150', '150 ≤ T < 160', '160 ≤ T < 170', '170 ≤ T'], dit: 'Le tableau donne les tailles, regroupées en classes, des élèves d’un collège.', qui: 'mesurent ', bornes: [150, 160, 170], unite: ' cm' },
    { legende: 'Durée T (en min)', noms: ['T < 30', '30 ≤ T < 60', '60 ≤ T < 90', '90 ≤ T'], dit: 'Le tableau donne le temps quotidien passé devant la télévision par les élèves d’un collège.', qui: 'regardent chaque jour la télévision ', bornes: [30, 60, 90], unite: ' min' }
  ];
  const classe = function (s, i) { const b = s.bornes; return i === 0 ? 'moins de ' + b[0] + s.unite : i === 3 ? b[2] + s.unite + ' ou plus' : 'au moins ' + b[i - 1] + s.unite + ', mais moins de ' + b[i] + s.unite; };
  // Les cinq questions portent sur le même tableau ; quoi(q, s) : ce que la question a de propre.
  const question = function (o) {
    return Object.assign({
      tirer: function (alea, partie) { return partie.serie; },
      texte: function (q) { return [SUJETS[q.s].dit].concat(o.demande(q, SUJETS[q.s])); },
      figure: function (q, zone) { const s = SUJETS[q.s]; zone.append(MEP.tableauDonnees([[s.legende].concat(s.noms), ['Effectif'].concat(q.n)], { debout: true })); return null; }
    }, o);
  };
  const extreme = function (q) { return q.n.indexOf(Math[q.grand ? 'max' : 'min'].apply(null, q.n)); };
  const total = function (q) { return MEP.stats.somme(q.n); };
  const CUMULS = [[0, 1], [0, 1, 2], [2, 3]], cumul = function (s, c) { return [ 'moins de ' + s.bornes[1] + s.unite, 'moins de ' + s.bornes[2] + s.unite, s.bornes[1] + s.unite + ' ou plus'][c]; };

  const PROBLEMES = [
    question({ demande: function () { return ['Quel est l’effectif total du collège ?', 'Réponse : {reponse} élèves']; },
      reponses: function (q) { return { reponse: [total(q)] }; }, dire: function (q) { return ['L’effectif total est la somme de tous les effectifs : ' + q.n.join(' + ') + ' = ' + total(q) + '.']; } }),
    question({ demande: function (q) { return ['Quelle classe a le plus ' + (q.grand ? 'grand' : 'petit') + ' effectif ?']; }, colonnes: 2,
      choix: function (q) { return { reponse: { choix: SUJETS[q.s].noms.map(function (n, i) { return ['k' + i, n]; }), bonne: 'k' + extreme(q) } }; },
      dire: function (q) { return ['Le plus ' + (q.grand ? 'grand' : 'petit') + ' effectif est ' + q.n[extreme(q)] + '. C’est celui de la classe « ' + SUJETS[q.s].noms[extreme(q)] + ' ».']; } }),
    question({ demande: function (q, s) { return ['Calcule la fréquence, sous forme décimale, correspondant aux élèves qui ' + s.qui + classe(s, q.c[0]) + '.', 'Fréquence : {reponse}']; },
      reponses: function (q) { return { reponse: [MEP.stats.arrondi(q.n[q.c[0]], total(q), 3)] }; },
      dire: function (q) { const v = q.n[q.c[0]]; return ['L’effectif de cette classe est ' + v + ' et l’effectif total est ' + total(q) + '.', 'Fréquence : ' + v + ' ÷ ' + total(q) + MEP.stats.signe(v, total(q), 3) + '.']; } }),
    question({ demande: function (q, s) { return ['Calcule la fréquence, en pourcentage, correspondant aux élèves qui ' + s.qui + classe(s, q.c[1]) + '.', 'Fréquence : {reponse} %']; },
      reponses: function (q) { return { reponse: [MEP.stats.arrondi(100 * q.n[q.c[1]], total(q), 1)] }; },
      dire: function (q) { const v = q.n[q.c[1]]; return ['L’effectif de cette classe est ' + v + ' et l’effectif total est ' + total(q) + '.', 'Fréquence : ' + v + ' × 100 ÷ ' + total(q) + MEP.stats.signe(100 * v, total(q), 1) + ', donc ' + T(100 * v / total(q)) + ' %.']; } }),
    question({ demande: function (q, s) { return ['Calcule la fréquence, en pourcentage, correspondant aux élèves qui ' + s.qui + cumul(s, q.d) + '.', 'Fréquence : {reponse} %']; },
      reponses: function (q) { return { reponse: [MEP.stats.arrondi(100 * MEP.stats.somme(CUMULS[q.d].map(function (i) { return q.n[i]; })), total(q), 1)] }; },
      dire: function (q) {
        const l = CUMULS[q.d].map(function (i) { return q.n[i]; }), v = MEP.stats.somme(l);
        return ['Plusieurs classes conviennent. On additionne leurs effectifs : ' + l.join(' + ') + ' = ' + v + '.', 'Fréquence : ' + v + ' × 100 ÷ ' + total(q) + MEP.stats.signe(100 * v, total(q), 1) + ', donc ' + T(100 * v / total(q)) + ' %.'];
      } })
  ];

  const exo = {
    id: '5N6s1ex7',
    titre: 'Vocabulaire (synthèse)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang !== 1 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    // Effectifs en cinquantièmes du total : toutes les fréquences sont exactes. c : classes des questions 3 et 4 ; d : réunion de classes de la question 5.
    preparer: function (alea) {
      const k = alea.entier(6, 12), n = MEP.fractions.jusqua(function () { const a = alea.entier(2, 7), b = alea.entier(10, 20), c = alea.entier(15, 30); return [a, b, c, 50 - a - b - c]; }, function (l) { return l[3] > 2 && l[0] !== l[3] && l[1] < l[2] && l[2] !== l[3]; });
      return { s: alea.entier(0, 1), n: n.map(function (v) { return k * v; }), grand: alea.entier(0, 1), c: alea.parmi(2, [0, 1, 2, 3]), d: alea.entier(0, 2) };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : voici les masses des 50 melons d’un étal.'), MEP.tableauDonnees([['Masse m (en g)', 'm < 800', '800 ≤ m < 1000', '1000 ≤ m'], ['Effectif', '8', '27', '15']], { debout: true }),
        liste(['L’effectif d’une classe est le nombre de melons de cette classe. L’effectif total est la somme : 8 + 27 + 15 = 50.', 'La fréquence d’une classe est son effectif divisé par l’effectif total. Pour m < 800 : 8 ÷ 50 = 0,16.', 'En pourcentage, on multiplie par 100 : 8 × 100 ÷ 50 = 16, donc 16 %.', 'Pour « 800 g ou plus », deux classes conviennent : on additionne d’abord leurs effectifs, 27 + 15 = 42.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
