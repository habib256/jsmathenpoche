/*
 * 5N6s1ex4.js — « Fréquence (tableau) »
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
  const trois = function (alea, tirerTotal, un, deux, mini) {
    const S = MEP.stats, part = function (b, t) { return Math.floor((2 * alea.entier(b[0], b[1]) * t + 100) / 200); };
    return MEP.fractions.jusqua(function () { const t = tirerTotal(), a = part(un, t), b = part(deux, t); return [a, b, t - a - b]; },
      function (l) { return S.distincts(l) && l[2] > mini; });
  };
  const DECIMAL = 'Les fréquences attendues sont des nombres décimaux.', FRACTION = 'Écris les fréquences sous forme de fractions. Tu n’es pas obligé de les simplifier.';
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.frequences({ genre: 'decimal', rang: 3, donne: true, legende: 'Candidat', noms: ['Candidat A', 'Candidat B', 'Candidat C'], effectif: 'Nombre de voix', note: DECIMAL,
        phrase: 'Le tableau donne le nombre de voix obtenues par trois candidats dans une petite commune. Complète les fréquences.',
        tirer: function (alea) { const k = alea.entier(2, 7); return trois(alea, function () { return 250; }, [10, 50], [10, 50], 0).map(function (v) { return k * v; }); } }),
      S.frequences({ genre: 'decimal', rang: 3, legende: 'Avis', noms: ['Très satisfaits', 'Satisfaits', 'Peu satisfaits', 'Pas satisfaits'], note: DECIMAL,
        phrase: 'On a demandé aux élèves d’un collège s’ils étaient satisfaits de l’aménagement de la salle du foyer. Voici leurs réponses. Complète le tableau.',
        tirer: function (alea) { // cinquantièmes d'un total de 50 × k élèves
          const k = alea.entier(6, 14), n = MEP.fractions.jusqua(function () { const a = alea.entier(15, 25), b = alea.entier(10, 20), d = alea.entier(3, 5); return [a, b, 50 - a - b - d, d]; }, S.distincts);
          return n.map(function (v) { return k * v; });
        } }),
      S.frequences({ genre: 'decimal', rang: 3, legende: 'Taille T (en cm)', noms: ['T < 160', '160 ≤ T < 170', '170 ≤ T'], note: 'Arrondis les fréquences à 0,001 près, si nécessaire.',
        phrase: 'Le tableau donne les tailles, regroupées en classes, des élèves d’une classe de cinquième. Complète le tableau.',
        tirer: function (alea) { // la somme des fréquences arrondies est exactement 1
          return MEP.fractions.jusqua(function () { return trois(alea, function () { return 25 + alea.signe() * alea.entier(1, 4); }, [10, 30], [30, 70], 0); },
            function (l) { return l.reduce(function (s, v) { return s.plus(S.arrondi(v, S.somme(l), 3)); }, MEP.nb(0)).egale(1); });
        } }),
      S.frequences({ genre: 'fraction', legende: 'Sport', noms: ['Rugby', 'Handball', 'Football'], note: FRACTION,
        phrase: 'Un club réunit trois sports collectifs. Le tableau indique la répartition des licenciés. Complète-le.',
        tirer: function (alea) { return trois(alea, function () { return 10 * alea.entier(5, 12); }, [20, 35], [30, 60], 15); } }),
      S.frequences({ genre: 'fraction', legende: 'Calibre d (en mm)', noms: ['65 ≤ d < 70', '70 ≤ d < 75', '75 ≤ d < 80'], note: FRACTION,
        phrase: 'Un producteur a compté les pommes d’un lot, pour chacun des trois calibres rencontrés. Le calibre d’une pomme est son diamètre moyen. Complète le tableau.',
        tirer: function (alea) { return trois(alea, function () { return 10 * alea.entier(11, 19); }, [15, 30], [30, 70], 20); } })
    ];
  };

  const exo = {
    id: '5N6s1ex4',
    titre: 'Fréquence (tableau)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', zero: 'Le dénominateur d’une fraction ne peut pas être 0 !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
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
