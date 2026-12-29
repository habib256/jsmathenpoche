/*
 * 5N6s1ex5.js — « Fréquence en pourcentage »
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
  const TEMPS = ['moins de 5 minutes', 'entre 5 et 10 minutes', 'entre 10 et 15 minutes', 'plus de 15 minutes'];
  const DUREES = { 20: [2, 4, 5, 10, 15], 24: [6, 12, 18], 25: [5, 10, 15, 20], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18, 21, 24] };
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.frequence({ genre: 'pourcent', rang: 0, tirer: function (alea) { return MEP.fractions.jusqua(function () { const t = 50 * alea.entier(8, 14); return { t: t, v: alea.entier(10, 25) * t / 100 }; }, function (q) { return q.v % 1 === 0; }); },
        phrase: function (q) { return ['Pendant une semaine, un commercial a noté le nombre de kilomètres qu’il a parcourus. Il a effectué ' + S.T(q.t) + ' km, dont ' + q.v + ' km le vendredi.', 'Donne, en pourcentage, la fréquence correspondant aux kilomètres parcourus le vendredi.']; } }),
      S.frequence({ genre: 'pourcent', rang: 1, tirer: famille,
        phrase: function (q) { return ['On a étudié le nombre de frères et sœurs des ' + q.t + ' élèves d’une classe de cinquième. ' + q.v + ' élèves vivent dans une famille de ' + q.c + ' enfants.', 'Calcule la fréquence, en pourcentage, correspondant à cette catégorie d’élèves.']; } }),
      S.frequence({ genre: 'pourcent', rang: 0, tirer: function (alea) { return MEP.fractions.jusqua(function () { return { t: 4 * alea.entier(2, 7), v: alea.entier(5, 20) }; }, function (q) { return 10 * q.v < 8 * q.t && 100 * q.v % q.t === 0; }); },
        phrase: function (q) { return ['Stéphanie a confectionné un collier composé de ' + q.t + ' perles de diverses couleurs. Il y a ' + q.v + ' perles rouges.', 'Calcule la fréquence, en pourcentage, des perles rouges dans ce collier.']; } }),
      S.frequence({ genre: 'pourcent', rang: 0, tirer: function (alea) { // peu d'élèves pour les durées courtes, davantage pour les longues
          return MEP.fractions.jusqua(function () { const t = alea.un([20, 24, 25, 28, 30]); return { t: t, v: alea.un(DUREES[t]), c: alea.entier(0, 3) }; }, function (q) { const f = 10 * q.v; return q.c === 0 ? f < 4 * q.t : q.c === 1 ? f < 5 * q.t : f > 4 * q.t; });
        },
        phrase: function (q) { return ['Un professeur de mathématiques a noté la durée consacrée à un exercice par les ' + q.t + ' élèves d’une classe. ' + q.v + ' élèves y ont passé ' + TEMPS[q.c] + '.', 'Calcule la fréquence, en pourcentage, correspondant à cette catégorie d’élèves.']; } }),
      S.frequence({ genre: 'pourcent', rang: 1, approche: true, note: 'Arrondis à 0,1 près.', tirer: function (alea) { return { t: 31, v: alea.entier(3, 11) }; },
        phrase: function (q) { return ['Chaque matin, à 7 h, Cyprien a relevé la température extérieure pendant les 31 jours du mois de janvier. Il a relevé ' + q.v + ' températures négatives.', 'Calcule la fréquence, en pourcentage, correspondant aux températures négatives.']; } })
    ].concat(S.listes('pourcent'));
  };

  const exo = {
    id: '5N6s1ex5',
    titre: 'Fréquence en pourcentage',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as arrondi à l’unité !', dixieme: 'Tu as arrondi à 0,1 près !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('La fréquence d’une catégorie est son effectif divisé par l’effectif total. Pour l’obtenir en pourcentage, on multiplie par 100.'),
        p('Exemple : dans un refuge, il y a 9 chats et 15 chiens. L’effectif total est 9 + 15 = 24.'), MEP.tableauDonnees([['', 'Chats', 'Chiens', 'Total'], ['Effectif', '9', '15', '24'], ['Fréquence en %', '37,5', '62,5', '100']]),
        liste(['Fréquence des chats : 9 × 100 ÷ 24 = 37,5.', 'Le total des fréquences est 100 %.', 'Pour arrondir à 0,1 près, on garde un chiffre après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
