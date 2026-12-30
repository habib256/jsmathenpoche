/*
 * 4N2s2ex1.js — « Compléter une égalité »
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
    id: '4N2s2ex1',
    titre: 'Compléter une égalité',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !', signe: 'Faux ! Regarde bien le signe !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    preparer: function (alea) { return { rang: alea.entier(0, 3) }; },
    // q.v : [e, f, g, h] avec e/f = g/h ; q.trou : rang du nombre à trouver, qui change à chaque question.
    tirer: function (numero, alea, partie) {
      const R = function () { return alea.entier(2, 101) * (numero > 5 ? alea.signe() : 1); };
      const v = MEP.fractions.jusqua(function () { const t = [R(), R(), R()]; return t.concat(t[1] * t[2] / t[0]); }, function (t) {
        return t[1] * t[2] % t[0] === 0 && Math.abs(t[3]) > 1 && Math.abs(t[3]) < 102 && t.every(function (n, i) { return t.indexOf(n) === i; });
      });
      return { v: v, trou: (partie.serie.rang - numero + 12) % 4 };
    },
    verifier: function (q, r) {
      const lu = MEP.fractions4N2.entier(r), bon = q.v[q.trou];
      return lu.code || (lu.valeur === bon ? 'juste' : lu.valeur === 0 && q.trou % 2 ? 'zero' : lu.valeur === -bon ? 'signe' : 'faux');
    },
    solution: function (q) { return MEP.fractions4N2.n(q.v[q.trou]); },
    // Rangs : les deux nombres à multiplier, puis celui par lequel on divise.
    calcul: function (q) { return [[1, 2, 3], [0, 3, 2], [0, 3, 1], [1, 2, 0]][q.trou].map(function (i) { return q.v[i]; }); },
    explication: function (q) {
      const R = MEP.fractions4N2, c = exo.calcul(q), x = q.v[q.trou];
      return ['Les produits en croix sont égaux : le nombre cherché, multiplié par ' + R.n(c[2]) + ', est égal à ' + R.fois(c[0], c[1]) + ' = ' + R.n(c[0] * c[1]) + '. Donc il est égal à ' + R.n(c[0] * c[1]) + ' ÷ ' + R.par(c[2]) + ' = ' + R.n(x) + ' : ',
        MEP.fractions.ensemble([R.fr([q.v[0], q.v[1]]), ' = ', R.fr([q.v[2], q.v[3]])]), '.'];
    },
    consigne: function (q, champ) {
      const t = q.v.map(function (n, i) { return i === q.trou ? champ('reponse') : MEP.fractions4N2.n(n); });
      return [MEP.fractions.p('Complète la case vide pour que l’égalité soit vraie :'), MEP.fractions.p(MEP.fractions.ensemble([MEP.fraction(t[0], t[1]), ' = ', MEP.fraction(t[2], t[3])]))];
    },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 6 },
    exemples: function (q) {
      const n = MEP.fractions4N2.n, x = q.v[q.trou], l = [[n(-x), 'signe'], [n(x + 1 || 200), x + 1 ? 'faux' : 'faux'], [(x < 0 ? '−0' : '0') + Math.abs(x), 'zeros'], ['4−', 'ecriture']];
      return q.trou % 2 ? l.concat([['0', 'zero']]) : l;
    },
    aide: function (zone) {
      const F = MEP.fractions, x = MEP.html('i', {}, 'x');
      zone.append(F.p('Si deux fractions sont égales, alors leurs produits en croix sont égaux.'),
        F.p(['Exemple : ', F.ensemble([F.fr(35, 49), ' = ', MEP.fraction(x, '224')]), '. On doit avoir 49 × ', x.cloneNode(true), ' = 35 × 224, donc ', F.ensemble([x.cloneNode(true), ' = ', MEP.fraction('35 × 224', '49'), ' = ', MEP.fraction('7 840', '49'), ' = 160']), '.']),
        F.p(['On trouve parfois plus vite avec une multiplication simple : ', F.ensemble([F.fr(14, 29), ' = ', F.produits(14, 11, 29, 11), ' = ', F.fr(154, 319)]), '.']),
        F.p(['Avec des nombres relatifs, on fait de même, en respectant la règle des signes : ', F.ensemble([F.fr(-14, 29), ' = ', F.produits(-14, '(−11)', 29, '(−11)'), ' = ', F.fr(154, -319)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
