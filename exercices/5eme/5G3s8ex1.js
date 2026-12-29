/*
 * 5G3s8ex1.js — « Combien de parallélogrammes »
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
    id: '5G3s8ex1',
    titre: 'Combien de parallélogrammes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'figures', 'exercices/communs/5G3compter'],
    remarques: { vide: 'Il faut saisir une réponse !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // De plus en plus de parallélogrammes. On tire d'abord leur nombre, puis une figure qui en a autant.
    tirer: function (numero, alea) { return { figure: alea.un(alea.un(MEP.compterParas.TIRAGE[numero - 1])) }; },
    tous: function (q) { return MEP.compterParas.tous(q.figure); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (r.length > 1 && r[0] === '0') return 'zeros';
      return Number(r) === exo.tous(q).length ? 'juste' : 'faux';
    },
    solution: function (q) { return String(exo.tous(q).length); },
    exemples: function (q) { const n = exo.tous(q).length; return [['0' + n, 'zeros'], [String(n - 1), 'faux'], [String(n + 1), 'faux'], ['0', 'faux']]; },
    explication: function (q) {
      const l = exo.tous(q), t = {}, noms = ['', 'un seul morceau', 'deux morceaux', 'trois morceaux', 'quatre morceaux', 'cinq morceaux', 'six morceaux'];
      l.forEach(function (p) { t[p.n] = (t[p.n] || 0) + 1; });
      const n = Object.keys(t);
      if (n.length === 1) return 'Il y a ' + l.length + ' parallélogrammes. Les boutons les montrent un par un.';
      return 'Il y a ' + n.map(function (k, i) { return t[k] + (i ? ' ' : ' parallélogrammes ') + (k === '1' ? 'd’' : 'de ') + noms[k]; }).join(', ').replace(/, ([^,]*)$/, ' et $1') + '. ' + n.map(function (k) { return t[k]; }).join(' + ') + ' = ' + l.length + '. Les boutons les montrent un par un.';
    },
    consigne: function () { return 'Combien vois-tu de parallélogrammes ? Compte les petits et les grands. Sur cette figure, je vois {reponse} parallélogrammes tracés.'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Nombre de parallélogrammes' },
    figure: function (q, zone) {
      const C = MEP.compterParas, d = C.dessiner(zone, q.figure, 'Figure formée de plusieurs parallélogrammes accolés');
      return { corriger: function () { C.montrer(zone, d, q.figure); } };
    },
    aide: function (zone) {
      const C = MEP.compterParas, h = MEP.html;
      const suite = [['1', '5 parallélogrammes d’un seul morceau'], ['2', '4 parallélogrammes de deux morceaux'], ['3', '2 parallélogrammes de trois morceaux']];
      zone.append(h('p', {}, 'Compte avec méthode : d’abord les parallélogrammes d’un seul morceau, puis ceux de deux morceaux, de trois morceaux… Exemple :'));
      const l = C.tous('aide');
      suite.forEach(function (s) {
        zone.append(h('p', { style: 'margin:10px 0 2px' }, s[1] + ' :'));
        const ligne = h('div', { style: 'display:flex;flex-wrap:wrap' });
        zone.append(ligne);
        l.filter(function (p) { return String(p.n) === s[0]; }).forEach(function (p) {
          const c = h('div', { style: 'width:19%;min-width:84px;margin:2px' }), d = C.dessiner(c, 'aide', s[1], true);
          C.contour(p.s, d.fond);
          ligne.append(c);
        });
      });
      zone.append(h('p', {}, 'En tout : 5 + 4 + 2 = 11 parallélogrammes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
