/*
 * 3N6s3ex5.js — « Exemple de grandeur produit »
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
  const kW = function (p) { return d(p, 3); };
  const REGLE = ['La consommation électrique d’un appareil se calcule en kWh (kilowattheure). On l’obtient en multipliant sa puissance, en kilowatts (1 kW = 1 000 W), par sa durée d’utilisation, en heures.', 'Par exemple, si une lampe de 60 W fonctionne pendant 5 heures, sa consommation est 60 × 5 = 300 Wh, c’est-à-dire 0,3 kWh.'];
  const PRIX = 787; // 0,078 7 € par kWh
  const euros = function (n) { return MEP.problemes6N5.prix(n) + ' €'; };

  // q.four : [puissance, quarts d'heure] ; q.aspi : [puissance, quarts d'heure] ; q.frigo : puissance, en marche 8 760 h
  const four = function (q) { return kW(q.four[0]).fois(d(25 * q.four[1], 2)); };
  const aspi = function (q) { return kW(q.aspi[0]).fois(d(25 * q.aspi[1], 2)); };
  const frigo = function (q) { return kW(q.frigo).fois(8760); };
  const dureeFour = function (q) { const h = Math.floor(q.four[1] / 4); return h + (h > 1 ? ' heures' : ' heure') + ['', ' et quart', ' et demie', ' trois quarts'][q.four[1] % 4]; };
  // Prix au centime de n quarts d'heure à p watts (nombre exact, puis arrondi).
  const prix = function (p, quarts) { return MEP.n6.arrondi(p * quarts * PRIX, 40000000, 2); };
  const dire = function (p, duree, h, e) { return [T(p) + ' ÷ 1 000 = ' + T(kW(p)) + ' : la puissance est ' + T(kW(p)) + ' kW.', duree, T(kW(p)) + ' × ' + T(h) + ' = ' + T(e) + '. La consommation est ' + T(e) + ' kWh.']; };

  const PROBLEMES = [
    {
      tirer: function (alea, partie) { return partie.serie; },
      texte: function (q) { return REGLE.concat('Quelle est la consommation d’un four électrique de ' + T(q.four[0]) + ' W qui fonctionne pendant ' + dureeFour(q) + ' ?', 'Réponse : {reponse} kWh'); },
      reponses: function (q) { return { reponse: [four(q), 'Consommation, en kilowattheures'] }; },
      dire: function (q) { const h = d(25 * q.four[1], 2); return dire(q.four[0], dureeFour(q) + ' = ' + T(h) + ' h.', h, four(q)); }
    },
    {
      tirer: function (alea, partie) { return partie.serie; },
      texte: function (q) { return REGLE.concat('Quelle est la consommation d’un aspirateur de ' + T(q.aspi[0]) + ' W qui fonctionne pendant ' + 15 * q.aspi[1] + ' minutes ?', 'Réponse : {reponse} kWh'); },
      reponses: function (q) { return { reponse: [aspi(q), 'Consommation, en kilowattheures'] }; },
      exemples: function (q) { const t = MEP.saisi(aspi(q)); return / /.test(t) ? [[t.replace(' ', ''), 'juste']] : []; }, // 0,967 5 ou 0,9675
      dire: function (q) { const m = 15 * q.aspi[1], h = d(25 * q.aspi[1], 2); return dire(q.aspi[0], m + ' ÷ 60 = ' + T(h) + ' : ' + m + ' min = ' + T(h) + ' h.', h, aspi(q)); }
    },
    {
      tirer: function (alea, partie) { return partie.serie; },
      texte: function (q) { return REGLE.concat('Quelle est la consommation d’un réfrigérateur-congélateur de ' + q.frigo + ' W qui fonctionne en permanence pendant un an (365 jours) ?', 'Réponse : {reponse} kWh'); },
      reponses: function (q) { return { reponse: [frigo(q), 'Consommation, en kilowattheures'] }; },
      dire: function (q) { return dire(q.frigo, '365 × 24 = 8 760 : la durée est 8 760 h.', 8760, frigo(q)); }
    },
    {
      tirer: function (alea, partie) { return partie.serie; },
      texte: function (q) {
        return ['On suppose qu’une consommation de 1 kWh est facturée 0,078 7 €. Quel est le prix de chacune des trois utilisations précédentes, arrondi au centime d’euro ?', 'Le four électrique (' + T(q.four[0]) + ' W pendant ' + dureeFour(q) + ') a consommé ' + T(four(q)) + ' kWh : {four} €',
          'L’aspirateur (' + T(q.aspi[0]) + ' W pendant ' + 15 * q.aspi[1] + ' min) a consommé ' + T(aspi(q)) + ' kWh : {aspi} €', 'Le réfrigérateur-congélateur (' + q.frigo + ' W pendant 365 jours) a consommé ' + T(frigo(q)) + ' kWh : {frigo} €'];
      },
      reponses: function (q) { return { four: [prix(q.four[0], q.four[1]), 'Prix pour le four, en euros', 'prix'], aspi: [prix(q.aspi[0], q.aspi[1]), 'Prix pour l’aspirateur, en euros', 'prix'], frigo: [prix(q.frigo, 35040), 'Prix pour le réfrigérateur-congélateur, en euros', 'prix'] }; },
      dire: function (q) { const un = function (nom, e, p) { return nom + ' : 0,078 7 × ' + T(e) + ' = ' + T(d(PRIX, 4).fois(e)) + '. Le prix arrondi au centime est ' + euros(p) + '.'; }; return [un('Four', four(q), prix(q.four[0], q.four[1])), un('Aspirateur', aspi(q), prix(q.aspi[0], q.aspi[1])), un('Réfrigérateur-congélateur', frigo(q), prix(q.frigo, 35040))]; }
    },
    {
      tirer: function (alea) { return { p: alea.un([300, 500, 800, 1000, 1200, 1500]), h: alea.entier(2, 4) }; },
      texte: function (q) { return ['On suppose qu’une consommation de 1 kWh est facturée 0,078 7 €.', 'Une lampe halogène de ' + T(q.p) + ' W est allumée en moyenne ' + q.h + ' h par jour. Combien coûte-t-elle pour une année de 365 jours ? Arrondis au centime d’euro.', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [prix(q.p, 1460 * q.h), 'Prix, en euros', 'prix'] }; },
      dire: function (q) {
        const h = 365 * q.h, e = kW(q.p).fois(h), v = d(PRIX, 4).fois(e), r = prix(q.p, 1460 * q.h);
        return ['Durée : 365 × ' + q.h + ' = ' + T(h) + ', soit ' + T(h) + ' h. Puissance : ' + T(q.p) + ' W = ' + T(kW(q.p)) + ' kW.', 'Consommation : ' + T(kW(q.p)) + ' × ' + T(h) + ' = ' + T(e) + ', soit ' + T(e) + ' kWh.', 'Prix : 0,078 7 × ' + T(e) + ' = ' + T(v) + '. ' + (v.egale(r) ? 'La lampe coûte ' : 'Arrondi au centime : ') + euros(r) + '.'];
      }
    }
  ];

  const exo = {
    id: '3N6s3ex5',
    titre: 'Exemple de grandeur produit',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une réponse est fausse !', e2: 'Deux réponses sont fausses !', e3: 'Les trois réponses sont fausses !' },
    liste: PROBLEMES,
    // Les trois appareils servent aux questions 1 à 4.
    preparer: function (alea) { return { four: [1500 + 200 * alea.entier(0, 7), 4 * alea.entier(1, 4) + alea.entier(1, 3)], aspi: [1200 + 90 * alea.entier(0, 14), alea.entier(1, 3)], frigo: 54 + 2 * alea.entier(0, 19) }; },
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
      zone.append(p('Consommation (kWh) = puissance (kW) × durée (h).'), p('Exemple : un radiateur de 2 000 W fonctionne pendant 5 heures et quart.'), liste(['2 000 ÷ 1 000 = 2, donc 2 000 W = 2 kW.', '5 heures et quart = 5 h + 0,25 h = 5,25 h, car 15 ÷ 60 = 0,25.', '2 × 5,25 = 10,5, donc la consommation est 10,5 kWh.']),
        p('Pour une année, on convertit d’abord les jours en heures.'), p('Prix = consommation (kWh) × prix de 1 kWh. Si 1 kWh coûte 0,078 7 €, alors 10,5 kWh coûtent 0,078 7 × 10,5 = 0,826 35, soit 0,83 € en arrondissant au centime.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
