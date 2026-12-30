/*
 * 5N6s3ex4.js — « Diagramme (semi-)circulaire »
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
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.angles({ regler: true, angle: 360, tableau: 'lu', ligne: 'Effectif', noms: ['Demi-pensionnaires', 'Externes', 'Internes'], phrase: 'Le tableau représente la répartition des élèves d’un collège suivant leur régime.', tirer: function (alea) { return S.repartir(alea, 360, 250, 850, [30, 60], 85); } }),
      S.angles({ regler: true, angle: 180, tableau: 'lu', ligne: 'Dépenses (€)', noms: ['Transport', 'Hébergement', 'Visites'], phrase: 'Le tableau donne la répartition des dépenses d’un touriste lors d’un voyage.', tirer: function (alea) { return S.repartir(alea, 180, 1000, 1600, [40, 60], 75); } }),
      S.angles({ regler: true, angle: 360, tableau: 'complet', ligne: 'Visiteurs', noms: ['Site A', 'Site B', 'Site C'], phrase: 'Le tableau indique le nombre de visiteurs, pendant une journée, dans trois grands sites touristiques.', tirer: function (alea) { return S.repartir(alea, 360, 2000, 6000, [40, 60], 75); } }),
      S.angles({ regler: true, angle: 180, tableau: 'complet', ligne: 'Effectif', legende: 'Salaire S (€)', noms: ['S < 1200', '1200 ≤ S < 1600', '1600 ≤ S < 2000', '2000 ≤ S'], phrase: 'Le tableau indique les salaires mensuels des employés d’une entreprise.', tirer: function (alea) { return S.repartir(alea, 180, 300, 700, [20, 30], 85, [30, 40]); } }),
      S.angles({ regler: true, angle: 360, tableau: 'complet', ligne: 'Pourcentage', noms: ['Littérature', 'Scientifique', 'Vie pratique', 'Autre'], phrase: 'Le tableau indique, en pourcentage, les types de livres d’une bibliothèque municipale.', tirer: S.cent })
    ];
  };

  const exo = {
    id: '5N6s3ex4',
    titre: 'Diagramme (semi-)circulaire',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 1 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Tu n’as pas encore répondu !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', regler: 'Règle aussi les parts du diagramme !' },
    messages: { faux: 'Le diagramme est faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', diagramme: 'Le tableau est bien rempli, mais le diagramme est faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Dans un diagramme circulaire, l’angle de chaque secteur est proportionnel au nombre qu’il représente. Le total correspond à un tour complet, 360°. Dans un diagramme semi-circulaire, il correspond à un demi-tour, 180°.'),
        p('Exemple : sur 40 livres prêtés, 10 sont des romans et 30 sont des bandes dessinées.'), MEP.tableauDonnees([['', 'Romans', 'BD', 'Total'], ['Livres', '10', '30', '40'], ['Angle (°)', '90', '270', '360']]),
        liste(['Romans : 10 × 360 ÷ 40 = 90, donc 90°.', 'Bandes dessinées : 30 × 360 ÷ 40 = 270, donc 270°.', 'Vérification : 90 + 270 = 360.', 'Sur ton diagramme, l’angle de chaque part est écrit dans la légende : fais glisser les ronds numérotés, ou touche − et + pour changer d’un degré.']));
      MEP.dessinerSecteurs(zone, { parts: [['r', 'Romans', 90], ['b', 'BD', 270]], total: 360, unite: '°', valeurs: true });
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
