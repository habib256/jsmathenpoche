/*
 * 6N2s6ex1.js — « Triominos : tables de multiplications »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMBRES = [3, 5, 8, 11, 14]; // triominos de chaque question, avec celui déjà posé
  const MOTS = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize'];

  const exo = {
    id: '6N2s6ex1',
    titre: 'Triominos : tables de multiplications',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'dominos'],
    tirer: function (numero, alea) {
      const nombre = NOMBRES[numero - 1], besoin = MEP.compterFaces('triomino', nombre), vus = [], produits = [];
      while (produits.length < besoin.contacts + besoin.seules) { // tous les produits sont différents
        const a = alea.entier(2, 10), b = alea.entier(2, 10);
        if (vus.indexOf(a * b) < 0) { vus.push(a * b); produits.push([a, b]); }
      }
      const texte = function (p) { return p[0] + ' × ' + p[1]; }, valeur = function (p) { return String(p[0] * p[1]); };
      return { jeu: MEP.jeuDominos(alea, { forme: 'triomino', nombre: nombre,
        contacts: produits.slice(0, besoin.contacts).map(function (p) { return { cle: valeur(p), a: texte(p), b: valeur(p) }; }),
        // Dans la dernière partie, un côté du bord porte un nombre et non un produit.
        seules: produits.slice(besoin.contacts).map(function (p, i) { return numero === 5 && i === besoin.seules - 2 ? valeur(p) : texte(p); }) }) };
    },
    remarques: { vide: 'Il faut placer les triominos sur les empreintes !', incomplet: 'Il faut placer tous les triominos sur les empreintes !' },
    messages: {
      faux: function (q, reponse) {
        const n = MEP.fautesDominos(q.jeu, reponse).length;
        return n > 1 ? 'Il y a ' + MOTS[n] + ' triominos mal placés !' : 'Il y a un triomino mal placé !';
      }
    },
    verifier: function (q, reponse) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !reponse[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, reponse).length ? 'faux' : 'juste';
    },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Deux côtés qui se touchent ont la même valeur : un produit et son résultat.'; },
    consigne: function () { return 'Place les triominos sur les empreintes. Deux côtés qui se touchent doivent avoir la même valeur. Le premier est déjà placé.'; },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, s = MEP.svg('svg', { viewBox: '0 0 330 200', width: 330, style: 'max-width:100%', role: 'img', 'aria-label': 'Deux triominos côte à côte : le côté 11 × 3 touche le côté 33.' });
      [['M10 180L110 7L210 180Z', [[76, 125, '4 × 12'], [142, 125, '11 × 3'], [110, 165, '20']]], ['M120 7L320 7L220 180Z', [[220, 25, '5 × 11'], [182, 68, '33'], [264, 68, '26']]]].forEach(function (t) {
        MEP.svg('path', { d: t[0], fill: '#fff', stroke: '#1c2733', 'stroke-width': 2 }, s);
        t[1].forEach(function (f) { MEP.svg('text', { x: f[0], y: f[1], 'text-anchor': 'middle', 'font-size': 18, 'font-weight': f[2] === '33' || f[2] === '11 × 3' ? 'bold' : 'normal', fill: '#1c2733' }, s).textContent = f[2]; });
      });
      zone.append(h('p', {}, 'Calcule un produit du triomino déjà placé, puis cherche ce résultat sur un autre triomino. Exemple :'), s,
        h('p', {}, '11 × 3 = 33 : le côté « 11 × 3 » va contre le côté « 33 ».'),
        h('p', {}, 'Tourne le triomino pour amener le bon côté au bon endroit. Vérifie tous les côtés qui se touchent, aussi entre les deux rangées.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
