/*
 * 6N4pieces.js — dominos et triominos de fractions égales (6N4s5, exercices 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « dominos » et « 6N4fractions ».
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const F = MEP.fractions, h = function (b, a, c) { return MEP.html(b, a, c); };
  const NOMBRES = { domino: [3, 5, 9, 17, 20], triomino: [3, 5, 8, 11, 14] };
  // Toutes les fractions simplifiées dont le numérateur et le dénominateur vont de 1 à 10.
  const SIMPLES = [];
  for (let n = 1; n <= 10; n++) for (let d = 1; d <= 10; d++) if (F.pgcd(n, d) === 1) SIMPLES.push([n, d]);

  const X = MEP.piecesFractions = {
    // Toutes les valeurs d'un jeu sont différentes : chaque pièce n'a qu'une place et qu'un sens possibles.
    tirer: function (forme, numero, alea) {
      const nombre = NOMBRES[forme][numero - 1], besoin = MEP.compterFaces(forme, nombre);
      const valeurs = alea.parmi(besoin.contacts + besoin.seules, SIMPLES).map(function (f) {
        const k = alea.entier(2, 10);
        return { cle: f.join('/'), simple: f[1] === 1 ? String(f[0]) : [String(f[0]), String(f[1])], grande: [String(f[0] * k), String(f[1] * k)] };
      });
      return { jeu: MEP.jeuDominos(alea, { forme: forme, nombre: nombre, debut: forme === 'domino' ? alea.entier(0, 20 - nombre) : 0,
        contacts: valeurs.slice(0, besoin.contacts).map(function (v) { const s = forme === 'domino' || !alea.entier(0, 1); return { cle: v.cle, a: s ? v.grande : v.simple, b: s ? v.simple : v.grande }; }),
        seules: valeurs.slice(besoin.contacts).map(function (v, i) { return forme === 'domino' && i ? v.grande : v.simple; }) }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    message: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' ' + q.jeu.forme + 's mal placés !' : 'Il y a un ' + q.jeu.forme + ' mal placé !'; },
    consigne: function (forme) { return 'Place tous les ' + forme + 's : deux côtés qui se touchent doivent porter des nombres égaux.'; },
    explication: function () { return 'Deux nombres qui se touchent sont égaux : la fraction simplifiée est la même.'; },
    aide: function (zone) {
      zone.append(F.p('Une fraction ne change pas quand on divise son numérateur et son dénominateur par un même nombre.'), F.liste([
        [F.ensemble([F.fr(33, 36), ' = ', F.produits(11, 3, 12, 3), ' = ', F.fr(11, 12)]), '. Ces deux fractions vont ensemble.'],
        [F.ensemble([F.fr(24, 2), ' = 24 ÷ 2 = 12']), '. Une fraction peut être égale à un entier.'],
        [F.ensemble([F.fr(13, 13), ' = 1']), ' : le numérateur et le dénominateur sont égaux.']
      ]), F.p('Méthode : lis un nombre au bord d’une pièce déjà posée, simplifie-le, puis cherche une pièce qui porte un nombre égal. Tourne-la si besoin.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
