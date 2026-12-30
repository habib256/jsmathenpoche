/*
 * 6N5s1ex1.js — « Petits problèmes »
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
  // Nombre v4 de l'original : ses produits par 7 ou 11 ne donnent pas de confusion avec les autres données.
  const V4 = function (alea, min, max) { return MEP.fractions.jusqua(function () { return alea.entier(min, max); }, function (n) { return [7, 11, 14, 20, 21, 22, 28].indexOf(n) < 0; }); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const tirer = function (alea) { const v = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10]); return { a: v[0], b: v[1], n: alea.entier(2, 5) }; };
  const tirerSuite = function (min) { // n différent de a ; c : nombre de dixièmes
    return function (alea) { const n = alea.un([2, 3, 5]), v = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (x) { return x !== n; })); return { a: v[0], b: v[1], n: n, c: V4(alea, min, 19), k: alea.entier(2, 3) }; };
  };

  const PROBLEMES = [
    {
      tirer: tirer,
      texte: function (q) { return ['Un article coûte ' + q.b + ' €.', 'Combien coûtent ' + q.n + ' articles identiques ?', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [q.b * q.n, 'Ta réponse', 'prix'] }; },
      dire: function (q) { return q.n + ' articles coûtent ' + q.n + ' fois plus qu’un seul : ' + q.n + ' × ' + q.b + ' = ' + q.n * q.b + ', donc ' + q.n * q.b + ' €.'; }
    },
    {
      tirer: tirer,
      texte: function (q) { return [q.b + ' objets identiques pèsent ' + q.b * q.n + ' kg.', 'Combien pèse un seul objet ?', 'Réponse : {reponse} kg']; },
      reponses: function (q) { return { reponse: [q.n] }; },
      dire: function (q) { return 'Un objet pèse ' + q.b + ' fois moins : ' + q.b * q.n + ' ÷ ' + q.b + ' = ' + q.n + ', donc ' + q.n + ' kg.'; }
    },
    { // au moins 1 € le kilogramme
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return tirer(alea); }, function (q) { return q.a < q.b; }); },
      texte: function (q) { return [q.a + ' kg de fruits coûtent ' + q.b + ' €.', 'Combien coûtent ' + q.n * q.a + ' kg des mêmes fruits ?', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [q.n * q.b, 'Ta réponse', 'prix'] }; },
      dire: function (q) { return q.n * q.a + ' = ' + q.n + ' × ' + q.a + '. La masse est ' + q.n + ' fois plus grande, donc le prix aussi : ' + q.n + ' × ' + q.b + ' = ' + q.n * q.b + ', donc ' + q.n * q.b + ' €.'; }
    },
    {
      tirer: tirer,
      texte: function (q) { return ['Un empilement de ' + q.n * q.b + ' cubes identiques mesure ' + q.b * q.a + ' cm de haut. Les cubes sont posés l’un sur l’autre.', 'Quelle est la hauteur d’un empilement de ' + q.n + ' de ces cubes ?', 'Réponse : {reponse} cm']; },
      reponses: function (q) { return { reponse: [q.a] }; },
      dire: function (q) { return q.n * q.b + ' ÷ ' + q.b + ' = ' + q.n + '. Il y a ' + q.b + ' fois moins de cubes, donc la hauteur est ' + q.b + ' fois plus petite : ' + q.b * q.a + ' ÷ ' + q.b + ' = ' + q.a + ', donc ' + q.a + ' cm.'; }
    },
    {
      tirer: tirer,
      texte: function (q) { return ['Un lot de ' + q.n + ' objets coûte 7 €. Un lot de ' + 2 * q.n + ' de ces objets coûte 14 €.', 'Au même tarif, combien y a-t-il d’objets dans un lot à 21 € ?', 'Réponse : {reponse} objets']; },
      reponses: function (q) { return { reponse: [3 * q.n] }; },
      dire: function (q) { return ['Solution 1 : 21 = 3 × 7. On a donc 3 fois plus d’objets : 3 × ' + q.n + ' = ' + 3 * q.n + '.', 'Solution 2 : 21 = 7 + 14. On ajoute les deux lots : ' + q.n + ' + ' + 2 * q.n + ' = ' + 3 * q.n + ' objets.']; }
    },
    {
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return tirerSuite(3)(alea); }, function (q) { return q.c !== q.n; }); },
      texte: function (q) { return ['Pour ' + q.n + ' verres de jus de fruits, il faut ' + T(d(q.k * q.n, 1)) + ' L de jus. Tous les verres sont remplis de la même façon.', 'Quelle quantité de jus faut-il pour ' + q.c + ' verres ?', 'Réponse : {reponse} L']; },
      reponses: function (q) { return { reponse: [d(q.k * q.c, 1)] }; },
      dire: function (q) { const u = T(d(q.k, 1)), r = T(d(q.k * q.c, 1)); return 'Pour 1 verre : ' + T(d(q.k * q.n, 1)) + ' ÷ ' + q.n + ' = ' + u + ', donc ' + u + ' L. Pour ' + q.c + ' verres : ' + q.c + ' × ' + u + ' = ' + r + ', donc ' + r + ' L.'; }
    },
    {
      tirer: tirerSuite(3),
      texte: function (q) { return ['Un robinet fuit régulièrement. Il laisse échapper ' + T(d(q.c, 1)) + ' L d’eau en ' + 5 * q.n + ' h.', 'Quelle quantité d’eau s’échappe en ' + q.n + ' h ?', 'Réponse : {reponse} L']; },
      reponses: function (q) { return { reponse: [d(2 * q.c, 2)] }; },
      dire: function (q) { const r = T(d(2 * q.c, 2)); return 5 * q.n + ' ÷ 5 = ' + q.n + '. La durée est 5 fois plus petite, donc la quantité d’eau aussi : ' + T(d(q.c, 1)) + ' ÷ 5 = ' + r + ', donc ' + r + ' L.'; }
    },
    { // c dixièmes d'euro par kilogramme
      tirer: tirerSuite(8),
      texte: function (q) { return [q.a + ' kg de pommes de terre coûtent ' + E(d(q.a * q.c, 1)) + '.', 'Combien coûtent ' + q.n + ' kg de ces pommes de terre ?', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [d(q.n * q.c, 1), 'Ta réponse', 'prix'] }; },
      dire: function (q) { const u = d(q.c, 1), prix = MEP.problemes6N5.prix; return '1 kg coûte ' + prix(d(q.a * q.c, 1)) + ' ÷ ' + q.a + ' = ' + prix(u) + ', donc ' + E(u) + '. ' + q.n + ' kg coûtent ' + q.n + ' × ' + prix(u) + ' = ' + prix(u.fois(q.n)) + ', donc ' + E(u.fois(q.n)) + '.'; }
    },
    {
      tirer: tirerSuite(3),
      texte: function (q) { return ['Une petite pompe envoie ' + T(d(8 * q.c, 1)) + ' L d’air dans un aquarium en ' + 4 * q.n + ' min. Son débit est régulier.', 'Quel volume d’air envoie-t-elle en ' + 3 * q.n + ' min ?', 'Réponse : {reponse} L']; },
      reponses: function (q) { return { reponse: [d(6 * q.c, 1)] }; },
      dire: function (q) { const u = T(d(2 * q.c, 1)), r = T(d(6 * q.c, 1)); return 4 * q.n + ' ÷ 4 = ' + q.n + '. En ' + q.n + ' min, elle envoie ' + T(d(8 * q.c, 1)) + ' ÷ 4 = ' + u + ', donc ' + u + ' L. En ' + 3 * q.n + ' min, c’est 3 fois plus : 3 × ' + u + ' = ' + r + ', donc ' + r + ' L.'; }
    },
    { // 4,4 kg coûtent c euros
      tirer: tirerSuite(8),
      texte: function (q) { return ['1,1 kg de tomates coûte ' + E(d(25 * q.c, 2)) + ' et 4,4 kg des mêmes tomates coûtent ' + q.c + ' €.', 'Combien coûtent 6,6 kg de ces tomates ?', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [d(15 * q.c, 1), 'Ta réponse', 'prix'] }; },
      dire: function (q) { const a = d(25 * q.c, 2), r = d(15 * q.c, 1), prix = MEP.problemes6N5.prix; return ['Solution 1 : 6,6 = 6 × 1,1. Le prix est 6 fois plus grand : 6 × ' + prix(a) + ' = ' + prix(r) + ', donc ' + E(r) + '.', 'Solution 2 : 6,6 = 4,4 + 2,2. 2,2 kg coûtent 2 fois moins que 4,4 kg : ' + q.c + ' ÷ 2 = ' + prix(d(5 * q.c, 1)) + '. ' + q.c + ' + ' + prix(d(5 * q.c, 1)) + ' = ' + prix(r) + ', donc ' + E(r) + '.']; }
    }
  ];

  const exo = {
    id: '6N5s1ex1',
    titre: 'Petits problèmes',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 4 ? ['calculatrice'] : []; }, // comme dans l’original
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
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Dans chaque situation, les deux grandeurs sont proportionnelles : si l’une est 3 fois plus grande, l’autre aussi.'), p('Exemple : 6 stylos identiques coûtent 9 €. Combien coûtent 18 stylos ? Et 2 stylos ? Et 5 stylos ?'),
        liste(['18 = 3 × 6 : on multiplie aussi le prix par 3. 3 × 9 = 27, donc 27 €.', '2 = 6 ÷ 3 : on divise aussi le prix par 3. 9 ÷ 3 = 3, donc 3 €.', '5 stylos : on cherche d’abord le prix d’un seul. 9 ÷ 6 = 1,50, donc 1,50 €. Puis 5 × 1,50 = 7,50, donc 7,50 €.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
