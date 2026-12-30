/*
 * 4N1s3ex4.js — « Divisions (bis) »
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
    id: '4N1s3ex4',
    titre: 'Divisions (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { e: R.permutation(alea, 10), f: R.permutation(alea, 10) }; },
    tirer: function (numero, alea, partie) {
      const e = partie.serie.e[numero - 1], f = partie.serie.f[numero - 1], s = alea.signe(), t = alea.signe(), R = MEP.relatifs4N1;
      // [dividende, rang], [diviseur, rang], [quotient, rang]
      const c = [[[10 * e], [10], [e]], [[e], [100], [e, 2]], [[f], [1, 1], [10 * f]], [[7 * e], [1, 2], [700 * e]], [[e], [1, 3], [1000 * e]], [[e, 1], [100], [e, 3]], [[9 * f], [f, 2], [900]],
        [[e * f], [f, 3], [1000 * e]], [[e, 2], [1, 3], [10 * e]], [[e * f, 2], [f, 3], [10 * e]]][numero - 1];
      return { a: R.dec(c[0][0], c[0][1], s < 0), b: R.dec(c[1][0], c[1][1], t < 0), v: R.dec(c[2][0], c[2][1], s !== t) };
    },
    modele: function (q) { const R = MEP.relatifs4N1; return { titre: 'Calcule.', virgule: true, lignes: [[MEP.nb(q.a).texte() + R.op('÷') + R.par(q.b) + ' = ', R.nombre('reponse', q.v)]] }; },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) { return MEP.relatifs4N1.expliquer(q.a, '÷', q.b, q.v); },
    aide: function (zone) {
      MEP.relatifs4N1.aideRegle(zone, '÷', ['−120 ÷ 1 000 = −0,12 : signes contraires. Diviser par 1 000 donne un nombre 1 000 fois plus petit.', '−12 ÷ (−0,01) = 1 200 : même signe. 12 ÷ 0,01 = 1 200 ÷ 1.', '0,6 ÷ (−0,02) = −30 : signes contraires. 0,6 ÷ 0,02 = 60 ÷ 2 = 30.']);
      MEP.relatifs4N1.aide(zone, ['Quand le diviseur est un nombre décimal, on multiplie les deux nombres par 10, 100 ou 1 000 : le quotient ne change pas.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
