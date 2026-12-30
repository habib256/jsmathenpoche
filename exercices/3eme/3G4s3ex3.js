/*
 * 3G4s3ex3.js — « Constructions de polygones réguliers »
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
    const tache = function (q) {
      return Object.assign({ x: q.numero < 4 ? q.x : q.z, y: q.numero < 4 ? q.y : q.v }, [
        { n: 3, centre: true, nom: 'ABC n’est pas un triangle équilatéral de centre O', texte: 'Construis les points B et C tels que ABC soit un triangle équilatéral de centre O.', exp: 'On trace le cercle de centre O passant par A, puis le point diamétralement opposé à A. Le cercle de même rayon qui a ce point pour centre recoupe le premier en B et en C.', solution: { c1: ['cercle', 'O', 'A'], p1: ['symetrique', 'A', 'O'], c2: ['cercle', 'p1', 'O'], B: ['intersection', 'c1', 'c2', 1], d1: ['droite', 'O', 'A'], C: ['symetrique', 'B', 'd1'] } },
        { n: 4, centre: true, nom: 'ABCD n’est pas un carré de centre O', texte: 'Construis les points B, C et D tels que ABCD soit un carré de centre O.', exp: 'On trace le cercle de centre O passant par A. La droite (OA) recoupe le cercle en C ; la perpendiculaire à (OA) passant par O coupe le cercle en B et en D.', solution: { c1: ['cercle', 'O', 'A'], d1: ['droite', 'O', 'A'], d2: ['perpendiculaire', 'd1', 'O'], C: ['symetrique', 'A', 'O'], B: ['intersection', 'c1', 'd2', 1], D: ['symetrique', 'B', 'O'] } },
        { n: 6, centre: true, nom: 'ABCDEF n’est pas un hexagone régulier de centre O', texte: 'Construis les points B, C, D, E et F tels que ABCDEF soit un hexagone régulier de centre O.', exp: 'On trace le cercle de centre O passant par A, puis on reporte le rayon OA sur ce cercle à partir de A : le côté d’un hexagone régulier est égal au rayon.', solution: { c1: ['cercle', 'O', 'A'], c2: ['cercle', 'A', 'O'], D: ['symetrique', 'A', 'O'], c3: ['cercle', 'D', 'O'], B: ['intersection', 'c1', 'c2', 1], C: ['intersection', 'c1', 'c3', 2], E: ['symetrique', 'B', 'O'], F: ['symetrique', 'C', 'O'] } },
        { n: 3, nom: 'ABC n’est pas un triangle équilatéral', texte: 'Construis un point C tel que ABC soit un triangle équilatéral.', exp: 'On trace le cercle de centre A passant par B et le cercle de centre B passant par A. C est l’un de leurs deux points d’intersection.', solution: { c1: ['cercle', 'A', 'B'], c2: ['cercle', 'B', 'A'], C: ['intersection', 'c1', 'c2', 1] } },
        { n: 4, nom: 'ABCD n’est pas un carré', texte: 'Construis des points C et D tels que ABCD soit un carré.', exp: 'On trace les perpendiculaires à (AB) passant par A et par B, puis on reporte la longueur AB sur la première : on obtient D. La perpendiculaire en D donne C.', solution: { d1: ['droite', 'A', 'B'], d2: ['perpendiculaire', 'd1', 'A'], d3: ['perpendiculaire', 'd1', 'B'], c1: ['cercle', 'A', 'B'], D: ['intersection', 'd2', 'c1', 1], d4: ['perpendiculaire', 'd2', 'D'], C: ['intersection', 'd3', 'd4'] } }
      ][q.numero - 1]);
    };
    return C.exercice({
      id: '3G4s3ex3',
      titre: 'Constructions de polygones réguliers',
      tirer: function (numero, alea) { return { numero: numero, x: alea.entier(400, 460), y: alea.entier(100, 140), z: alea.entier(270, 320), v: alea.entier(230, 280) }; },
      page: function (q) { return C.pagePolygone(tache(q)); },
      tache: tache,
      remarques: C.remarquesPolygone,
      messages: { polygone: function (q) { return tache(q).nom + ' !'; }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' },
      aide: function (zone, c) {
        const i = c && c.question ? c.question.numero : 1;
        C.puces(zone, i < 4 ? ['Un polygone régulier est inscrit dans un cercle : commence par tracer le cercle de centre O qui passe par A.', 'Quand on reporte plusieurs fois le rayon sur le cercle à partir d’un point, on partage le cercle en six arcs égaux.', 'Les diagonales d’un carré sont perpendiculaires et se coupent en leur milieu.'] : ['Un point situé à la même distance de A et de B, égale à AB, est sur deux cercles à la fois.', 'Dans un carré, les côtés consécutifs sont perpendiculaires et de même longueur.', 'L’outil « Cercle » demande le centre, puis un point du cercle.']);
        C.puces(zone, ['Pour marquer le point où deux lignes se coupent : outil « Intersection ». Pour lui donner son nom : outil « Nommer ».', 'Le tracé des côtés n’est pas obligatoire : ce sont les sommets qui comptent.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
