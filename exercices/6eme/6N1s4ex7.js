/*
 * 6N1s4ex7.js — « Ordres croissant et décroissant »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PLACES = ['p1', 'p2', 'p3', 'p4', 'p5'];
  const croissant = function (q) { return q.signe === '<'; };

  const exo = {
    id: '6N1s4ex7',
    titre: 'Ordres croissant et décroissant',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Range les cinq nombres dans l’ordre demandé !', incomplet: 'Réponse incomplète !' },
    messages: {
      ordre: 'Attention à l’ordre demandé ! Relis la consigne !',
      faux: function (q, r) { return ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !'][exo.malPlaces(q, r).length]; }
    },
    tirer: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, x = c(), y = c(), z = c(), a = alea.entier(0, 9);
      const l = [ // dans l'ordre demandé
        function () { const b = a + c(); return [String(a), a + ',' + x, String(b), b + ',0' + y, b + ',' + x]; },
        function () { const n = c(), b = alea.entier(2, 9); return [n + ',' + b, n + ',' + (b - 1) + '9', n + ',0' + b, String(n), n - 1 + ',99']; },
        function () { const d = a + c(); return [String(a), a + ',' + x, a + ',' + x + '0' + y, d + ',0' + y, d + ',' + x]; },
        function () { const n = alea.entier(0, 98); return [n + 1 + ',' + x, n + ',' + x + y, n + ',' + x + '0' + y, n + ',' + x, n + ',0' + x]; },
        function () { return [a + ',00' + x, a + ',0' + x + y, a + ',' + x + '0' + y, a + ',' + x + y, a + ',' + x + y + z]; }
      ][numero - 1]();
      return { signe: numero % 2 ? '<' : '>', ranges: l, ordre: alea.melange(['0', '1', '2', '3', '4']) };
    },
    malPlaces: function (q, r) { return PLACES.filter(function (p, i) { return r[p] !== String(i); }); },
    verifier: function (q, r) {
      const vides = PLACES.filter(function (p) { return !r[p]; }).length;
      if (vides) return vides === 5 ? 'vide' : 'incomplet';
      if (!exo.malPlaces(q, r).length) return 'juste';
      return PLACES.every(function (p, i) { return r[p] === String(4 - i); }) ? 'ordre' : 'faux';
    },
    solution: function () { return { p1: '0', p2: '1', p3: '2', p4: '3', p5: '4' }; },
    explication: function (q) {
      return 'L’ordre ' + (croissant(q) ? 'croissant va du plus petit au plus grand : ' : 'décroissant va du plus grand au plus petit : ') + q.ranges.map(MEP.decimaux.espacer).join(' ' + q.signe + ' ') + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, suite = [];
      PLACES.forEach(function (p, i) { if (i) suite.push(' ' + q.signe + ' '); suite.push(champ(p)); });
      return [h('p', {}, ['Range dans l’ordre ', h('u', {}, croissant(q) ? 'croissant' : 'décroissant'), ' les cinq nombres ci-dessous.']), h('p', { 'class': 'phrase' }, suite)];
    },
    saisie: function (q) {
      const cibles = {};
      PLACES.forEach(function (p, i) { cibles[p] = { classe: 'petite', etiquette: 'Place ' + (i + 1) }; });
      return { type: 'etiquettes', cibles: cibles, etiquettes: q.ordre.map(function (n) { return [n, MEP.decimaux.espacer(q.ranges[n])]; }) };
    },
    exemples: function () {
      return [[{ p1: '4', p2: '3', p3: '2', p4: '1', p5: '0' }, 'ordre'], [{ p1: '1', p2: '0', p3: '2', p4: '3', p5: '4' }, 'faux'], [{ p1: '0', p2: '', p3: '', p4: '', p5: '' }, 'incomplet'],
        [{ p1: '1', p2: '2', p3: '3', p4: '4', p5: '0' }, 'faux']];
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['L’ordre ', h('strong', {}, 'croissant'), ' va du plus petit au plus grand, avec le signe <.']), h('p', {}, ['L’ordre ', h('strong', {}, 'décroissant'), ' va du plus grand au plus petit, avec le signe >.']),
        h('p', {}, 'Exemple dans l’ordre croissant : 120,4 ; 119,8 ; 120,06 ; 120,45.'), h('ol', {}, [
          'Compare les parties entières : 119,8 est le plus petit.',
          'Les autres ont la même partie entière. Compare les dixièmes : 120,06 a 0 dixième, il vient ensuite.',
          '120,4 et 120,45 ont 4 dixièmes. Compare les centièmes : 120,4 = 120,40, donc 120,4 < 120,45.'
        ].map(function (t) { return h('li', {}, t); })), h('p', {}, h('strong', {}, '119,8 < 120,06 < 120,4 < 120,45')));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
