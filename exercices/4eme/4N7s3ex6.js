/*
 * 4N7s3ex6.js — « Classes d’intervalles (application) »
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
    const TELE = [0, 4, 8, 12, 16], AGES = [15, 25, 35, 45, 55, 65], VIE = [1000, 1200, 1400, 1600, 1800], ACHATS = [0, 10, 20, 30, 40, 50], PRIX = [4, 8, 12, 16, 20, 24];
    const couples = function (bornes) { return function (q) { return V.centres(bornes).map(function (c, i) { return [c, q.n[i]]; }); }; };
    // parts : pourcentages ; haut : pourcentage maximal de la dernière classe ; condition(somme, total)
    const effectifs = function (bornes, total, parts, haut, condition) {
      return function (alea) { return MEP.fractions.jusqua(function () { return { n: V.repartir(alea, total(alea), parts) }; }, function (q) { const c = couples(bornes)(q), t = V.effectif(c); return 100 * q.n[q.n.length - 1] < haut * t && condition(V.total(c), t); }); };
    };
    const rang1 = function (s, t) { return S.net(s, t, 1); };
    const histogramme = function (o) {
      return V.moyenne({ approche: true, genre: 'prix', couples: couples(o.bornes), dit: 'On utilise le centre de chaque classe', nombre: 'l’effectif total', texte: o.texte,
        tirer: function (alea) { return { n: o.n.map(function (b) { return (o.fois || 1) * alea.entier(b[0], b[1]); }) }; },
        figure: function (q, zone) { zone.append(MEP.histogramme({ classes: q.n.map(function (n, i) { return [o.bornes[i], o.bornes[i + 1], n]; }), max: o.max, pas: o.pas, graduation: o.graduation, titreX: o.titreX, titreY: 'Effectifs' })); return null; } });
    };
    return [
      V.parClasses({ bornes: TELE, noms: V.classes(TELE, 'T'), legende: 'Durée T (en h)', centres: 'demande', total: 'Durée totale', moyenne: 'Durée moyenne',
        tirer: effectifs(TELE, function (alea) { return 10 * alea.entier(45, 60); }, [[5, 15], [10, 20], [40, 60]], 40, function (s, t) { return 10 * s % t === 0; }),
        avant: function (q) { return ['Dans un collège de ' + S.somme(q.n) + ' élèves, le bureau du foyer a demandé aux élèves le temps consacré chaque semaine à regarder la télévision. Complète le tableau.']; },
        apres: function (q) { return ['Quelle est la durée totale consacrée par les ' + S.somme(q.n) + ' élèves à regarder la télévision ? Réponse : {s} h', 'Quelle est la durée moyenne hebdomadaire consacrée à regarder la télévision par élève ? Réponse : {m} h']; } }),
      V.parClasses({ bornes: AGES, noms: V.classes(AGES, 'A'), legende: 'Âge A (années)', centres: 'demande', moyenne: 'Âge moyen', approche: true,
        tirer: effectifs(AGES, function (alea) { return 25 * alea.entier(9, 16); }, [[30, 40], [20, 30], [10, 20], [5, 15]], 40, rang1),
        avant: function (q) { return ['Au cours de la diffusion d’un film dans une salle de cinéma de ' + S.somme(q.n) + ' places, toutes occupées, on a noté la répartition des spectateurs par tranches d’âge. Complète le tableau.']; }, apres: function () { return ['Quel est l’âge moyen d’un spectateur de cette salle ? Arrondis, si nécessaire, à 0,1 près. Réponse : {m} ans']; } }),
      V.moyenne({ libre: true, rang: 0, couples: couples(VIE), dit: 'On utilise le centre de chaque classe : 1 100, 1 300, 1 500 et 1 700', nombre: 'le nombre d’ampoules', tirer: effectifs(VIE, function (alea) { return 100 * alea.entier(50, 60); }, [[5, 15], [25, 35], [35, 45]], 20, function (s, t) { return s % t === 0; }),
        texte: function (q) { return ['Une usine teste des ampoules électriques, sur un échantillon de ' + T(S.somme(q.n)) + ' ampoules, en étudiant leur durée de vie en heures. Les résultats sont regroupés dans ce tableau.', V.tab([['Durée de vie d (en heures)'].concat(V.classes(VIE, 'd')), ['Nombre d’ampoules'].concat(q.n.map(T))]), 'Quelle est la durée de vie moyenne d’une ampoule ?', 'Réponse : {reponse} heures']; } }),
      histogramme({ bornes: ACHATS, n: [[8, 13], [15, 20], [10, 15], [6, 9], [3, 5]], fois: 2, max: 40, pas: 2, graduation: 10, titreX: 'Montant des achats (€)',
        texte: function (q) { return ['Au cours d’une enquête réalisée dans un magasin de proximité, on a relevé le montant des achats de ' + S.somme(q.n) + ' clients. Les résultats sont présentés par l’histogramme.', 'Quel est le montant moyen des achats effectués par les clients ? Arrondis, si nécessaire, à 0,1 € près.', 'Réponse : {reponse} €']; } }),
      histogramme({ bornes: PRIX, n: [[2, 5], [10, 14], [16, 20], [13, 16], [5, 8]], max: 20, pas: 1, graduation: 5, titreX: 'Prix (€)',
        texte: function (q) { return ['Une crèche accueille ' + S.somme(q.n) + ' enfants. Les prix versés par les familles pour une journée de crèche varient entre 4 € et 24 € selon le revenu. L’histogramme donne la répartition des prix versés par enfant.', 'Quel est le prix moyen d’une journée de crèche par enfant ? Arrondis, si nécessaire, à 0,1 € près.', 'Réponse : {reponse} €']; } })
    ];
  };

  const exo = {
    id: '4N7s3ex6',
    titre: 'Classes d’intervalles (application)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as donné la valeur arrondie à l’unité !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Quand une série est regroupée en classes, on remplace chaque valeur par le centre de sa classe.'), p('Exemple : les masses des 20 colis d’une camionnette.'), V.tab([['Masse m (kg)', '0 ≤ m < 6', '6 ≤ m < 12', '12 ≤ m < 18'], ['Effectif', '10', '7', '3'], ['Centre de la classe', '3', '9', '15']]),
        MEP.histogramme({ classes: [[0, 6, 10], [6, 12, 7], [12, 18, 3]], max: 10, pas: 1, graduation: 5, titreX: 'Masse (kg)', titreY: 'Effectifs' }),
        V.liste(['Centre de la classe 6 ≤ m < 12 : (6 + 12) ÷ 2 = 9. Sur l’histogramme, c’est le milieu de la base du rectangle.', 'Masse totale : 10 × 3 + 7 × 9 + 3 × 15 = 138 kg.', 'Effectif total : 10 + 7 + 3 = 20.', 'Masse moyenne : 138 ÷ 20 = 6,9 kg.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
