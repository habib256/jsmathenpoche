/*
 * 6N1s3ex3.js — « Décomposition partie entière et décimale »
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
    id: '6N1s3ex3',
    titre: 'Décomposition partie entière et décimale',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: {
      vide: 'Il faut compléter toutes les cases !', incomplet: 'Réponse incomplète !', entier: 'La partie entière est mal écrite ! Relis les consignes.',
      num: 'Le numérateur est mal écrit ! Relis les consignes.', den: 'Le dénominateur est mal écrit : c’est 10, 100, 1\u00a0000… Relis les consignes.', zeros: 'Supprime les zéros inutiles !'
    },
    messages: {
      simplifie: 'L’égalité est vraie, mais on peut simplifier ta fraction !', partie: 'L’égalité est vraie, mais le premier nombre doit être la partie entière !', faux: 'Faux !'
    },
    tirer: function (numero, alea) { return MEP.decimaux.tirerSomme(numero, alea); },
    verifier: function (q, r) {
      const D = MEP.decimaux, noms = ['ent', 'num', 'den'], vides = noms.filter(function (n) { return !r[n].trim(); }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      const e = D.lire(r.ent), n = D.lire(r.num);
      if (!D.denominateur(r.den)) return 'den';
      if (n.code === 'ecriture') return 'num';
      if (e.code === 'ecriture') return 'entier';
      if (e.code || n.code) return 'zeros';
      const den = MEP.nb(r.den), juste = D.puissance(q.zeros);
      if (e.valeur.egale(q.entier) && n.valeur.egale(q.num) && den.egale(juste)) return 'juste';
      if (!e.valeur.fois(den).plus(n.valeur).fois(juste).egale(D.somme(q).fois(juste).fois(den))) return 'faux';
      return e.valeur.egale(q.entier) ? 'simplifie' : 'partie';
    },
    fautes: function (q, r) {
      return [['ent', q.entier], ['num', q.num], ['den', MEP.decimaux.puissance(q.zeros)]].filter(function (c) { return !MEP.nb(r[c[0]]).egale(c[1]); }).map(function (c) { return c[0]; });
    },
    solution: function (q) { return { ent: MEP.saisi(q.entier), num: MEP.saisi(q.num), den: MEP.saisi(MEP.decimaux.puissance(q.zeros)) }; },
    explication: function (q) {
      const D = MEP.decimaux, n = MEP.nb(q.num).texte();
      return ['La partie entière est ' + q.entier + '. Après la virgule, il y a ' + D.apresVirgule(q.zeros) + ' : c’est ' + n + ' ' + (q.num > 1 ? D.rang(-q.zeros) : D.rang(-q.zeros).replace(/s$/, '')) + '. ' + D.somme(q).texte() + ' = ' + q.entier + ' + ', MEP.fraction(n, D.puissance(q.zeros).texte())];
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Complète avec la partie entière, puis une fraction décimale, la plus simple possible :'),
        MEP.html('p', {}, [MEP.decimaux.somme(q).texte() + ' = ', champ('ent'), ' + ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), champs: { ent: { max: 7, etiquette: 'Partie entière' }, num: { max: 9, etiquette: 'Numérateur' }, den: { max: 9, etiquette: 'Dénominateur' } } },
    exemples: function (q) {
      const s = exo.solution(q), D = MEP.decimaux, avec = function (o) { return Object.assign({}, s, o); }, p = D.puissance(q.zeros);
      return [[avec({ num: MEP.saisi(MEP.nb(q.num).fois(10)), den: MEP.saisi(D.puissance(q.zeros + 1)) }), 'simplifie'], [avec({ ent: '0', num: MEP.saisi(D.somme(q).fois(p)) }), 'partie'],
        [avec({ den: '' }), 'incomplet'], [avec({ den: '1000' }), 'den'], [avec({ num: '1 2' }), 'num'], [avec({ ent: '1234' }), 'entier'], [avec({ ent: '0' + q.entier % 100 }), 'zeros'],
        [avec({ den: MEP.saisi(D.puissance(q.zeros + 1)) }), 'faux']];
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Le premier nombre est la partie entière. La fraction est une fraction décimale : son dénominateur est 10, 100, 1\u00a0000, 10\u00a0000…'),
        h('p', {}, 'Choisis le plus petit dénominateur possible.'),
        h('p', {}, 'Dans les grands nombres, laisse un espace entre les groupes de trois chiffres : 25\u00a0000 et non 25000. N’écris pas de zéro inutile au début.'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', h('strong', {}, '120,034'), ' :']), MEP.decimaux.tableau([['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['1', '2', '0', '0', '3', '4'], 2), h('ol', {}, [
        'Avant la virgule, on lit la partie entière : 120.',
        'Après la virgule, on lit 034, c’est-à-dire 34.',
        'Le dernier chiffre est au rang des millièmes : le dénominateur est 1\u00a0000.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['120,034 = 120 + ', MEP.fraction('34', MEP.nb(1000).texte())]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
