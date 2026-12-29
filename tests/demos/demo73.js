/*
 * tests/demos/demo73.js — repère : droite réglée par son coefficient directeur et son ordonnée à l’origine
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
    id: 'demo73',
    titre: 'Repère : régler une droite',
    questions: 4,
    essais: 2,
    remarques: { vide: 'Il faut régler la droite !' },
    messages: { proche: 'Il faut être plus précis !', faux: 'La droite ne passe pas par le bon point !' },
    tirer: function (numero, alea) {
      const x = alea.entier(4, 8), y = alea.entier(2, 7);
      return numero % 2 ? { x: x, a: alea.entier(3, 9) / 10, b: 0, linéaire: true } : { x: x, a: alea.entier(2, 5) / 10, b: 2, y: y };
    },
    but: function (q) { return MEP.imageDroite([q.a, q.b], q.x); },
    verifier: function (q, r) { const d = r.droite, p = [q.x, exo.but(q)]; return !d ? 'vide' : MEP.droitePasse(d, p, '0.05') ? 'juste' : MEP.droitePasse(d, p, '0.45') ? 'proche' : 'faux'; },
    fautes: function () { return ['droite']; },
    solution: function (q) { return { droite: MEP.droiteRepere(q.a, q.b) }; },
    explication: function (q) { return 'f(' + q.x + ') = ' + MEP.nombreRepere(exo.but(q)) + ' avec f(x) = ' + MEP.expressionAffine(q.a, q.b) + '.'; },
    consigne: function (q) { return 'Règle la droite pour que l’image de ' + q.x + ' soit ' + MEP.nombreRepere(exo.but(q)) + '.'; },
    saisie: function (q) {
      return { type: 'repere:droite', par: 'reglage', fixe: q.b ? '' : 'b', depart: [1, q.b ? 1 : 0], pas: { a: .1, b: .5 }, image: q.x, repere: { x: { min: -1, max: 11 }, y: { min: -2, max: 9 }, objets: [['point', q.x, exo.but(q), 'M']] } };
    },
    modules: ['repere'],
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Si la droite passe trop bas, il faut augmenter a. Exemple : avec f(x) = 0,5x, f(4) = 2 ; avec f(x) = 0,6x, f(4) = 2,4.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
