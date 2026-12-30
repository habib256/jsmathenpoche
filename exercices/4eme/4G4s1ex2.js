/*
 * 4G4s1ex2.js — « Démontrer qu’un triangle est rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  const PROPRIETES = {
    1: 'Si, dans un triangle, deux angles sont complémentaires, alors ce triangle est rectangle.',
    2: 'Si une droite est tangente à un cercle en un point, alors elle est perpendiculaire au rayon qui a ce point pour extrémité.',
    3: 'Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.',
    4: 'Si, dans un triangle, le carré de la longueur du plus grand côté est égal à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est rectangle.',
    5: 'Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.',
    6: 'Si un parallélogramme a un angle droit, alors c’est un rectangle.',
    7: 'Si un triangle est inscrit dans un cercle et si l’un de ses côtés est un diamètre de ce cercle, alors ce triangle est rectangle.'
  };
  const BONNES = { 1: 1, 2: 1, 3: 3, 4: 2, 5: 2, 6: 4, 7: 4, 8: 4, 9: 7, 10: 7 }; // figure : propriété
  const COTES = [[50, 30, 40], [250, 70, 240], [520, 200, 480], [130, 50, 120], [1130, 150, 1120], [610, 110, 600], [200, 120, 160], [170, 80, 150], [55, 33, 44], [10, 6, 8]]; // en dixièmes, selon la question

  const rad = Math.PI / 180;
  const cap = function (r, d) { return [r * Math.cos(d * rad), r * Math.sin(d * rad)]; };
  // Points numérotés comme dans le programme d'origine ; coordonnées sans unité, mises au cadre ensuite.
  const FIGURES = {
    1: function (q) { const t = Math.tan(q.a * rad); return { p: { 1: [-1, -t], 2: [-1, 0], 3: [0, 0], 4: [.6, 0], 5: [.6, .6 * t], 6: [-.6, 0], 7: [-.6, -.6 * t] }, s: ['12', '26', '63', '34', '45', '53', '37', '71', '76'], d: ['345'], m: { 37: 1, 35: 1, 36: 2, 34: 2 }, a: [['2', '1', '3', 90 - q.a], ['7', '3', '6', q.a]] }; },
    2: function (q) { const c = Math.cos(q.a * rad); return { p: { 1: [-1, 0], 2: cap(-c, -q.a), 3: [0, 0], 4: cap(.7 * c, -q.a), 5: [.7 * c, 0] }, s: ['12', '23', '31', '34', '45', '53'], a: [['2', '1', '3', 90 - q.a], ['4', '3', '5', q.a]] }; },
    3: function (q) { const t = Math.tan(q.b * rad); return { p: { 1: [0, t], 2: [1, t], 3: [1, 0], 4: [.5, t / 2], 5: [0, 0] }, s: ['12', '23', '34', '41', '15', '54', '42'], d: ['512'], a: [['3', '4', '2', 2 * q.b]] }; }, // sans l'angle 412 : il permettait aussi de montrer que deux angles sont complémentaires
    4: function () { const p = { 3: [0, 0], 5: cap(1, -42), 6: cap(1, 22), 2: cap(1, 57) }; p[1] = [p[2][0] + 1.6 * Math.cos(33 * rad), p[2][1] - 1.6 * Math.sin(33 * rad)]; p[4] = MEP.g3.croisement(p[3], p[1], p[5], p[6]); return { p: p, s: ['12', '35', '36', '32', '34', '41', '54', '46', '62'], l: [['2', '1', .35, .2], ['3', '1', 0, .25]], m: { 35: 1, 36: 1, 32: 1 }, r: ['3', 1] }; },
    5: function () { return { p: { 1: [0, 0], 2: cap(1, -60), 3: [2, 0], 4: cap(1, 60), 5: [-1, 0], 6: [1, 0] }, s: ['12', '14', '15', '16', '63', '23', '43'], l: [['2', '3', .35, .25], ['4', '3', .35, .25]], m: { 12: 3, 14: 3, 15: 3, 16: 3 }, r: ['1', 1] }; },
    6: function (q) { return { p: { 2: [0, 0], 3: [-1, 0], 1: [0, -q.k] }, s: ['12', '23', '31'], c: true }; },
    7: function (q) { return { p: { 2: [0, 0], 3: [-1, 0], 1: [0, -q.k], 0: [-.5, 0] }, s: ['12', '23', '31'], c: true, r: ['0', .5] }; },
    8: function (q) { const p = { 3: [0, 0] }, d = Math.atan(q.k) / rad; p[2] = cap(1, d + 3); p[1] = [p[2][0] + q.k * Math.cos((d - 87) * rad), p[2][1] + q.k * Math.sin((d - 87) * rad)]; p[4] = [.18, p[2][1] + .05]; return { p: p, s: ['12', '23', '31', '34', '42'], l: [['3', '4', .3, .3], ['4', '2', .3, .6]], c: true }; },
    9: function () { return { p: { 0: [0, 0], 1: cap(1, -28), 3: cap(1, 152), 2: cap(1, 32) }, s: ['30', '01', '02', '12', '23'], m: { 30: 2, '01': 2, '02': 2 }, r: ['0', 1] }; },
    10: function () { return { p: { 0: [0, 0], 1: cap(1, -28), 3: cap(1, 152), 2: cap(1, 32), 4: cap(1, -132) }, s: ['30', '01', '04', '12', '23', '14', '43'], m: { 30: 2, '01': 2, '04': 2 }, r: ['0', 1] }; }
  };
  const TRIANGLE = { 10: '143' }; // triangle rectangle étudié, angle droit au milieu ; '123' sinon

  const exo = {
    id: '4G4s1ex2',
    titre: 'Démontrer qu’un triangle est rectangle',
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'choix', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return { figures: alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), ordre: alea.melange([1, 2, 3, 4, 5, 6, 7]) }; }, // les propriétés gardent leur place pendant la partie
    tirer: function (numero, alea, partie) {
      const c = COTES[numero - 1];
      return { f: partie.serie.figures[numero - 1], ordre: partie.serie.ordre, l: MEP.g3.lettres(alea, 7, 7), a: 10 * alea.entier(2, 6), b: 10 * alea.entier(2, 6), c: c, k: Math.max(.45, Math.min(.8, c[1] / c[2])) };
    },
    dire: function (q, n) { return n.split('').map(function (c) { return q.l[c - 1]; }).join(''); },
    triangle: function (q) { return TRIANGLE[q.f] || '123'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return 'p' + BONNES[q.f]; },
    exemples: function (q) { return q.ordre.filter(function (n) { return n !== BONNES[q.f]; }).map(function (n) { return ['p' + n, 'faux']; }); },
    note: function (q) {
      const d = function (n) { return exo.dire(q, n); };
      return { 3: 'Les droites (' + d('15') + ') et (' + d('32') + ') sont parallèles.', 4: 'La droite (' + d('12') + ') est tangente en ' + d('2') + ' au cercle de centre ' + d('3') + '.',
        5: 'Les droites (' + d('43') + ') et (' + d('23') + ') sont tangentes en ' + d('4') + ' et en ' + d('2') + ' au cercle de centre ' + d('1') + '.', 9: 'Les points ' + d('1') + ', ' + d('2') + ' et ' + d('3') + ' sont sur le cercle.', 10: 'Les points ' + d('1') + ', ' + d('2') + ', ' + d('3') + ' et ' + d('4') + ' sont sur le cercle.' }[q.f] || (q.f > 5 ? 'Les longueurs sont données dans la même unité.' : '');
    },
    consigne: function (q, champ) {
      const t = exo.dire(q, exo.triangle(q)), h = MEP.html, l = [h('p', {}, 'La figure est faite à main levée. ' + exo.note(q)), h('p', {}, 'Choisis la propriété qui permet de démontrer que le triangle ' + t + ' est rectangle en ' + t[1] + '.'), champ('reponse')], cadre = h('div', { style: 'max-width:440px;margin:0 auto' });
      exo.dessiner(q, cadre); // la figure est dans l’énoncé : les sept propriétés gardent toute la largeur
      return [l[0], cadre, l[1], l[2]];
    },
    saisie: { type: 'choix', colonnes: 2, choix: function (q) { return q.ordre.map(function (n) { return ['p' + n, PROPRIETES[n]]; }); } },
    dessiner: function (q, zone) {
      const f = FIGURES[q.f](q), G = MEP.g3, noms = Object.keys(f.p), svg = G.feuille(zone, [40, 14, 640, 366], 'Figure à main levée'), P = {}, nom = function (n) { return n === '0' ? 'o' : q.l[n - 1]; }, dire = function (t) { return t.split('').map(nom); };
      let pts = noms.map(function (n) { return f.p[n]; });
      if (f.r) { const c = f.p[f.r[0]], r = f.r[1]; pts = pts.concat([[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]]); }
      pts = G.cadrer(pts, f.l ? [130, 50, 440, 290] : [90, 50, 540, 295]);
      noms.forEach(function (n, i) { P[nom(n)] = pts[i]; });
      const o = { points: P, segments: f.s.map(function (s) { return dire(s).join(''); }), croquis: true, lettres: {}, marques: {}, mesures: {}, centre: G.centre(['1', '2', '3'].map(function (n) { return P[nom(n)]; })) };
      if (f.r) { const n = pts.length; o.ronds = [[P[nom(f.r[0])], (pts[n - 1][0] - pts[n - 2][0]) / 2]]; }
      if (P.o) o.lettres.o = null;
      o.droits = (f.d || []).map(function (d) { return dire(d).join(''); });
      Object.keys(f.m || {}).forEach(function (s) { o.marques[dire(s).join('')] = f.m[s]; });
      (f.l || []).forEach(function (d) { // droites qui dépassent les points, en parts de la distance des deux points
        const a = P[nom(d[0])], b = P[nom(d[1])], u = [b[0] - a[0], b[1] - a[1]], t = function (k) { return Math.round(a[0] + k * u[0]) + ' ' + Math.round(a[1] + k * u[1]); };
        MEP.svg('path', { 'class': 'trait', d: 'M' + t(-d[2]) + 'L' + t(0) + 'M' + t(1) + 'L' + t(1 + d[3]) }, svg);
      });
      if (f.c) [['31', 0], ['12', 1], ['23', 2]].forEach(function (s) { o.mesures[dire(s[0]).join('')] = MEP.decimal(q.c[s[1]], 1).texte(); });
      if (f.l) noms.forEach(function (n) { // le nom évite aussi les droites prolongées
        const s = o.segments.slice(), Q = Object.assign({}, P);
        f.l.forEach(function (d, i) { [[0, 1], [1, 0]].forEach(function (e, j) { if (d[e[0]] === n && d[2 + j]) { const a = P[nom(n)], b = P[nom(d[e[1]])]; Q['z' + i + j] = [2 * a[0] - b[0], 2 * a[1] - b[1]]; } }); });
        const caps = Object.keys(Q).filter(function (k) { return k.length > 1; }), R = {}; let i = 0;
        Object.keys(P).forEach(function (k) { R[k] = P[k]; });
        caps.forEach(function (k) { const c = String.fromCharCode(97 + i++); R[c] = Q[k]; s.push(nom(n) + c); });
        o.lettres[nom(n)] = MEP.g44.placeNom(R, s, nom(n), [], 21);
      });
      MEP.g44.tracer(svg, o);
      (f.a || []).forEach(function (a) { MEP.t4.angle(svg, P[nom(a[0])], P[nom(a[1])], P[nom(a[2])], a[3] + '°', 30); });
    },
    explication: function (q) {
      const d = function (n) { return exo.dire(q, n); }, t = MEP.g3.phrase, c = q.c.map(function (n) { return MEP.decimal(n, 1); }), b = q.c.map(function (n) { return MEP.decimal(n * n, 2); }), un = 90 - q.a;
      if (q.f === 1) return t('Dans le triangle ' + d('123') + ', les angles en ' + d('1') + ' et en ' + d('3') + ' sont complémentaires : ' + un + '° + ' + q.a + '° = 90°.');
      if (q.f === 2) return t('Les angles ^' + d('132') + '^ et ^' + d('534') + '^ sont opposés par le sommet, donc ils sont égaux. Dans le triangle ' + d('123') + ' : ' + un + '° + ' + q.a + '° = 90°, les deux angles sont complémentaires.');
      if (q.f === 3) return t('(' + d('15') + ') et (' + d('32') + ') sont parallèles, et (' + d('12') + ') est perpendiculaire à (' + d('15') + ') : (' + d('12') + ') est donc perpendiculaire à (' + d('32') + ').');
      if (q.f < 6) { const o = q.f === 4 ? '3' : '1', e = q.f === 4 ? '1' : '3'; return t('La droite (' + d(e + '2') + ') est tangente au cercle en ' + d('2') + ' : elle est donc perpendiculaire au rayon [' + d(o + '2') + '].'); }
      if (q.f < 9) return t(d('13') + '² = ' + c[0].texte() + '² = ' + b[0].texte() + ' et ' + d('12') + '² + ' + d('23') + '² = ' + b[1].texte() + ' + ' + b[2].texte() + ' = ' + b[1].plus(b[2]).texte() + '. Les deux résultats sont égaux.');
      const m = q.f === 9 ? '2' : '4';
      return t('Le codage montre que le milieu de [' + d('13') + '] est le centre du cercle : [' + d('13') + '] est un diamètre, et le triangle ' + d('1' + m + '3') + ' est inscrit dans ce cercle.');
    },
    aide: function (zone) {
      const G = MEP.g44, t = G.texte, f = function (titre, cadre, o, texte) { G.tracer(MEP.g3.feuille(zone, [0, 0, 420, cadre], titre, 'schema'), o); zone.append(t(texte)); };
      zone.append(t('Cherche ce que la figure donne : des angles, des longueurs, des droites parallèles, une tangente ou un diamètre. Puis choisis la propriété dont la partie « si » correspond.'));
      f('Triangle RST avec des angles de 25° et 65°', 150, { points: { R: [70, 25], S: [70, 125], T: [285, 125] }, segments: ['RS', 'ST', 'TR'], angles: { SRT: { texte: '65°' }, RTS: { rayon: 60, texte: '25°' } } }, 'Deux angles sont complémentaires quand leur somme est 90°. Ici, 65° + 25° = 90°.');
      f('Cercle de centre O et tangente en R', 190, { points: { O: [130, 95], R: [185, 40], T: [265, 120] }, segments: ['OR', 'RT'], droits: ['ORT'], ronds: [[[130, 95], 77.8]] }, 'La droite (RT) est tangente en R au cercle de centre O : elle est perpendiculaire au rayon [OR].');
      f('Triangle RST inscrit dans un cercle de diamètre [RT]', 200, { points: { R: [90, 100], T: [250, 100], S: [130, 31], O: [170, 100] }, segments: ['RO', 'OT', 'RS', 'ST'], marques: { RO: 1, OT: 1 }, ronds: [[[170, 100], 80]] }, 'Les sommets du triangle RST sont sur le cercle, et [RT] est un diamètre.');
      zone.append(t('Avec des longueurs : pour un triangle de côtés 29, 21 et 20, on compare 29² = 841 et 21² + 20² = 441 + 400 = 841. C’est la réciproque du théorème de Pythagore.'),
        t('Avec des parallèles : si (d) et (d′) sont parallèles, toute droite perpendiculaire à (d) est aussi perpendiculaire à (d′).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
