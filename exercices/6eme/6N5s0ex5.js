/*
 * 6N5s0ex5.js — « À chacun son problème »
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

  const PROBLEMES = [
    {
      texte: function () { return ['Le directeur d’un collège commande 4 boîtes de compas. Chaque boîte contient 8 compas. Un compas coûte 3 €.', 'Combien doit-il payer en tout ?', 'Réponse : {reponse} €']; },
      reponses: function () { return { reponse: [96, 'Ta réponse', 'prix'] }; },
      dire: function () { return ['Solution 1 : une boîte coûte 8 × 3 = 24, donc 24 €. 4 boîtes coûtent 4 × 24 = 96, donc 96 €.', 'Solution 2 : il y a 4 × 8 = 32 compas. Ils coûtent 32 × 3 = 96, donc 96 €.']; }
    },
    {
      tirer: function (alea) { return { m: alea.entier(2, 10), s: 5 * alea.entier(3, 5), c: 10 * alea.entier(4, 10) }; },
      texte: function (q) { return ['Un transporteur charge ' + q.c + ' caisses dans son camion. Chaque caisse contient ' + q.s + ' sacs de sucre de ' + q.m + ' kg.', 'Quelle masse de sucre a-t-il chargée ?', 'Réponse : {reponse} kg']; },
      reponses: function (q) { return { reponse: [q.m * q.s * q.c] }; },
      dire: function (q) {
        const r = T(q.m * q.s * q.c);
        return ['Solution 1 : masse de sucre dans une caisse : ' + q.s + ' × ' + q.m + ' = ' + q.s * q.m + ', donc ' + q.s * q.m + ' kg. Dans toutes les caisses : ' + q.c + ' × ' + q.s * q.m + ' = ' + r + ', donc ' + r + ' kg.',
          'Solution 2 : nombre de sacs : ' + q.c + ' × ' + q.s + ' = ' + T(q.c * q.s) + '. Masse totale : ' + T(q.c * q.s) + ' × ' + q.m + ' = ' + r + ', donc ' + r + ' kg.'];
      }
    },
    { // c cartons de l lapins, m kg en tout, g grammes par lapin
      tirer: function (alea) { return alea.un([{ c: 5, l: 28, m: 35, g: 250, x: [150, 200, 250] }, { c: 4, l: 22, m: 44, g: 500, x: [400, 450, 500] }, { c: 8, l: 30, m: 96, g: 400, x: [350, 400, 550] }, { c: 3, l: 20, m: 42, g: 700, x: [700, 750, 800] }]); },
      texte: function (q) { return ['Un vendeur reçoit ' + q.c + ' cartons de lapins en chocolat, tous identiques. Chaque carton contient ' + q.l + ' lapins. La masse totale de chocolat est ' + q.m + ' kg.', 'Quelle est la masse d’un lapin ?']; },
      choix: function (q) { return q.x.map(function (g) { return [String(g), g + ' g']; }); }, bonne: function (q) { return String(q.g); },
      dire: function (q) {
        const n = q.c * q.l, k = MEP.decimal(q.g, 3).texte(), un = MEP.decimal(q.g * q.l, 3).texte();
        return ['Solution 1 : il y a ' + q.c + ' × ' + q.l + ' = ' + n + ' lapins. Masse d’un lapin : ' + q.m + ' ÷ ' + n + ' = ' + k + ', donc ' + k + ' kg, ou ' + q.g + ' g.', 'Solution 2 : masse d’un carton : ' + q.m + ' ÷ ' + q.c + ' = ' + un + ', donc ' + un + ' kg. Masse d’un lapin : ' + un + ' ÷ ' + q.l + ' = ' + k + ', donc ' + k + ' kg, ou ' + q.g + ' g.'];
      }
    },
    { // p paniers de fruits, d doses de sucre par panier, une dose pèse g grammes
      tirer: function (alea) { return alea.un([{ p: 15, d: 5, g: 400 }, { p: 20, d: 10, g: 200 }, { p: 10, d: 15, g: 300 }, { p: 5, d: 20, g: 150 }]); },
      texte: function (q) { return ['Pour faire des pâtes de fruits, un confiseur met ' + q.d + ' doses de sucre pour chaque panier de fruits. Avec ' + q.p + ' paniers de fruits, il a utilisé ' + q.p * q.d * q.g / 1000 + ' kg de sucre.', 'Quelle est la masse d’une dose de sucre ?', 'Réponse : {reponse} g']; },
      reponses: function (q) { return { reponse: [q.g] }; },
      dire: function (q) { const n = q.p * q.d, m = n * q.g / 1000; return 'Nombre de doses : ' + q.p + ' × ' + q.d + ' = ' + n + '. Masse de sucre en grammes : ' + m + ' kg = ' + T(1000 * m) + ' g. Masse d’une dose : ' + T(1000 * m) + ' ÷ ' + n + ' = ' + q.g + ', donc ' + q.g + ' g.'; }
    },
    { // f éprouvettes de v cL par récipient, n récipients
      tirer: function (alea) { return { f: alea.entier(6, 9), v: 5 * alea.entier(2, 4), n: alea.entier(3, 5) }; },
      texte: function (q) { return ['Une éprouvette pleine contient ' + q.v + ' cL d’eau. Pour remplir un récipient, Jérémie doit y verser ' + q.f + ' éprouvettes pleines.', 'En remplissant plusieurs récipients identiques, il a utilisé ' + q.f * q.v * q.n + ' cL d’eau. Combien de récipients a-t-il remplis ?', 'Réponse : {reponse} récipients']; },
      reponses: function (q) { return { reponse: [q.n] }; },
      dire: function (q) {
        const t = q.f * q.v * q.n;
        return ['Solution 1 : un récipient contient ' + q.f + ' × ' + q.v + ' = ' + q.f * q.v + ', donc ' + q.f * q.v + ' cL. ' + t + ' ÷ ' + q.f * q.v + ' = ' + q.n + '. Il a rempli ' + q.n + ' récipients.', 'Solution 2 : il a versé ' + t + ' ÷ ' + q.v + ' = ' + q.f * q.n + ' éprouvettes. ' + q.f * q.n + ' ÷ ' + q.f + ' = ' + q.n + '. Il a rempli ' + q.n + ' récipients.'];
      }
    }
  ];

  const exo = {
    id: '6N5s0ex5',
    titre: 'À chacun son problème',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Certains problèmes demandent deux calculs. Cherche d’abord ce que tu peux trouver avec une partie des informations.'), p('Exemple : 5 paquets contiennent chacun 12 gâteaux. Un gâteau pèse 20 g. Quelle est la masse totale ?'),
        liste(['On peut commencer par la masse d’un paquet : 12 × 20 = 240, donc 240 g. Puis 5 × 240 = 1 200, donc 1 200 g.', 'On peut aussi commencer par le nombre de gâteaux : 5 × 12 = 60. Puis 60 × 20 = 1 200, donc 1 200 g.']),
        p('Si l’on connaît la masse totale et que l’on cherche celle d’un gâteau, on divise : 1 200 ÷ 60 = 20, donc 20 g.'), p('Vérifie les unités : 1 kg = 1 000 g.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
