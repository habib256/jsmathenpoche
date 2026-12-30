/*
 * 4N1s3ex5.js — « Écriture fractionnaire »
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
    id: '4N1s3ex5',
    titre: 'Écriture fractionnaire',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { v: R.permutation(alea, 10), b: R.permutation(alea, 10) }; },
    // Questions 6, 8, 9 et 10 : un signe − devant la fraction.
    tirer: function (numero, alea, partie) { const v = partie.serie.v[numero - 1], b = partie.serie.b[numero - 1]; return { a: alea.signe() * v * b, b: alea.signe() * b, moins: numero === 6 || numero > 7 }; },
    valeur: function (q) { return (q.moins ? -1 : 1) * q.a / q.b; }, // entier : a est un multiple de b
    ecrit: function (q) { const t = function (n) { return MEP.nb(n).texte(); }; return [q.moins ? '− ' : '', { haut: t(q.a), bas: t(q.b) }]; },
    modele: function (q) { const R = MEP.relatifs4N1; return { titre: 'Calcule.', lignes: [[exo.ecrit(q).concat(' = '), R.nombre('reponse', exo.valeur(q))]] }; },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const R = MEP.relatifs4N1, v = exo.valeur(q), t = function (n) { return MEP.nb(n).texte(); }, n = (q.a < 0 ? 1 : 0) + (q.b < 0 ? 1 : 0) + (q.moins ? 1 : 0);
      return R.para(['La fraction est le quotient ' + t(q.a) + ' ÷ ' + R.par(q.b) + ' = ' + t(q.a / q.b) + (q.moins ? ', et le signe − placé devant donne son opposé : ' + t(v) : '') + '.',
        'On peut aussi compter les signes −, ici ' + n + ' : c’est un nombre ' + (n % 2 ? 'impair, le résultat est négatif.' : 'pair, le résultat est positif.')]);
    },
    aide: function (zone) {
      const f = MEP.fraction, li = function (l) { return MEP.html('span', {}, l); };
      MEP.relatifs4N1.aide(zone, ['Une fraction est un quotient : son numérateur divisé par son dénominateur. On compte les signes − du numérateur, du dénominateur et de devant la fraction : si leur nombre est pair, le résultat est positif ; s’il est impair, le résultat est négatif.', 'Exemples :',
        [li([f('−48', '−12'), ' = 4 : deux signes −, le résultat est positif.']), li([f('48', '−12'), ' = −4 : un signe −, le résultat est négatif.']), li(['− ', f('48', '−12'), ' = 4 : deux signes −, le résultat est positif.'])]]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
