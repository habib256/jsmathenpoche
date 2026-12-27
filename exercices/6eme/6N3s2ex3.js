/*
 * 6N3s2ex3.js — « Placer la virgule dans le produit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pour chaque facteur : plus petit et plus grand entier de départ, plus petit et plus grand nombre de décimales.
  const TIRAGES = [
    [[10, 100, 0, 1], [2, 10, 0, 1]], [[10, 100, 0, 1], [10, 100, 0, 1]], [[10, 100, 0, 2], [2, 10, 0, 1]], [[10, 100, 0, 2], [2, 10, 0, 1]],
    [[10, 100, 0, 2], [2, 10, 0, 2]], [[10, 100, 0, 2], [10, 100, 0, 2]], [[10, 100, 0, 3], [2, 10, 0, 3]], [[10, 100, 1, 4], [10, 100, 0, 3]],
    [[100, 1000, 0, 3], [10, 100, 0, 3]], [[1000, 10000, 1, 4], [10, 100, 1, 4]]
  ];

  const exo = {
    id: '6N3s2ex3',
    titre: 'Placer la virgule dans le produit',
    questions: 10,
    essais: 1,
    modules: ['nombres', 'operations-posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], f = t.map(function (x) {
        let n;
        do n = alea.entier(x[0], x[1]); while (n % 10 === 0);
        return n;
      });
      let e;
      do e = alea.melange(t.map(function (x) { return alea.entier(x[2], x[3]); })); while (!(e[0] + e[1]));
      // Assez de zéros à gauche pour le plus petit produit possible : leur nombre n'est donc pas un indice.
      const plus = t[0][3] + t[1][3] + 1;
      return { a: MEP.decimal(f[0], e[0]).texte(), b: MEP.decimal(f[1], e[1]).texte(), da: e[0], db: e[1], entiers: f, chiffres: String(f[0] * f[1]).padStart(plus, '0') };
    },
    remarques: { vide: 'Il faut placer la virgule !' },
    messages: { virgule: 'Ta virgule est mal placée !' },
    verifier: function (q, r) { return !r ? 'vide' : r === String(q.da + q.db) ? 'juste' : 'virgule'; },
    fautes: function () { return ['reponse']; },
    solution: function (q) { return String(q.da + q.db); },
    explication: function (q) {
      const n = q.da + q.db, p = MEP.decimal(q.entiers[0] * q.entiers[1], n), ecrit = p.texte(n), dire = function (k) { return k ? ' a ' + k + (k > 1 ? ' chiffres' : ' chiffre') : ' n’a pas de chiffre'; };
      return q.a + dire(q.da) + ' après la virgule, ' + q.b + dire(q.db) + ' après la virgule. Le produit en a ' + n + ' : ' + q.a + ' × ' + q.b + ' = ' + ecrit + (p.texte() === ecrit ? '' : ' = ' + p.texte()) + '.';
    },
    consigne: function (q, champ) {
      const p = function (t) { return MEP.html('p', {}, t); }, t = MEP.nb(q.entiers[0]).texte() + ' × ' + MEP.nb(q.entiers[1]).texte() + ' = ' + MEP.nb(q.entiers[0] * q.entiers[1]).texte();
      const l = [p('On sait que ' + t + '.'), p('Place la virgule pour obtenir le résultat de ' + q.a + ' × ' + q.b + '.'), champ('reponse')];
      if (q.chiffres[0] === '0') l.splice(2, 0, p('Les zéros écrits à gauche ne servent que si tu en as besoin.'));
      return l;
    },
    saisie: function (q) { return { type: 'virgule', chiffres: q.chiffres }; },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(p('Compte les chiffres après la virgule dans les deux facteurs. Le produit en a autant que les deux réunis.'),
        p('Exemple : 214 × 13 = 2 782. Pour 2,14 × 1,3 :'), p('2,14 a 2 chiffres après la virgule et 1,3 en a 1. Le produit en a 3 : 2,14 × 1,3 = 2,782.'),
        p('S’il n’y a pas assez de chiffres, on utilise des zéros à gauche : 0,03 × 0,2 = 0,006.'),
        p('Vérifie avec un ordre de grandeur : 2 × 1 = 2, et 2,782 est proche de 2.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
