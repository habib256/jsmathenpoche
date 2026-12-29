/*
 * tests/demos/demo114.js — toucher un signe, un terme, un facteur ou un nombre dans une expression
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
    id: 'demo114',
    titre: 'Toucher dans une expression',
    questions: 8,
    essais: 2,
    modules: ['zones'],
    remarques: { vide: 'Touche un élément de l’expression !', manque: 'Il en manque !' },
    tirer: function (numero, alea) {
      const n = function () { return alea.entier(2, 9); }, a = n(), b = n(), c = n(), d = n(), e = n(), f = n(), s = alea.un(['+', '−']);
      return [
        { t: a + s + b + '×' + c, quoi: 'signes', bonnes: '1', demande: 'le signe de l’opération à faire en premier' },
        { t: a + '/' + b + '×(' + c + '/' + d + s + e + '/' + f + ')', quoi: 'signes', bonnes: '1', demande: 'le signe de l’opération à faire en premier' },
        { t: '((' + a + '/' + b + s + c + '))/(' + d + '×' + e + '/' + f + ')', quoi: 'signes', bonnes: '1', demande: 'le signe de la multiplication' },
        { t: a + '/' + b + '÷' + c + '/' + d, quoi: 'nombres', bonnes: '3', demande: 'le dénominateur du diviseur' },
        { t: a + 'x' + s + b + '+' + c + 'x−' + d + 'x²', quoi: 'termes', bonnes: '0 2', nombre: 2, demande: 'les deux termes en x' },
        { t: a + '(x+' + b + ')(x−' + c + ')', quoi: 'facteurs', bonnes: '1 2', nombre: 2, demande: 'les deux facteurs qui contiennent x' },
        { t: '(x+' + a + ')(x−' + b + ')' + s + '(x+' + a + ')(' + c + 'x+' + d + ')', quoi: 'facteurs', bonnes: '0 2', nombre: 2, demande: 'le facteur commun, dans chaque terme' },
        { t: a + '/' + b + s + c + '/' + d + '×' + e + '/' + f + '÷(' + a + '/' + d + s + b + '/' + c + ')+' + f + '/' + e, quoi: 'signes', bonnes: '3', demande: 'le signe de l’opération à faire en premier' }][numero - 1];
    },
    consigne: function (q, champ) { return ['Touche ' + q.demande + '.', MEP.html('p', {}, [champ('zones')])]; },
    saisie: function (q) { return { type: 'zones:expression', avant: 'A=', texte: q.t, toucher: q.quoi, nombre: q.nombre }; },
    verifier: function (q, r) { return MEP.comparerZones(r, q.bonnes); },
    solution: function (q) { return { zones: q.bonnes }; },
    explication: function (q) { return ['Il fallait toucher ' + q.demande + '.']; },
    exemples: function (q) { return q.nombre ? [[{ zones: q.bonnes.split(' ')[0] }, 'manque']] : []; },
    messages: { trop: 'Il y en a trop !' },
    autresJustes: function () { return []; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Les calculs entre parenthèses se font d’abord, puis les multiplications et les divisions.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
