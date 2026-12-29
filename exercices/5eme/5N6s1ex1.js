/*
 * 5N6s1ex1.js — « Effectif »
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
  const tableau = function (o) {
    return {
      tirer: function (alea) { const n = MEP.fractions.jusqua(function () { return o.tirer(alea); }, o.bon); return { n: n, c: alea.entier(0, n.length - 1) }; },
      texte: function (q) { return [o.phrase(MEP.stats.somme(q.n)), o.demande(q.c), 'Réponse : {reponse}' + o.unite]; },
      reponses: function (q) { return { reponse: [q.n[q.c]] }; },
      dire: function (q) { return ['L’effectif est un nombre de personnes. On lit le nombre écrit ' + (o.liste ? 'devant « ' : 'à côté de « ') + o.noms[q.c] + ' » : ' + T(q.n[q.c]) + '.', 'L’effectif demandé est ' + T(q.n[q.c]) + '.']; },
      figure: function (q, zone) { zone.append(o.liste ? MEP.problemes6N5.liste(q.n.map(function (v, i) { return T(v) + ' ' + o.noms[i]; })) : MEP.tableauDonnees([[o.legende].concat(o.noms), [o.titre].concat(q.n)], { debout: true })); return null; }
    };
  };
  const NON = 'n’ont jamais été absents';

  const PROBLEMES = [
    tableau({ liste: true, noms: ['internes', 'demi-pensionnaires', 'externes'], unite: ' élèves', bon: function () { return true; },
      tirer: function (alea) { const c = alea.entier(10, 20), a = alea.entier(8, 14) * c, b = alea.entier(40, 60) * c; return [a, b, 100 * c - a - b]; },
      phrase: function (t) { return 'Lors d’une enquête, on a demandé leur régime aux ' + T(t) + ' élèves d’un lycée. Voici les résultats.'; },
      demande: function (c) { return 'Dans cette population, quel est l’effectif des élèves ' + ['internes', 'demi-pensionnaires', 'externes'][c] + ' ?'; } }),
    tableau({ legende: 'Sport', titre: 'Licenciés', noms: ['Basket', 'Football', 'Handball', 'Rugby', 'Volley-ball'], unite: ' licenciés', bon: function (l) { return MEP.stats.distincts(l); },
      tirer: function (alea) { return [[10, 20], [30, 50], [15, 25], [25, 35], [15, 25]].map(function (b) { return alea.entier(b[0], b[1]); }); },
      phrase: function () { return 'Dans un club réunissant cinq sports collectifs, le tableau indique la répartition des licenciés suivant le sport pratiqué.'; },
      demande: function (c) { return 'Dans cette population, quel est l’effectif des licenciés pratiquant le ' + ['basket', 'football', 'handball', 'rugby', 'volley-ball'][c] + ' ?'; } }),
    tableau({ legende: 'Âge', titre: 'Nombre', noms: ['Moins de 21 ans', 'De 21 à 30 ans', 'De 31 à 40 ans', 'De 41 à 50 ans', 'Plus de 50 ans'], unite: ' employés', bon: function (l) { return MEP.stats.distincts(l); },
      tirer: function (alea) { return [[5, 10], [30, 60], [20, 50], [15, 25], [10, 20]].map(function (b) { return 5 * alea.entier(b[0], b[1]); }); },
      phrase: function () { return 'Le tableau donne la répartition des employés d’une entreprise en fonction de leur âge.'; },
      demande: function (c) { return 'Dans cette population, quel est l’effectif des employés qui ont ' + ['moins de 21 ans', 'entre 21 et 30 ans', 'entre 31 et 40 ans', 'entre 41 et 50 ans', 'plus de 50 ans'][c] + ' ?'; } }),
    tableau({ legende: 'Nombre de jours', titre: 'Effectif', noms: ['0', '1', '2', '3', '4', '5', '6'], unite: ' élèves', bon: function (l) { return MEP.stats.somme(l) < 30; },
      tirer: function (alea) { return [0, 1, 2, 5, 6, 3, 2].map(function (b) { return b + alea.entier(0, 2); }); },
      phrase: function () { return 'Une épidémie de grippe a touché une classe. Le tableau donne le nombre de journées d’absence des élèves.'; },
      demande: function (c) { return 'Combien d’élèves ' + (c ? 'ont été absents ' + c + ' jour' + (c > 1 ? 's' : '') : NON) + ' ?'; } }),
    tableau({ legende: 'Famille', titre: 'Effectif', noms: ['Enfant unique', 'Famille de 2 enfants', 'Famille de 3 enfants', 'Famille de 4 enfants', 'Famille de 5 enfants'], unite: ' élèves', bon: function (l) { return MEP.stats.somme(l) < 30; },
      tirer: function (alea) { return [[4, 7], [8, 13], [5, 9], [3, 5], [2, 3]].map(function (b) { return alea.entier(b[0], b[1]); }); },
      phrase: function (t) { return 'On a étudié le nombre d’enfants dans la famille de chacun des ' + t + ' élèves d’une classe de cinquième, puis on a regroupé les résultats dans le tableau.'; },
      demande: function (c) { return 'Dans cette classe de cinquième, combien d’élèves ' + (c ? 'vivent dans une famille de ' + (c + 1) + ' enfants' : 'sont fils ou fille unique') + ' ?'; } })
  ];

  const exo = {
    id: '5N6s1ex1',
    titre: 'Effectif',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Une enquête porte sur un groupe : c’est la population. L’effectif d’une catégorie est le nombre de personnes, ou d’objets, de cette catégorie.'),
        p('Exemple : on a demandé leur saison préférée aux 25 élèves d’une classe.'), MEP.tableauDonnees([['Saison', 'Printemps', 'Été', 'Automne', 'Hiver'], ['Effectif', '6', '12', '3', '4']]),
        liste(['L’effectif des élèves qui préfèrent l’automne est 3 : on lit le nombre écrit sous « Automne ».', 'L’effectif total est 25 : c’est la somme de tous les effectifs.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
