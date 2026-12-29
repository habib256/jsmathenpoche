/*
 * tests/demos/demo35.js — formules : champs posés sur une formule dessinée dans une figure, longue formule qui défile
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
    id: 'demo35',
    titre: 'Formules dans une figure',
    questions: 5,
    essais: 2,
    modules: ['formules', 'champs'],
    remarques: { vide: 'Il faut compléter la fraction !', incomplet: 'Réponse incomplète !' },
    tirer: function (numero, alea) { const n = alea.parmi(2, [1, 2, 3, 5, 7]); return { a: n[0], b: n[1], k: alea.entier(2, 9) }; },
    verifier: function (q, r) { return !r.num && !r.den ? 'vide' : !r.num || !r.den ? 'incomplet' : r.num === String(q.a * q.k) && r.den === String(q.b * q.k) ? 'juste' : 'faux'; },
    solution: function (q) { return { num: String(q.a * q.k), den: String(q.b * q.k) }; },
    explication: function (q) { return ['On multiplie par ' + q.k + ' : ', MEP.formule('(' + q.a + '×' + q.k + ')/(' + q.b + '×' + q.k + ') = ' + q.a * q.k + '/' + q.b * q.k), '.']; },
    consigne: function (q) {
      return ['Multiplie les deux termes par ' + q.k + ' dans la figure. Rappel : ', MEP.formule('1−(1/2−1/3)+((3/4)/5+√(2))^(2)×(1+1/(1+1/(1+1/2)))−(2^(3)×5^(−2))/10^(4)+(x+1)/(x−1)', null, { bloc: true })];
    },
    saisie: { type: 'champs', max: 3, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } },
    exemples: function () { return [[{ num: '3', den: '' }, 'incomplet']]; },
    figure: function (q, zone, champ) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 420' }, zone);
      const f = MEP.formuleSvg(q.a + '/' + q.b + ' = {num}/{den}', { x: 360, y: 120, taille: 44, ancre: 'milieu' });
      svg.append(f);
      Object.keys(f.champs).forEach(function (n) { MEP.surFigure(svg, champ(n), f.champs[n][0], f.champs[n][1]); });
      MEP.svg('path', { 'class': 'trait', d: 'M120 390H600V300Z' }, svg);
      svg.append(MEP.formuleSvg('√(x²+1)', { x: 340, y: 356, taille: 26, ancre: 'milieu', fond: true }), MEP.formuleSvg('1/2', { x: 610, y: 350, taille: 26 }), MEP.formuleSvg('10^(−3)', { x: 340, y: 415, taille: 22, gras: true, couleur: '#0b4f9e' }));
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('4/9 = (4×2)/(9×2) = 8/18'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
