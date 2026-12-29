/*
 * 5N2s2ex4.js — « Comparer (même dénominateur ou numérateur) »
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
    id: '5N2s2ex4',
    titre: 'Comparer (même dénominateur ou numérateur)',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    // Deux nombres proches et différents, de même dénominateur ou de même numérateur (meme) ; en dixièmes aux questions 9 et 10.
    tirer: function (numero, alea) {
      const dix = numero > 8, max = dix ? 999 : 99, meme = alea.un(['bas', 'haut']);
      const t = MEP.fractions.jusqua(function () {
        const x = alea.entier(meme === 'bas' ? 2 : 1, max), a = alea.entier(meme === 'bas' ? 1 : 2, max), b = alea.entier(meme === 'bas' ? 1 : 2, max);
        return meme === 'bas' ? [a, x, b, x] : [x, a, x, b];
      }, function (c) { return c[0] !== c[1] && c[0] * c[3] !== c[2] * c[1] && 10 * Math.abs(c[0] * c[3] - c[2] * c[1]) <= c[1] * c[3]; });
      return { meme: meme, decimaux: dix, n: t.map(function (x) { return MEP.decimal(x, dix ? 1 : 0).texte(); }) };
    },
    solution: function (q) { return MEP.fractions5.SIGNES[MEP.nb(q.n[0]).fois(q.n[3]).compare(MEP.nb(q.n[2]).fois(q.n[1])) + 1]; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    saisie: { type: 'choix', colonnes: 3, choix: ['<', '=', '>'].map(function (s) { return [s, s]; }) },
    explication: function (q) {
      const s = exo.solution(q), bas = q.meme === 'bas', x = bas ? q.n[0] : q.n[1], y = bas ? q.n[2] : q.n[3], t = MEP.nb(x).compare(y) < 0 ? '<' : '>';
      return ['Ces deux ' + (q.decimaux ? 'nombres' : 'fractions') + ' ont le même ' + (bas ? 'dénominateur : le plus grand nombre est celui qui a le plus grand numérateur' : 'numérateur : le plus grand nombre est celui qui a le plus petit dénominateur') + '. ' + x + ' ' + t + ' ' + y + ', donc ',
        MEP.fractions.ensemble([MEP.fraction(q.n[0], q.n[1]), ' ' + s + ' ', MEP.fraction(q.n[2], q.n[3])]), '.'];
    },
    consigne: function (q) {
      return [MEP.fractions.p('Choisis le bon symbole pour comparer ' + (q.decimaux ? 'les deux nombres en écriture fractionnaire :' : 'les deux fractions :')),
        MEP.html('p', { 'class': 'bilan' }, [MEP.fraction(q.n[0], q.n[1]), ' … ', MEP.fraction(q.n[2], q.n[3])])];
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.liste([['Même dénominateur : les parts ont la même taille. La plus grande fraction est celle qui a le plus grand numérateur. Exemple : ', F.fr(3, 7), ' < ', F.fr(5, 7), ', car 3 < 5.'],
        ['Même numérateur : il y a autant de parts. Plus le dénominateur est grand, plus les parts sont petites. La plus grande fraction est celle qui a le plus petit dénominateur. Exemple : ', F.fr(2, 3), ' > ', F.fr(2, 9), ', car 3 < 9.']]),
        F.p('Ces règles sont vraies aussi quand les nombres sont décimaux.'), F.p('Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
