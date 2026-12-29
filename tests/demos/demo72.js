/*
 * tests/demos/demo72.js — repère : tracer une droite par deux points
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
    id: 'demo72',
    titre: 'Repère : tracer une droite',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut tracer la droite !' },
    messages: { pente: 'L’ordonnée à l’origine est juste, mais pas le coefficient directeur !', ordonnee: 'Le coefficient directeur est juste, mais pas l’ordonnée à l’origine !', signe: 'Attention au signe du coefficient directeur !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero === 4) return { a: alea.un(['1/3', '-2/3', '2/3']), b: alea.entier(-1, 1) };
      if (numero === 5) return { x: alea.entier(-4, 4) || 2 };
      return { a: String(alea.entier(1, 3) * alea.signe()), b: numero === 1 ? 0 : alea.entier(1, 2) * alea.signe() };
    },
    droite: function (q) { return q.x ? 'x=' + q.x : MEP.droiteRepere(q.a, q.b); },
    verifier: function (q, r) { return MEP.fautesDroite(r.droite, exo.droite(q)); },
    fautes: function () { return ['droite']; },
    solution: function (q) { return { droite: exo.droite(q) }; },
    explication: function (q) { return q.x ? 'Tous les points de cette droite ont pour abscisse ' + MEP.nombreRepere(q.x) + '.' : 'Elle passe par le point ' + MEP.coordonnees([0, q.b]) + ' et par ' + MEP.coordonnees([3, MEP.imageDroite([q.a, q.b], 3)]) + '.'; },
    consigne: function (q) { return q.x ? 'Trace la droite parallèle à l’axe des ordonnées passant par (' + MEP.nombreRepere(q.x) + ' ; 0).' : 'Trace la représentation graphique de f(x) = ' + MEP.expressionAffine(q.a, q.b) + '.'; },
    saisie: { type: 'repere:droite', etiquette: '(d)', repere: { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' } } },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -3, max: 4 }, y: { min: -3, max: 4 }, objets: [['droite', 1, 1, '(d)'], ['point', 0, 1, 'A'], ['point', 2, 3, 'B']] });
      zone.append(MEP.html('p', {}, 'Pour f(x) = x + 1 : f(0) = 1 donne A(0 ; 1), f(2) = 3 donne B(2 ; 3). Je trace la droite (AB).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
