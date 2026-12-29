/*
 * tests/demos/demo29.js — listes de facteurs dans une fraction, forme au choix avec une unité
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const foisN = function (x, n) { const l = []; for (let i = 0; i < n; i++) l.push(String(x)); return l; };
  const exo = {
    id: 'demo29',
    titre: 'Puissance d’une fraction et aire',
    questions: 4,
    essais: 2,
    modules: ['deroulement', 'formules'], // saisie est une fonction : le composant se cite
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { nombre: 'Le nombre de facteurs est faux !', approche: 'La valeur exacte n’est pas un nombre décimal !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero % 2) return { genre: 'puissance', a: alea.entier(2, 5), b: alea.entier(6, 9), n: alea.entier(2, 6) };
      return { genre: 'aire', b: alea.un([5, 7, 11, 13]), h: alea.un([5, 7, 11]), d: numero === 2 ? 2 : 3 };
    },
    verifier: function (q, r) {
      if (q.genre === 'puissance') {
        const codes = [MEP.comparerLignes(r.haut, foisN(q.a, q.n)), MEP.comparerLignes(r.bas, foisN(q.b, q.n))], a = function (c) { return codes.indexOf(c) >= 0; };
        if (codes[0] === 'vide' && codes[1] === 'vide') return 'vide';
        return a('vide') || a('incomplet') ? 'incomplet' : a('zeros') ? 'zeros' : a('manque') || a('trop') ? 'nombre' : a('faux') ? 'faux' : 'juste';
      }
      if (!r.aire) return 'vide';
      if (MEP.incomplet(r.aire)) return 'incomplet';
      const f = MEP.rangerForme(r.aire, ['fraction']), n = q.b * q.h;
      if (f) return Number(f.valeurs.den) && Number(f.valeurs.num) * q.d === n * Number(f.valeurs.den) ? 'juste' : 'faux';
      const exact = MEP.fractionEnDecimal(n + '/' + q.d);
      return !exact ? 'approche' : r.aire === exact ? 'juste' : 'faux';
    },
    fautes: function (q, r) {
      return q.genre === 'aire' ? ['aire'] : [['haut', q.a], ['bas', q.b]].filter(function (c) { return MEP.comparerLignes(r[c[0]], foisN(c[1], q.n)) !== 'juste'; }).map(function (c) { return c[0]; });
    },
    solution: function (q) { return q.genre === 'aire' ? { aire: q.b * q.h + '/' + q.d } : { haut: foisN(q.a, q.n).join(' ; '), bas: foisN(q.b, q.n).join(' ; ') }; },
    autresJustes: function (q) { return q.genre === 'aire' ? [{ aire: 2 * q.b * q.h + '/' + 2 * q.d }].concat(q.d === 2 ? { aire: MEP.fractionEnDecimal(q.b * q.h + '/2') } : []) : []; },
    exemples: function (q) {
      const s = exo.solution(q);
      return q.genre === 'aire' ? [[{ aire: q.b * q.h + '/…' }, 'incomplet'], [{ aire: String(q.b * q.h) }, q.d === 2 ? 'faux' : 'approche'], [{ aire: q.b * q.h + '/0' }, 'faux']]
        : [[{ haut: s.haut, bas: foisN(q.b, q.n + 1).join(' ; ') }, 'nombre'], [{ haut: s.haut, bas: '' }, 'incomplet'], [{ haut: s.bas, bas: s.haut }, 'faux'], [{ haut: '0' + s.haut, bas: s.bas }, 'zeros']];
    },
    explication: function (q) { return q.genre === 'aire' ? ['Aire = ', MEP.formule(q.b * q.h + '/' + q.d), ' cm².'] : 'Il y a ' + q.n + ' facteurs au numérateur et ' + q.n + ' facteurs au dénominateur.'; },
    consigne: function (q, champ) {
      if (q.genre === 'aire') return ['Calcule ', MEP.formule('(' + q.b + '×' + q.h + ')/' + q.d), ' pour trouver l’aire exacte, en cm².', champ('aire')];
      return ['Écris sans exposant : ', MEP.formule('(' + q.a + '/' + q.b + ')^' + q.n), ' = ', MEP.fraction(champ('haut'), champ('bas'))];
    },
    saisie: function (q) {
      if (q.genre === 'aire') return { type: 'deroulement:forme', nom: 'aire', formes: ['decimal', 'fraction'], avant: 'Aire =', unite: 'cm²' };
      return ['haut', 'bas'].map(function (nom) {
        return { type: 'deroulement:liste', nom: nom, etiquette: nom === 'haut' ? 'Numérateur' : 'Dénominateur', max: 8, separateur: '×', taille: 2, ajouter: 'Ajouter un facteur', enlever: 'Enlever un facteur' };
      });
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('(2/3)^2'), ' = ', MEP.formule('(2×2)/(3×3)'), '. Un tiers n’a pas d’écriture décimale exacte : on garde la fraction.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
