/*
 * 6N4s5ex3.js — « Problèmes et pourcentages »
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
    { // n : prix en dixièmes d'euro ; le nouveau prix a au plus un chiffre après la virgule
      tirer: function (alea) { return tirage(function () { return { n: alea.entier(50, 98), p: alea.entier(3, 9) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Dans un restaurant, le plat du jour coûte ' + MEP.decimal(q.n, 1).texte(2) + ' €. Son prix augmente de ' + q.p + ' % samedi.', 'Quel sera le nouveau prix du plat du jour ?']; }, unite: '€',
      partie: function (q) { return MEP.decimal(q.p * q.n, 3); },
      reponse: function (q) { return MEP.decimal((100 + q.p) * q.n, 3); },
      dire: function (q) { const a = prix(MEP.decimal(q.n, 1)), h = prix(MEP.decimal(q.p * q.n, 3)); return 'Augmentation : ' + q.p + ' × ' + a + ' ÷ 100 = ' + h + '. Nouveau prix : ' + a + ' + ' + h + ' = ' + prix(MEP.decimal((100 + q.p) * q.n, 3)) + ' €.'; }
    },
    {
      tirer: function (alea) { return tirage(function () { return { n: alea.entier(35, 84), p: alea.un([20, 30, 40]) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Un magasin affiche : « Remise de ' + q.p + ' % sur tous les articles ». Katia choisit une paire de chaussures qui coûtait ' + q.n + ' € avant la remise.', 'Quel est son nouveau prix ?']; }, unite: '€',
      partie: function (q) { return part(q.p, q.n); },
      reponse: function (q) { return part(100 - q.p, q.n); }, dire: function (q) { return 'Remise : ' + calculPrix(q.p, q.n) + '. Nouveau prix : ' + q.n + ' − ' + prix(part(q.p, q.n)) + ' = ' + prix(part(100 - q.p, q.n)) + ' €.'; }
    },
    { // tout : nombre d'élèves, donnée inutile
      tirer: function (alea) { return tirage(function () { return { n: alea.entier(400, 499), tout: alea.entier(700, 799), p: alea.entier(15, 29) }; }, function (t) { return entier(t.p, t.n); }); },
      texte: function (q) { return ['Dans un collège de ' + q.tout + ' élèves, il y a ' + q.n + ' filles. ' + q.p + ' % des filles apprennent le latin.', 'Combien de filles apprennent le latin ?']; }, unite: 'filles',
      reponse: function (q) { return part(q.p, q.n); }, dire: function (q) { return 'On prend le pourcentage des filles, pas de tous les élèves. ' + calcul(q.p, q.n) + '.'; }
    },
    { // n élèves, p % de garçons, s % de sportifs parmi eux
      tirer: function (alea) { return tirage(function () { return { n: alea.entier(50, 149), p: alea.entier(40, 60), s: alea.entier(40, 70) }; }, function (t) { return entier(t.p, t.n) && entier(t.s, t.p * t.n / 100); }); },
      texte: function (q) { return ['Un groupe de ' + q.n + ' élèves compte ' + q.p + ' % de garçons. ' + q.s + ' % de ces garçons font du sport en club.', 'Combien de garçons de ce groupe font du sport en club ?']; }, unite: 'garçons',
      partie: function (q) { return part(q.p, q.n); },
      reponse: function (q) { return part(q.s, q.p * q.n / 100); }, dire: function (q) { return 'Garçons : ' + calcul(q.p, q.n) + '. Garçons qui font du sport en club : ' + calcul(q.s, q.p * q.n / 100) + '.'; }
    },
    { // n élèves ; p1 % sans réponse, p2 % de réponses fausses
      tirer: function (alea) {
        return tirage(function () { return { n: alea.entier(20, 36), p1: alea.entier(15, 50), p2: alea.entier(15, 50) }; }, function (t) {
          return entier(t.p1, t.n) && entier(t.p2, t.n) && (100 - t.p1 - t.p2) * t.n >= 200;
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
    id: '6N4s5ex3',
    titre: 'Problèmes et pourcentages',
    questions: 5,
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
      return MEP.fractions.exemplesNombre(p.reponse(q)).concat(p.partie && !MEP.nb(p.partie(q)).egale(p.reponse(q)) ? [[MEP.saisi(p.partie(q)), 'partie']] : [], p.unite === '€' && p.reponse(q).decimales === 1 ? [[MEP.saisi(p.reponse(q)) + '0', 'juste']] : []);
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8 },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Trois exemples :'), F.liste([
        'Une augmentation. Un livre coûte 12 € et son prix augmente de 5 %. 5 % de 12 : 5 × 12 ÷ 100 = 0,60. Nouveau prix : 12 + 0,60 = 12,60 €. Pour une remise, on soustrait.',
        'Un pourcentage d’une partie. Sur 200 livres, 40 % sont des romans et 25 % de ces romans sont policiers. Romans : 40 × 200 ÷ 100 = 80. Romans policiers : 25 × 80 ÷ 100 = 20.',
        'Retrouver le total. 30 % d’un groupe, c’est 12 personnes. 10 %, c’est 12 ÷ 3 = 4 personnes. 100 %, c’est 10 × 4 = 40 personnes.']),
        F.p('Cherche toujours de quoi on prend le pourcentage. Un énoncé peut contenir un nombre qui ne sert pas.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
