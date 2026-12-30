/*
 * 4N1s3ex7.js — « Signes de produits ou de quotients »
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
    id: '4N1s3ex7',
    titre: 'Signes de produits ou de quotients',
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: function (q) { return q.liste ? 'Il faut faire un choix !' : 'Il faut écrire une réponse !'; } },
    messages: { faux: 'Faux !' },
    // q.fractions : [facteurs du haut, facteurs du bas, signe − devant (vrai ou faux)] ; q.moins : un signe − devant le tout.
    tirer: function (numero, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, s = function (n) { return alea.signe() * n; }, l = [];
      const n1 = e(11, 18), n2 = e(11, 19), quatre = numero === 3 || numero === 5 || numero === 7;
      const x = [s(n1), -n2], y = [s(numero < 3 || numero === 4 || numero === 6 ? e(30, 39) : quatre ? e(10, 19) : e(20, 29))];
      const n4 = quatre ? e(2, 8) : e(1, 9);
      if (quatre) y.push(-n4);
      l.push(alea.entier(0, 1) ? [x, y, false] : [y, x, false]);
      if (numero === 4 || numero === 6 || numero > 7) l.push([[-n4], [s(e(30, 39))], false]);
      if (numero === 5 || numero === 7) l.push([[-e(10, 19)], [s(n4)], numero === 7]);
      if (numero > 7) l.push([[s(e(7, 9))], [s(e(12, 14))], false]);
      if (numero === 9) l.push([[-e(20, 22)], [e(1, 7)], false]);
      if (numero === 10) l.push([[e(20, 22)], [-e(1, 7)], true]);
      return { fractions: l, moins: numero === 3 || numero === 6 || numero === 7, liste: numero % 2 === 0 };
    },
    negatifs: function (q) { return q.fractions.reduce(function (n, f) { return n + (f[2] ? 1 : 0) + f[0].concat(f[1]).filter(function (x) { return x < 0; }).length; }, q.moins ? 1 : 0); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { const impair = exo.negatifs(q) % 2 === 1; return q.liste ? impair ? 'négatif' : 'positif' : impair ? '−' : '+'; },
    explication: function (q) { const n = exo.negatifs(q); return 'Il y a ' + n + ' signe' + (n > 1 ? 's' : '') + ' − dans cette écriture : c’est un nombre ' + (n % 2 ? 'impair, donc le nombre est négatif.' : 'pair, donc le nombre est positif.'); },
    consigne: function (q, champ) {
      const h = MEP.html, R = MEP.relatifs4N1, produit = function (l) { return l.map(function (n, i) { return i ? R.par(n) : MEP.nb(n).texte(); }).join(R.op('×')); };
      const calcul = [q.moins ? '− ' : ''];
      q.fractions.forEach(function (f, i) { const x = MEP.fraction(produit(f[0]), produit(f[1])); calcul.push(i ? R.op('×') : '', f[2] ? MEP.sommesRelatifs.bloc(['( − ', x, ' )']) : x); });
      return [h('p', { 'class': 'bilan' }, calcul), q.liste ? h('p', {}, 'Ce nombre est de signe :') : h('p', {}, ['Ce nombre a pour signe ', champ('reponse')])];
    },
    saisie: function (q) { return q.liste ? { type: 'choix', choix: [['positif', 'positif'], ['négatif', 'négatif']], colonnes: 2 } : { type: 'champs', touches: ['+', '−'], champs: { reponse: { max: 1, classe: 'chiffre', etiquette: 'Signe' } } }; },
    exemples: function (q) { const s = exo.solution(q); return [[{ '+': '−', '−': '+', positif: 'négatif', 'négatif': 'positif' }[s], 'faux']]; },
    aide: function (zone) {
      const f = MEP.fraction, li = function (l) { return MEP.html('span', {}, l); };
      MEP.relatifs4N1.aide(zone, ['Compte tous les signes −, au numérateur, au dénominateur et devant les fractions.', ['Si leur nombre est pair, le résultat est positif.', 'Si leur nombre est impair, le résultat est négatif.'], 'Exemples :',
        [li([f('−2 × (−5)', '−3'), ' est négatif : 3 signes −.']), li(['− ', f('2 × (−5)', '−3'), ' × ', f('−7', '4'), ' est positif : 4 signes −.'])]]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
