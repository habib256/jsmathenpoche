/*
 * 5N6s1ex3.js — « Fréquence »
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
  const FAMILLES = { 20: [2, 4, 5, 10], 24: [3, 6, 12], 25: [5, 10], 28: [7, 14], 30: [3, 6, 9] };
  const famille = function (alea) { // les familles de 3 ou 4 enfants sont moins nombreuses
    return MEP.fractions.jusqua(function () { const t = alea.un([20, 24, 25, 28, 30]); return { t: t, v: alea.un(FAMILLES[t]), c: alea.entier(2, 4) }; }, function (q) { return q.c === 2 || q.v < (q.c === 3 ? 8 : 5); });
  };
  const NOTES = ['inférieure à 5', 'comprise entre 5 et 9', 'comprise entre 10 et 15', 'supérieure à 15'];
  const CLASSES = { 20: [1, 2, 4, 5, 10, 15], 24: [3, 6, 12, 18], 25: [1, 5, 10, 15, 20], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18, 21, 24] };
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.frequence({ genre: 'fraction', tirer: function (alea) { return { t: 50 * alea.entier(8, 16), v: 50 * alea.entier(1, 4) }; },
        phrase: function (q) { return ['Pendant une semaine, un médecin de campagne a noté le nombre de kilomètres qu’il a parcourus. Il a effectué ' + S.T(q.t) + ' km, dont ' + q.v + ' km le vendredi.', 'Donne la fréquence correspondant aux kilomètres parcourus le vendredi.']; } }),
      S.frequence({ genre: 'decimal', tirer: famille,
        phrase: function (q) { return ['On a étudié le nombre de frères et sœurs des ' + q.t + ' élèves d’une classe de cinquième. ' + q.v + ' élèves vivent dans une famille de ' + q.c + ' enfants.', 'Calcule la fréquence correspondant à cette catégorie d’élèves.']; }, note: 'La fréquence attendue est un nombre décimal.' }),
      S.frequence({ genre: 'fraction', tirer: function (alea) { return MEP.fractions.jusqua(function () { return { t: 4 * alea.entier(2, 7), v: alea.entier(5, 20) }; }, function (q) { return 10 * q.v < 8 * q.t; }); },
        phrase: function (q) { return ['Marianne a confectionné un bouquet de ' + q.t + ' fleurs de couleurs différentes. Il y a ' + q.v + ' fleurs rouges.', 'Calcule la fréquence des fleurs rouges dans ce bouquet.']; } }),
      S.frequence({ genre: 'decimal', note: 'La fréquence attendue est un nombre décimal.',
        tirer: function (alea) { return MEP.fractions.jusqua(function () { const t = alea.un([20, 24, 25, 28, 30]); return { t: t, v: alea.un(CLASSES[t]), c: alea.entier(0, 3) }; }, function (q) { const f = 10 * q.v; return q.c === 0 ? f < 4 * q.t : q.c === 1 ? f < 5 * q.t : f > 4 * q.t; }); },
        phrase: function (q) { return ['Le professeur de mathématiques a regroupé par classes les notes entières obtenues par ses ' + q.t + ' élèves au dernier devoir. ' + q.v + ' élève' + (q.v > 1 ? 's ont' : ' a') + ' eu une note ' + NOTES[q.c] + '.', 'Calcule la fréquence correspondant à cette catégorie d’élèves.']; } }),
      S.frequence({ genre: 'fraction', tirer: function (alea) { return { t: 30, v: 3 * alea.entier(2, 8) }; },
        phrase: function (q) { return ['Chaque matin, à 7 h, Cyprien a relevé la température extérieure pendant les 30 jours du mois de novembre. Il a relevé ' + q.v + ' températures négatives.', 'Calcule la fréquence correspondant aux températures négatives.']; } })
    ].concat(S.listes('fraction'));
  };

  const exo = {
    id: '5N6s1ex3',
    titre: 'Fréquence',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return [1, 3, 6, 8].indexOf(q.rang) >= 0 ? ['calculatrice'] : []; }, // questions à réponse décimale (2, 4, 7 et 9), comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', zero: 'Le dénominateur d’une fraction ne peut pas être 0 !' },
    messages: { faux: 'Faux !', e1: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('La fréquence d’une catégorie est son effectif divisé par l’effectif total.'),
        p('Exemple : dans un refuge, il y a 9 chats et 15 chiens. L’effectif total est 9 + 15 = 24.'), MEP.tableauDonnees([['', 'Chats', 'Chiens', 'Total'], ['Effectif', '9', '15', '24'], ['Fréquence', '0,375', '0,625', '1']]),
        liste(['Fréquence des chats : 9 ÷ 24 = 0,375.', ['On peut aussi l’écrire en fraction : ', MEP.fractions.fr(9, 24), '.'], 'Le total des fréquences est 1.', 'Pour arrondir à 0,001 près, on garde trois chiffres après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
