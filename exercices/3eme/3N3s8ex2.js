/*
 * 3N3s8ex2.js — « Substituer et identités remarquables »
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
    id: '3N3s8ex2',
    titre: 'Substituer et identités remarquables',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte']); },
    tirer: function (numero, alea) {
      const R = MEP.radicaux3N3s7;
      return R.jusqua(function () {
        const q = { numero: numero, a: 1, b: 0, c: alea.entier(1, 9), m: alea.entier(2, 10), v: 1 };
        let n = alea.entier(2, 10);
        if (numero > 3 && numero < 7) q.a = alea.entier(2, 10);
        if (numero === 1 || numero === 6) n = 1;
        if (numero === 7) { n = alea.entier(2, 9); q.a = -1; q.v = alea.entier(2, 9); q.m = alea.entier(2, 8); }
        if (numero > 7) { n = alea.entier(2, 6); q.a = alea.entier(2, 6); q.b = alea.entier(2, 6) * (numero === 8 ? 1 : -1); q.c = alea.entier(1, 5) * (numero === 8 ? 1 : -1); q.m = alea.entier(2, 8); q.v = alea.entier(2, 6); }
        q.u = [3, 5, 9, 10].indexOf(numero) >= 0 ? -n : n;
        if ([4, 5, 8, 10].indexOf(numero) >= 0) q.v = -q.v;
        return q;
      }, function (q) { return R.libre(q.m) && 2 * q.a * q.u * q.v + q.b * q.v !== 0; });
    },
    temps: function (q) { return [MEP.equations3N3s7.substituer(q)]; },
    aide: function (zone) {
      const f = function (t) { return MEP.formule(t, null, { bloc: true }); };
      MEP.radicaux3N3s7.aide(zone, ['On remplace $x$ par sa valeur entre parenthèses, puis on développe avec une identité remarquable :', f('(a+b)² = a²+2ab+b²'), f('(a−b)² = a²−2ab+b²'),
        'Exemple : $M = 3x²−x+1$ pour $x = 4−√(11)$.', '$x² = (4−√(11))² = 16−8√(11)+11 = 27−8√(11)$', '$M = 3×(27−8√(11))−(4−√(11))+1 = 81−24√(11)−4+√(11)+1 = 78−23√(11)$', 'Attention : le signe − devant une parenthèse change tous les signes de cette parenthèse.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
