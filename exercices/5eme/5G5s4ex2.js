/*
 * 5G5s4ex2.js — « Justifier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const nommer = function (n) { return MEP.chapeau(n.replace('zz', 'z’').replace('yy', 'y’')); };
  const TEXTES = {
    opp: ['Opposés par le sommet', 'deux angles opposés par le sommet ont la même mesure.'],
    tri: ['Somme des angles d’un triangle', 'elle est égale à 180°.'],
    com: ['Complémentaires', 'des angles adjacents qui forment un angle droit ont pour somme 90°.'],
    sup: ['Supplémentaires', 'des angles adjacents qui forment un angle plat ont pour somme 180°.'],
    ai: ['Alternes-internes', 'avec deux droites parallèles, ils ont la même mesure.'],
    cor: ['Correspondants', 'avec deux droites parallèles, ils ont la même mesure.']
  };
  // base : plus petites valeurs des deux angles tirés (jusqu'à 7 de plus) ; preuves : raisonnements acceptés, le premier est celui de l'original.
  const PROBLEMES = [
    { angle: 'zzByy', base: [125, 20], preuves: [['sup'], ['opp', 'sup']], figure: 'Trois droites sécantes en B', raison: 'Les points x, B et x’ sont alignés : les trois angles forment un angle plat. {calcul}.' },
    { angle: 'BCE', base: [75, 50], preuves: [['sup', 'cor']], donnee: '(BC) // (DE)', figure: 'Triangle ADE coupé par la droite (BC)', raison: 'Les angles {ACB} et {AED} sont correspondants et (BC) // (DE) : ils ont la même mesure. Les angles {ACB} et {BCE} sont supplémentaires : {calcul}.' },
    { angle: 'BAC', base: [75, 50], preuves: [['tri'], ['tri', 'cor']], donnee: '(BC) // (DE)', figure: 'Triangle ADE coupé par la droite (BC)', raison: 'Dans le triangle ADE, la somme des mesures des angles est 180° : {calcul}.' },
    { angle: 'CEF', base: [55, 70], preuves: [['ai'], ['opp', 'cor'], ['sup', 'ai'], ['sup', 'cor'], ['tri', 'cor'], ['tri', 'sup', 'cor']], donnee: 'BDEC est un parallélogramme.', figure: 'Triangle ABC et parallélogramme BDEC', raison: 'Les droites (BC) et (EF) sont parallèles, coupées par la sécante (CE). Les angles {BCE} et {CEF} sont alternes-internes : ils ont la même mesure, {m}°.' },
    { angle: 'CBD', base: [40, 70], preuves: [['tri', 'sup'], ['ai'], ['opp', 'cor'], ['sup', 'ai'], ['sup', 'ai', 'cor']], donnee: 'BDEC est un parallélogramme.', figure: 'Triangle ABC et parallélogramme BDEC', raison: 'Dans le triangle ABC, l’angle {ABC} mesure {calcul}°. Les angles {ABC} et {CBD} sont supplémentaires : {fin}.' }
  ];
  const croix = function (A, svg, q, texte) {
    const B = [320, 195], x = 216, zz = x + q.a, xx = x + 180, yy = xx - q.b;
    A.angle(svg, B, x, zz, { texte: q.a + '°', r: 34 });
    A.angle(svg, B, zz, yy, { texte: texte, r: 46, couleur: A.TEINTES[1] });
    A.angle(svg, B, yy, xx, { texte: q.b + '°', r: 60 });
    [[x, 'x', 'x’'], [yy + 180, 'y', 'y’'], [zz + 180, 'z', 'z’']].forEach(function (d) { A.droite(svg, B, d[0], 235, 235); A.lettre(svg, B, d[0], d[1], 254); A.lettre(svg, B, d[0] + 180, d[2], 254); });
    A.lettre(svg, B, 105, 'B', 26);
  };
  const triangle = function (A, svg, q, texte) {
    const D = [180, 325], incline = 4, E = A.polaire(D, 280, incline), S = A.croiser(D, incline - q.a, E, incline + 180 + q.b), t = .48;
    const B = [S[0] + t * (D[0] - S[0]), S[1] + t * (D[1] - S[1])], C = [S[0] + t * (E[0] - S[0]), S[1] + t * (E[1] - S[1])];
    A.angle(svg, D, incline, incline - q.a, { texte: q.a + '°', r: 28 });
    A.angle(svg, E, incline + 180, incline + 180 + q.b, { texte: q.b + '°', r: 32 });
    if (q.rang === 1) {
      A.angle(svg, C, incline + 180, A.cap(C, E), { texte: texte, r: 26, couleur: A.TEINTES[1] });
      if (q.etape) A.angle(svg, C, incline + 180, A.cap(C, S), { r: 30, couleur: A.TEINTES[2] });
    } else A.angle(svg, S, A.cap(S, D), A.cap(S, E), { texte: texte, r: 32, couleur: A.TEINTES[1] });
    MEP.trait(S, D, svg); MEP.trait(D, E, svg); MEP.trait(E, S, svg);
    A.droite(svg, B, incline, 80, Math.hypot(C[0] - B[0], C[1] - B[1]) + 80);
    A.lettre(svg, S, 270, 'A', 18); A.lettre(svg, D, 160, 'D', 22); A.lettre(svg, E, 20, 'E', 22); A.lettre(svg, B, 225, 'B', 24); A.lettre(svg, C, 320, 'C', 24);
  };
  const parallelogramme = function (A, svg, q, texte) {
    const S = [130, 85], i = 4, B = A.polaire(S, 220, i), C = A.croiser(S, i + q.a, B, i + q.a + q.b), D = A.polaire(B, 170, i), E = A.polaire(C, 170, i), F = A.croiser(S, i + q.a, E, i + q.a + q.b);
    const ac = i + q.a, cb = A.cap(C, B);
    A.angle(svg, S, i, ac, { texte: q.a + '°', r: 28 });
    A.angle(svg, C, ac + 180, cb, { texte: q.b + '°', r: 26 });
    if (q.rang === 3) {
      A.angle(svg, C, cb, i, { texte: 180 - q.a - q.b + '°', r: 34 });
      A.angle(svg, E, i + 180, cb + 180, { texte: texte, r: 30, couleur: A.TEINTES[1] });
    } else {
      A.angle(svg, B, cb + 180, i, { texte: texte, r: 28, couleur: A.TEINTES[1] });
      if (q.etape) A.angle(svg, B, cb + 180, i + 180, { r: 32, couleur: A.TEINTES[2] });
    }
    const l = function (P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); };
    A.droite(svg, S, i, 40, 430); A.droite(svg, C, i, 60, 220); A.droite(svg, S, ac, 40, l(S, F) + 25);
    A.droite(svg, C, cb, 50, l(C, B) + 35); A.droite(svg, F, cb, 25, l(F, D) + 35);
    A.lettre(svg, S, 292, 'A', 22); A.lettre(svg, B, 250, 'B', 24); A.lettre(svg, D, 250, 'D', 24); A.lettre(svg, C, q.rang === 3 ? 214 : 153, 'C', 28); A.lettre(svg, E, 35, 'E', 26); A.lettre(svg, F, 180, 'F', 24);
  };

  const exo = {
    id: '5G5s4ex2',
    titre: 'Justifier',
    essais: 2,
    modules: ['figures', 'champs', 'choix', 'exercices/communs/5G5angles'],
    remarques: { vide: function (q) { return q.etape ? 'Il faut faire un choix !' : 'Il faut saisir une réponse !'; } },
    messages: { partiel: 'Faux ! Ta réponse est incomplète !', faux: 'Faux !' },
    // Cinq calculs ; après chacun, on choisit les propriétés utilisées, sur la même figure.
    preparer: function (alea) { return PROBLEMES.map(function (p) { return [p.base[0] + alea.entier(0, 7), p.base[1] + alea.entier(0, 7)]; }); },
    tirer: function (numero, alea, partie) { const rang = Math.floor((numero - 1) / 2); return { rang: rang, etape: (numero - 1) % 2, a: partie.serie[rang][0], b: partie.serie[rang][1] }; },
    mesure: function (q) { return [180 - q.a - q.b, 180 - q.b, 180 - q.a - q.b, 180 - q.a - q.b, q.a + q.b][q.rang]; },
    boites: function (q) { return Object.keys(TEXTES).filter(function (n) { return q.rang !== 1 || n !== 'ai'; }); }, // comme dans l'original
    solution: function (q) { return q.etape ? PROBLEMES[q.rang].preuves[0] : String(exo.mesure(q)); },
    verifier: function (q, r) { return q.etape ? MEP.angles5.jugerProprietes(r, PROBLEMES[q.rang].preuves) : !r ? 'vide' : Number(r) === exo.mesure(q) ? 'juste' : 'faux'; },
    autresJustes: function (q) { return q.etape ? PROBLEMES[q.rang].preuves.slice(1) : []; },
    exemples: function (q) { return q.etape ? MEP.angles5.exemplesProprietes(PROBLEMES[q.rang].preuves, exo.boites(q)) : [[String(exo.mesure(q) + 1), 'faux']]; },
    explication: function (q) {
      const m = exo.mesure(q), somme = '180 − (' + q.a + ' + ' + q.b + ') = ' + (180 - q.a - q.b);
      return PROBLEMES[q.rang].raison.split(/\{(\w+’?)\}/).map(function (t, i) { return i % 2 === 0 ? t : t === 'calcul' ? (q.rang === 1 ? '180 − ' + q.b + ' = ' + m : somme) : t === 'fin' ? '180 − ' + (180 - q.a - q.b) + ' = ' + m : t === 'm' ? String(m) : nommer(t); });
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = PROBLEMES[q.rang];
      if (!q.etape) return h('p', {}, ['La mesure de l’angle ', nommer(p.angle), ' est égale à ', h('span', { style: 'white-space:nowrap' }, [champ('reponse'), '°.'])]);
      return [h('p', { style: 'margin:4px 0' }, ['L’angle ', nommer(p.angle), ' mesure ' + exo.mesure(q) + '°. Sélectionne la ou les propriétés utilisées pour le calculer. Coche sous la figure.'])];
    },
    saisie: function (q) {
      if (q.etape) return { type: 'cases', colonnes: 2, choix: exo.boites(q).map(function (n) { return [n, MEP.angles5.propriete(TEXTES[n][0], TEXTES[n][1])]; }) };
      return { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Mesure de l’angle, en degrés' };
    },
    figure: function (q, zone, champ) {
      const A = MEP.angles5, p = PROBLEMES[q.rang], m = exo.mesure(q);
      const dessiner = function (tout) {
        MEP.vider(zone);
        const svg = A.feuille(zone, 640, 390, p.figure);
        [croix, triangle, triangle, parallelogramme, parallelogramme][q.rang](A, svg, q, tout ? m + '°' : '?');
        if (p.donnee) zone.append(MEP.html('p', { style: 'margin:4px 10px;font-weight:bold' }, p.donnee));
      };
      dessiner(q.etape === 1);
      if (q.etape) A.casesSousFigure(zone, champ);
      return q.etape ? null : { corriger: function () { dessiner(true); } };
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, svg = A.feuille(zone, 420, 170, 'Parallélogramme ABCD et sa diagonale [BD]', 'schema'), a = [70, 145], b = [130, 25], d = [300, 145], c = [360, 25], cap = A.cap(b, d);
      A.angle(svg, b, 0, cap, { texte: '35°', taille: 16, r: 34 }); A.angle(svg, d, 180, cap + 180, { texte: '?', taille: 16, r: 34, couleur: A.TEINTES[1] });
      [[a, b], [b, c], [c, d], [d, a], [b, d]].forEach(function (s) { MEP.trait(s[0], s[1], svg); });
      A.lettre(svg, a, 180, 'A'); A.lettre(svg, b, 180, 'B'); A.lettre(svg, c, 0, 'C'); A.lettre(svg, d, 0, 'D');
      zone.append(h('p', {}, ['Exemple : ABCD est un parallélogramme. On cherche la mesure de l’angle ', MEP.chapeau('ADB'), '.']),
        h('p', {}, ['Les droites (BC) et (AD) sont parallèles, et la droite (BD) les coupe. Les angles ', MEP.chapeau('CBD'), ' et ', MEP.chapeau('ADB'), ' sont alternes-internes : ils ont la même mesure, 35°. La propriété utilisée est « Alternes-internes ».']),
        h('p', {}, 'Il faut parfois deux propriétés : une pour trouver un premier angle, une autre pour finir. Note les angles que tu calcules, dans l’ordre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
