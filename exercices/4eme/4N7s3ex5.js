/*
 * 4N7s3ex5.js — « Classes d’intervalles (découverte) »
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
    const TELE = [0, 20, 40, 60, 80, 100], DEVOIRS = [0, 10, 30, 40, 60, 90], serie = function (nom) { return function (alea, partie) { return { n: partie.serie[nom] }; }; };
    const tele = function (o) { return V.parClasses(Object.assign({ bornes: TELE, noms: V.classes(TELE, 'T'), legende: 'Temps T (min)', titreTotaux: 'Durée totalisée (min)', tirer: serie('tele') }, o)); };
    const devoirs = function (o) { return V.parClasses(Object.assign({ bornes: DEVOIRS, noms: V.classes(DEVOIRS, 'T'), legende: 'Temps T (min)', titreTotaux: 'Durée totalisée (min)', tirer: serie('devoirs') }, o)); };
    const total = function (q) { return V.total(q.n.map(function (n, i) { return [V.centres(TELE)[i], n]; })); };
    return [
      tele({ centres: 'demande', avant: function (q) { return ['Le tableau donne la répartition des ' + S.somme(q.n) + ' élèves de quatrième d’un collège suivant le temps passé un soir devant la télévision. Les effectifs sont regroupés en classes : des intervalles de temps d’amplitude 20 minutes.', 'On rappelle que le centre d’une classe est la moyenne des deux valeurs qui la délimitent. Complète le tableau.']; } }),
      tele({ centres: 'donne', totaux: 'demande', premier: true, total: 'Temps total',
        avant: function (q) { const n = q.n[0], un = n === 1; return ['On ne sait pas exactement combien de temps ' + (un ? 'a passé le premier élève' : 'ont passé les ' + n + ' premiers élèves') + ' devant la télévision. En utilisant le centre de la classe, on peut supposer que cela fait au total ' + n + ' × 10 min = ' + 10 * n + ' min. Complète de même le tableau.']; },
        apres: function (q) { return ['Donc, en multipliant chaque effectif par le centre de la classe correspondante, on peut supposer que le temps total passé devant la télévision par ces ' + S.somme(q.n) + ' élèves est de {s} min.']; } }),
      tele({ centres: 'donne', totaux: 'donne', moyenne: 'Temps moyen', avant: function (q) { return ['Il y a ' + S.somme(q.n) + ' élèves de quatrième en tout et ils ont passé ensemble environ ' + T(total(q)) + ' min devant la télévision.']; }, apres: function () { return ['On obtient comme temps moyen passé devant la télévision : {m} min.']; },
        fin: function () { return ['C’est un résultat approximatif : pour connaître le temps moyen exact, il aurait fallu connaître le temps exact passé par chaque élève.']; } }),
      devoirs({ centres: 'demande', avant: function (q) { return ['On a posé aux ' + S.somme(q.n) + ' élèves de quatrième de ce collège la question suivante : « Combien de temps consacrez-vous aux devoirs chaque soir de la semaine ? » Les résultats sont précisés dans le tableau.', 'Calcule le centre de chaque classe. Attention : les classes n’ont pas toutes la même amplitude.']; } }),
      devoirs({ centres: 'donne', totaux: 'demande', moyenne: 'Temps moyen', rang: 0, approche: true, avant: function () { return ['Calcule les durées totalisées par chaque groupe d’élèves à faire les devoirs, puis le temps moyen.']; }, apres: function () { return ['Temps moyen consacré aux devoirs : {m} min. Arrondis, si nécessaire, à l’unité.']; } })
    ];
  };

  const exo = {
    id: '4N7s3ex5',
    titre: 'Classes d’intervalles (découverte)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Effectifs des cinq classes : tele (moyenne exacte au dixième) et devoirs (moyenne à arrondir à l'unité), pour le même nombre d'élèves
    preparer: function (alea) {
      const V = MEP.series4N7, S = MEP.stats, t = 5 * alea.entier(15, 22);
      const tirer = function (parts, centres, condition) { return MEP.fractions.jusqua(function () { return V.repartir(alea, t, parts); }, function (n) { return 10 * n[4] < 3 * t && condition(V.total(n.map(function (x, i) { return [centres[i], x]; }))); }); };
      return {
        tele: tirer([[5, 10], [15, 25], [30, 45], [15, 25]], [10, 30, 50, 70, 90], function (s) { return 10 * s % t === 0; }),
        devoirs: tirer([[5, 10], [10, 20], [40, 55], [10, 20]], [5, 20, 35, 50, 75], function (s) { return S.net(s, t, 0); })
      };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Quand une série est regroupée en classes, on ne connaît pas les valeurs exactes. On remplace alors chaque valeur par le centre de sa classe.'), p('Exemple : les masses des 20 colis d’une camionnette.'), V.tab([['Masse m (kg)', '0 ≤ m < 4', '4 ≤ m < 10', '10 ≤ m < 20'], ['Effectif', '10', '6', '4'], ['Centre de la classe', '2', '7', '15'], ['Masse totalisée (kg)', '20', '42', '60']]),
        V.liste(['Centre de la classe 4 ≤ m < 10 : (4 + 10) ÷ 2 = 7.', 'Masse totalisée par les 6 colis de cette classe : 6 × 7 = 42 kg.', 'Masse totale : 20 + 42 + 60 = 122 kg.', 'Masse moyenne : 122 ÷ 20 = 6,1 kg environ. On divise par le nombre de colis, pas par le nombre de classes.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
