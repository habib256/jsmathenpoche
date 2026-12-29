/*
 * tests/demos/demo74.js — repère : point à amener sur une courbe, droite horizontale à régler (notés)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CUBE = function (x) { return x * x * x / 8 - x; };
  const exo = {
    id: 'demo74',
    titre: 'Repère : amener un point sur la courbe',
    questions: 4,
    essais: 2,
    remarques: { vide: 'Le point n’a pas bougé !' },
    messages: { proche: 'Il faut être plus précis !', faux: 'Le point est mal placé !' },
    tirer: function (numero, alea) { return numero === 3 ? { genre: 'k', v: alea.entier(-25, 25) / 10 } : numero === 4 ? { genre: 'inverse', v: 2 * alea.signe() } : { genre: 'x', v: alea.entier(5, 34) * alea.signe() / 10 }; },
    verifier: function (q, r) { const v = r.lecture; return !v ? 'vide' : MEP.fautesPoints({ v: v + ';0' }, { v: [q.v, 0] }) === 'juste' ? 'juste' : MEP.fautesPoints({ v: v + ';0' }, { v: [q.v, 0] }, { tolerance: .1 }) === 'juste' ? 'proche' : 'faux'; },
    fautes: function () { return ['lecture']; },
    solution: function (q) { return { lecture: MEP.ecrireRepere(q.v) }; },
    explication: function (q) { return (q.genre === 'k' ? 'L’ordonnée est ' : 'L’abscisse est ') + MEP.nombreRepere(q.v) + '.'; },
    consigne: function (q) { return q.genre === 'k' ? 'Place la droite horizontale à l’ordonnée ' + MEP.nombreRepere(q.v) + '.' : 'Amène le point à l’abscisse ' + MEP.nombreRepere(q.v) + '.'; },
    saisie: function (q) {
      return { type: 'repere:lecture', lire: q.genre === 'k' ? 'y' : 'x', mode: q.genre === 'k' ? 'horizontale' : 'point', finesse: .1,
        repere: { x: { min: -4, max: 4, nom: 'x' }, y: { min: -4, max: 4, nom: 'y' }, objets: [['courbe', q.genre === 'inverse' ? function (x) { return 2 / x; } : CUBE, 'C_f']] } };
    },
    modules: ['repere'],
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Suis les pointillés jusqu’à l’axe des abscisses. Les boutons déplacent le point d’un dixième.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
