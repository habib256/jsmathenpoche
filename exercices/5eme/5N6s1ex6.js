/*
 * 5N6s1ex6.js — « Fréquence en pourcentage (tableau) »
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
  // Trois effectifs d'un total donné, à partir de deux pourcentages ; tous différents, le dernier dépasse « mini ».
  // rang : les fréquences en pourcentage arrondies à ce rang ne tombent jamais au milieu de deux valeurs.
  const trois = function (alea, tirerTotal, un, deux, mini, rang) {
    const S = MEP.stats, part = function (b, t) { return Math.floor((2 * alea.entier(b[0], b[1]) * t + 100) / 200); };
    return MEP.fractions.jusqua(function () { const t = tirerTotal(), a = part(un, t), b = part(deux, t); return [a, b, t - a - b]; },
      function (l) { return S.distincts(l) && l[2] > mini && (rang === undefined || l.every(function (v) { return S.net(100 * v, S.somme(l), rang); })); });
  };
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.frequences({ genre: 'pourcent', rang: 0, donne: true, legende: 'Quartier', noms: ['Quartier A', 'Quartier B', 'Quartier C'], effectif: 'Habitants', frequence: 'Fréquence en %',
        phrase: 'Le tableau donne la répartition des habitants dans les trois quartiers d’une ville. Complète les fréquences en pourcentage.',
        tirer: function (alea) { const k = 5 * alea.entier(8, 14); return MEP.fractions.jusqua(function () { const a = alea.entier(5, 20), b = alea.entier(10, 25); return [a, b, 50 - a - b]; }, S.distincts).map(function (v) { return k * v; }); } }),
      S.frequences({ genre: 'pourcent', rang: 0, legende: 'Avis', noms: ['Très satisfaits', 'Satisfaits', 'Peu satisfaits', 'Pas satisfaits'], frequence: 'Fréquence en %',
        phrase: 'On a demandé aux employés d’une entreprise leur avis sur leurs conditions de travail. Complète le tableau rassemblant leurs réponses.',
        tirer: function (alea) { const k = alea.entier(6, 14); return MEP.fractions.jusqua(function () { const a = alea.entier(15, 25), b = alea.entier(10, 20), d = alea.entier(2, 5); return [a, b, 50 - a - b - d, d]; }, S.distincts).map(function (v) { return k * v; }); } }),
      S.frequences({ genre: 'pourcent', rang: 1, autre: 0, code: 'unite', legende: 'Taille T (en cm)', noms: ['T < 160', '160 ≤ T < 170', '170 ≤ T'], frequence: 'Fréquence en %', note: 'Arrondis les pourcentages à 0,1 près, si nécessaire.',
        phrase: 'Le tableau donne les tailles, regroupées en classes, des élèves d’une classe de cinquième. Complète le tableau.',
        tirer: function (alea) { return trois(alea, function () { return 25 + alea.signe() * alea.entier(1, 4); }, [10, 30], [30, 70], 0, 1); } }),
      S.frequences({ genre: 'pourcent', rang: 0, autre: 1, code: 'dixieme', legende: 'Catégorie', noms: ['Juniors', 'Minimes', 'Cadets'], frequence: 'Fréquence en %', note: 'Arrondis les pourcentages à 1 % près, si nécessaire.',
        phrase: 'Dans un club sportif, on a noté la répartition des licenciés. Complète le tableau.',
        tirer: function (alea) { return trois(alea, function () { return 100 + alea.signe() * 10 * alea.entier(1, 4); }, [20, 35], [30, 60], 15, 0); } }),
      S.frequences({ genre: 'pourcent', rang: 0, autre: 1, code: 'dixieme', legende: 'Masse m (en g)', noms: ['40 ≤ m < 60', '60 ≤ m < 80', '80 ≤ m < 100'], frequence: 'Fréquence en %', note: 'Arrondis les pourcentages à 1 % près, si nécessaire.',
        phrase: 'Un producteur a noté la répartition des fruits d’un lot en fonction de leur masse. Complète le tableau.',
        tirer: function (alea) { return trois(alea, function () { return 10 * alea.entier(41, 49); }, [15, 30], [30, 70], 20, 0); } })
    ];
  };

  const exo = {
    id: '5N6s1ex6',
    titre: 'Fréquence en pourcentage (tableau)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', unite: 'Tu as arrondi les pourcentages à 1 % près !', dixieme: 'Tu as arrondi les pourcentages à 0,1 % près !' },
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
