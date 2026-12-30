/*
 * exercices/communs/2G5s3demonstrations.js — démonstrations avec une rotation : textes à compléter, jugement
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const P = MEP.preuves2G5 = {};
  P.COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3demonstrations'];
  P.MODULES = ['nombres', 'champs', 'deroulement', 'figure-dynamique', 'transformations'].concat(P.COMMUNS);
  P.p = function (c) { return MEP.html('p', {}, c); };
  P.angle = function (s) { return MEP.chapeau(s); };

  // Champ : { genre: 'point' | 'segment' | 'nombre' | 'mot' | 'choix', bons: […], pluriel: […], plus: […], choix, etiquette, max }
  const lu = function (c, v) {
    if (!v) return 'vide';
    if (c.genre !== 'mot') return c.bons.indexOf(v) >= 0 ? 'juste' : 'faux';
    const est = function (l) { return !!l && MEP.comparerMot(v, l) !== 'faux'; }; // un accent oublié ne compte pas
    return est(c.bons) ? 'juste' : est(c.pluriel) ? 'pluriel' : est(c.plus) ? 'plus' : 'faux';
  };
  P.deux = function (s) { return [s, s[1] + s[0]]; };
  P.juger = function (champs, r) {
    const l = Object.keys(champs).map(function (n) { return lu(champs[n], r[n]); }), a = function (c) { return l.indexOf(c) >= 0; };
    return a('vide') ? 'vide' : a('faux') ? 'faux' : a('pluriel') ? 'pluriel' : a('plus') ? 'plus' : 'juste';
  };
  P.fautes = function (champs, r) { return Object.keys(champs).filter(function (n) { return lu(champs[n], r[n]) === 'faux'; }); };
  P.solution = function (champs) { return Object.keys(champs).reduce(function (s, n) { s[n] = champs[n].bons[0]; return s; }, {}); };
  P.autres = function (champs) {
    const s = P.solution(champs), l = [];
    Object.keys(champs).forEach(function (n) { champs[n].bons.slice(1).forEach(function (b) { l.push(Object.assign({}, s, { [n]: b })); }); });
    return l;
  };
  P.exemples = function (champs) {
    const s = P.solution(champs), l = [];
    Object.keys(champs).forEach(function (n) {
      const c = champs[n], faux = c.genre === 'nombre' ? '60' === c.bons[0] ? '90' : '60' : c.genre === 'mot' ? 'parallèles' : c.genre === 'choix' ? c.choix.filter(function (x) { return x[0] !== c.bons[0]; })[0][0] : c.genre === 'segment' ? s[n][0] + s[n][0] : c.lettres.filter(function (x) { return x !== s[n]; })[0];
      l.push([Object.assign({}, s, { [n]: faux }), 'faux'], [Object.assign({}, s, { [n]: '' }), 'vide']);
      if (c.pluriel) l.push([Object.assign({}, s, { [n]: c.pluriel[0] }), 'pluriel']);
      if (c.plus) l.push([Object.assign({}, s, { [n]: c.plus[0] }), 'plus']);
    });
    return l;
  };
  P.saisie = function (champs, lettres) {
    return { type: 'champs', champs: Object.keys(champs).reduce(function (s, n) {
      const c = champs[n];
      s[n] = c.genre === 'choix' ? { choix: c.choix, etiquette: c.etiquette } : c.genre === 'mot' ? { touches: function () { return MEP.TOUCHES.lettres; }, max: 20, classe: 'mot-libre', etiquette: c.etiquette }
        : { touches: c.genre === 'nombre' ? '1234567890'.split('') : (c.touches || lettres.slice().sort()), max: c.max || { point: 1, segment: 2, nombre: 3 }[c.genre], etiquette: c.etiquette };
      return s;
    }, {}) };
  };
  P.CONSERVE = [['longueurs', 'les longueurs'], ['alignement', 'l’alignement'], ['angles', 'les mesures d’angles'], ['milieux', 'les milieux']];

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
