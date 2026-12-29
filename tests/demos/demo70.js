/*
 * tests/demos/demo70.js — repère : placer et déplacer des points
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
    id: 'demo70',
    titre: 'Repère : placer des points',
    questions: 6,
    essais: 2,
    modules: ['repere'],
    remarques: { vide: 'Il faut placer un point !', incomplet: 'Il faut placer tous les points !' },
    messages: { inverse: 'Tu as échangé l’abscisse et l’ordonnée !', signe: 'Attention aux signes !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero === 1) return { genre: 'un', but: { A: [alea.entier(2, 9) * alea.signe(), -alea.entier(1, 6)] } };
      if (numero === 2) return { genre: 'deux', but: { A: [-3, alea.entier(1, 4)], B: [alea.entier(1, 4), -2] } };
      if (numero === 3) return { genre: 'fin', but: { M: [alea.entier(-24, -11) / 10, alea.entier(3, 19) / 10] } };
      if (numero === 4) { const c = alea.entier(-3, 0); return { genre: 'tableau', c: c, but: { P1: [-2, 4 + c], P2: [.5, .25 + c], P3: [1.5, 2.25 + c] } }; }
      if (numero === 5) return { genre: 'mobile', but: { B: [-3 + alea.entier(3, 6), 1 - alea.entier(2, 4)] } };
      return { genre: 'unites', but: { S: [alea.entier(1, 5), alea.entier(11, 49)] } };
    },
    verifier: function (q, r) { return MEP.fautesPoints(r, q.but, q.genre === 'unites' ? { tolerance: [0, 1] } : {}); },
    fautes: function (q, r) { return MEP.pointsFaux(r, q.but); },
    solution: function (q) { const s = {}; Object.keys(q.but).forEach(function (n) { s[n] = MEP.pointRepere(q.but[n]); }); return s; },
    explication: function (q) { return Object.keys(q.but).map(function (n) { return n + ' ' + MEP.coordonnees(q.but[n]); }).join(', ') + ' : l’abscisse se lit sur l’axe horizontal.'; },
    consigne: function (q) {
      if (q.genre === 'tableau') return 'Place les points de la courbe de f donnés par ce tableau : touche une colonne, puis place son point.';
      if (q.genre === 'mobile') return 'Déplace B pour que le vecteur AB ait pour coordonnées (' + MEP.nombreRepere(q.but.B[0] + 3) + ' ; ' + MEP.nombreRepere(q.but.B[1] - 1) + ').';
      return 'Place ' + Object.keys(q.but).map(function (n) { return 'le point ' + n + ' ' + MEP.coordonnees(q.but[n]); }).join(' et ') + '.';
    },
    saisie: function (q) {
      const noms = Object.keys(q.but), s = { type: 'repere:points', points: noms };
      if (q.genre === 'un') s.repere = { x: { min: -10, max: 9, ecrire: [1], plus: true, nom: 'x' }, y: { min: -7, max: 6, ecrire: [1], plus: true, nom: 'y' }, origine: 'O' };
      if (q.genre === 'deux') s.repere = { x: { min: -5, max: 5 }, y: { min: -4, max: 4 } };
      if (q.genre === 'fin') Object.assign(s, { finesse: .1, repere: { x: { min: -3, max: 3, petit: .1 }, y: { min: -2.5, max: 2.5, petit: .1 }, quadrillage: 'fin' } });
      if (q.genre === 'tableau') {
        const c = {};
        noms.forEach(function (n) { c[n] = q.but[n].map(function (v) { return MEP.nombreRepere(v); }); });
        Object.assign(s, { sansNoms: true, colonnes: c, finesse: .25, repere: { x: { min: -5, max: 5 }, y: { min: -5, max: 5 } }, correction: [['courbe', function (x) { return x * x + q.c; }, 'C_f']] });
      }
      if (q.genre === 'mobile') Object.assign(s, { mobiles: ['B'], depart: { A: [-3, 1], B: [4, 3] }, liens: [['vecteur', 'A', 'B']], repere: { x: { min: -6, max: 6 }, y: { min: -5, max: 5 } } });
      if (q.genre === 'unites') Object.assign(s, { finesse: [1, 1], repere: { x: { min: 0, max: 6, nom: 'Longueur (en cm)' }, y: { min: 0, max: 60, pas: 10, petit: 2, nom: 'Aire (en cm²)' } } });
      return s;
    },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4, nom: 'x' }, y: { min: -3, max: 3, nom: 'y' }, objets: [['point', -3, 2, 'K'], ['pointilles', -3, 2, { valeurs: true }]] });
      zone.append(MEP.html('p', {}, 'K a pour abscisse −3 (axe horizontal) et pour ordonnée 2 (axe vertical) : K(−3 ; 2).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
