/*
 * tests/demos/demo77.js — repère : vecteur à dessiner, origine libre ou imposée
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
    id: 'demo77',
    titre: 'Repère : dessiner un vecteur',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut dessiner le vecteur !' },
    messages: { nul: 'L’origine et l’extrémité sont confondues !', sens: 'Tu as échangé l’origine et l’extrémité !', inverse: 'Tu as échangé les deux coordonnées !', signe: 'Attention aux signes !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { impose: numero % 2 === 0, o: [alea.entier(-2, 2), alea.entier(-1, 1)], v: [alea.entier(2, 4) * alea.signe(), numero === 5 ? 0 : alea.signe()] }; },
    verifier: function (q, r) { return MEP.fautesVecteur(r.vecteur, q.v); },
    fautes: function () { return ['vecteur']; },
    solution: function (q) { return { vecteur: MEP.pointRepere(q.o) + ' ' + MEP.pointRepere([q.o[0] + q.v[0], q.o[1] + q.v[1]]) }; },
    explication: function (q) { return 'De l’origine à l’extrémité, on avance de ' + MEP.nombreRepere(q.v[0]) + ' en abscisse et de ' + MEP.nombreRepere(q.v[1]) + ' en ordonnée.'; },
    consigne: function (q) { return 'Dessine un vecteur u de coordonnées ' + MEP.coordonnees(q.v) + (q.impose ? ', d’origine A.' : '.'); },
    saisie: function (q) {
      const s = { type: 'repere:vecteur', etiquette: 'u', repere: { x: { min: -7, max: 7 }, y: { min: -5, max: 5 }, objets: q.impose ? [['point', q.o[0], q.o[1], 'A']] : [['vecteur', -6, 4, -4, 3, 'w']] } };
      if (q.impose) s.origine = q.o;
      return s;
    },
    modules: ['repere'],
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4 }, y: { min: -3, max: 3 }, objets: [['vecteur', -2, -1, 1, 1, 'AB'], ['point', -2, -1, 'A'], ['point', 1, 1, 'B']] });
      zone.append(MEP.html('p', {}, 'De A à B : 3 vers la droite, 2 vers le haut. Le vecteur a pour coordonnées (3 ; 2).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
