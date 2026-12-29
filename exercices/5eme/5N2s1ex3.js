/*
 * 5N2s1ex3.js — « Simplifications assistées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // À partir de la question 5 : le diviseur donné et le plus grand quotient possible.
  const DONNES = { 5: [7, 9], 6: [11, 9], 7: [13, 5], 8: [17, 5], 9: [19, 5], 10: [30, 8] };

  const exo = {
    id: '5N2s1ex3',
    titre: 'Simplifications assistées',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Les produits sont justes, mais pas la fraction simplifiée !' },
    // e/f se simplifie par g, son plus grand diviseur commun.
    tirer: function (numero, alea) {
      const F = MEP.fractions, d = DONNES[numero];
      if (d) {
        const t = F.jusqua(function () { return [alea.entier(1, d[1]), alea.entier(1, d[1])]; }, function (c) { return c[0] !== c[1] && F.pgcd(c[0], c[1]) === 1; });
        return { e: d[0] * t[0], f: d[0] * t[1], g: d[0] };
      }
      const t = F.jusqua(function () { return [alea.entier(1, 49), alea.entier(1, 49)]; }, function (c) {
        const g = F.pgcd(c[0], c[1]);
        return c[0] !== c[1] && g >= (numero < 3 ? 2 : 3) && g <= 6 && c[0] <= 10 * g && c[1] <= 10 * g;
      });
      return { e: t[0], f: t[1], g: F.pgcd(t[0], t[1]) };
    },
    attendus: function (q) { return { a: q.e / q.g, c: q.f / q.g, n: q.e / q.g, m: q.f / q.g }; },
    examiner: function (q, r) {
      const s = exo.attendus(q);
      return MEP.fractions5.examiner(r, ['a', 'c', 'n', 'm'], [], ['n', 'm'], function (v) { return { fautes: Object.keys(s).filter(function (n) { return v[n] !== s[n]; }) }; });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) { return MEP.fractions5.ecrire(exo.attendus(q)); },
    explication: function (q) { return MEP.fractions.assistee.explication(q); },
    consigne: function (q, champ) {
      const F = MEP.fractions;
      return [F.p('Complète les cases pour obtenir la fraction simplifiée :'),
        MEP.fractions5.ligne('', [F.fr(q.e, q.f), ' = ', MEP.fraction([champ('a'), ' × ' + q.g], [champ('c'), ' × ' + q.g]), ' = ', MEP.fraction(champ('n'), champ('m'))])];
    },
    saisie: function () { return MEP.fractions5.saisie({ a: 'Facteur du numérateur', c: 'Facteur du dénominateur', n: 'Numérateur simplifié', m: 'Dénominateur simplifié' }, 3); },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec;
      return [[A(s, { n: String(q.e / q.g + 1) }), 'resultat'], [A(s, { a: String(q.e / q.g + 1) }), 'faux'], [A(s, { m: '' }), 'incomplet'], [A(s, { c: '0' + s.c }), 'zeros']];
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour simplifier une fraction, on divise son numérateur et son dénominateur par un même nombre.'),
        F.p(['Exemple : simplifier ', F.fr(24, 64), ' par 8.']),
        F.liste(['On cherche dans la table de 8 : 24 = 3 × 8 et 64 = 8 × 8.', [F.fr(24, 64), ' = ', F.produits(3, 8, 8, 8), ' = ', F.fr(3, 8)]]),
        F.p('Pour un grand diviseur, tu peux chercher le quotient en essayant : 23 × 2 = 46, 23 × 3 = 69…'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
