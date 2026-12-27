/*
 * demo1.js — champs dans un tableau, décimaux, unités, liste, fraction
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
    id: 'demo1',
    titre: 'Démonstration : champs',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres'],
    outils: ['calculatrice'],
    remarques: { vide: 'Complète le tableau !', incomplet: 'Il manque une réponse !', ecriture: 'Un nombre est mal écrit !' },
    messages: { unite: 'Tu as oublié l’unité !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { prix: MEP.decimal(alea.entier(101, 999), 2), nombre: alea.entier(2, 9), num: alea.entier(1, 6) }; },
    verifier: function (q, r) {
      const s = exo.solution(q), noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (!/[€]$/.test(r.total)) return 'unite';
      const lu = MEP.lireNombre(r.total.replace('€', ''));
      if (!lu.valeur) return 'ecriture';
      return lu.valeur.egale(q.prix.fois(q.nombre)) && noms.every(function (n) { return n === 'total' || r[n] === s[n]; }) ? 'juste' : 'faux';
    },
    fautes: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    solution: function (q) { return { total: q.prix.fois(q.nombre).texte(2) + '€', operation: 'x', num: String(q.num), den: '7' }; },
    explication: function (q) { return q.prix.texte(2) + ' × ' + q.nombre + ' = ' + q.prix.fois(q.nombre).texte(2) + '.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('table', { 'class': 'tableau' }, [h('tr', {}, ['Prix d’un livre', 'Nombre', 'Prix total'].map(function (t) { return h('th', {}, t); })),
        h('tr', {}, [h('td', {}, q.prix.texte(2) + ' €'), h('td', {}, String(q.nombre)), h('td', {}, champ('total'))])]),
      h('p', {}, ['Opération : ', champ('operation'), ' Écris la fraction de numérateur ' + q.num + ' et de dénominateur 7 : ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '€'), champs: {
      total: { max: 8, etiquette: 'Prix total' }, operation: { choix: [['p', 'addition'], ['x', 'multiplication']] }, num: { max: 1, classe: 'chiffre' }, den: { max: 1, classe: 'chiffre' } } },
    exemples: function (q) { const s = exo.solution(q); return [[Object.assign({}, s, { total: s.total.slice(0, -1) }), 'unite'], [Object.assign({}, s, { den: '' }), 'incomplet']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Prix total = prix d’un livre × nombre de livres.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
