/*
 * 6N4s3ex3.js — « En effectuant l’autre division »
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
    id: '6N4s3ex3',
    titre: 'En effectuant l’autre division',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux ! C’est le nombre entier qu’il faut diviser par le dénominateur.', resultat: 'Le début est juste, mais pas le résultat !' },
    // d × e/f = d/f × e ; e/f n'a pas d'écriture décimale courte, d/f a un chiffre au plus après la virgule.
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 49), alea.entier(2, 49), alea.entier(2, 49)]; }, function (c) {
        return 100 * c[1] % c[2] !== 0 && 10 * c[0] % c[2] === 0 && c[0] !== c[1] && c[1] !== c[2] && c[0] !== c[2] && c[0] * c[1] < 100 * c[2];
      });
      return { numero: numero, d: t[0], e: t[1], f: t[2] };
    },
    quotient: function (q) { return MEP.nb(q.d).divise(q.f); },
    justes: function (q) {
      const F = MEP.fractions, k = exo.quotient(q), res = k.fois(q.e);
      if (q.numero < 3) return [F.ecrire({ n: q.d, m: q.f, x: k, res: res })];
      return [F.ecrire({ n: q.d, m: q.f, w: q.e, x: k, y: q.e, res: res }), F.ecrire({ n: q.d, m: q.f, w: q.e, x: q.e, y: k, res: res })];
    },
    verifier: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).code; },
    fautes: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).fautes; },
    solution: function (q) { return exo.justes(q)[0]; },
    exemples: function (q) { return MEP.fractions.exemplesChaine(exo.justes(q)); },
    explication: function (q) {
      const F = MEP.fractions, k = exo.quotient(q).texte();
      return ['On divise ' + q.d + ' par ' + q.f + ' : ' + q.d + ' ÷ ' + q.f + ' = ' + k + '. ', F.fr(q.d, q.f), ' × ' + q.e + ' = ' + k + ' × ' + q.e + ' = ' + exo.quotient(q).fois(q.e).texte()];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, debut = q.numero % 2 ? [q.d + ' × ', F.fr(q.e, q.f)] : [F.fr(q.e, q.f), ' × ' + q.d], un = q.numero < 3;
      return [F.p(['Le quotient ', F.fr(q.e, q.f), ' n’est pas un nombre simple : effectue l’autre division.']),
        F.p(debut.concat(' = ', MEP.fraction(champ('n'), champ('m')), ' × ', un ? String(q.e) : champ('w'))), F.p([' = ', champ('x'), ' × ', un ? String(q.e) : champ('y'), ' = ', champ('res')])];
    },
    saisie: function (q) {
      const noms = q.numero < 3 ? { n: 'Numérateur', m: 'Dénominateur', x: 'Quotient', res: 'Résultat' } : { n: 'Numérateur', m: 'Dénominateur', w: 'Nombre entier', x: 'Premier facteur', y: 'Deuxième facteur', res: 'Résultat' };
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: MEP.fractions.champs(noms, 6) };
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour multiplier un nombre par une fraction, on peut diviser ce nombre par le dénominateur, puis multiplier par le numérateur.'), F.p(['Exemple : 60 × ', F.fr(4, 25), ' = ', F.fr(60, 25), ' × 4']),
        F.liste(['On effectue la division : 60 ÷ 25 = 2,4.', ['60 × ', F.fr(4, 25), ' = 2,4 × 4 = 9,6']]), F.p('Tu peux utiliser la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
