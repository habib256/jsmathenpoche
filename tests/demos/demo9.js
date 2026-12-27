/*
 * demo9.js — dominos et triominos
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
    id: 'demo9',
    titre: 'Démonstration : dominos et triominos',
    questions: 5,
    essais: 2,
    modules: ['dominos'],
    remarques: { vide: 'Place les pièces sur les empreintes !', incomplet: 'Il faut placer toutes les pièces sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' pièces mal placées !' : 'Il y a une pièce mal placée !'; } },
    tirer: function (numero, alea) {
      const forme = numero % 2 ? 'domino' : 'triomino', nombre = [3, 3, 9, 14, 20][numero - 1], besoin = MEP.compterFaces(forme, nombre), vus = [], produits = [];
      while (produits.length < besoin.contacts + besoin.seules) {
        const a = alea.entier(2, 10), b = alea.entier(2, 10);
        if (vus.indexOf(a * b) < 0) { vus.push(a * b); produits.push([a, b]); }
        else if (vus.length > 36) { vus.push(-1); produits.push([a, 100 + produits.length]); }
      }
      const texte = function (p) { return p[0] + ' × ' + p[1]; }, debut = forme === 'domino' ? alea.entier(0, 20 - nombre) : 0;
      return { jeu: MEP.jeuDominos(alea, { forme: forme, nombre: nombre, debut: debut, contacts: produits.slice(0, besoin.contacts).map(function (p, i) {
        return numero === 3 ? { cle: String(i), a: [String(p[0]), String(p[0] * p[1])], b: ['1', String(p[1])] } : { cle: String(p[0] * p[1]), a: texte(p), b: String(p[0] * p[1]) };
      }), seules: produits.slice(besoin.contacts).map(texte) }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Deux côtés qui se touchent ont la même valeur.'; },
    consigne: function () { return 'Place les pièces : deux côtés qui se touchent doivent être égaux.'; },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Calcule d’abord les produits. Exemple : « 5 × 6 » touche « 30 ».')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
