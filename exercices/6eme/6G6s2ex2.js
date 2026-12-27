/*
 * 6G6s2ex2.js — « Notations équivalentes »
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
    id: '6G6s2ex2',
    titre: 'Notations équivalentes',
    questions: 10,
    essais: 2,
    modules: ['champs'],
    remarques: { vide: 'Écris ta réponse avant de valider !', incomplet: 'Ta réponse est incomplète !', droite: 'Le nom de ta droite est mal écrit !' },
    messages: { double: 'Tu as inscrit deux fois le même point !', erreur1: 'Une erreur !', erreur2: 'Deux erreurs !', erreur3: 'Trois erreurs !' },
    // Énoncés : deux fois les cinq phrases, dans le désordre ; une phrase sur la symétrie se traduit avec la médiatrice, et réciproquement.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]).concat(alea.melange([1, 2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1];
      return { enonce: n, phrase: n < 4 ? alea.entier(4, 5) : alea.entier(1, 3), points: alea.lettres(2) };
    },
    ecrire: function (n, a, b, d, segment) {
      return [[a, ' et ', b, ' sont symétriques par rapport à la droite ', d, '.'], [a, ' est le symétrique de ', b, ' par rapport à la droite ', d, '.'], [a, ' est l’image du point ', b, ' dans la symétrie d’axe ', d, '.'],
        ['La droite ', d, ' est la médiatrice du segment ', segment, '.'], ['La médiatrice du segment ', segment, ' est la droite ', d, '.']][n - 1];
    },
    champsDe: function (q) { return q.phrase < 4 ? ['point1', 'point2', 'droite'] : q.phrase === 4 ? ['droite', 'segment'] : ['segment', 'droite']; },
    solution: function (q) { const p = q.points; return q.phrase < 4 ? { point1: p[0], point2: p[1], droite: '(d)' } : { droite: '(d)', segment: '[' + p.join('') + ']' }; },
    // Les deux points peuvent être échangés : la symétrie va dans les deux sens.
    autresJustes: function (q) { const p = q.points; return [q.phrase < 4 ? { point1: p[1], point2: p[0], droite: '(d)' } : { droite: '(d)', segment: '[' + p[1] + p[0] + ']' }]; },
    fautes: function (q, r) {
      const liste = [exo.solution(q)].concat(exo.autresJustes(q)).map(function (s) { return exo.champsDe(q).filter(function (c) { return r[c] !== s[c]; }); });
      return liste[1].length < liste[0].length ? liste[1] : liste[0];
    },
    verifier: function (q, r) {
      const c = exo.champsDe(q), vides = c.filter(function (n) { return !r[n]; }).length, f = exo.fautes(q, r);
      if (vides) return vides === c.length ? 'vide' : 'incomplet';
      if (r.droite === 'd') return 'droite';
      if (!f.length) return 'juste';
      return r.point1 && r.point1 === r.point2 ? 'double' : 'erreur' + f.length;
    },
    consigne: function (q, champ) {
      const p = q.points, h = MEP.html;
      return [h('p', {}, ['Énoncé : ', h('strong', {}, exo.ecrire(q.enonce, p[0], p[1], '(d)', '[' + p.join('') + ']').join(''))]), h('p', {}, 'Complète pour dire la même chose autrement :'),
        h('p', { 'class': 'phrase' }, exo.ecrire(q.phrase, q.phrase < 4 && champ('point1'), q.phrase < 4 && champ('point2'), champ('droite'), q.phrase > 3 && champ('segment')))];
    },
    saisie: { type: 'champs', avance: false, touches: function (q) { return ['(', ')', '[', ']', 'd'].concat(q.points.slice().sort()); },
      champs: function (q) { return exo.champsDe(q).reduce(function (o, n) { o[n] = { max: n === 'segment' ? 4 : n === 'droite' ? 3 : 1, etiquette: { point1: 'Premier point', point2: 'Second point', droite: 'Droite', segment: 'Segment' }[n] }; return o; }, {}); } },
    explication: function () { return 'Dire que deux points sont symétriques par rapport à une droite, c’est dire que cette droite est la médiatrice du segment qui les joint.'; },
    exemples: function (q) {
      const s = exo.solution(q), p = q.points, avec = function (r) { return Object.assign({}, s, r); };
      return q.phrase < 4 ? [[avec({ point2: p[0] }), 'double'], [avec({ droite: '[d]' }), 'erreur1'], [avec({ point1: 'd', droite: '[d]' }), 'erreur2'], [{ point1: 'd', point2: '(', droite: '[d]' }, 'erreur3'], [avec({ droite: 'd' }), 'droite'], [avec({ point1: '' }), 'incomplet']]
        : [[avec({ segment: '(' + p.join('') + ')' }), 'erreur1'], [avec({ segment: p.join('') }), 'erreur1'], [avec({ segment: p.join(''), droite: p[0] }), 'erreur2'], [avec({ droite: 'd' }), 'droite'], [avec({ segment: '' }), 'incomplet']];
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Quand on plie le long de la médiatrice d’un segment, ses deux extrémités se superposent : elles sont symétriques par rapport à cette droite.'),
        h('p', {}, 'Ces deux phrases disent donc la même chose :'),
        h('ul', {}, [h('li', {}, '« E et F sont symétriques par rapport à la droite (m). »'), h('li', {}, '« La droite (m) est la médiatrice du segment [EF]. »')]),
        h('p', {}, 'N’oublie pas les signes : [EF] est un segment, (m) est une droite, E est un point.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
