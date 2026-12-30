/*
 * 4N6s2ex2.js — « Retrouver le taux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  // enonce(q) -> phrases ; t(q) : taux, v(q) : grandeur de départ, p(q) : part, c'est-à-dire t % de v
  const probleme = function (o) {
    return {
      tirer: o.tirer,
      texte: function (q) { return [].concat(o.enonce(q), 'Réponse : {reponse} ' + o.unite); },
      reponses: function (q) { return { reponse: [o.t(q)] }; },
      dire: function (q) { return MEP.n6.taux(o.p(q), q.v, o.grandeurs, o.phrase); }
    };
  };

  const PROBLEMES = [
    probleme({ unite: '%', grandeurs: ['Total', 'Élèves qui apprennent l’allemand'], phrase: 'Ces élèves représentent',
      tirer: function (alea) { const v = alea.un([20, 25]); return { v: v, t: v === 25 ? 4 * alea.entier(13, 20) : 5 * alea.entier(11, 16) }; }, t: function (q) { return q.t; }, p: function (q) { return q.v * q.t / 100; },
      enonce: function (q) { return ['Dans une classe de 4e de ' + q.v + ' élèves, ' + q.v * q.t / 100 + ' élèves ont choisi l’allemand comme seconde langue vivante.', 'Quel pourcentage des élèves de cette classe représentent-ils ?']; } }),
    probleme({ unite: '%', grandeurs: ['Arbustes plantés', 'Arbustes morts'], phrase: 'Les arbustes morts représentent',
      tirer: function (alea) { const t = alea.un([20, 25]); return { t: t, v: t === 20 ? 100 + 5 * alea.entier(2, 9) : 4 * alea.entier(12, 22) }; }, t: function (q) { return q.t; }, p: function (q) { return q.v * q.t / 100; },
      enonce: function (q) { return ['Simon a planté ' + q.v + ' arbustes dans son jardin, mais ' + q.v * q.t / 100 + ' sont morts.', 'Quel pourcentage des arbustes plantés représentent les arbustes morts ?']; } }),
    probleme({ unite: '%', grandeurs: ['Total', 'Timbres français'], phrase: 'Les timbres français représentent',
      tirer: function (alea) { return { v: 100 * alea.entier(5, 9) + 50, t: alea.un([60, 70]) + 2 * alea.entier(1, 4) }; }, t: function (q) { return q.t; }, p: function (q) { return q.v * q.t / 100; },
      enonce: function (q) { return ['Clémence possède ' + q.v + ' timbres dans sa collection, dont ' + q.v * q.t / 100 + ' sont français.', 'Quel pourcentage de sa collection représentent les timbres français ?']; } }),
    probleme({ unite: '%', grandeurs: ['Prix initial (€)', 'Réduction (€)'], phrase: 'La réduction représente',
      tirer: function (alea) { return { v: 10 * alea.entier(11, 14) + alea.entier(8, 9), t: alea.entier(5, 9) }; }, t: function (q) { return q.t; }, p: function (q) { return d(q.v * q.t, 2); },
      enonce: function (q) { return ['Dans un magasin, le prix affiché d’un manteau est ' + q.v + ' €. On m’accorde une réduction de ' + MEP.problemes6N5.euros(d(q.v * q.t, 2)) + '.', 'Quel pourcentage du prix affiché représente cette réduction ?']; } }),
    // t : taux de TVA en dixièmes
    probleme({ unite: '%', grandeurs: ['Prix hors taxe (€)', 'Taxe (€)'], phrase: 'La taxe représente',
      tirer: function (alea) { const t = alea.un([55, 200]); return { t: t, v: 10 * alea.entier(31, 39) + (t === 55 ? alea.un([4, 8]) : 5) }; }, t: function (q) { return d(q.t, 1); }, p: function (q) { return d(q.v * q.t, 3); },
      enonce: function (q) { return ['Le prix hors taxe d’un appareil est ' + q.v + ' €. Pour obtenir son prix de vente, on ajoute ' + MEP.problemes6N5.euros(d(q.v * q.t, 3)) + ' de taxe.', 'Quel pourcentage du prix hors taxe représente cette taxe ?']; } })
  ];

  const exo = {
    id: '4N6s2ex2',
    titre: 'Retrouver le taux',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p;
      zone.append(p('Pour savoir quel pourcentage représente une part, on divise la part par le total, puis on écrit le résultat sous la forme d’une fraction de dénominateur 100.'),
        p(['Exemple : quel pourcentage de 400 m représentent 120 m ? 120 ÷ 400 = 0,3 = ', MEP.fractions.fr(30, 100), '. Ils représentent 30 %.']),
        p('On peut aussi utiliser un tableau de proportionnalité :'), MEP.n6.tableau(['Total (m)', 'Part (m)'], [['400', '120'], ['100', '?']]), p('Avec les produits en croix : ? = 120 × 100 ÷ 400 = 30.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
