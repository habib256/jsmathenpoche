/*
 * 2G5s5ex2.js — « Avec des triangles équilatéraux »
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
    const R = MEP.rot2G5, P = MEP.preuves2G5, p = P.p, CACHE = { cache: true, inerte: true };
    // Carré ABDF ; triangles équilatéraux DEF (dans le carré) et BCD (dehors) ; G image de A. n : les sept noms tirés, dans cet ordre
    const figure = function (q) {
      const n = q.n, A = n[0], B = n[1], C = n[2], D = n[3], E = n[4], F = n[5], G = n[6], o = {};
      o[F] = ['point', q.F[0], q.F[1]]; o[D] = ['point', q.D[0], q.D[1]];
      o[A] = ['image', D, 'rotation', F, 90, 'direct']; o[B] = ['image', F, 'rotation', D, 90, 'indirect'];
      o[E] = ['image', D, 'rotation', F, 60, 'direct']; o[C] = ['image', D, 'rotation', B, 60, 'direct'];
      o.k = ['polygone', A, B, D, F, { inerte: true }];
      o.t1 = ['polygone', F, E, D, { style: '1', inerte: true }]; o.t2 = ['polygone', B, C, D, { style: '1', inerte: true }];
      const d = { objets: o, mobiles: [F, D], titre: 'Un carré ' + A + B + D + F + ' et deux triangles équilatéraux ' + D + E + F + ' et ' + B + C + D };
      if (q.numero === 1) { o.but = ['image', A, 'rotation', D, 60, 'direct', CACHE]; o.envers = ['image', A, 'rotation', D, 60, 'indirect', CACHE]; return d; }
      o[G] = ['image', A, 'rotation', D, 60, 'direct']; o.t3 = ['polygone', A, G, D, { style: '2', inerte: true }];
      d.dessin = function (g, groupe) { R.fleche(groupe, [56, 62], q.numero > 3 ? 'indirect' : 'direct'); };
      d.conseil = 'Tu peux déplacer les points ' + F + ' et ' + D + '.'; d.garder = n.slice();
      return d;
    };
    const condition = function (q) { const G = q.n[6]; return function (g) { return !g.existe(G) ? 'absent' : g.confondus(G, 'but') ? true : g.confondus(G, 'envers') ? 'sens' : false; }; };
    // La correction : les deux cercles de rayon AD, de centres D et A
    const construction = function (q, sens) {
      const n = q.n, c = function (k) { const o = { c1: ['cercle', n[3], n[0]], c2: ['cercle', n[0], n[3]] }; o[n[6]] = ['intersection', 'c1', 'c2', k]; return MEP.ecrireConstruction(o); };
      return [1, 2].map(c).filter(function (t) { const v = MEP.verifierConstruction(figure(q), t, condition(q)); return sens === 'envers' ? v === 'sens' : v === 'juste'; })[0];
    };
    const champs = function (q) {
      const n = q.n;
      return [null,
        { m: { genre: 'mot', bons: ['équilatéral', 'équiangle'], plus: ['isocèle'], etiquette: 'Nature du triangle' } },
        { m: { genre: 'mot', bons: ['médiatrice', 'droite médiatrice'], etiquette: 'Droite qui contient les trois points' } },
        { p1: { genre: 'point', bons: [n[0]], lettres: n, etiquette: 'Image de ' + n[6] }, p2: { genre: 'point', bons: [n[4]], lettres: n, etiquette: 'Image de ' + n[5] }, p3: { genre: 'point', bons: [n[2]], lettres: n, etiquette: 'Image de ' + n[1] } },
        { m: { genre: 'mot', bons: ['alignés', 'aligné'], etiquette: 'Position des trois points' }, c: { genre: 'choix', bons: ['alignement'], choix: q.choix, etiquette: 'Ce que conserve une rotation' } }
      ][q.numero - 1];
    };
    const exo = {
      id: '2G5s5ex2',
      titre: 'Avec des triangles équilatéraux',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      essais: 2,
      modules: P.MODULES,
      remarques: { vide: function (q) { return ['Il faut placer le point ' + q.n[6] + ' !', 'Il faut compléter la phrase !', 'Il faut compléter la phrase !', 'Il faut saisir les trois réponses !', 'Il faut donner les deux réponses !'][q.numero - 1]; }, absent: function (q) { return 'Je ne vois pas le point ' + q.n[6] + ' : avec l’outil « Nommer », touche le point construit, puis choisis son nom !'; }, plus: 'C’est vrai, mais on peut être plus précis !', deforme: 'C’est juste à l’œil, mais il faut construire le point au compas : trace deux cercles, touche leur intersection, puis nomme-la !' },
      messages: { faux: 'Faux !', sens: 'Tu n’as pas tourné dans le bon sens !' },
      preparer: function (alea) { const l = alea.entier(180, 205); return { n: alea.melange('ABCDEFG'.split('')), F: [300, 298], D: [300 + l, 298], choix: alea.melange(P.CONSERVE) }; },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      construction: construction,
      verifier: function (q, r) { return q.numero === 1 ? MEP.verifierConstruction(figure(q), r.figure, condition(q)) : P.juger(champs(q), r); },
      fautes: function (q, r) { return q.numero === 1 ? ['figure'] : P.fautes(champs(q), r); },
      solution: function (q) { return q.numero === 1 ? { figure: construction(q) } : P.solution(champs(q)); },
      autresJustes: function (q) { return q.numero === 1 ? [] : P.autres(champs(q)); },
      exemples: function (q) { return q.numero === 1 ? [] : P.exemples(champs(q)); },
      saisie: function (q) { return q.numero === 1 ? { type: 'figure-dynamique:outils', outils: ['cercle', 'intersection', 'nommer'], intitules: { cercle: 'Compas (cercle)' }, noms: [q.n[6]], depart: figure(q) } : P.saisie(champs(q), q.n); },
      figure: function (q, zone, champ) { if (q.numero === 1) { zone.append(champ('figure')); return undefined; } const f = MEP.creerFigure(zone, figure(q)); return { bloquer: f.bloquer }; },
      explication: function (q) {
        const n = q.n, A = n[0], B = n[1], C = n[2], D = n[3], E = n[4], F = n[5], G = n[6];
        return [
          'Le triangle ' + A + D + G + ' est équilatéral : ' + G + ' est à la même distance de ' + D + ' et de ' + A + '. On trace le cercle de centre ' + D + ' qui passe par ' + A + ' et le cercle de centre ' + A + ' qui passe par ' + D + '. On garde le point commun situé du côté du sens direct.',
          D + A + ' = ' + D + G + ' et l’angle au sommet ' + D + ' mesure 60° : le triangle ' + A + D + G + ' est équilatéral.',
          'Un point à la même distance de ' + A + ' et de ' + D + ' est sur la médiatrice du segment [' + A + D + '].',
          'On tourne de 60° autour de ' + D + ', dans le sens des aiguilles d’une montre : ' + G + ' vient sur ' + A + ', ' + F + ' sur ' + E + ' et ' + B + ' sur ' + C + '.',
          G + ', ' + F + ' et ' + B + ' sont alignés. Une rotation conserve l’alignement, donc leurs images ' + A + ', ' + E + ' et ' + C + ' sont alignées elles aussi.'
        ].map(function (t) { return [p(t)]; })[q.numero - 1];
      },
      consigne: function (q, champ) {
        const n = q.n, A = n[0], B = n[1], C = n[2], D = n[3], E = n[4], F = n[5], G = n[6], dir = 'la rotation de centre ' + D + ', d’angle 60°, dans le sens direct', ind = 'la rotation de centre ' + D + ', d’angle 60°, dans le sens indirect';
        return [
          function () { return [p('On a formé, sur des côtés du carré ' + A + B + D + F + ', deux triangles équilatéraux. Le but de l’exercice est de prouver que les points ' + A + ', ' + E + ' et ' + C + ' sont alignés.'), p('À l’aide du compas, place le point ' + G + ', image du point ' + A + ' par ' + dir + ' (le contraire du sens des aiguilles d’une montre).')]; },
          function () { return [p(['Par ' + dir + ', l’image du point ' + A + ' est le point ' + G + ', donc le triangle ' + A + D + G + ' est ', champ('m'), '.'])]; },
          function () { return [p('Comme ' + G + ' est l’image de ' + A + ' par ' + dir + ', on a ' + G + A + ' = ' + G + D + '.'), p(['De plus, ' + F + A + ' = ' + F + D + ' et ' + B + A + ' = ' + B + D + ', donc les trois points ' + G + ', ' + F + ' et ' + B + ' sont sur la ', champ('m'), ' du segment [' + A + D + '].'])]; },
          function () { return [p(['Comme les triangles ' + A + G + D + ', ' + F + E + D + ' et ' + B + C + D + ' sont équilatéraux, par ' + ind + ' (indiqué par la flèche), l’image du point ' + G + ' est le point ', champ('p1'), ', l’image de ' + F + ' est ', champ('p2'), ' et celle de ' + B + ' est ', champ('p3'), '.'])]; },
          function () { return [p('Les points ' + G + ', ' + F + ' et ' + B + ' sont alignés.'), p('Par ' + ind + ', l’image de ' + G + ' est ' + A + ', celle de ' + F + ' est ' + E + ' et celle de ' + B + ' est ' + C + '.'), p(['Donc les points ' + A + ', ' + E + ' et ' + C + ' sont ', champ('m'), ' car une rotation conserve ', champ('c'), '.'])]; }
        ][q.numero - 1]();
      },
      aide: function (zone, c) {
        const k = c && c.question ? c.question.numero : 1;
        if (k === 1) { R.aidePoint(zone, 60, true); R.puces(zone, ['Outil « Compas (cercle) » : touche le centre, puis un point du cercle.', 'Outil « Intersection » : touche les deux cercles.', 'Outil « Nommer » : touche le point, puis choisis son nom.']); return; }
        R.aideSens(zone);
        R.puces(zone, [null, ['Compare deux côtés du triangle, puis regarde l’angle entre ces deux côtés.', 'Un triangle isocèle qui a un angle de 60° est un triangle particulier.'], ['Chacun des trois points est à la même distance des deux extrémités du segment. Comment s’appelle la droite formée par tous ces points ?'], ['Dans un triangle équilatéral RST, S vient sur T ou T vient sur S par une rotation de centre R et d’angle 60°.', 'Regarde le sens de la flèche pour savoir lequel vient sur l’autre.'], ['Relis la première phrase : que sait-on des trois points de départ ?', 'La rotation conserve les longueurs, les angles, les milieux et l’alignement : quelle propriété sert ici ?']][k - 1]);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
