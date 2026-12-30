/*
 * 4N6s2ex5.js — « Faire varier d’un taux »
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
  // Cinq premières questions : « … est égal à ? % de … ». s : 1 pour une hausse, −1 pour une baisse.
  const nouveau = function (q, s) { return MEP.nb(100).plus(MEP.nb(q.dixiemes ? d(q.t, 1) : q.t).fois(s)); };
  const taux = function (q) { return q.dixiemes ? d(q.t, 1) : MEP.nb(q.t); };
  const traduire = function (o) {
    return {
      tirer: o.tirer,
      texte: function (q) { return [o.enonce(T(taux(q))), o.debut + ' {reponse} % ' + o.fin]; },
      reponses: function (q) { return { reponse: [nouveau(q, o.s)] }; },
      dire: function (q) { const t = T(taux(q)); return ['La quantité de départ représente 100 %. On ' + (o.s > 0 ? 'ajoute ' : 'retire ') + t + ' % : 100 ' + (o.s > 0 ? '+ ' : '− ') + t + ' = ' + T(nouveau(q, o.s)) + '. ' + o.debut + ' ' + T(nouveau(q, o.s)) + ' % ' + o.fin]; }
    };
  };
  const calculer = function (o) {
    const resultat = function (q) { return nouveau(q, o.s).fois(q.v).divise(100); };
    return {
      tirer: o.tirer,
      texte: function (q) { return o.enonce(q, T(taux(q))).concat('Réponse : {reponse} ' + o.unite); },
      reponses: function (q) { return { reponse: [resultat(q), 'Ta réponse', o.unite === '€' ? 'prix' : ''] }; },
      dire: function (q) {
        const t = T(taux(q)), n = nouveau(q, o.s);
        return ['100 ' + (o.s > 0 ? '+ ' : '− ') + t + ' = ' + T(n) + ' : ' + o.phrase + ' égal à ' + T(n) + ' % ' + o.de + '.'].concat(MEP.n6.appliquer(n, q.v, o.grandeurs, ' ' + o.unite, 'La réponse est'));
      }
    };
  };

  const PROBLEMES = [
    traduire({ s: 1, tirer: function (alea) { return { t: 10 * alea.entier(1, 4) }; }, enonce: function (t) { return 'Dans un collège, l’effectif a augmenté de ' + t + ' % par rapport à l’année précédente.'; }, debut: 'Le nouvel effectif est égal à', fin: 'de l’effectif de l’année précédente.' }),
    traduire({ s: -1, tirer: function (alea) { return { t: alea.un([25, 30]) }; }, enonce: function (t) { return 'Simon a ramassé des cèpes. Pendant la cuisson, ils ont perdu ' + t + ' % de leur masse.'; }, debut: 'La masse des cèpes cuits est égale à', fin: 'de la masse initiale.' }),
    traduire({ s: 1, tirer: function (alea) { return { t: alea.un([6, 8, 12, 14]) }; }, enonce: function (t) { return 'Dans un magasin de chaussures, tous les prix ont augmenté de ' + t + ' %.'; }, debut: 'Le nouveau prix d’une paire de chaussures est égal à', fin: 'du prix initial.' }),
    traduire({ s: -1, tirer: function (alea) { return { t: alea.un([2, 4]) }; }, enonce: function (t) { return 'Au premier lavage, la longueur d’un jean neuf diminue de ' + t + ' %.'; }, debut: 'La longueur du jean après lavage est égale à', fin: 'de la longueur initiale.' }),
    traduire({ s: 1, tirer: function (alea) { return { t: alea.un([55, 200]), dixiemes: true }; }, enonce: function (t) { return 'Un magasin affiche le prix hors taxe d’un meuble. Pour connaître le prix à payer, il faut ajouter ' + t + ' % de ce prix pour la TVA (taxe sur la valeur ajoutée).'; }, debut: 'Le prix à payer est égal à', fin: 'du prix hors taxe.' }),
    calculer({ s: 1, unite: 'élèves', grandeurs: ['Ancien effectif', 'Nouvel effectif'], phrase: 'le nouvel effectif est', de: 'de l’ancien',
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return { v: 50 * alea.entier(6, 10), t: alea.entier(5, 10) }; }, function (t) { return t.v * t.t % 100 === 0; }); },
      enonce: function (q, t) { return ['L’année dernière, il y avait ' + q.v + ' élèves au collège Vauban. Cette année, l’effectif a augmenté de ' + t + ' %.', 'Combien y a-t-il d’élèves cette année dans ce collège ?']; } }),
    calculer({ s: -1, unite: 'g', grandeurs: ['Masse initiale (g)', 'Masse après cuisson (g)'], phrase: 'ce qui reste est', de: 'de la masse initiale',
      tirer: function (alea) { return { v: 100 * alea.entier(12, 18), t: alea.un([25, 30]) }; },
      enonce: function (q, t) { return ['Simon a ramassé ' + T(q.v) + ' g de cèpes. Pendant la cuisson, ils perdent ' + t + ' % de leur masse.', 'Quelle masse de cèpes reste-t-il après la cuisson ?']; } }),
    calculer({ s: 1, unite: '€', grandeurs: ['Prix initial (€)', 'Nouveau prix (€)'], phrase: 'le nouveau prix est', de: 'du prix initial',
      tirer: function (alea) { return { v: 10 * alea.entier(5, 10) + 5, t: alea.un([6, 8, 12, 14]) }; },
      enonce: function (q, t) { return ['Dans un magasin de chaussures, tous les prix ont augmenté de ' + t + ' %. Une paire de chaussures coûtait ' + q.v + ' € avant l’augmentation.', 'Quel est son nouveau prix ?']; } }),
    calculer({ s: -1, unite: 'cm', grandeurs: ['Longueur initiale (cm)', 'Longueur après lavage (cm)'], phrase: 'ce qui reste est', de: 'de la longueur initiale',
      tirer: function (alea) { return { v: 10 * alea.entier(9, 11) + 5, t: alea.un([2, 4]) }; },
      enonce: function (q, t) { return ['Un jean neuf a une longueur de ' + q.v + ' cm. Au premier lavage, cette longueur diminue de ' + t + ' %.', 'Quelle est la longueur du jean après ce lavage ?']; } }),
    calculer({ s: 1, unite: '€', grandeurs: ['Prix hors taxe (€)', 'Prix de vente (€)'], phrase: 'le prix de vente est', de: 'du prix hors taxe',
      tirer: function (alea) { const t = alea.un([55, 200]); return { t: t, dixiemes: true, v: 10 * alea.entier(41, 59) + (t === 55 ? alea.un([4, 8]) : 5) }; },
      enonce: function (q, t) { return ['Un meuble coûte ' + q.v + ' € hors taxe. Pour connaître le prix à payer, il faut ajouter ' + t + ' % de ce prix pour la TVA (taxe sur la valeur ajoutée).', 'Quel est le prix de vente de ce meuble ?']; } })
  ];

  const exo = {
    id: '4N6s2ex5',
    titre: 'Faire varier d’un taux',
    questions: 10,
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
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('La quantité de départ représente 100 %.'),
        liste(['Après une augmentation de 15 %, la nouvelle quantité est égale à 100 + 15 = 115 % de la quantité de départ.', 'Après une diminution de 7 %, la nouvelle quantité est égale à 100 − 7 = 93 % de la quantité de départ.']),
        p(['Exemple 1 : un village avait 1 480 habitants. Sa population augmente de 15 %. ', MEP.fractions.fr(115, 100), ' × 1 480 = 1,15 × 1 480 = 1 702 : il a maintenant 1 702 habitants.']),
        MEP.n6.tableau(['Avant', 'Après'], [['100', '115'], ['1 480', '?']], '1,15'),
        p(['Exemple 2 : un journal vendait 25 000 exemplaires. Les ventes baissent de 7 %. ', MEP.fractions.fr(93, 100), ' × 25 000 = 0,93 × 25 000 = 23 250 : il en vend maintenant 23 250.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
