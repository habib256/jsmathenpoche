/*
 * 6N1s3ex1.js — « Écrire sous forme de fraction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : chiffres du numérateur (n non nul, c quelconque, m et z 0 une fois sur deux), chiffres après la virgule.
  const TIRAGES = [['mn', 1, 1], ['n', 1, 2], ['nn', 1, 2], ['mn', 2, 3], ['ncn', 1, 3], ['nzn', 1, 4], ['mzn', 2, 5], ['nccn', 2, 5], ['nzzn', 2, 5], ['mzcn', 3, 5]];

  const exo = {
    id: '6N1s3ex1',
    titre: 'Écrire sous forme de fraction',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: {
      vide: 'Il faut compléter le numérateur et le dénominateur !', incomplet: 'Réponse incomplète !', num: 'Le numérateur est mal écrit ! Relis les consignes.',
      den: 'Le dénominateur est mal écrit : c’est 10, 100, 1\u00a0000… Relis les consignes.', zeros: 'Supprime les zéros inutiles !'
    },
    messages: { simplifie: 'Ta fraction est égale au nombre, mais on peut la simplifier !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      return { num: Number(MEP.decimaux.tirer(t[0], alea)), zeros: alea.entier(t[1], t[2]) };
    },
    nombre: function (q) { return MEP.decimal(q.num, q.zeros).texte(); },
    verifier: function (q, r) {
      const n = MEP.decimaux.lire(r.num), vides = [r.num, r.den].filter(function (t) { return !t.trim(); }).length;
      if (vides) return vides === 2 ? 'vide' : 'incomplet';
      if (!MEP.decimaux.denominateur(r.den)) return 'den';
      if (n.code === 'ecriture') return 'num';
      if (n.code) return n.code;
      const den = MEP.nb(r.den), justeDen = MEP.decimaux.puissance(q.zeros);
      if (n.valeur.egale(q.num) && den.egale(justeDen)) return 'juste';
      return n.valeur.fois(justeDen).egale(den.fois(q.num)) ? 'simplifie' : 'faux';
    },
    fautes: function (q, r) {
      return [['num', MEP.nb(q.num)], ['den', MEP.decimaux.puissance(q.zeros)]].filter(function (c) { return !MEP.nb(r[c[0]]).egale(c[1]); }).map(function (c) { return c[0]; });
    },
    solution: function (q) { return { num: MEP.saisi(q.num), den: MEP.saisi(MEP.decimaux.puissance(q.zeros)) }; },
    explication: function (q) {
      const D = MEP.decimaux, n = MEP.nb(q.num).texte();
      return [exo.nombre(q) + ' a ' + D.apresVirgule(q.zeros) + ' après la virgule. C’est ' + n + ' ' + (q.num > 1 ? D.rang(-q.zeros) : D.rang(-q.zeros).replace(/s$/, '')) + ' : ', MEP.fraction(n, D.puissance(q.zeros).texte())];
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Écris ce nombre sous la forme d’une fraction décimale, avec le plus petit dénominateur possible :'),
        MEP.html('p', {}, [exo.nombre(q) + ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), champs: { num: { max: 9, etiquette: 'Numérateur' }, den: { max: 9, etiquette: 'Dénominateur' } } },
    exemples: function (q) {
      const s = exo.solution(q), D = MEP.decimaux;
      return [[{ num: MEP.saisi(MEP.nb(q.num).fois(10)), den: MEP.saisi(D.puissance(q.zeros + 1)) }, 'simplifie'], [{ num: s.num, den: '' }, 'incomplet'], [{ num: s.num, den: '20' }, 'den'],
        [{ num: s.num, den: '10000' }, 'den'], [{ num: '12 3', den: s.den }, 'num'], [{ num: '01', den: s.den }, 'zeros'], [{ num: s.num, den: MEP.saisi(D.puissance(q.zeros + 1)) }, 'faux'], [{ num: s.num, den: '1' }, 'faux']];
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Une fraction décimale a pour dénominateur 10, 100, 1\u00a0000, 10\u00a0000…'),
        h('p', {}, 'Le numérateur est un entier. Choisis le plus petit dénominateur possible.'),
        h('p', {}, 'Dans les grands nombres, laisse un espace entre les groupes de trois chiffres : 25\u00a0000 et non 25000. N’écris pas de zéro inutile au début.'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', h('strong', {}, '20,034'), ' :']), MEP.decimaux.tableau([['dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['2', '0', '0', '3', '4'], 1), h('ol', {}, [
        'Il y a trois chiffres après la virgule : le dernier est le chiffre des millièmes.',
        '20,034, c’est donc 20\u00a0034 millièmes.',
        'Le dénominateur est 1\u00a0000 : il a autant de zéros qu’il y a de chiffres après la virgule.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['20,034 = ', MEP.fraction(MEP.nb(20034).texte(), MEP.nb(1000).texte())]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
