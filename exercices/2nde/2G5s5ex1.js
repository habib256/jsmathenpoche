/*
 * 2G5s5ex1.js — « Avec des carrés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3demonstrations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, P = MEP.preuves2G5, p = P.p;
    // Deux carrés ABCD et CEFG de sommet commun C ; n : les sept noms tirés, dans cet ordre
    const figure = function (q) {
      const n = q.n, tour = function (nom) { return ['image', nom, 'rotation', n[2], 90, 'indirect']; };
      const coin = function (a, b) { return ['calcul', function (g) { const u = g.point(a), v = g.point(b), c = g.point(n[2]); return u && v && c ? [u[0] + v[0] - c[0], u[1] + v[1] - c[1]] : null; }]; };
      const o = {};
      o[n[2]] = ['point', q.C[0], q.C[1]]; o[n[3]] = ['point', q.D[0], q.D[1]]; o[n[4]] = ['point', q.E[0], q.E[1]];
      o[n[1]] = tour(n[3]); o[n[6]] = tour(n[4]); o[n[0]] = coin(n[1], n[3]); o[n[5]] = coin(n[4], n[6]);
      o.k1 = ['polygone', n[0], n[1], n[2], n[3], { style: '1' }]; o.k2 = ['polygone', n[2], n[4], n[5], n[6], { style: '2' }];
      if (q.numero > 2) { o.d1 = ['droite', n[3], n[4]]; o.d2 = ['droite', n[1], n[6]]; }
      return { objets: o, mobiles: [n[3], n[4]], garder: n.slice(), titre: 'Deux carrés ' + n.slice(0, 4).join('') + ' et ' + [2, 4, 5, 6].map(function (i) { return n[i]; }).join('') + ' de sommet commun ' + n[2],
        accepte: function (g) { return g.distance(n[2], n[3]) > 70 && g.distance(n[2], n[4]) > 70; }, conseil: 'Tu peux déplacer les points ' + n[3] + ' et ' + n[4] + '.', dessin: function (g, groupe) { R.fleche(groupe, [56, 62], 'indirect'); } };
    };
    const champs = function (q) {
      const n = q.n, BG = P.deux(n[1] + n[6]), perp = { genre: 'mot', bons: ['perpendiculaires', 'orthogonales'], pluriel: ['perpendiculaire', 'orthogonale'], plus: ['sécantes', 'sécante'] };
      return [
        { p1: { genre: 'point', bons: [n[1]], lettres: n, etiquette: 'Image de ' + n[3] }, p2: { genre: 'point', bons: [n[6]], lettres: n, etiquette: 'Image de ' + n[4] } },
        { s1: { genre: 'segment', bons: P.deux(n[2] + n[1]), etiquette: 'Longueur égale à ' + n[2] + n[3] }, a1: { genre: 'nombre', bons: ['90'], etiquette: 'Angle ' + n[3] + n[2] + n[1] + ', en degrés' }, s2: { genre: 'segment', bons: P.deux(n[2] + n[6]), etiquette: 'Longueur égale à ' + n[2] + n[4] }, a2: { genre: 'nombre', bons: ['90'], etiquette: 'Angle ' + n[4] + n[2] + n[6] + ', en degrés' } },
        { d: { genre: 'segment', bons: BG, etiquette: 'Droite image' }, m1: Object.assign({ etiquette: 'Position des deux droites' }, perp) },
        { a1: { genre: 'nombre', bons: ['90'], etiquette: 'Angle de la rotation, en degrés' }, m1: Object.assign({ etiquette: 'Une droite et son image' }, perp), m2: Object.assign({ etiquette: 'Conclusion' }, perp) },
        { s1: { genre: 'segment', bons: BG, etiquette: 'Segment image' }, s2: { genre: 'segment', bons: BG, etiquette: 'Longueur égale à ' + n[3] + n[4] }, c: { genre: 'choix', bons: ['longueurs'], choix: q.choix, etiquette: 'Ce que conserve une rotation' } }
      ][q.numero - 1];
    };
    const exo = {
      id: '2G5s5ex1',
      titre: 'Avec des carrés',
      questions: 5,
      essais: 2,
      modules: P.MODULES,
      remarques: { vide: function (q) { return 'Il faut ' + ['saisir les deux', 'saisir les quatre', 'saisir les deux', 'saisir les trois', 'donner les trois'][q.numero - 1] + ' réponses !'; }, pluriel: 'C’est bien, mais il manque un « s » à la fin du mot !', plus: 'C’est vrai, mais on peut être plus précis !' },
      messages: { faux: 'Faux !' },
      preparer: function (alea) {
        const C = [355 + alea.entier(0, 25), 262 - alea.entier(0, 37)];
        return { n: alea.melange('ABCDEFG'.split('')), C: C, D: [C[0] - 125 - alea.entier(0, 36), C[1] + 25 + alea.entier(0, 12)], E: [C[0] + 38 + alea.entier(0, 18), C[1] - 145 - alea.entier(0, 18)], choix: alea.melange(P.CONSERVE) };
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      verifier: function (q, r) { return P.juger(champs(q), r); },
      fautes: function (q, r) { return P.fautes(champs(q), r); },
      solution: function (q) { return P.solution(champs(q)); },
      autresJustes: function (q) { return P.autres(champs(q)); },
      exemples: function (q) { return P.exemples(champs(q)); },
      saisie: function (q) { return P.saisie(champs(q), q.n); },
      figure: function (q, zone) { const f = MEP.creerFigure(zone, figure(q)); return { bloquer: f.bloquer }; },
      explication: function (q) {
        const n = q.n, dr = '(' + n[3] + n[4] + ') et (' + n[1] + n[6] + ')';
        return [
          ['En tournant d’un quart de tour autour de ' + n[2] + ', dans le sens des aiguilles d’une montre, ' + n[3] + ' vient sur ' + n[1] + ' et ' + n[4] + ' vient sur ' + n[6] + '.'],
          ['Les quatre côtés d’un carré ont la même longueur et ses quatre angles sont droits : ' + n[2] + n[3] + ' = ' + n[2] + n[1] + ' et ' + n[2] + n[4] + ' = ' + n[2] + n[6] + '.'],
          ['L’image de ' + n[3] + ' est ' + n[1] + ' et celle de ' + n[4] + ' est ' + n[6] + ' : l’image de (' + n[3] + n[4] + ') est (' + n[1] + n[6] + '). Sur la figure, ces droites semblent perpendiculaires.'],
          ['Par une rotation d’angle 90°, une droite et son image sont perpendiculaires. Les droites ' + dr + ' sont donc perpendiculaires.'],
          ['L’image de [' + n[3] + n[4] + '] est [' + n[1] + n[6] + ']. Une rotation conserve les longueurs, donc ' + n[3] + n[4] + ' = ' + n[1] + n[6] + '.']
        ][q.numero - 1].map(p);
      },
      consigne: function (q, champ) {
        const n = q.n, rot = 'la rotation de centre ' + n[2] + ', d’angle 90°, dans le sens indirect', B = n[1], C = n[2], D = n[3], E = n[4], G = n[6], DE = D + E, BG = B + G;
        const but = 'On veut montrer que ' + DE + ' = ' + BG + ' et que les droites (' + DE + ') et (' + BG + ') sont perpendiculaires.';
        return [
          function () { return [p('Le but de l’exercice : ' + but.replace('On', 'on')), p(n.slice(0, 4).join('') + ' et ' + C + E + n[5] + G + ' sont deux carrés ayant un sommet commun ' + C + '.'), p(['L’image du point ' + D + ' par ' + rot + ' (indiqué par la flèche) semble être le point ', champ('p1'), '.']), p(['L’image du point ' + E + ' par cette rotation semble être le point ', champ('p2'), '.'])]; },
          function () { return [p('Le quadrilatère ' + n.slice(0, 4).join('') + ' est un carré, donc on a :'), p([C + D + ' = ', champ('s1'), ' et ', P.angle(D + C + B), ' = ', champ('a1'), '°.']), p('De même, ' + C + E + n[5] + G + ' est un carré, ainsi :'), p([C + E + ' = ', champ('s2'), ' et ', P.angle(E + C + G), ' = ', champ('a2'), '°.']), p('On peut donc conclure que, par ' + rot + ', l’image de ' + D + ' est ' + B + ' et l’image de ' + E + ' est ' + G + '.')]; },
          function () { return [p(['Par ' + rot + ', l’image de la droite (' + DE + ') est alors la droite (', champ('d'), ') et ces deux droites semblent être ', champ('m1'), '.'])]; },
          function () { return [p('Par ' + rot + ', l’image de la droite (' + DE + ') est la droite (' + BG + ').'), p(['Or, par une rotation d’angle ', champ('a1'), '°, une droite et son image sont ', champ('m1'), '.']), p(['Donc les droites (' + DE + ') et (' + BG + ') sont ', champ('m2'), '.'])]; },
          function () { return [p(['Par ' + rot + ', l’image du segment [' + DE + '] est le segment [', champ('s1'), '].']), p(['Donc ' + DE + ' = ', champ('s2'), ' car une rotation conserve ', champ('c'), '.'])]; }
        ][q.numero - 1]();
      },
      aide: function (zone) {
        R.aideSens(zone);
        R.puces(zone, ['Si F est l’image de E par la rotation de centre I et d’angle 90°, alors IE = IF et l’angle EIF est droit.', 'Un carré a quatre côtés de même longueur et quatre angles droits : pense à l’écrire en partant du sommet commun.', 'L’image d’une droite passe par les images de deux de ses points. L’image d’un segment est un segment de même longueur.', 'Quand une droite tourne d’un quart de tour, quel angle fait-elle avec son image ?', 'Tu peux déplacer deux points de la figure pour vérifier ce que tu vois.']);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
