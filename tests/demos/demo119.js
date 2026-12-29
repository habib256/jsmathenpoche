/*
 * tests/demos/demo119.js — brouillon non noté (facteurs, liste), point d’un graphique, colonne d’un tableau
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
    id: 'demo119',
    titre: 'Barrer pour s’aider, désigner',
    questions: 8,
    essais: 2,
    modules: ['zones', 'champs'],
    remarques: { vide: 'Il faut répondre !' },
    tirer: function (numero, alea) {
      const genre = (numero - 1) % 4, a = alea.entier(3, 9);
      if (genre === 0) return { genre: 0, p: 4 * a + '/9×15/' + 8 * a, n: '5', d: '6' };
      if (genre === 1) { const l = []; for (let i = 0; i < 28; i++) l.push(alea.entier(4, 19)); l.push(5); return { genre: 1, l: l, n: String(l.filter(function (v) { return v < 10; }).length) }; }
      const v = alea.parmi(6, [4, 6, 7, 9, 11, 12, 14, 16, 18]);
      return { genre: genre, v: v, n: v.indexOf(Math.max.apply(null, v)) };
    },
    consigne: function (q, champ) {
      if (q.genre === 0) return ['Barre si tu veux, puis donne le résultat le plus simple.', MEP.html('p', {}, [champ('aide'), ' = ', MEP.fraction(champ('n'), champ('d'))])];
      if (q.genre === 1) return ['Combien de valeurs sont inférieures à 10 ? ', champ('n'), MEP.html('div', {}, champ('liste'))];
      return q.genre === 2 ? 'Touche le point qui montre la meilleure note.' : ['Touche la colonne du plus grand effectif.', champ('zones')];
    },
    saisie: function (q) {
      if (q.genre === 0) return [{ type: 'zones:barrer', nom: 'aide', produit: q.p, restes: true, note: false }, { type: 'champs', touches: '1234567890'.split(''), champs: { n: { max: 3, etiquette: 'Numérateur' }, d: { max: 3, etiquette: 'Dénominateur' } } }];
      if (q.genre === 1) return [{ type: 'zones:liste', valeurs: q.l, classe: function (v) { return v < 10 ? 0 : null; } }, { type: 'champs', champs: { n: { max: 2 } } }];
      if (q.genre === 3) return { type: 'zones:tableau', toucher: 'colonnes', lignes: [['Classe'].concat(q.v.map(function (v, i) { return 'de ' + 10 * i + ' à ' + 10 * (i + 1); })), ['Effectif'].concat(q.v)] };
      const X = function (i) { return 110 + 100 * i; }, Y = function (v) { return 380 - 17 * v; };
      return { type: 'zones', zones: q.v.map(function (v, i) { return { id: 'p' + i, forme: ['point', [X(i), Y(v)]], etiquette: 'point du contrôle ' + (i + 1) }; }), fond: function (svg) {
        for (let v = 0; v <= 20; v += 2) { MEP.svg('path', { 'class': 'carreaux', d: 'M60 ' + Y(v) + 'H660' }, svg); MEP.svg('text', { 'class': 'legende petite', x: 40, y: Y(v), dy: '.35em' }, svg, String(v)); }
        q.v.forEach(function (v, i) { MEP.svg('text', { 'class': 'legende petite', x: X(i), y: 404 }, svg, 'C' + (i + 1)); });
        MEP.svg('path', { 'class': 'trait', d: 'M' + q.v.map(function (v, i) { return X(i) + ' ' + Y(v); }).join('L') }, svg);
      } };
    },
    figure: function (q, zone, champ) { if (q.genre === 2) zone.append(champ('zones')); else zone.hidden = true; },
    verifier: function (q, r) {
      if (q.genre > 1) return MEP.comparerZones(r, exo.solution(q).zones);
      if (q.genre === 1) return !r.n ? 'vide' : r.n === q.n ? 'juste' : 'faux';
      return !r.n || !r.d ? 'vide' : r.n === q.n && r.d === q.d ? 'juste' : 'faux';
    },
    solution: function (q) { return q.genre === 0 ? { n: q.n, d: q.d } : q.genre === 1 ? { n: q.n } : { zones: q.genre === 2 ? 'p' + q.n : 'c' + (q.n + 1) }; },
    explication: function (q) { return q.genre === 0 ? 'On simplifie avant de multiplier.' : q.genre === 1 ? 'Les valeurs à compter sont marquées A.' : 'C’est la plus grande valeur.'; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Barrer sert à ne pas compter deux fois la même valeur.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
