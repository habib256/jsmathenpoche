/*
 * 4N6s2ex4.js — « Synthèse »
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
  // cherche : 'part', 'taux' ou 'total'
  const probleme = function (o) {
    const part = function (q) { return MEP.nb(o.t(q)).fois(q.v).divise(100); };
    return {
      tirer: o.tirer,
      texte: function (q) { return [].concat(o.enonce(q, T(part(q))), 'Réponse : {reponse} ' + o.unite); },
      reponses: function (q) { return { reponse: [o.cherche === 'part' ? part(q) : o.cherche === 'taux' ? o.t(q) : q.v] }; },
      dire: function (q) {
        const N = MEP.n6;
        return o.cherche === 'part' ? N.appliquer(o.t(q), q.v, o.grandeurs, ' ' + (o.nom || o.unite), o.phrase) : o.cherche === 'taux' ? N.taux(part(q), q.v, o.grandeurs, o.phrase) : N.depart(part(q), o.t(q), o.grandeurs, ' ' + o.unite, o.phrase);
      }
    };
  };

  const PROBLEMES = [
    probleme({ cherche: 'part', unite: 'élèves', grandeurs: ['Total', 'Élèves qui apprennent l’allemand'], nom: 'élèves qui ont choisi l’allemand', phrase: 'Il y a',
      tirer: function (alea) { const v = alea.un([20, 25]); return { v: v, t: v === 20 ? 5 * alea.entier(11, 16) : 4 * alea.entier(13, 19) }; }, t: function (q) { return q.t; },
      enonce: function (q) { return ['Dans une classe de 4e de ' + q.v + ' élèves, ' + q.t + ' % des élèves ont choisi l’allemand comme seconde langue vivante.', 'Combien d’élèves ont choisi l’allemand comme seconde langue vivante ?']; } }),
    probleme({ cherche: 'taux', unite: '%', grandeurs: ['Total', 'Techniciens'], phrase: 'Les techniciens représentent',
      tirer: function (alea) { return { t: 10 * alea.entier(6, 8), v: 100 * alea.entier(3, 6) }; }, t: function (q) { return q.t; },
      enonce: function (q, part) { return ['Une entreprise compte ' + q.v + ' employés, dont ' + part + ' techniciens.', 'Quel pourcentage des employés de l’entreprise représentent les techniciens ?']; } }),
    probleme({ cherche: 'taux', unite: '%', grandeurs: ['Masse de blé (kg)', 'Masse de farine (kg)'], phrase: 'La masse de farine représente',
      tirer: function (alea) { const t = alea.un([84, 85]); return { t: t, v: t === 84 ? 50 * alea.entier(14, 17) : 40 * alea.entier(18, 23) }; }, t: function (q) { return q.t; },
      enonce: function (q, part) { return ['Maître Cornille a obtenu ' + part + ' kg de farine après avoir moulu ' + q.v + ' kg de blé.', 'Quel pourcentage de la masse de blé représente la masse de farine obtenue ?']; } }),
    probleme({ cherche: 'total', unite: 'g', grandeurs: ['Masse totale (g)', 'Flocons d’avoine (g)'], phrase: 'La masse totale est',
      tirer: function (alea) { return { v: alea.un([325, 350, 375]), t: alea.entier(3, 9) }; }, t: function (q) { return q.t; },
      enonce: function (q, part) { return ['Un paquet de céréales contient ' + part + ' g de flocons d’avoine. On peut lire sur ce paquet : « Flocons d’avoine : ' + q.t + ' % ».', 'Quelle est la masse totale de céréales dans ce paquet ?']; } }),
    // t : taux de TVA en dixièmes
    probleme({ cherche: 'total', unite: '€', grandeurs: ['Montant hors taxe (€)', 'TVA (€)'], phrase: 'Le montant hors taxe est',
      tirer: function (alea) { const t = alea.un([55, 200]); return { t: t, v: 10 * alea.entier(31, 39) + (t === 55 ? alea.un([4, 8]) : 5) }; }, t: function (q) { return d(q.t, 1); },
      enonce: function (q) { return ['Au montant hors taxe d’une facture, il faut ajouter ' + T(d(q.t, 1)) + ' % de ce montant pour la TVA (taxe sur la valeur ajoutée).', 'Quel est le montant hors taxe d’une facture si la TVA est ' + MEP.problemes6N5.euros(d(q.t * q.v, 3)) + ' ?']; } })
  ];

  const exo = {
    id: '4N6s2ex4',
    titre: 'Synthèse',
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
      const p = MEP.n6.p, h = function (t) { return MEP.html('h3', {}, t); };
      zone.append(p('Si une part représente t % d’un total, la part et le total sont proportionnels : on passe du total à la part en multipliant par t ÷ 100.'),
        h('Chercher la part'), p('32 % de 350 € : 350 × 0,32 = 112, soit 112 €.'), MEP.n6.tableau(['Total (€)', 'Part (€)'], [['100', '32'], ['350', '?']]),
        h('Chercher le taux'), p('120 m sur 400 m : 120 ÷ 400 = 0,3 = 30 ÷ 100, soit 30 %.'), MEP.n6.tableau(['Total (m)', 'Part (m)'], [['400', '120'], ['100', '?']]),
        h('Chercher le total'), p('36 € représentent 24 % du total : 36 ÷ 0,24 = 150, soit 150 €.'), MEP.n6.tableau(['Total (€)', 'Part (€)'], [['100', '24'], ['?', '36']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
