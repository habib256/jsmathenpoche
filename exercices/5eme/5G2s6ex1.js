/*
 * 5G2s6ex1.js — « Droites remarquables et triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = [['mediatrice', 'médiatrice'], ['bissectrice', 'bissectrice'], ['hauteur', 'hauteur'], ['mediane', 'médiane']];
  const TOUTES = NOMS.map(function (n) { return n[0]; });
  const n = function (q, s) { return s.replace(/[0-3]/g, function (c) { return q.lettres[c]; }); };
  const cle = function (r) { return [].concat(r || []).slice().sort().join(); };
  // Triangle de rangs 0 (sommet principal), 1, 2 ; axe : la droite passe par 0 et le milieu de [12], sinon c'est la hauteur issue de 1.
  const dessiner = function (zone, q, classe) {
    const pts = MEP.t5.points(q.angles, classe ? [40, 35, 420, 160] : [60, 55, 580, 280], q.tour, 1), P = {}, marques = {}, m = n(q, '3');
    pts.forEach(function (p, i) { P[q.lettres[i]] = p; });
    const h = [0, 1].map(function (k) { return pts[2][k] - pts[0][k]; }), t = (h[0] * (pts[1][0] - pts[0][0]) + h[1] * (pts[1][1] - pts[0][1])) / (h[0] * h[0] + h[1] * h[1]);
    const depart = pts[q.axe ? 0 : 1], pied = q.axe ? MEP.g3.milieu(pts[1], pts[2]) : [pts[0][0] + t * h[0], pts[0][1] + t * h[1]], cap = MEP.direction(depart, pied), l = MEP.g3.distance(depart, pied);
    P[m] = pied;
    const svg = MEP.g3.feuille(zone, classe ? [0, 0, 500, 230] : [0, 0, 700, 400], n(q, 'Triangle 012 et une droite (d), codés'), classe);
    const angles = {};
    if (q.type === 'equilateral') ['102', '012', '021'].forEach(function (a) { angles[n(q, a)] = { traits: 1, rayon: 30 }; });
    else { marques[n(q, '01')] = 1; marques[n(q, '02')] = 1; }
    if (q.axe) { marques[n(q, '13')] = 2; marques[n(q, '32')] = 2; }
    const lettres = {}, a = MEP.polaire(depart[0], depart[1], -32, cap), b = MEP.polaire(depart[0], depart[1], l + 32, cap), nom = MEP.polaire(b[0], b[1], 16, cap - 90);
    lettres[m] = null;
    if (q.axe) lettres[q.lettres[0]] = MEP.polaire(0, 0, 22, cap + 235);
    else lettres[q.lettres[1]] = MEP.polaire(0, 0, 22, cap + 125);
    MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '9 5', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, svg);
    MEP.g3.dessiner(svg, { points: P, polygones: [n(q, '012')], marques: marques, angles: angles, droits: [n(q, q.axe ? '032' : '130')], lettres: lettres, centre: MEP.g3.centre(pts) });
    MEP.g3.ecrire(nom, '(d)', svg);
  };

  const exo = {
    id: '5G2s6ex1',
    titre: 'Droites remarquables et triangles particuliers',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    remarques: { vide: 'Il faut cocher au moins une case !' },
    messages: { encore: 'Oui, mais tu peux être encore plus précis !', faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(['isocele', 'equilateral', 'milieu', 'hauteur', 'rectangle']); },
    tirer: function (numero, alea, partie) {
      const q = { type: partie.serie[numero - 1], lettres: MEP.g3.lettres(alea, 4, 4), tour: alea.entier(-20, 20), axe: true };
      let b;
      if (q.type === 'equilateral') q.angles = [60, 60, 60];
      if (q.type === 'hauteur') { b = alea.entier(66, 73); q.axe = false; q.angles = [180 - 2 * b, b, b]; }
      if (q.type === 'isocele') { do { b = alea.entier(35, 70); } while (Math.abs(b - 60) < 5 || Math.abs(b - 45) < 3); q.angles = [180 - 2 * b, b, b]; }
      return q;
    },
    saisie: { type: 'cases', choix: NOMS },
    solution: function (q) { return q.type === 'hauteur' || q.type === 'rectangle' ? ['hauteur'] : TOUTES; },
    verifier: function (q, r) {
      const s = exo.solution(q);
      if (!cle(r)) return 'vide';
      return cle(r) === cle(s) ? 'juste' : s.length > 1 ? 'encore' : 'faux';
    },
    autresJustes: function (q) { return [exo.solution(q)]; },
    exemples: function (q) { return exo.solution(q).length > 1 ? [[['hauteur'], 'encore'], [['mediane', 'hauteur', 'bissectrice'], 'encore']] : [[['mediane'], 'faux'], [['hauteur', 'mediane'], 'faux'], [TOUTES, 'faux']]; },
    explication: function (q) {
      return n(q, {
        isocele: '012 est isocèle en 0 et (d) passe par le milieu de la base [12], perpendiculairement : (d) est son axe de symétrie. Elle est à la fois médiatrice, bissectrice, hauteur et médiane.',
        equilateral: '012 est équilatéral et (d) est un de ses axes de symétrie. Elle est à la fois médiatrice, bissectrice, hauteur et médiane.',
        milieu: '012 est isocèle en 0 : la droite qui passe par 0 et par le milieu de la base est son axe de symétrie. Elle est à la fois médiatrice, bissectrice, hauteur et médiane.',
        hauteur: '(d) passe par le sommet 1 et elle est perpendiculaire à (02) : c’est une hauteur. Mais 1 n’est pas le sommet principal du triangle isocèle : (d) n’est ni médiane, ni bissectrice, ni médiatrice.',
        rectangle: '(01) passe par le sommet 1 et elle est perpendiculaire au côté opposé [02], car l’angle en 0 est droit : c’est la hauteur issue de 1.'
      }[q.type]);
    },
    consigne: function (q) {
      const p = function (t) { return MEP.html('p', {}, n(q, t)); }, plus = p('Tu peux cocher plusieurs cases si nécessaire.');
      if (q.type === 'milieu') return [p('012 est un triangle isocèle en 0, non équilatéral, et 3 est le milieu du segment [12].'), p('Que représente la droite (03) pour le triangle 012 ?'), plus];
      if (q.type === 'rectangle') return [p('012 est un triangle rectangle en 0.'), p('Que représente la droite (01) pour le triangle 012 ?'), plus];
      return [p('Observe les codages. Que représente la droite (d) pour le triangle 012 ?'), plus];
    },
    figure: function (q, zone) { if (!q.angles) { zone.hidden = true; return; } dessiner(zone, q); },
    aide: function (zone) {
      const svg = MEP.g3.feuille(zone, [0, 0, 560, 190], 'À gauche, la hauteur issue de R dans un triangle RST ; à droite, un triangle UVW rectangle en U', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [100, 35], S: [40, 150], T: [230, 150], H: [100, 150] }, polygones: ['RST'], tirets: ['RH'], droits: ['RHT'], lettres: { H: null } });
      MEP.g3.dessiner(svg, { points: { U: [340, 150], V: [340, 40], W: [500, 150] }, polygones: ['UVW'], droits: ['VUW'] });
      ['Hauteur : passe par un sommet, perpendiculaire au côté opposé.', 'Médiane : passe par un sommet et par le milieu du côté opposé.', 'Bissectrice : partage un angle en deux angles de même mesure.', 'Médiatrice d’un côté : perpendiculaire à ce côté en son milieu.',
        'Vérifie chaque définition l’une après l’autre. Pour un triangle isocèle, imagine le pliage le long de son axe de symétrie : quelles parties se superposent ?', 'Dans un triangle rectangle, un côté de l’angle droit peut aussi porter une droite remarquable.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
