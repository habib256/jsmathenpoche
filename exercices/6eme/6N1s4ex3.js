/*
 * 6N1s4ex3.js — « Entiers intercalés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les entiers d'une réponse, triés ; les morceaux vides entre deux points-virgules sont ignorés, comme dans l'original.
  const morceaux = function (texte) { return texte.split(';').map(function (t) { return t.trim(); }).filter(function (t) { return t; }); };

  const exo = {
    id: '6N1s4ex3',
    titre: 'Entiers intercalés',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: {
      vide: 'Il faut écrire une réponse !', decimal: 'Écris une liste de nombres ENTIERS ! Relis les consignes.', ecriture: 'Écris correctement les entiers ! Relis les consignes.',
      zeros: 'Supprime les zéros inutiles !', double: 'Tu as écrit deux fois le même nombre !'
    },
    messages: {
      piege: 'Attention au piège ! Vérifie le plus petit et le plus grand nombre de ta liste.',
      manque: 'Écris TOUS les nombres entiers qui se trouvent entre les deux nombres décimaux !',
      dehors: 'Certains nombres entiers ne sont pas compris entre les deux nombres décimaux !'
    },
    tirer: function (numero, alea) {
      const T = MEP.decimaux.tirer, e = alea.entier, N = function (modele) { return Number(T(modele, alea)); };
      const t = [ // [entier du premier nombre, écart, partie décimale du premier, du second]
        function () { return [e(0, 9), e(3, 6), T('n', alea), T('n', alea)]; },
        function () { return [N('mn'), e(2, 6), T('n', alea), '0' + T('n', alea)]; },
        function () { return [0, e(3, 7), '0' + T('n', alea), T('n', alea)]; },
        function () { return [e(1, 9), e(3, 7), N('m') * 10 + 9, N('m') * 10 + 9]; },
        function () { return [N('m') * 10 + 9, e(2, 6), N('mn'), N('mn')]; },
        function () { const d = e(2, 6); return [e(1, 9) * 10 - d, d, N('mn'), N('mn')]; },
        function () { return [e(1, 9) * 10, e(2, 6), N('mmn'), N('mmn')]; },
        function () { return [e(1, 9) * 10 + 9, e(2, 4), N('mmn'), N('mmn')]; },
        function () { const d = e(2, 4); return [N('mn') * 10 + 1 - d, d, N('mmn'), N('mmn')]; },
        function () { return [N('mm') * 10 + 9, e(3, 6), N('mm') * 10 + 1, N('mm') * 10 + 9]; }
      ][numero - 1]();
      return { de: t[0], a: t[0] + t[1], n1: t[0] + ',' + t[2], n2: t[0] + t[1] + ',' + t[3] };
    },
    liste: function (q) { const l = []; for (let n = q.de + 1; n <= q.a; n++) l.push(n); return l; },
    verifier: function (q, reponse) {
      const l = morceaux(reponse), codes = l.map(MEP.decimaux.lireEntier), a = function (c) { return codes.indexOf(c) >= 0; };
      if (!l.length) return 'vide';
      if (l.some(function (t) { return t.indexOf(',') >= 0; })) return 'decimal';
      if (a('ecriture')) return 'ecriture';
      if (a('zeros')) return 'zeros';
      const n = l.map(function (t) { return Number(t.replace(/ /g, '')); }), attendus = exo.liste(q);
      if (n.some(function (x, i) { return n.indexOf(x) !== i; })) return 'double';
      const dehors = n.filter(function (x) { return attendus.indexOf(x) < 0; }), complet = n.length - dehors.length === attendus.length;
      if (!dehors.length) return complet ? 'juste' : 'manque';
      return complet && dehors.every(function (x) { return x === q.de || x === q.a + 1; }) ? 'piege' : 'dehors';
    },
    solution: function (q) { return exo.liste(q).map(function (n) { return MEP.saisi(n); }).join(' ; '); },
    explication: function (q) {
      const t = function (n) { return MEP.nb(n).texte(); };
      return t(q.de) + ' est plus petit que ' + t(q.n1) + ' : on commence à ' + t(q.de + 1) + '. ' + t(q.a) + ' est plus petit que ' + t(q.n2) + ', mais ' + t(q.a + 1) + ' est plus grand : on s’arrête à ' + t(q.a) + '.';
    },
    consigne: function (q) { return 'Les nombres entiers compris entre ' + MEP.nb(q.n1).texte() + ' et ' + MEP.nb(q.n2).texte() + ' sont : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890; ,'.split(''), max: 70, curseur: true, champs: { reponse: { classe: 'long' } } },
    // La liste est acceptée dans un autre ordre, ou sans espaces autour des points-virgules.
    autresJustes: function (q) { return [exo.liste(q).map(function (n) { return MEP.saisi(n); }).reverse().join(';')]; },
    exemples: function (q) {
      const l = exo.liste(q), j = function (x) { return x.map(function (n) { return MEP.saisi(n); }).join(' ; '); };
      return [[j([q.de].concat(l)), 'piege'], [j(l.concat(q.a + 1)), 'piege'], [j(l.slice(1)), 'manque'], [j(l.concat(q.a + 2)), 'dehors'], [j(l.concat(l[0])), 'double'], [';', 'vide'],
        [q.n1.replace(/ /g, ''), 'decimal'], ['1234 ; 5', 'ecriture'], ['05 ; 6', 'zeros'], [exo.autresJustes(q)[0], 'juste'], [j(l) + ' ;', 'juste']];
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Écris tous les nombres entiers compris entre les deux nombres décimaux.'), h('p', {}, ['Sépare-les par un point-virgule : ', h('strong', {}, '21 ; 22 ; 23')]),
        h('p', {}, 'Un entier s’écrit sans virgule, et sans zéro inutile au début. À partir de 1\u00a0000, laisse un espace entre les groupes de trois chiffres.'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple : les entiers compris entre ', h('strong', {}, '397,8'), ' et ', h('strong', {}, '401,2'), '.']), h('ol', {}, [
        'Cherche l’entier qui suit le premier nombre : 397 est trop petit, on commence à 398.',
        'Cherche l’entier qui précède le second nombre : 402 est trop grand, on s’arrête à 401.',
        'Écris tous les entiers de 398 à 401.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On écrit : ', h('strong', {}, '398 ; 399 ; 400 ; 401'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
