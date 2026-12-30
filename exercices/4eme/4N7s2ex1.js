/*
 * 4N7s2ex1.js — « Calculs de fréquences »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const jusqua = MEP.fractions.jusqua;
    const FAMILLES = { 20: [2, 4, 5, 10], 24: [3, 6, 12], 25: [5, 10], 28: [7, 14], 30: [3, 6, 9] };
    const DUREES = { 20: [2, 4, 5, 10, 15], 24: [6, 12, 18], 25: [5, 10, 15, 20], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18, 21, 24] }; // 3 sur 24 : 12,5 %, écarté
    const TEMPS = ['moins de 5 minutes', 'entre 5 et 10 minutes', 'entre 10 et 15 minutes', 'plus de 15 minutes'];
    const ages = S.listes('pourcent')[2]; // liste d'âges : la même question qu'en 5e
    // Effectifs différents, tirés en pourcentages d'un total qui est un multiple de « lot »
    const effectifs = function (total, lot, bornes, reste, mini) {
      return function (alea) {
        const t = total(alea), k = lot ? t / lot : 1;
        return jusqua(function () { const n = bornes.map(function (b) { return b ? Math.round(alea.entier(b[0], b[1]) * t / (100 * k)) * k : 0; }); n[reste] = t - S.somme(n); return n; }, function (n) { return S.distincts(n) && n[reste] > (mini || 0) && n.every(function (v) { return S.net(100 * v, t, 0) && S.net(100 * v, t, 1); }); });
      };
    };
    const CENT = 'Arrondis, si nécessaire, les fréquences à 1 % près.';
    return [
      S.frequence({ genre: 'fraction', note: 'Il n’est pas obligatoire de simplifier la fraction.', tirer: function (alea) { return { t: 50 * alea.entier(8, 16), v: 50 * alea.entier(1, 4) }; },
        phrase: function (q) { return ['Un médecin de campagne a noté, pendant une semaine, le nombre de kilomètres qu’il a parcourus. Pendant cette semaine, il a effectué ' + q.t + ' km, dont ' + q.v + ' km le vendredi.', 'Donne, sous forme de fraction, la fréquence correspondant aux kilomètres parcourus le vendredi.']; } }),
      S.frequence({ tirer: function (alea) { return jusqua(function () { const t = alea.un([20, 24, 25, 28, 30]); return { t: t, v: alea.un(FAMILLES[t]), c: alea.entier(2, 4) }; }, function (q) { return q.c === 2 || q.v < (q.c === 3 ? 8 : 5); }); },
        phrase: function (q) { return ['On a étudié le nombre de frères et sœurs des ' + q.t + ' élèves d’une classe de quatrième. ' + q.v + ' élèves vivent dans une famille de ' + q.c + ' enfants.', 'Calcule la fréquence, sous forme décimale, correspondant à cette catégorie d’élèves.']; } }),
      S.frequence({ genre: 'pourcent', rang: 0, tirer: function (alea) { return jusqua(function () { const t = alea.un([20, 24, 25, 28, 30]); return { t: t, v: alea.un(DUREES[t]), c: alea.entier(0, 3) }; }, function (q) { const f = 10 * q.v; return q.c === 0 ? f < 4 * q.t : q.c === 1 ? f < 5 * q.t : f > 4 * q.t; }); },
        phrase: function (q) { return ['Un professeur de mathématiques a noté la durée consacrée à un exercice par les ' + q.t + ' élèves d’une classe. ' + q.v + ' élèves y ont passé ' + TEMPS[q.c] + '.', 'Calcule la fréquence, en pourcentage, correspondant à cette catégorie d’élèves.']; } }),
      S.frequence({ genre: 'pourcent', rang: 1, approche: true, note: 'Arrondis à 0,1 près.', tirer: function (alea) { return { t: 31, v: alea.entier(3, 11) }; },
        phrase: function (q) { return ['Chaque matin, à 7 h, Cyprien a relevé la température extérieure pendant les 31 jours du mois de janvier. Il a relevé ' + q.v + ' températures négatives.', 'Calcule la fréquence, en pourcentage, correspondant aux températures négatives.']; } }),
      ages,
      S.frequences({ donne: true, genre: 'decimal', rang: 3, legende: 'Avis', noms: ['Très satisfaits', 'Satisfaits', 'Peu satisfaits', 'Pas satisfaits'], phrase: ['On a demandé aux élèves d’un collège s’ils étaient satisfaits de l’aménagement de la salle du foyer. Voici leurs réponses.', 'Complète le tableau. Les réponses attendues sont décimales.'],
        tirer: effectifs(function (alea) { return 50 * alea.entier(6, 14); }, 50, [[30, 50], [20, 40], null, [5, 10]], 2) }),
      S.frequences({ genre: 'decimal', rang: 3, legende: 'Taille T (en cm)', noms: ['T < 160', '160 ≤ T < 170', '170 ≤ T'], note: 'Arrondis, si nécessaire, les fréquences à 0,001 près.', phrase: ['Le tableau donne les tailles, regroupées en classes, des élèves d’une classe de quatrième. Complète-le.'],
        tirer: effectifs(function (alea) { return 25 + alea.un([-4, -3, -2, -1, 1, 2, 3, 4]); }, 0, [[10, 30], [30, 70], null], 2) }),
      S.frequences({ genre: 'pourcent', legende: 'Quartier', noms: ['Quartier 1', 'Quartier 2', 'Quartier 3'], effectif: 'Habitants', frequence: 'Fréquence en %', phrase: ['Le tableau donne la répartition des habitants dans les trois quartiers d’une ville. Complète-le.'],
        tirer: effectifs(function (alea) { return 500 * alea.entier(4, 10); }, 50, [[10, 40], [20, 50], null], 2) }),
      S.frequences({ genre: 'pourcent', autre: 1, code: 'dixieme', legende: 'Catégorie', noms: ['Minimes', 'Cadets', 'Juniors'], frequence: 'Fréquence en %', note: CENT, phrase: ['Dans un club sportif, on a noté la répartition des licenciés. Complète le tableau.'],
        tirer: effectifs(function (alea) { return 100 + alea.un([-40, -30, -20, -10, 10, 20, 30, 40]); }, 0, [[20, 35], [30, 60], null], 2, 15) }),
      S.frequences({ genre: 'pourcent', autre: 1, code: 'dixieme', legende: 'Masse m (en g)', noms: ['40 ≤ m < 60', '60 ≤ m < 80', '80 ≤ m < 100'], frequence: 'Fréquence en %', note: CENT, phrase: ['Un producteur a noté la répartition d’un lot de fruits en fonction de leur masse. Complète le tableau.'],
        tirer: effectifs(function (alea) { return 10 * alea.entier(41, 49); }, 0, [[15, 30], [30, 70], null], 2, 20) })
    ];
  };

  const exo = {
    id: '4N7s2ex1',
    titre: 'Calculs de fréquences',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zero: 'Un dénominateur ne peut pas être égal à 0 !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as donné la valeur arrondie à l’unité !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('La fréquence d’une catégorie est son effectif divisé par l’effectif total.'), p('Exemple : dans un refuge, il y a 9 chats et 15 chiens. L’effectif total est 9 + 15 = 24.'),
        V.tab([['', 'Chats', 'Chiens', 'Total'], ['Effectif', '9', '15', '24'], ['Fréquence (fraction)', MEP.fractions.fr(9, 24), MEP.fractions.fr(15, 24), '1'], ['Fréquence (décimale)', '0,375', '0,625', '1'], ['Fréquence en %', '37,5', '62,5', '100']]),
        V.liste(['Sous forme décimale : 9 ÷ 24 = 0,375.', 'En pourcentage, on multiplie par 100 : 9 × 100 ÷ 24 = 37,5, donc 37,5 %.', 'Le total des fréquences est 1, ou 100 %.', 'Pour arrondir à 0,1 près, on garde un chiffre après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
