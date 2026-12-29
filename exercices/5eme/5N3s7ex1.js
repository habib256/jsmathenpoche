/*
 * 5N3s7ex1.js — « Entre deux points »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const DROITES = ['zero', 'dizaines', 'unites', 'dixiemes', 'dizaines2', 'milliers', 'centiemes', 'centiemes2', 'deux', 'cinq'];

  const exo = {
    id: '5N3s7ex1',
    titre: 'Entre deux points',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'droite-graduee', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s7distances'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { negatif: 'Faux ! Une distance est positive !', faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.distances.tirer(DROITES[numero - 1], numero, alea); },
    verifier: function (q, r) { return MEP.distances.verifier(q, r); },
    solution: function (q) { return MEP.saisi(MEP.distances.distance(q)); },
    explication: function (q) {
      const D = MEP.distances, h = MEP.html, n = Math.abs(q.rangs[0] - q.rangs[1]), pas = MEP.nb(q.pas).texte(), ecart = MEP.nb(q.pas).fois(10).texte();
      return [h('p', {}, 'De ' + D.abscisse(q.grandes[0]) + ' à ' + D.abscisse(q.grandes[1]) + ', il y a 10 petits intervalles : chacun vaut ' + ecart + ' ÷ 10 = ' + pas + '. De ' + q.noms[0] + ' à ' + q.noms[1] + ', il y en a ' + n + ' : ' + q.noms.join('') + ' = ' + n + ' × ' + pas + ' = ' + D.distance(q).texte() + '.'),
        h('p', {}, 'Avec les abscisses, ' + D.abscisse(q.a) + ' pour ' + q.noms[0] + ' et ' + D.abscisse(q.b) + ' pour ' + q.noms[1] + ' : ' + D.difference(q) + ' = ' + D.calcul(q) + '.')];
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = q.noms.join('');
      return [h('p', {}, 'Observe bien la position des points ' + q.noms[0] + ' et ' + q.noms[1] + ', et donne la longueur ' + n + '.'), h('p', { 'class': 'bilan' }, [n + ' = ', champ('reponse')])];
    },
    figure: function (q, zone) {
      const grandes = {};
      q.grandes.forEach(function (v, i) { grandes[q.decalage + 10 * i] = MEP.distances.abscisse(v); });
      MEP.dessinerDroite(zone, { graduations: 28, grandes: grandes, fixes: q.noms.map(function (n, i) { return { rang: q.rangs[i], nom: n }; }) });
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 7 },
    exemples: function (q) { return MEP.distances.exemples(q); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : trouver la distance VY.'));
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 1: '−10', 11: '−5', 21: '0' }, fixes: [{ rang: 5, nom: 'V' }, { rang: 23, nom: 'Y' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Une distance est toujours positive. Il y a deux méthodes :'), h('ul', {}, [
        l('Avec les graduations : entre deux grandes graduations, il y a 5 unités, partagées en 10. Un petit intervalle vaut 0,5. De V à Y, il y a 18 petits intervalles : VY = 18 × 0,5 = 9.'),
        l('Avec les abscisses : V a pour abscisse −8 et Y a pour abscisse +1. On calcule la plus grande abscisse moins la plus petite : VY = (+1) − (−8) = 1 + 8 = 9.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
