/*
 * 4N6s2ex3.js — « Retrouver la quantité de départ »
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
      reponses: function (q) { return { reponse: [q.v] }; },
      dire: function (q) { return MEP.n6.depart(MEP.nb(o.t(q)).fois(q.v).divise(100), o.t(q), o.grandeurs, ' ' + o.unite, o.phrase); }
    };
  };

  const PROBLEMES = [
    probleme({ unite: 'élèves', grandeurs: ['Total', 'Élèves internes'], phrase: 'La classe compte',
      tirer: function (alea) { const t = alea.un([20, 25]); return { t: t, v: t === 20 ? alea.un([25, 30]) : alea.un([20, 24, 28]) }; }, t: function (q) { return q.t; },
      enonce: function (q) { return ['Dans une classe de 4e, ' + q.v * q.t / 100 + ' élèves sont internes. Ils représentent ' + q.t + ' % des élèves de la classe.', 'Combien y a-t-il d’élèves dans cette classe ?']; } }),
    probleme({ unite: 'salariés', grandeurs: ['Total', 'Techniciens'], phrase: 'L’entreprise compte',
      tirer: function (alea) { return { t: 10 * alea.entier(6, 8), v: 100 * alea.entier(3, 6) }; }, t: function (q) { return q.t; },
      enonce: function (q) { return ['Les ' + q.v * q.t / 100 + ' techniciens d’une entreprise représentent ' + q.t + ' % de ses salariés.', 'Combien y a-t-il de salariés en tout dans cette entreprise ?']; } }),
    probleme({ unite: 'kg', grandeurs: ['Masse de blé (kg)', 'Masse de farine (kg)'], phrase: 'La masse de blé moulu est',
      tirer: function (alea) { const t = alea.un([84, 85]); return { t: t, v: t === 84 ? 50 * alea.entier(14, 17) : 40 * alea.entier(18, 23) }; }, t: function (q) { return q.t; },
      enonce: function (q) { return ['La masse de farine obtenue est égale à ' + q.t + ' % de la masse de blé moulu. Maître Cornille a obtenu ' + q.v * q.t / 100 + ' kg de farine.', 'Quelle masse de blé a-t-il moulue ?']; } }),
    probleme({ unite: '€', grandeurs: ['Somme placée (€)', 'Intérêts (€)'], phrase: 'La somme placée était',
      tirer: function (alea) { return { t: alea.entier(2, 5), v: 100 * alea.entier(21, 29) }; }, t: function (q) { return q.t; },
      enonce: function (q) { return ['Sur un livret d’épargne, la somme placée rapporte ' + q.t + ' % d’intérêts par an. Au bout d’un an, Simon a obtenu ' + q.v * q.t / 100 + ' € d’intérêts.', 'Quelle somme avait-il placée ?']; } }),
    probleme({ unite: 'L', grandeurs: ['Volume d’eau (L)', 'Augmentation (L)'], phrase: 'Le volume d’eau était',
      tirer: function (alea) { return { v: 100 * alea.entier(2, 3) + alea.un([40, 80]) }; }, t: function () { return d(75, 1); },
      enonce: function (q) { return ['En gelant, l’eau voit son volume augmenter de 7,5 % environ. L’eau du récupérateur de Cyprien a gelé : son volume a augmenté de ' + T(d(75 * q.v, 3)) + ' L.', 'Quel volume d’eau y avait-il dans le récupérateur ? Prends 7,5 % pour le calcul.']; } })
  ];

  const exo = {
    id: '4N6s2ex3',
    titre: 'Retrouver la quantité de départ',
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
      zone.append(p('On connaît la part et le taux. On cherche le total.'),
        p('Exemple : 36 € représentent 24 % d’une somme. Quelle est cette somme ?'),
        p('On cherche le nombre qui, multiplié par 0,24, donne 36 : 36 ÷ 0,24 = 150. La somme est 150 €.'),
        p('On peut aussi utiliser un tableau de proportionnalité :'), MEP.n6.tableau(['Total (€)', 'Part (€)'], [['100', '24'], ['?', '36']]), p('Avec les produits en croix : ? = 100 × 36 ÷ 24 = 150.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
