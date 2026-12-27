/*
 * 6N4s3ex2.js — « En calculant le quotient »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6N4s3ex2',
    titre: 'En calculant le quotient',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux ! Commence par calculer le quotient.', resultat: 'Le début est juste, mais pas le résultat !' },
    // d × e/f ; e/f est un nombre décimal non entier, avec deux chiffres au plus après la virgule.
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 49), alea.entier(2, 49), alea.entier(2, 49)]; }, function (c) {
        return c[1] % c[2] !== 0 && 100 * c[1] % c[2] === 0 && c[0] * c[1] <= 100 * c[2];
      });
      return { numero: numero, d: t[0], e: t[1], f: t[2], entierDevant: numero === 1 || numero > 2 && t[1] % 2 === 1 };
    },
    quotient: function (q) { return MEP.nb(q.e).divise(q.f); },
    justes: function (q) {
      const F = MEP.fractions, k = exo.quotient(q), res = k.fois(q.d);
      if (q.numero < 3) return [F.ecrire({ x: k, res: res })];
      const l = [F.ecrire({ x: q.d, y: k, res: res }), F.ecrire({ x: k, y: q.d, res: res })];
      return q.entierDevant ? l : l.reverse();
    },
    verifier: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).code; },
    fautes: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).fautes; },
    solution: function (q) { return exo.justes(q)[0]; },
    exemples: function (q) { return MEP.fractions.exemplesChaine(exo.justes(q)); },
    explication: function (q) {
      const F = MEP.fractions, k = exo.quotient(q).texte(), g = q.entierDevant;
      return ['On commence par le quotient : ' + q.e + ' ÷ ' + q.f + ' = ' + k + '. '].concat(g ? [q.d + ' × ', F.fr(q.e, q.f)] : [F.fr(q.e, q.f), ' × ' + q.d], [' = ' + (g ? q.d + ' × ' + k : k + ' × ' + q.d) + ' = ' + exo.quotient(q).fois(q.d).texte()]);
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, debut = q.entierDevant ? [q.d + ' × ', F.fr(q.e, q.f)] : [F.fr(q.e, q.f), ' × ' + q.d];
      const suite = q.numero === 1 ? [q.d + ' × ', champ('x')] : q.numero === 2 ? [champ('x'), ' × ' + q.d] : [champ('x'), ' × ', champ('y')];
      return [F.p(['Effectue le calcul en commençant par le quotient ', F.fr(q.e, q.f), ' :']), F.p(debut.concat(' = ', suite, ' = ', champ('res')))];
    },
    saisie: function (q) {
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: MEP.fractions.champs(q.numero < 3 ? { x: 'Quotient', res: 'Résultat' } : { x: 'Premier facteur', y: 'Deuxième facteur', res: 'Résultat' }, 6) };
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour multiplier un nombre par une fraction, on peut commencer par calculer le quotient.'), F.p(['Exemple : 60 × ', F.fr(4, 5)]),
        F.liste(['On calcule le quotient : 4 ÷ 5 = 0,8.', ['60 × ', F.fr(4, 5), ' = 60 × 0,8 = 48']]), F.p('Tu peux utiliser la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
