/*
 * 6N4s3ex4.js — « En commençant par la multiplication »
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
    id: '6N4s3ex4',
    titre: 'En commençant par la multiplication',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux ! Multiplie le nombre entier par le numérateur, et garde le dénominateur.', resultat: 'Le début est juste, mais pas le résultat !' },
    // d × e/f = (d × e)/f ; d/f a deux chiffres au plus après la virgule.
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 49), alea.entier(2, 49), alea.entier(2, 49)]; }, function (c) {
        return 100 * c[0] % c[2] === 0 && c[1] !== c[2] && c[0] !== c[2] && c[0] * c[1] < 100 * c[2];
      });
      return { numero: numero, d: t[0], e: t[1], f: t[2] };
    },
    justes: function (q) {
      const F = MEP.fractions, p = q.d * q.e, res = MEP.nb(p).divise(q.f), l = q.numero % 2 ? [q.d, q.e] : [q.e, q.d];
      return [l, l.slice().reverse()].map(function (c) { return F.ecrire(q.numero < 3 ? { a: c[0], b: c[1], p: p, res: res } : { a: c[0], b: c[1], m: q.f, p: p, m2: q.f, res: res }); });
    },
    verifier: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).code; },
    fautes: function (q, r) { return MEP.fractions.chaine(r, exo.justes(q)).fautes; },
    solution: function (q) { return exo.justes(q)[0]; },
    exemples: function (q) { return MEP.fractions.exemplesChaine(exo.justes(q)); },
    explication: function (q) {
      const F = MEP.fractions, p = MEP.nb(q.d * q.e), l = q.numero % 2 ? [q.d, q.e] : [q.e, q.d];
      return ['On multiplie d’abord : ' + l.join(' × ') + ' = ' + p.texte() + '. ', MEP.fraction(l.join(' × '), String(q.f)), ' = ', F.fr(p, q.f), ' = ' + p.divise(q.f).texte()];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, debut = q.numero % 2 ? [q.d + ' × ', F.fr(q.e, q.f)] : [F.fr(q.e, q.f), ' × ' + q.d], den = function (n) { return q.numero < 3 ? String(q.f) : champ(n); };
      return [F.p('Effectue le calcul en commençant par la multiplication :'),
        F.p(debut.concat(' = ', MEP.fraction([champ('a'), ' × ', champ('b')], den('m')), ' = ', MEP.fraction(champ('p'), den('m2')), ' = ', champ('res')))];
    },
    saisie: function (q) {
      const noms = q.numero < 3 ? { a: 'Premier facteur', b: 'Deuxième facteur', p: 'Produit', res: 'Résultat' } : { a: 'Premier facteur', b: 'Deuxième facteur', m: 'Dénominateur', p: 'Produit', m2: 'Dénominateur', res: 'Résultat' };
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: MEP.fractions.champs(noms, 6) };
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour multiplier un nombre par une fraction, on peut multiplier ce nombre par le numérateur, puis diviser par le dénominateur.'), F.p(['Exemple : 60 × ', F.fr(4, 5)]),
        F.liste(['On multiplie : 60 × 4 = 240.', ['60 × ', F.fr(4, 5), ' = ', MEP.fraction('60 × 4', '5'), ' = ', F.fr(240, 5)], 'On divise : 240 ÷ 5 = 48.']), F.p('Tu peux utiliser la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
