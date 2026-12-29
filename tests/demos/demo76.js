/*
 * tests/demos/demo76.js — repère : demi-plans, régions et quarts du plan à toucher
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
    id: 'demo76',
    titre: 'Repère : toucher une région',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut choisir une région !' },
    messages: { faux: 'Ce n’est pas la bonne région !' },
    tirer: function (numero, alea) {
      if (numero === 1) return { genre: 'quarts', p: [alea.entier(1, 4) * alea.signe() + .7, alea.entier(1, 3) * alea.signe() + .2] };
      if (numero === 2) return { genre: 'demi-plan', d: [[alea.entier(4, 15) * alea.signe() / 10, alea.entier(-20, 20) / 10]], cotes: [alea.un(['dessus', 'dessous'])] };
      if (numero === 5) return { genre: 'plusieurs', d: [[1, 1], [-1, 0], ['x', 3]], cotes: null };
      return { genre: 'systeme', d: [[alea.entier(4, 15) / 10, alea.entier(-15, 15) / 10], [-alea.entier(4, 15) / 10, alea.entier(-15, 15) / 10]], cotes: [alea.un(['dessus', 'dessous']), alea.un(['dessus', 'dessous'])] };
    },
    bonnes: function (q) { return q.genre === 'quarts' ? MEP.quartDuPoint(q.p) : q.genre === 'plusieurs' ? '4 8' : MEP.regionDes(q.cotes); },
    verifier: function (q, r) { return !r.regions ? 'vide' : r.regions === exo.bonnes(q) ? 'juste' : 'faux'; },
    fautes: function () { return ['regions']; },
    solution: function (q) { return { regions: exo.bonnes(q) }; },
    explication: function () { return 'Pour vérifier, je prends un point de la région et je remplace x et y par ses coordonnées.'; },
    consigne: function (q) {
      if (q.genre === 'quarts') return 'Touche la zone où se trouve le point ' + MEP.coordonnees(q.p) + '.';
      if (q.genre === 'plusieurs') return 'Touche les deux régions situées à la fois sous d₁ et sous d₂.';
      return ['Touche la région des points M (x ; y) tels que ', q.d.map(function (d, i) { return 'y ' + (q.cotes[i] === 'dessus' ? 'est supérieur à ' : 'est inférieur à ') + MEP.expressionAffine(d[0], d[1]); }).join(' et '), '.'];
    },
    saisie: function (q) {
      const s = { type: 'repere:regions', repere: { x: { min: -5, max: 5, nom: 'x' }, y: { min: -4, max: 4, nom: 'y' }, quadrillage: q.genre === 'quarts' ? false : true } };
      return Object.assign(s, q.genre === 'quarts' ? { quarts: true } : { droites: q.d, noms: q.d.map(function (d, i) { return 'd_' + (i + 1); }), nombre: q.genre === 'plusieurs' ? 2 : 1 });
    },
    modules: ['repere'],
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4 }, y: { min: -3, max: 3 }, objets: [['demi-plan', .5, 1, 'dessus'], ['droite', .5, 1, 'd']] });
      zone.append(MEP.html('p', {}, 'Au-dessus de la droite d, y est supérieur à 0,5x + 1.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
