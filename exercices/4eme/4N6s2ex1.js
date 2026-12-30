/*
 * 4N6s2ex1.js — « Appliquer un taux »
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
      reponses: function (q) { return { reponse: [MEP.nb(o.t(q)).fois(o.v(q)).divise(100), 'Ta réponse', o.unite === '€' ? 'prix' : ''] }; },
      dire: function (q) { return MEP.n6.appliquer(o.t(q), o.v(q), o.grandeurs, ' ' + (o.nom || o.unite), o.phrase); }
    };
  };

  const PROBLEMES = [
    probleme({ unite: 'm²', grandeurs: ['Aire du terrain (m²)', 'Aire de la pelouse (m²)'], phrase: 'L’aire de la pelouse est',
      tirer: function (alea) { const t = alea.un([25, 50]); return { t: t, v: t === 25 ? 40 * alea.entier(13, 22) : 50 * alea.entier(10, 19) }; }, t: function (q) { return q.t; }, v: function (q) { return q.v; },
      enonce: function (q) { return ['Un terrain a une aire de ' + q.v + ' m². La pelouse occupe ' + q.t + ' % du terrain.', 'Quelle est l’aire de la pelouse ?']; } }),
    probleme({ unite: 'élèves', grandeurs: ['Total', 'Demi-pensionnaires'], nom: 'demi-pensionnaires', phrase: 'Il y a',
      tirer: function (alea) { return { v: 100 * alea.entier(3, 6) + alea.un([40, 80]), t: 10 * alea.entier(5, 8) + 5 }; }, t: function (q) { return q.t; }, v: function (q) { return q.v; },
      enonce: function (q) { return ['Le collège Vauban a ' + q.v + ' élèves. ' + q.t + ' % des élèves de ce collège sont demi-pensionnaires.', 'Combien y a-t-il d’élèves demi-pensionnaires dans ce collège ?']; } }),
    probleme({ unite: 'employés', grandeurs: ['Total', 'Employés de moins de 30 ans'], nom: 'employés de moins de 30 ans', phrase: 'Il y a',
      tirer: function (alea) { return { v: 100 * alea.entier(2, 5) + 50, t: 10 * alea.entier(4, 7) + alea.un([-4, -2, 2, 4]) }; }, t: function (q) { return q.t; }, v: function (q) { return q.v; },
      enonce: function (q) { return ['Dans une entreprise de ' + q.v + ' employés, ' + q.t + ' % des employés ont moins de 30 ans.', 'Combien d’employés ont moins de 30 ans dans cette entreprise ?']; } }),
    probleme({ unite: 'g', grandeurs: ['Masse du paquet (g)', 'Flocons d’avoine (g)'], phrase: 'La masse de flocons d’avoine est',
      tirer: function (alea) { return { v: alea.un([325, 350, 375]), t: alea.entier(3, 9) }; }, t: function (q) { return q.t; }, v: function (q) { return q.v; },
      enonce: function (q) { return ['Sur un paquet de ' + q.v + ' g de céréales, on peut lire : « Flocons d’avoine : ' + q.t + ' % ».', 'Quelle est la masse de flocons d’avoine contenue dans ce paquet ?']; } }),
    // t : taux de TVA en dixièmes
    probleme({ unite: '€', grandeurs: ['Montant hors taxe (€)', 'TVA (€)'], phrase: 'Il faut ajouter',
      tirer: function (alea) { const t = alea.un([55, 200]); return { t: t, v: 10 * alea.entier(31, 39) + (t === 55 ? alea.un([4, 8]) : 5) }; }, t: function (q) { return d(q.t, 1); }, v: function (q) { return q.v; },
      enonce: function (q) { return ['Le montant hors taxe d’une facture est ' + q.v + ' €. Il faut y ajouter la TVA (taxe sur la valeur ajoutée), égale à ' + T(d(q.t, 1)) + ' % de ce montant.', 'Quelle somme faut-il ajouter au montant hors taxe ?']; } })
  ];

  const exo = {
    id: '4N6s2ex1',
    titre: 'Appliquer un taux',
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
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p;
      zone.append(p('Pour calculer t % d’une quantité, on multiplie cette quantité par la fraction de numérateur t et de dénominateur 100.'),
        p(['Exemple : 32 % de 350 €, c’est ', MEP.fractions.fr(32, 100), ' × 350 = 0,32 × 350 = 112, soit 112 €.']),
        p('On peut aussi utiliser un tableau de proportionnalité :'), MEP.n6.tableau(['Total (€)', 'Part (€)'], [['100', '32'], ['350', '?']], '0,32'), p('Avec les produits en croix : ? = 32 × 350 ÷ 100 = 112.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
