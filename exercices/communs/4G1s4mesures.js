/*
 * exercices/communs/4G1s4mesures.js — mesurer sur la feuille, figures dynamiques et relevés (4G1s4, 4G1s5, 4G3s2, 4N6s4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const F = MEP.mesures41 = MEP.mesures41 || {};

  F.p = function (t) { return MEP.html('p', {}, t); };
  F.li = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); }))); };
  F.DECIMAL = '1234567890,'.split('');
  F.nb = function (t) { return MEP.lireNombre(t || '').valeur; };
  F.ecrire = function (n) { return MEP.saisi(n); };
  // n est-il à « tol » près de x ? x : mesure sur la figure ; comparaison en millièmes entiers.
  F.proche = function (n, x, tol) {
    const c = function (v) { return MEP.decimal(Math.round(v * 1000), 3); };
    return !!n && n.compare(c(x - tol)) >= 0 && n.compare(c(x + tol)) <= 0;
  };
  F.vides = function (r, noms) { const v = noms.filter(function (n) { return !r[n]; }).length; return !v ? '' : v === noms.length ? 'vide' : 'incomplet'; };
  // Figure dynamique décrite avec les noms du modèle (A, B, C…), rendue avec les lettres de la question n : { A: 'E', … }.
  // Le conseil « Déplace le point… » du composant cite l'identifiant du point : il faut donc que ce soit sa vraie lettre.
  F.renommer = function (d, n) {
    const L = function (c) { return typeof c === 'string' && n[c] || c; };
    const avec = function (f) {
      return function (g) {
        const vu = Object.create(g);
        ['point', 'distance', 'angle'].forEach(function (m) { vu[m] = function () { return g[m].apply(g, Array.prototype.map.call(arguments, L)); }; });
        return f(vu);
      };
    };
    const objets = {};
    Object.keys(d.objets).forEach(function (c) { objets[L(c)] = d.objets[c].map(function (x, i) { return !i ? x : typeof x === 'function' ? avec(x) : L(x); }); });
    return Object.assign({}, d, { objets: objets, mobiles: d.mobiles.map(L), accepte: avec(d.accepte), mesures: d.mesures.map(function (m) { return m.valeur ? Object.assign({}, m, { valeur: avec(m.valeur) }) : m; }) });
  };
  F.places = function (positions, n) { return positions.map(function (p) { return Object.keys(p).reduce(function (o, c) { o[n[c] || c] = p[c]; return o; }, {}); }); };
  // Feuille avec instruments pour mesurer : rien à construire.
  F.feuille = function (zone, outils, objets) { const plan = MEP.creerPlan(zone, { outils: outils, modes: [], objets: objets }); return { bloquer: plan.bloquer }; };
  F.f = function (t, champ) { return MEP.formule(t, champ); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
