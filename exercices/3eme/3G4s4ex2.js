/*
 * 3G4s4ex2.js — « Pyramides régulières et polygones réguliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const MOTS = { 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf', 10: 'dix', 11: 'onze', 12: 'douze', 14: 'quatorze', 16: 'seize', 18: 'dix-huit', 20: 'vingt' };
    const BASES = ['carré', 'pentagone', 'hexagone', 'heptagone', 'octogone', 'ennéagone', 'décagone'].map(function (x, i) { return [String(i + 4), x + (i ? ' régulier' : '')]; });
    const pyramide = function (zone, q, hauteur) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 320', 'class': 'schema', role: 'img', 'aria-label': 'Pyramide régulière en perspective' });
      zone.append(svg);
      const cote = 6 * Math.sin(Math.PI / q.n), noms = 'ABCDEFGHIJ'.slice(0, q.n) + 'S'; // base inscrite dans un cercle de rayon 3 ; tétraèdre régulier si n = 3
      MEP.dessinerSolide(svg, MEP.solide('pyramide', { cotes: q.n, cote: cote, hauteur: q.n === 3 ? cote * Math.sqrt(2 / 3) : 5, noms: noms }), hauteur ? { vue: [q.vue, 22], noms: ['S'], points: { O: 'base' }, segments: ['SO'] } : { vue: [q.vue, 22], noms: false });
    };
    return C.exercice({
      id: '3G4s4ex2',
      titre: 'Pyramides régulières et polygones réguliers',
      preparer: function (alea) { return { n: alea.parmi(3, [4, 5, 6, 7, 8, 9, 10]) }; },
      tirer: function (numero, alea, partie) {
        const s = (partie && partie.serie) || { n: [4, 6, 9] };
        return { numero: numero, n: numero > 1 && numero < 5 ? s.n[numero - 2] : numero === 1 ? alea.entier(3, 8) : 3, sorte: numero > 1 && numero < 5 ? numero - 2 : 0, // sommets, puis faces, puis arêtes, comme dans l'original
          vue: alea.un([20, 27, 34, 41]) };
      },
      page: function (q) {
        const n = q.numero, k = q.n;
        if (n === 1) return { fig: function (zone) { pyramide(zone, q, true); }, texte: ['Complète la définition :', 'Si une pyramide est régulière, alors sa base est un polygone {a}.'], att: { a: C.mot('régulier') }, exp: 'La base d’une pyramide régulière est un polygone régulier. Les autres arêtes ont toutes la même longueur, et la hauteur passe par le centre de la base.' };
        if (n === 5) return { fig: function (zone) { pyramide(zone, q); }, texte: ['Complète la phrase :', 'Un tétraèdre régulier est une pyramide régulière dont toutes les faces sont des triangles {a}.'], att: { a: C.liste('equi', [['quelconques', 'quelconques'], ['rectangles', 'rectangles'], ['iso', 'isocèles non équilatéraux'], ['equi', 'équilatéraux']]) }, exp: 'Un tétraèdre régulier a quatre faces, et ce sont quatre triangles équilatéraux de mêmes dimensions.' };
        return { fig: function (zone) { zone.hidden = true; return { corriger: function () { zone.hidden = false; pyramide(zone, q); } }; }, texte: ['Complète la phrase :', 'Une pyramide régulière a ' + MOTS[[k + 1, k + 1, 2 * k][q.sorte]] + ' ' + ['sommets', 'faces', 'arêtes'][q.sorte] + '. Sa base est un {a}.'], att: { a: C.liste(String(k), BASES) },
          exp: ['Le sommet principal n’est pas dans la base : la base a ' + (k + 1) + ' − 1 = ' + k + ' sommets.', 'La base est une face, et les autres faces sont des triangles, un par côté de la base : la base a ' + (k + 1) + ' − 1 = ' + k + ' côtés.', 'Il y a autant d’arêtes sur la base que d’arêtes qui partent du sommet principal : la base a ' + 2 * k + ' ÷ 2 = ' + k + ' côtés.'][q.sorte] + ' C’est un ' + BASES[k - 4][1] + '.' };
      },
      modules: C.MODULES.concat('solides'),
      remarques: { vide: function (q) { return q.numero === 1 ? 'Il faut donner une réponse !' : q.numero === 5 ? 'Il faut choisir la nature d’un triangle !' : 'Il faut choisir la nature d’un polygone !'; } },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n === 1) C.puces(zone, ['Dans une pyramide régulière, la base a tous ses côtés de même longueur et tous ses angles de même mesure. Un seul mot suffit pour le dire.', 'Exemples de telles bases : un triangle équilatéral, un carré.']);
        else if (n === 5) C.puces(zone, ['Un tétraèdre est une pyramide à base triangulaire : il a quatre faces.', 'Dans un tétraèdre régulier, les six arêtes ont la même longueur.']);
        else {
          const d = MEP.html('div', {}); zone.append(d); pyramide(d, { n: 3, vue: 27 });
          C.puces(zone, ['Exemple : cette pyramide régulière a une base à 3 côtés. Elle a 4 sommets : les 3 sommets de la base et le sommet principal.', 'Elle a 4 faces : la base et 3 triangles.', 'Elle a 6 arêtes : 3 sur la base, et 3 qui partent du sommet principal.', 'Polygones : pentagone 5 côtés, hexagone 6, heptagone 7, octogone 8, ennéagone 9, décagone 10.']);
        }
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
