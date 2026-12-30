/*
 * 4N7s4ex3.js — « Effectifs cumulés »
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
    const somme = S.somme;
    // o : { croissant, cent: les nombres sont des pourcentages, totaux: plus petit et plus grand effectif total, parts, noms(classes), cumules(classes), legende, valeur, remplir, unique: un seul tableau, dit(q), demande(rang), unite, rangs }
    const cumuler = function (n, croissant) { return n.map(function (v, i) { return somme(croissant ? n.slice(0, i + 1) : n.slice(i)); }); };
    const pb = function (o) {
      const croissant = function (q) { return o.unique ? !!q.s : o.croissant; }, ligne = function (q) { return (o.cent ? 'Fréquences cumulées ' : 'Effectifs cumulés ') + (croissant(q) ? 'croissant' : 'décroissant') + (o.cent ? 'es (%)' : 's'); }, premier = o.cent ? 'Fréquence (%)' : 'Effectif';
      const nom = o.remplir ? 'rep' : 'reponse', tab1 = function (q) { return V.tab([[o.legende].concat(o.noms), [premier].concat(q.n)]); };
      return {
        tirer: function (alea) { return { n: V.repartir(alea, o.cent ? 100 : alea.entier(o.totaux[0], o.totaux[1]), o.parts), c: alea.entier(1, 3), s: alea.entier(0, 1) }; },
        texte: function (q) {
          return [o.dit(somme(q.n)), o.demande(q.c, croissant(q)), 'Réponse : {' + nom + '}' + o.unite];
        },
        // Les deux tableaux côte à côte, ou l'un sous l'autre : le premier reste visible pendant que l'on remplit le second.
        figure: function (q, zone, champ) {
          const c = cumuler(q.n, croissant(q)), cases = c.map(function (v, i) { return o.remplir ? champ('c' + i) : String(v); });
          const tableau = o.unique ? V.tab([[o.legende].concat(o.noms), [premier].concat(q.n), [ligne(q)].concat(cases)]) : V.tab([[o.legende].concat(o.cumules), [ligne(q)].concat(cases)]);
          const cote = function (titre, noeud) { return MEP.html('div', { style: 'flex:1 1 300px;min-width:0' }, [V.p(titre), noeud]); };
          zone.append(o.unique ? tableau : MEP.html('div', { style: 'display:flex;flex-wrap:wrap' }, [cote('Premier tableau', tab1(q)), cote('Deuxième tableau', tableau)]));
          return null;
        },
        reponses: function (q) {
          const c = cumuler(q.n, croissant(q)), r = {};
          if (o.remplir) c.forEach(function (v, i) { r['c' + i] = [v, (o.cumules || o.noms)[i] + (o.cent ? ', fréquence cumulée' : ', effectif cumulé')]; });
          r[nom] = [c[q.c], 'Réponse à la question'];
          return r;
        },
        dire: function (q) {
          const s = croissant(q), c = cumuler(q.n, s), l = [], suite = s ? c.map(function (v, i) { return i; }) : c.map(function (v, i) { return c.length - 1 - i; });
          if (o.remplir) l.push((s ? 'On part de la première classe et on ajoute les nombres un par un : ' : 'On part de la dernière classe et on ajoute les nombres en remontant : ') + suite.map(function (i, j) { return j ? c[suite[j - 1]] + ' + ' + q.n[i] + ' = ' + c[i] : String(c[i]); }).join(' ; ') + '.');
          return l.concat('On lit la ligne « ' + (o.cumules || o.noms)[q.c] + ' » du tableau des cumuls : ' + c[q.c] + (o.cent ? ' %.' : '.') + ' C’est ' + (s ? q.n.slice(0, q.c + 1) : q.n.slice(q.c)).join(' + ') + '.');
        }
      };
    };
    const NOTES = ['0 ≤ N ≤ 5'].concat(V.classes([5, 10, 15, 20], 'N', true)), HEURES = ['H < 2', '2 ≤ H < 3', '3 ≤ H < 4', '4 ≤ H < 5'], SPORT = [[15, 35], [20, 35], [10, 20]];
    const sport = function () { return 'Le premier tableau donne la répartition des élèves d’une classe selon le nombre d’heures H d’activités sportives par semaine. Complète le deuxième tableau et réponds à la question.'; };
    return [
      pb({ croissant: true, totaux: [20, 28], parts: [[5, 15], [15, 35], [25, 45]], legende: 'Classes de notes N', noms: NOTES, cumules: ['N ≤ 5', 'N ≤ 10', 'N ≤ 15', 'N ≤ 20'], unite: ' élèves', dit: function (t) { return 'Le premier tableau donne la répartition des ' + t + ' élèves d’une classe selon les notes obtenues. Dans le deuxième tableau, on a cumulé les effectifs du premier.'; },
        demande: function (c) { return 'Combien d’élèves ont eu une note inférieure ou égale à ' + 5 * (c + 1) + ' ?'; } }),
      pb({ cent: true, parts: [[25, 45], [20, 30], [5, 15], [1, 5]], legende: 'Classes d’âges A (ans)', noms: V.classes([20, 30, 40, 50, 60, 70], 'A'), cumules: ['A ≥ 20', 'A ≥ 30', 'A ≥ 40', 'A ≥ 50', 'A ≥ 60'], unite: ' %', dit: function () { return 'Le premier tableau donne la répartition, en pourcentages, des employés d’une entreprise selon leur âge. Dans le deuxième tableau, on a cumulé les fréquences du premier.'; },
        demande: function (c) { return 'Quel est le pourcentage d’employés qui ont ' + 10 * (c + 2) + ' ans ou plus ?'; } }),
      pb({ remplir: true, croissant: true, totaux: [22, 30], parts: SPORT, legende: 'Classes d’heures H', noms: HEURES, cumules: ['H < 2', 'H < 3', 'H < 4', 'H < 5'], unite: ' élèves', dit: sport, demande: function (c) { return 'Combien d’élèves pratiquent une activité sportive moins de ' + (c + 2) + ' heures par semaine ?'; } }),
      pb({ remplir: true, totaux: [22, 30], parts: SPORT, legende: 'Classes d’heures H', noms: HEURES, cumules: ['H ≥ 0', 'H ≥ 2', 'H ≥ 3', 'H ≥ 4'], unite: ' élèves', dit: sport, demande: function (c) { return 'Combien d’élèves pratiquent une activité sportive ' + (c + 1) + ' heures ou plus par semaine ?'; } }),
      pb({ remplir: true, unique: true, cent: true, parts: [[10, 25], [15, 35], [10, 20], [5, 15]], legende: 'Distances D (km)', noms: ['D < 5', '5 ≤ D < 10', '10 ≤ D < 15', '15 ≤ D < 20', '20 ≤ D < 25'], unite: ' %', dit: function () { return 'Ce tableau donne la répartition, en pourcentages, des élèves d’un collège selon la distance qui sépare leur domicile du collège. Complète le tableau et réponds à la question.'; },
        demande: function (c, s) { return 'Quel est le pourcentage d’élèves qui habitent à ' + (s ? 'moins de ' + 5 * (c + 1) + ' km' : 5 * c + ' km ou plus') + ' de leur collège ?'; } })
    ];
  };

  const exo = {
    id: '4N7s4ex3',
    titre: 'Effectifs cumulés',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : voici les masses de 40 poissons pêchés.'), V.tab([['Masse m (g)', '0 ≤ m < 100', '100 ≤ m < 200', '200 ≤ m < 300'], ['Effectif', '11', '20', '9'], ['Effectifs cumulés croissants', '11', '31', '40'], ['Effectifs cumulés décroissants', '40', '29', '9']]),
        V.liste(['Effectifs cumulés croissants : on part de la première classe et on ajoute les effectifs. 11 ; puis 11 + 20 = 31 ; puis 31 + 9 = 40.', 'On lit ainsi que 31 poissons pèsent moins de 200 g.', 'Effectifs cumulés décroissants : on part de la dernière classe. 9 ; puis 9 + 20 = 29 ; puis 29 + 11 = 40.', 'On lit ainsi que 29 poissons pèsent 100 g ou plus.', 'On fait de même avec des fréquences en pourcentage : le dernier cumul est 100 %.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
