/*
 * 6N4s4ex3.js — « Petits problèmes avec des % »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const T = function (n) { return MEP.fractions.texte(n); };
  const part = function (p, n) { return MEP.decimal(p * n, 2); }; // p % de n
  const entier = function (p, n) { return p * n % 100 === 0; };
  const calcul = function (p, n) { return p + ' % de ' + T(n) + ' : ' + p + ' × ' + T(n) + ' ÷ 100 = ' + part(p, n).texte(); };
  const prix = function (n) { return MEP.fractions.prix(n); }; // 6,3 -> 6,30
  const calculPrix = function (p, n) { return p + ' % de ' + T(n) + ' : ' + p + ' × ' + T(n) + ' ÷ 100 = ' + prix(part(p, n)); };
  const tirage = function (f, si) { return MEP.fractions.jusqua(f, si); };

  // Un problème par question. partie : résultat intermédiaire souvent donné à la place de la réponse.
  const PROBLEMES = [
    {
      tirer: function (alea) { return tirage(function () { return { p: alea.un([10, 15, 20]), n: alea.entier(360, 1219) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Pour chaque téléviseur vendu, un vendeur perçoit ' + q.p + ' % du prix.', 'Quelle somme perçoit-il pour un téléviseur qui coûte ' + T(q.n) + ' € ?']; }, unite: '€',
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return calculPrix(q.p, q.n) + '. Il perçoit ' + prix(part(q.p, q.n)) + ' €.'; }
    },
    {
      tirer: function (alea) { return { p: alea.entier(2, 9), n: 100 * alea.entier(20, 98) }; },
      texte: function (q) { return ['Dans une usine de transistors (des composants électroniques), ' + q.p + ' % des transistors fabriqués sont défectueux.', 'Sur ' + T(q.n) + ' transistors fabriqués, combien sont défectueux ?']; }, unite: 'transistors',
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return calcul(q.p, q.n) + '. Il y a ' + part(q.p, q.n).texte() + ' transistors défectueux.'; }
    },
    {
      tirer: function (alea) { return tirage(function () { return { l: 10 * alea.entier(2, 9), L: 10 * alea.entier(2, 9), p: alea.entier(20, 60) }; }, function (t) { return t.l < t.L; }); },
      texte: function (q) { return ['Un terrain rectangulaire mesure ' + q.L + ' m de long et ' + q.l + ' m de large. On en cultive ' + q.p + ' %.', 'Quelle est l’aire de la partie cultivée ?']; }, unite: 'm²',
      partie: function (q) { return MEP.nb(q.l * q.L); },
      reponse: function (q) { return part(q.p, q.l * q.L); }, dire: function (q) { return 'Aire du terrain : ' + q.L + ' × ' + q.l + ' = ' + T(q.l * q.L) + ' m². ' + calcul(q.p, q.l * q.L) + '. L’aire cultivée est ' + part(q.p, q.l * q.L).texte() + ' m².'; }
    },
    {
      tirer: function (alea) { return { n: 10000 * alea.entier(10, 88), p: alea.entier(2, 24) }; },
      texte: function (q) { return ['En vingt ans, la population d’une ville de ' + T(q.n) + ' habitants a augmenté de ' + q.p + ' %.', 'De combien d’habitants la population a-t-elle augmenté ?']; }, unite: 'habitants',
      partie: function (q) { return part(100 + q.p, q.n); },
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return calcul(q.p, q.n) + '. La population a augmenté de ' + part(q.p, q.n).texte() + ' habitants.'; }
    },
    {
      tirer: function (alea) { return tirage(function () { return { p: alea.entier(2, 34), n: alea.entier(10, 88) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Yann aime jouer au basket. En moyenne, ' + q.p + ' % de ses lancers sont réussis.', 'Combien de paniers peut-il espérer réussir en lançant ' + q.n + ' fois le ballon ?']; }, unite: 'paniers',
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return calcul(q.p, q.n) + '. Nombre de paniers espéré : ' + part(q.p, q.n).texte() + '.'; }
    },
    {
      tirer: function (alea) { return tirage(function () { return { n: 100 * alea.entier(10, 98), p1: alea.entier(2, 34), p2: alea.entier(2, 34) }; }, function (t) { return t.p1 + t.p2 >= 60; }); },
      texte: function (q) { return ['Une bibliothèque possède ' + T(q.n) + ' ouvrages : ' + q.p1 + ' % de romans, ' + q.p2 + ' % de livres scientifiques, et le reste en bandes dessinées.', 'Combien y a-t-il de bandes dessinées ?']; }, unite: 'bandes dessinées',
      partie: function (q) { return part(q.p1 + q.p2, q.n); },
      reponse: function (q) { return part(100 - q.p1 - q.p2, q.n); },
      dire: function (q) { const r = 100 - q.p1 - q.p2; return 'Pourcentage de bandes dessinées : 100 − ' + q.p1 + ' − ' + q.p2 + ' = ' + r + ', donc ' + r + ' %. ' + calcul(r, q.n) + '.'; }
    },
    {
      tirer: function (alea) { return tirage(function () { return { n: 50 * alea.entier(5, 19), p: 5 * alea.entier(3, 8) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Sur la boîte d’un fromage de ' + q.n + ' g, il est indiqué : « ' + q.p + ' % de matière grasse ».', 'Quelle est la masse de matière grasse dans ce fromage ?']; }, unite: 'g',
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return calcul(q.p, q.n) + '. Il contient ' + part(q.p, q.n).texte() + ' g de matière grasse.'; }
    },
    { // n : prix du litre en centimes ; le nouveau prix a au plus trois chiffres après la virgule
      tirer: function (alea) { return tirage(function () { return { n: alea.entier(120, 170), p: alea.entier(2, 16) }; }, function (t) { return t.n * t.p % 10 === 0; }); },
      texte: function (q) { return ['Une station-service vend le gazole ' + MEP.decimal(q.n, 2).texte(2) + ' € le litre. Son prix augmente de ' + q.p + ' % samedi.', 'Quel sera le nouveau prix d’un litre de gazole ?']; }, unite: '€',
      partie: function (q) { return MEP.decimal(q.n * q.p, 4); },
      reponse: function (q) { return MEP.decimal(q.n * (100 + q.p), 4); },
      dire: function (q) {
        const a = prix(MEP.decimal(q.n, 2)), h = prix(MEP.decimal(q.n * q.p, 4));
        return 'Augmentation : ' + q.p + ' % de ' + a + ', c’est ' + q.p + ' × ' + a + ' ÷ 100 = ' + h + '. Nouveau prix : ' + a + ' + ' + h + ' = ' + prix(MEP.decimal(q.n * (100 + q.p), 4)) + ' €.';
      }
    },
    {
      tirer: function (alea) { return tirage(function () { return { p: 5 * alea.entier(1, 12), n: alea.entier(38, 150) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Un magasin affiche : « Remise de ' + q.p + ' % sur tous les articles ». Une paire de chaussures coûtait ' + q.n + ' € avant la remise.', 'Quel est son nouveau prix ?']; }, unite: '€',
      partie: function (q) { return part(q.p, q.n); },
      reponse: function (q) { return part(100 - q.p, q.n); }, dire: function (q) { return 'Remise : ' + calculPrix(q.p, q.n) + '. Nouveau prix : ' + q.n + ' − ' + prix(part(q.p, q.n)) + ' = ' + prix(part(100 - q.p, q.n)) + ' €.'; }
    },
    { // n élèves ; p1 % sans réponse, p2 % de réponses fausses
      tirer: function (alea) {
        return tirage(function () { return { n: alea.entier(18, 36), p1: alea.entier(1, 38), p2: alea.entier(1, 38) }; }, function (t) {
          const k = (100 - t.p1 - t.p2) * t.n / 100;
          return t.p1 + t.p2 <= 50 && entier(t.p1, t.n) && entier(t.p2, t.n) && k >= 8 && k <= 20;
        });
      },
      texte: function (q) { return ['Au devoir de mathématiques, ' + q.p1 + ' % des élèves de la classe n’ont pas résolu le problème, ' + q.p2 + ' % ont donné un résultat faux, et les ' + part(100 - q.p1 - q.p2, q.n).texte() + ' autres élèves l’ont réussi.', 'Combien y a-t-il d’élèves dans cette classe ?']; }, unite: 'élèves',
      reponse: function (q) { return MEP.nb(q.n); },
      dire: function (q) {
        const r = 100 - q.p1 - q.p2, k = part(r, q.n).texte();
        return 'Pourcentage d’élèves qui ont réussi : 100 − ' + q.p1 + ' − ' + q.p2 + ' = ' + r + '. Donc ' + r + ' % de la classe, c’est ' + k + ' élèves. 1 % : ' + k + ' ÷ ' + r + ' = ' + part(1, q.n).texte() + ' ; 100 % : 100 × ' + part(1, q.n).texte() + ' = ' + q.n + '. Il y a ' + q.n + ' élèves.';
      }
    }
  ];

  const exo = {
    id: '6N4s4ex3',
    titre: 'Petits problèmes avec des %',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', partie: 'Faux ! Relis la question : ce n’est pas ce nombre que l’on demande.' },
    tirer: function (numero, alea) { return Object.assign({ numero: numero }, PROBLEMES[numero - 1].tirer(alea)); },
    probleme: function (q) { return PROBLEMES[q.numero - 1]; },
    verifier: function (q, r) {
      const p = exo.probleme(q), code = MEP.fractions[p.unite === '€' ? 'verifierPrix' : 'verifierNombre'](r, p.reponse(q));
      return code === 'faux' && p.partie && MEP.nb(r).egale(p.partie(q)) ? 'partie' : code;
    },
    solution: function (q) { const p = exo.probleme(q); return p.unite === '€' ? MEP.fractions.saisirPrix(p.reponse(q)) : MEP.saisi(p.reponse(q)); },
    explication: function (q) { return MEP.fractions.coller(exo.probleme(q).dire(q)); },
    consigne: function (q, champ) { const p = exo.probleme(q); return [].concat(p.texte(q)).map(MEP.fractions.p).concat(MEP.fractions.p(['Réponse : ', champ('reponse'), ' ' + p.unite])); },
    exemples: function (q) {
      const p = exo.probleme(q);
      return MEP.fractions.exemplesNombre(p.reponse(q)).concat(p.partie && !MEP.nb(p.partie(q)).egale(p.reponse(q)) ? [[MEP.saisi(p.partie(q)), 'partie']] : []);
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8 },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Exemple : 30 % des 250 places d’une salle sont réservées. 30 % de 250, c’est ', F.fr(30, 100), ' × 250.']),
        F.liste(['Avec l’écriture décimale : 0,3 × 250 = 75.', ['En multipliant d’abord : ', F.fr(7500, 100), ' = 75.'], 'Il y a 75 places réservées.']),
        F.p('Relis ensuite la question. S’il faut le nombre de places libres, on continue : 250 − 75 = 175. Pour une augmentation, on ajoute.'),
        F.p('Quand on partage un groupe entier en plusieurs parties, la somme des pourcentages est 100 %.'), F.p('Tu peux utiliser la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
