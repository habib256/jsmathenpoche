/*
 * tableau.js — outil : tableau de numération des nombres entiers
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.outils: ['tableau']. L'élève y écrit les chiffres ; rien n'est vérifié, c'est un brouillon.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const CLASSES = ['milliards', 'millions', 'mille', 'unités'];
  const RANGS = [['c', 'centaines'], ['d', 'dizaines'], ['u', 'unités']];
  MEP.outils = MEP.outils || {};

  MEP.outils.tableau = {
    titre: 'Tableau de numération',
    creer: function (zone) {
      const h = MEP.html, champs = {}, ordre = [];
      CLASSES.forEach(function (c) { RANGS.forEach(function (r) {
        const nom = r[0] + '_' + CLASSES.indexOf(c);
        ordre.push(nom);
        champs[nom] = { max: 1, classe: 'chiffre', etiquette: r[1] + ' de ' + c };
      }); });
      const saisie = MEP.saisies.champs({ touches: MEP.TOUCHES.entier, champs: champs, ordre: ordre, avance: true }, null, function () {});
      const ligne = function (balise, cellules) { return h('tr', {}, cellules.map(function (c, i) { return h(balise, { 'class': i % 3 === 2 ? 'fin-classe' : '' }, c); })); };
      zone.append(h('table', { 'class': 'numeration' }, [
        h('tr', {}, CLASSES.map(function (c) { return h('th', { colspan: 3, 'class': 'fin-classe' }, c); })),
        ligne('th', [].concat.apply([], CLASSES.map(function () { return RANGS.map(function (r) { return h('abbr', { title: r[1] }, r[0]); }); }))),
        ligne('td', ordre.map(function (n) { return saisie.elements[n]; }))
      ]), h('p', { 'class': 'mode' }, 'c : centaines, d : dizaines, u : unités. Touche une case, puis écris un chiffre.'), saisie.bloc);
      return saisie.clavier;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
