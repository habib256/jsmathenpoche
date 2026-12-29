/*
 * 5G6s5ex1.js — « Aire totale »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Toutes les longueurs sont en dixièmes. Une base : d = longueurs écrites, tour = côtés du contour, aire = [longueur, longueur, diviseur].
  // r(n) : √n arrondie au dixième (en dixièmes), pour un entier n.
  const BASES = [
    { nom: 'parallélogramme', tirer: function (e, r) { // côté penché a, hauteur b, côté c dont le pied de la hauteur coupe un morceau
      const s = e.ordre(), c = r(s[0] * s[0] - s[1] * s[1]) + 10 * e(2, 10);
      return { h: e(10, 18), d: [10 * s[0], 10 * s[1], c], tour: [c, 10 * s[0], c, 10 * s[0]], aire: [c, 10 * s[1], 1] };
    }, figure: function (d, t) { const x = Math.sqrt(d[0] * d[0] - d[1] * d[1]); return { base: [[0, 0], [d[2], 0], [d[2] + x, d[1]], [x, d[1]]], cotes: [[0, t(d[2])], [3, t(d[0])]], traits: [{ a: [x, d[1]], b: [x, 0], droit: [d[2], 0], texte: t(d[1]) }] }; } },
    { nom: 'triangle', tirer: function (e, r) {
      const s = e.ordre(), b = r(s[0] * s[0] - s[1] * s[1]), c = e(2, 10), d4 = r(c * c + s[1] * s[1]), d3 = b + 10 * c;
      return { h: e(2, 10), d: [10 * s[0], 10 * s[1], d3, d4], tour: [10 * s[0], d3, d4], aire: [d3, 10 * s[1], 2], approche: true };
    }, figure: function (d, t) { const x = Math.sqrt(d[0] * d[0] - d[1] * d[1]); return { base: [[0, 0], [d[2], 0], [x, d[1]]], cotes: [[0, t(d[2])], [1, t(d[3])], [2, t(d[0])]], traits: [{ a: [x, d[1]], b: [x, 0], droit: [d[2], 0], texte: t(d[1]) }] }; } },
    { nom: 'losange', marques: true, tirer: function (e, r) { // diagonales a et b, côté c
      let h, s;
      do { h = e(10, 18); s = e.ordre(); } while (h <= 2 * s[0]);
      const c = r(s[0] * s[0] + s[1] * s[1]);
      return { h: h, d: [20 * s[0], 20 * s[1], c], tour: [c, c, c, c], aire: [20 * s[0], 20 * s[1], 2], approche: true };
    }, figure: function (d, t) { const a = d[0], b = d[1]; return { base: [[b / 2, 0], [b, a / 2], [b / 2, a], [0, a / 2]], codes: { 0: 1, 1: 1, 2: 1, 3: 1 }, cotes: [[1, t(d[2])]], traits: [{ a: [b / 2, a], b: [b / 2, 0], texte: t(a), dehors: true, tirets: true }, { a: [0, a / 2], b: [b, a / 2], texte: t(b), dehors: true, tirets: true }] }; } },
    { nom: 'triangle rectangle', debout: true, tirer: function (e, r) {
      let h, s, c;
      do { h = e(2, 10); s = e.ordre(); c = r(s[0] * s[0] + s[1] * s[1]); } while (10 * h <= c);
      return { h: h, d: [10 * s[1], 10 * s[0], c], tour: [10 * s[1], 10 * s[0], c], aire: [10 * s[1], 10 * s[0], 2], approche: true };
    }, figure: function (d, t) { return { base: [[0, 0], [d[1], 0], [0, d[0]]], droits: [0], cotes: [[0, t(d[1])], [1, t(d[2])], [2, t(d[0])]] }; } },
    { nom: 'trapèze', tirer: function (e, r) { // côtés obliques a et e, hauteur b, côtés parallèles c et d
      let s, c, m;
      do { s = e.ordre(); c = e(2, 10); m = e(2, 10); } while (c >= s[1] || m <= s[1]);
      const x = r(s[0] * s[0] - s[1] * s[1]), d4 = x + 10 * (c + m), d5 = r(m * m + s[1] * s[1]);
      return { h: e(10, 18), d: [10 * s[0], 10 * s[1], 10 * c, d4, d5], tour: [10 * s[0], 10 * c, d5, d4], aire: [10 * c + d4, 10 * s[1], 2, [10 * c, d4]], approche: true };
    }, figure: function (d, t) { const x = Math.sqrt(d[0] * d[0] - d[1] * d[1]); return { base: [[0, 0], [d[3], 0], [x + d[2], d[1]], [x, d[1]]], cotes: [[0, t(d[3])], [1, t(d[4])], [2, t(d[2])], [3, t(d[0])]], traits: [{ a: [x, d[1]], b: [x, 0], droit: [d[3], 0], texte: t(d[1]) }] }; } },
    { nom: 'trapèze rectangle', tirer: function (e, r) { // côté oblique a, côté perpendiculaire b, côtés parallèles c et d
      let s, d4;
      do { s = e.ordre(); d4 = e(2, 10); } while (s[0] <= d4 || s[1] >= d4);
      const c = r(s[0] * s[0] - s[1] * s[1]) + 10 * d4;
      return { h: e(10, 18), d: [10 * s[0], 10 * s[1], c, 10 * d4], tour: [10 * s[0], 10 * d4, 10 * s[1], c], aire: [10 * d4 + c, 10 * s[1], 2, [10 * d4, c]], approche: true };
    }, figure: function (d, t) { return { base: [[0, 0], [d[2], 0], [d[2], d[1]], [d[2] - d[3], d[1]]], droits: [1, 2], cotes: [[0, t(d[2])], [1, t(d[1])], [2, t(d[3])], [3, t(d[0])]] }; } },
    { nom: 'cube', enonce: 'Ce prisme droit est un cube.', cube: true, tirer: function (e) { const a = e(2, 10); return { h: a, d: [10 * a], tour: [10 * a, 10 * a, 10 * a, 10 * a], aire: [10 * a, 10 * a, 1] }; },
      figure: function (d, t) { return { base: [[0, 0], [d[0], 0], [d[0], d[0]], [0, d[0]]], cotes: [[0, t(d[0])]] }; } },
    { nom: 'carré', enonce: 'Ce prisme droit est un pavé droit à base carrée.', marques: true, tirer: function (e) { const s = e.ordre(); return { h: s[0], d: [10 * s[1]], tour: [10 * s[1], 10 * s[1], 10 * s[1], 10 * s[1]], aire: [10 * s[1], 10 * s[1], 1] }; },
      figure: function (d, t) { return { base: [[0, 0], [d[0], 0], [d[0], d[0]], [0, d[0]]], codes: { 0: 1, 1: 1, 2: 1, 3: 1 }, cotes: [[0, t(d[0])]] }; } },
    { nom: 'rectangle', enonce: 'Ce prisme droit est un pavé droit.', tirer: function (e) {
      let s, h;
      do { s = e.ordre(); h = e(2, 10); } while (s[0] >= h);
      return { h: h, d: [10 * s[0], 10 * s[1]], tour: [10 * s[0], 10 * s[1], 10 * s[0], 10 * s[1]], aire: [10 * s[0], 10 * s[1], 1] };
    }, figure: function (d, t) { return { base: [[0, 0], [d[0], 0], [d[0], d[1]], [0, d[1]]], cotes: [[0, t(d[0])], [1, t(d[1])]] }; } },
    { nom: 'hexagone', marques: true, tirer: function (e) { const s = e.ordre(), a = 10 * s[1]; return { h: s[0], d: [a], tour: [2 * a, a, a, a, a, 2 * a], aire: [3 * a, a, 1] }; },
      figure: function (d, t, P) { return { base: P.equerre(2 * d[0], 2 * d[0], d[0]), droits: [0, 1, 2, 4, 5], codes: { 1: 1, 2: 1, 3: 1, 4: 1 }, cotes: [[4, t(d[0])]] }; } }
  ];

  const exo = {
    id: '5G6s5ex1',
    titre: 'Aire totale',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', laterale: 'C’est l’aire latérale : ajoute aussi l’aire des bases !', unebase: 'Un prisme a deux bases !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const e = function (a, b) { return alea.entier(a, b); }, k = partie.serie[numero - 1];
      e.ordre = function () { let a, b; do { a = e(2, 10); b = e(2, 10); } while (a <= b); return [a, b]; }; // deux entiers, le plus grand d'abord
      return Object.assign({ base: k, unite: e(1, 4) }, BASES[k].tirer(e, MEP.prismes5.racine));
    },
    t: function (n) { return MEP.prismes5.t(MEP.prismes5.n(n)); },
    perimetre: function (q) { return q.tour.reduce(function (s, n) { return s + n; }, 0); },
    base: function (q) { const a = q.aire; return MEP.decimal(a[0] * a[1] * (a[2] === 2 ? 5 : 10), 3); },
    laterale: function (q) { return MEP.prismes5.n(exo.perimetre(q)).fois(q.h); },
    attendu: function (q) { return exo.laterale(q).plus(exo.base(q).fois(2)); },
    pieges: function (q) { return [[exo.laterale(q), 'laterale'], [exo.laterale(q).plus(exo.base(q)), 'unebase']]; },
    // Un seul champ pour le cube : la réponse est alors une chaîne.
    verifier: function (q, r) { return MEP.prismes5.verifier(typeof r === 'string' ? r : r.reponse, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) {
      const s = MEP.saisi, r = s(exo.attendu(q));
      return BASES[q.base].cube ? r : { laterale: s(exo.laterale(q)), bases: s(exo.base(q).fois(2)), reponse: r };
    },
    exemples: function (q) {
      return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)).concat([['', 'vide']]).map(function (x) { return [BASES[q.base].cube ? x[0] : { laterale: '5', bases: '', reponse: x[0] }, x[1]]; })
        .concat(BASES[q.base].cube ? [] : [[Object.assign(exo.solution(q), { laterale: '', bases: '7' }), 'juste']]); // le brouillon n'est pas corrigé
    },
    autresJustes: function (q) { return BASES[q.base].cube ? [] : [Object.assign(exo.solution(q), { laterale: '', bases: '7' })]; },
    explication: function (q) {
      const t = exo.t, P = MEP.prismes5, u = P.UNITES[q.unite], a = q.aire, p = exo.perimetre(q), l = P.t(exo.laterale(q)), b = P.t(exo.base(q)), b2 = P.t(exo.base(q).fois(2)), r = P.t(exo.attendu(q));
      if (BASES[q.base].cube) return 'Un cube a six faces carrées superposables : 6 × ' + q.h + ' × ' + q.h + ' = ' + r + '. L’aire totale est ' + r + ' ' + u + '².';
      return 'Périmètre de la base : ' + q.tour.map(t).join(' + ') + ' = ' + t(p) + '. Aire latérale : ' + t(p) + ' × ' + q.h + ' = ' + l + '. Aire d’une base : ' + (a[3] ? '(' + t(a[3][0]) + ' + ' + t(a[3][1]) + ')' : q.base === 9 ? '3 × ' + t(q.d[0]) : t(a[0])) + ' × ' + t(a[1]) + (a[2] === 2 ? ' ÷ 2' : '') + ' = ' + b +
        '. Aire totale = aire latérale + aire des deux bases = ' + l + ' + 2 × ' + b + ' = ' + l + ' + ' + b2 + ' = ' + r + '. L’aire totale est ' + r + ' ' + u + '².';
    },
    consigne: function (q, champ) {
      const P = MEP.prismes5, b = BASES[q.base], u = ' ' + P.UNITES[q.unite] + '²';
      return [P.p((b.enonce || 'Un prisme droit a pour base un ' + b.nom + '.') + ' Calcule son aire totale.')].concat(
        b.marques ? [P.p('Les côtés qui portent la même marque ont la même longueur.', 'mode')] : [],
        q.approche ? [P.p('Longueurs arrondies : calcule avec les nombres écrits.', 'mode')] : [],
        b.cube ? [] : [MEP.html('div', { style: 'border:1.5px dashed #5a6b7b;border-radius:8px;padding:2px 12px;margin:8px 0' }, [P.p('Mon brouillon (facultatif, pas corrigé)', 'mode'), P.p(['Aire latérale : ', champ('laterale'), u]), P.p(['Les deux bases : ', champ('bases'), u])])],
        P.p(['L’aire totale de ce prisme est : ', champ('reponse'), u]));
    },
    saisie: function (q) {
      const c = { reponse: { etiquette: 'Aire totale' } }, f = function (n) { return { etiquette: 'Brouillon : ' + n, facultatif: true }; };
      return { type: 'champs', touches: '1234567890, '.split(''), max: 9, champs: BASES[q.base].cube ? c : { laterale: f('aire latérale'), bases: f('aire des deux bases'), reponse: c.reponse } };
    },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) {
      const P = MEP.prismes5, b = BASES[q.base], u = ' ' + P.UNITES[q.unite];
      P.dessiner(zone, Object.assign(b.figure(q.d, function (n) { return exo.t(n) + u; }, P), { hauteur: 10 * q.h, debout: b.debout, angle: b.debout ? 50 : 40, haut: b.cube ? '' : q.h + u, titre: b.enonce || 'Prisme droit ; sa base est un ' + b.nom }));
    },
    aide: function (zone) {
      const P = MEP.prismes5;
      P.aideLaterale(zone);
      P.puces(zone, ['L’aire totale est la somme des aires de toutes les faces : aire totale = aire latérale + 2 × aire d’une base.', 'Ici, la base est un triangle rectangle : 3 × 4 ÷ 2 = 6. Aire totale : 72 + 2 × 6 = 84, soit 84 cm².']);
      zone.append(P.p('Pour trouver l’aire de la base :'));
      P.aideAires(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
