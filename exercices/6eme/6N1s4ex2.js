/*
 * 6N1s4ex2.js — « Entiers consécutifs »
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
    id: '6N1s4ex2',
    titre: 'Entiers consécutifs',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut compléter les deux cases !', incomplet: 'Réponse incomplète !', ecriture: 'Attention à l’écriture des nombres entiers ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { entiers: 'Les réponses attendues sont des nombres ENTIERS !', premier: 'Le premier entier est faux !', second: 'Le deuxième entier est faux !', faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.decimaux.tirerEncadre(numero, alea, 1); },
    verifier: function (q, r) {
      const codes = [r.a, r.b].map(MEP.decimaux.lireEntier), a = function (c) { return codes.indexOf(c) >= 0; };
      if (a('vide')) return codes[0] === codes[1] ? 'vide' : 'incomplet';
      if (a('ecriture')) return 'ecriture';
      if (a('zeros')) return 'zeros';
      if (a('decimal')) return 'entiers';
      const f = exo.fautes(q, r);
      return !f.length ? 'juste' : f.length === 2 ? 'faux' : f[0] === 'a' ? 'premier' : 'second';
    },
    fautes: function (q, r) {
      return [['a', q.entier], ['b', q.entier + 1]].filter(function (c) { return !MEP.nb(r[c[0]]).egale(c[1]); }).map(function (c) { return c[0]; });
    },
    solution: function (q) { return { a: MEP.saisi(q.entier), b: MEP.saisi(q.entier + 1) }; },
    explication: function (q) {
      return 'La partie entière de ' + MEP.nb(q.nombre).texte() + ' est ' + q.entier + '. L’entier qui vient juste après ' + q.entier + ' est ' + (q.entier + 1) + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = MEP.nb(q.nombre).texte();
      return [h('p', {}, 'Encadre le nombre ' + n + ' par deux entiers consécutifs.'), h('p', {}, [champ('a'), ' < ' + n + ' < ', champ('b')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), champs: { a: { max: 9, etiquette: 'Premier entier' }, b: { max: 9, etiquette: 'Deuxième entier' } } },
    exemples: function (q) {
      const s = exo.solution(q), t = function (n) { return MEP.saisi(n); };
      return [[{ a: s.a, b: '' }, 'incomplet'], [{ a: '1234', b: s.b }, 'ecriture'], [{ a: '00', b: s.b }, 'zeros'], [{ a: s.a, b: s.b + ',5' }, 'entiers'],
        [{ a: t(q.entier + 1), b: s.b }, 'premier'], [{ a: s.a, b: t(q.entier + 2) }, 'second'], [{ a: s.b, b: s.a }, 'faux']];
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Deux entiers consécutifs se suivent : 12 et 13, par exemple.'), h('p', {}, 'Un entier s’écrit sans virgule, et sans zéro inutile au début : 58, et non 058.'),
        h('p', {}, 'Le plus petit s’écrit à gauche. Le signe < se lit « est plus petit que ».'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', h('strong', {}, '249,604'), ' :']), h('ol', {}, [
        'La partie entière est 249 : c’est l’entier juste avant.',
        'L’entier qui suit 249 est 250 : c’est l’entier juste après.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On écrit : ', h('strong', {}, '249 < 249,604 < 250'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
