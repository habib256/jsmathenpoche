/*
 * tests/demos/demo75.js — repère : courbe à construire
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
    id: 'demo75',
    titre: 'Repère : construire une courbe',
    questions: 4,
    essais: 2,
    remarques: { vide: 'Il faut déplacer les points !' },
    messages: { nombre: 'Il faut 4 points : les deux bornes, le zéro et le maximum !', fonction: 'Ce n’est pas la courbe d’une fonction : une abscisse a deux images !', domaine: 'Tout nombre de −6 à 6 doit avoir une image !', variations: 'Les variations ne sont pas respectées !', signes: 'Les signes ne sont pas respectés !', tableaux: 'Ni les variations ni les signes ne sont respectés !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero === 4) return { fixe: true, y: [alea.entier(1, 4), -alea.entier(1, 3), alea.entier(0, 3)] };
      const m = alea.entier(1, 3), z = -alea.entier(1, 3); // zéro en z, maximum en m
      return numero === 3 ? { z: z, m: m, libre: true } : { z: z, m: m };
    },
    attendu: function (q) { return { nombre: 4, de: -6, a: 6, variations: { x: [-6, q.m, 6], sens: ['monte', 'descend'] }, signes: { x: [-6, q.z, 6], signes: ['−', '+'] } }; },
    verifier: function (q, r) { return q.fixe ? !r.courbe ? 'vide' : r.courbe === exo.solution(q).courbe ? 'juste' : 'faux' : MEP.analyserCourbe(r.courbe, exo.attendu(q)); },
    fautes: function () { return ['courbe']; },
    solution: function (q) { return { courbe: (q.fixe ? [[-4, q.y[0]], [0, q.y[1]], [4, q.y[2]]] : [[-6, -3], [q.z, 0], [q.m, 4], [6, 1]]).map(MEP.pointRepere).join(' ') }; },
    explication: function (q) { return q.fixe ? 'Chaque point est au-dessus ou au-dessous de son abscisse.' : 'Voici une courbe possible.'; },
    consigne: function (q) {
      const n = MEP.nombreRepere;
      return q.fixe ? 'Règle la courbe : f(−4) = ' + n(q.y[0]) + ', f(0) = ' + n(q.y[1]) + ' et f(4) = ' + n(q.y[2]) + '.'
        : 'Construis la courbe d’une fonction définie de −6 à 6, croissante de −6 à ' + n(q.m) + ', décroissante de ' + n(q.m) + ' à 6, négative avant ' + n(q.z) + ' et positive après' + (q.libre ? ', avec le moins de points possible.' : '.');
    },
    saisie: function (q) { return { type: 'repere:courbe', points: q.fixe ? [-4, 0, 4] : q.libre ? 2 : 4, nombre: q.libre ? [2, 7] : undefined, finesse: q.fixe ? 1 : .5, repere: { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' } } }; },
    modules: ['repere'],
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4 }, y: { min: -3, max: 3 }, objets: [['courbe', [[-4, 2], [-1, 0], [1, -2], [4, 3]], 'C_g']] });
      zone.append(MEP.html('p', {}, 'g est décroissante de −4 à 1, puis croissante de 1 à 4. Elle s’annule en −1.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
