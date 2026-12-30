/*
 * 3N1s1ex3.js — « Critères de divisibilité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DIVISEURS = [2, 3, 5, 9, 10];

  const exo = {
    id: '3N1s1ex3',
    titre: 'Critères de divisibilité',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 1,
    remarques: { vide: 'Il faut cocher un bouton par ligne !', incomplet: 'Il faut cocher un bouton par ligne !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) {
      let n;
      do n = Math.pow(2, alea.entier(0, 4)) * Math.pow(3, alea.entier(0, 3)) * Math.pow(5, alea.entier(0, 2)) + (alea.entier(1, 3) === 1 ? alea.entier(1, 9) : 0);
      while (n <= 100 || n >= 9999 || partie.precedentes.some(function (q) { return q.n === n; }));
      return { numero: numero, n: n };
    },
    consigne: function (q, champ) {
      const h = MEP.html, un = q.numero < 6;
      return [h('p', {}, un ? 'Pour chaque phrase, coche Vrai ou Faux.' : ['Par quels nombres peut-on diviser le nombre ', h('strong', {}, String(q.n)), ' (sans reste) ? Coche Vrai ou Faux.'])].concat(DIVISEURS.map(function (d) {
        return h('div', { style: 'margin:8px 0' }, [h('strong', {}, un ? 'Le nombre ' + q.n + ' est divisible par ' + d + '. ' : 'par ' + d + ' '), champ('d' + d)]);
      }));
    },
    saisie: function (q) {
      const g = {};
      DIVISEURS.forEach(function (d) { g['d' + d] = { etiquette: q.n + ' est divisible par ' + d }; });
      return { type: 'choix', choix: [['V', 'Vrai'], ['F', 'Faux']], colonnes: 2, groupes: g };
    },
    solution: function (q) { const s = {}; DIVISEURS.forEach(function (d) { s['d' + d] = q.n % d ? 'F' : 'V'; }); return s; },
    fautes: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    verifier: function (q, r) {
      const n = DIVISEURS.filter(function (d) { return r['d' + d]; }).length;
      return n < 5 ? n ? 'incomplet' : 'vide' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    exemples: function (q) { return [[Object.assign(exo.solution(q), { d3: '' }), 'incomplet']]; },
    raisons: function (n) {
      const c = String(n).split('').map(Number), s = c.reduce(function (x, y) { return x + y; }, 0), u = n % 10;
      return DIVISEURS.map(function (d) {
        const oui = n % d === 0;
        return n + (oui ? ' est divisible par ' : ' n’est pas divisible par ') + d + ', car ' + (d === 3 || d === 9 ? c.join(' + ') + ' = ' + s + ' et ' + s + (oui ? ' est divisible par ' : ' n’est pas divisible par ') + d : 'son chiffre des unités est ' + u) + '.';
      });
    },
    explication: function (q) { return [MEP.arithmetique3N1.ul(exo.raisons(q.n))]; },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Un nombre entier est divisible :'), A.ul(['par 2 quand son chiffre des unités est 0, 2, 4, 6 ou 8 ;', 'par 5 quand son chiffre des unités est 0 ou 5 ;', 'par 10 quand son chiffre des unités est 0 ;', 'par 3 quand la somme de ses chiffres est divisible par 3 ;', 'par 9 quand la somme de ses chiffres est divisible par 9.']),
        A.p('Exemple avec 24 135 :'), A.ul(exo.raisons(24135)));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
