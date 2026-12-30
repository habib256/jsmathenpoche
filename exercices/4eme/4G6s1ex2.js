/*
 * 4G6s1ex2.js — « Énoncé, propriété, conclusion »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const cos60 = Math.sqrt(3) / 2;
  // Chaque problème : énoncé, données, propriété, conclusion, figure. ^zAx’^ : angle avec son chapeau ; {MN/2} : fraction.
  const PROBLEMES = [
    { enonce: ['ABC est un triangle. Soit (d1) la médiatrice du segment [AB], et (d2) la médiatrice du segment [BC]. (d1) et (d2) se coupent en O.', 'Démontrer que O est le centre du cercle circonscrit au triangle ABC.'],
      d: 'ABC est un triangle. (d1) est la médiatrice de [AB], (d2) est la médiatrice de [BC]. (d1) et (d2) se coupent en O.', p: 'Dans un triangle, les médiatrices sont concourantes en un point qui est le centre du cercle circonscrit.', c: 'O est le centre du cercle circonscrit au triangle ABC.',
      figure: function (F) { const P = { A: [120, 0], B: [0, 210], C: [330, 210] }; P.O = F.centre('circonscrit', P.A, P.B, P.C); P.x = F.milieu(P.A, P.B); P.y = F.milieu(P.B, P.C); return { points: P, polygones: ['ABC'], lignes: [['xO', '(d1)'], ['yO', '(d2)']], marques: { Ax: 1, xB: 1, By: 2, yC: 2 }, droits: ['AxO', 'CyO'] }; } },
    { enonce: ['RSTU est un quadrilatère, [RT] et [SU] ont le même milieu.', 'Démontrer que RSTU est un parallélogramme.'],
      d: 'RSTU est un quadrilatère. Les diagonales [RT] et [SU] ont le même milieu.', p: 'Si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme.', c: 'RSTU est un parallélogramme.',
      figure: function () { return { points: { R: [0, 20], S: [250, 0], T: [320, 180], U: [70, 200], x: [160, 100] }, polygones: ['RSTU'], segments: ['RT', 'SU'], marques: { Rx: 1, xT: 1, Sx: 2, xU: 2 } }; } },
    { enonce: ['ABC est un triangle. I et J sont les milieux des côtés [AC] et [AB].', 'Démontrer que (IJ) et (BC) sont parallèles.'],
      d: 'ABC est un triangle, I et J sont les milieux des côtés [AC] et [AB].', p: 'Si, dans un triangle, une droite contient les milieux de deux côtés, alors cette droite est parallèle au troisième côté.', c: 'Les droites (BC) et (IJ) sont parallèles.',
      figure: function (F) { const P = { A: [110, 0], B: [0, 200], C: [330, 170] }; P.I = F.milieu(P.A, P.C); P.J = F.milieu(P.A, P.B); return { points: P, polygones: ['ABC'], lignes: [['IJ']], marques: { AI: 1, IC: 1, AJ: 2, JB: 2 } }; } },
    { enonce: ['ABC est un triangle. I est le milieu du côté [AB]. La droite (d) contient I et est parallèle au côté [BC].', 'Démontrer que la droite (d) contient le milieu du côté [AC].'],
      d: 'ABC est un triangle, I est le milieu du côté [AB], I est sur (d), et les droites (d) et (BC) sont parallèles.', p: 'Si, dans un triangle, une droite contient le milieu d’un côté et est parallèle à un deuxième côté, alors cette droite contient le milieu du troisième côté.', c: 'La droite (d) contient le milieu du côté [AC].',
      figure: function (F) { const P = { A: [200, 0], B: [0, 170], C: [330, 200] }; P.I = F.milieu(P.A, P.B); P.x = F.milieu(P.A, P.C); return { points: P, polygones: ['ABC'], lignes: [['Ix', '(d)']], marques: { AI: 1, IB: 1 } }; } },
    { enonce: ['Observe bien la figure.', 'Que peut-on démontrer ?'],
      d: 'I est le milieu du segment [BC] et IA = IB = IC.', p: 'Si, dans un triangle, le milieu d’un côté est équidistant des trois sommets, alors ce triangle est un triangle rectangle.', c: 'Le triangle ABC est rectangle en A.',
      figure: function () { return { points: { B: [0, 150], C: [300, 150], I: [150, 150], A: [225, 150 - 150 * cos60] }, polygones: ['ABC'], segments: ['AI'], marques: { BI: 1, IC: 1, IA: 1 } }; } },
    { enonce: ['Observe bien la figure.', 'Que peut-on démontrer ?'],
      d: 'MNP est un triangle rectangle en P, I est le milieu du côté [MN].', p: 'Si un triangle est rectangle, alors la médiane relative à l’hypoténuse mesure la moitié de l’hypoténuse.', c: 'PI = {MN/2}',
      figure: function () { return { points: { M: [0, 150], N: [300, 150], I: [150, 150], P: [75, 150 - 150 * cos60] }, polygones: ['MNP'], segments: ['PI'], marques: { MI: 1, IN: 1 }, droits: ['MPN'] }; } },
    { enonce: ['RSTU est un parallélogramme, ayant un angle droit.', 'Démontrer que RSTU est un rectangle.'],
      d: 'RSTU est un parallélogramme ayant un angle droit.', p: 'Si un parallélogramme a un angle droit, alors c’est un rectangle.', c: 'RSTU est un rectangle.',
      figure: function (F) { return { points: F.tourner({ R: [0, 0], S: [280, 0], T: [280, 150], U: [0, 150] }, -8), polygones: ['RSTU'], droits: ['RST'], paralleles: [['RS', 'UT'], ['RU', 'ST']] }; } },
    { enonce: ['Les points T et U sont les symétriques des points R et S par la symétrie de centre O.', 'Démontrer que RS = TU.'],
      d: 'Les points T et U sont les symétriques des points R et S par la symétrie de centre O.', p: 'Les symétries centrales conservent les longueurs des segments.', c: 'RS = TU',
      figure: function () { return { points: { R: [0, 60], S: [90, 200], O: [170, 90], T: [340, 120], U: [250, -20] }, segments: ['RS', 'TU'], tirets: ['RT', 'SU'], marques: { RO: 1, OT: 1, SO: 2, OU: 2 } }; } },
    { enonce: ['Les droites (xx’) et (yy’) sont deux droites coupées par la droite (zz’). A est le point d’intersection de (xx’) et (zz’), et B est celui de (yy’) et (zz’). ^zAx’^ = 120° et ^z’By^ = 120°.', 'Démontrer que les droites (xx’) et (yy’) sont parallèles.'],
      d: '^zAx’^ = 120° et ^z’By^ = 120°', p: 'Si deux angles en situation d’angles alternes-internes sont de même mesure, alors les droites coupées par la sécante sont parallèles.', c: 'Les droites (xx’) et (yy’) sont parallèles.',
      // Sur (zz’), l’ordre est z, B, A, z’ : les deux angles sont bien alternes-internes.
      figure: function () { const s = cos60; return { points: { A: [0, 0], B: [-70, 140 * s], a: [-180, 0], b: [170, 0], c: [-250, 140 * s], d: [100, 140 * s], e: [-110, 220 * s], f: [40, -80 * s] }, segments: ['ab', 'cd', 'ef'], angles: { BAb: { texte: '120°', rayon: 22 }, ABc: { texte: '120°', rayon: 22 } }, textes: [['a', 'x'], ['b', 'x’'], ['c', 'y'], ['d', 'y’'], ['e', 'z'], ['f', 'z’']] }; } },
    { enonce: ['Le quadrilatère MNOP est un losange.', 'Démontrer que les droites (MO) et (NP) sont perpendiculaires.'],
      d: 'Le quadrilatère MNOP est un losange.', p: 'Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.', c: 'Les droites (MO) et (NP) sont perpendiculaires.',
      figure: function () { return { points: { M: [0, 90], N: [160, 0], O: [320, 90], P: [160, 180] }, polygones: ['MNOP'], segments: ['MO', 'NP'], marques: { MN: 1, NO: 1, OP: 1, PM: 1 } }; } }
  ];
  const ecrire = function (t) { // texte, avec ses angles et ses fractions
    return MEP.html('span', {}, t.split(/(\^[^^]+\^|\{[^}]+\})/).filter(Boolean).map(function (m) {
      return m[0] === '^' ? MEP.chapeau(m.slice(1, -1)) : m[0] === '{' ? MEP.fraction(m.slice(1, -1).split('/')[0], m.slice(1, -1).split('/')[1]) : m;
    }));
  };
  const exo = {
    id: '4G6s1ex2',
    titre: 'Énoncé, propriété, conclusion',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'etiquettes', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: 'Tu dois placer les trois étiquettes !', incomplet: 'Tu dois placer les trois étiquettes !' },
    messages: { dc: 'Faux ! Tu confonds données et conclusion !', pc: 'Faux ! Tu confonds propriété et conclusion !', dp: 'Faux ! Tu confonds données et propriété !', faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { return { n: partie.serie[numero - 1], ordre: alea.melange(['d', 'p', 'c']) }; },
    verifier: function (q, r) {
      const vides = ['d', 'p', 'c'].filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      if (r.d === 'd' && r.p === 'p') return 'juste';
      return r.p === 'p' ? 'dc' : r.d === 'd' ? 'pc' : r.c === 'c' ? 'dp' : 'faux';
    },
    fautes: function (q, r) { return ['d', 'p', 'c'].filter(function (n) { return r[n] !== n; }); },
    solution: function () { return { d: 'd', p: 'p', c: 'c' }; },
    exemples: function () { return [[{ d: 'c', p: 'p', c: 'd' }, 'dc'], [{ d: 'd', p: 'c', c: 'p' }, 'pc'], [{ d: 'p', p: 'd', c: 'c' }, 'dp'], [{ d: 'p', p: 'c', c: 'd' }, 'faux'], [{ d: 'd', p: '', c: '' }, 'incomplet'], [{ d: '', p: 'p', c: 'c' }, 'incomplet']]; },
    explication: function () { return 'Les données viennent de l’énoncé et de la figure ; la propriété est une phrase générale du cours ; la conclusion est ce que l’on voulait démontrer.'; },
    consigne: function (q, champ) {
      return PROBLEMES[q.n].enonce.map(function (t) { return MEP.html('p', {}, ecrire(t)); }).concat(MEP.redaction([['Données', '{d}'], ['Propriété', '{p}'], ['Conclusion', '{c}']], champ));
    },
    saisie: function (q) { return { type: 'etiquettes', cibles: { d: { etiquette: 'Données' }, p: { etiquette: 'Propriété' }, c: { etiquette: 'Conclusion' } }, etiquettes: q.ordre.map(function (n) { return [n, ecrire(PROBLEMES[q.n][n])]; }) }; },
    figure: function (q, zone) { const F = MEP.fig4G6; F.figure(zone, Object.assign({ L: 460, H: 300, titre: 'Figure du problème' }, PROBLEMES[q.n].figure(F))); },
    aide: function (zone) {
      const h = MEP.html, s = cos60, k = 1 / Math.tan(71 * Math.PI / 180), svg = MEP.fig4G6.figure(zone, { L: 460, H: 230, classe: 'schema', titre: 'Deux parallèles (rr’) et (ss’) coupées en E et F par (tt’)', points: { E: [0, 0], F: [130 * s * k, 130 * s], a: [-150, 0], b: [150, 0], c: [-110, 130 * s], d: [190, 130 * s], e: [200 * s * k, 200 * s], f: [-70 * s * k, -70 * s] },
        segments: ['ab', 'cd', 'ef'], angles: { FEb: { texte: '71°', rayon: 22 } }, textes: [['a', 'r'], ['b', 'r’'], ['c', 's'], ['d', 's’'], ['e', 't'], ['f', 't’']] });
      svg.style.maxWidth = '460px';
      zone.append(h('p', {}, ['Exemple : les droites (rr’) et (ss’) sont parallèles et ', MEP.chapeau('tEr’'), ' = 71°. Quelle est la mesure de l’angle ', MEP.chapeau('t’Fs'), ' ?']),
        h('p', {}, [h('strong', {}, 'Données'), ' (dans l’énoncé et sur la figure) : (rr’) et (ss’) sont parallèles et ', MEP.chapeau('tEr’'), ' = 71°.']),
        h('p', {}, [h('strong', {}, 'Propriété'), ' (phrase du cours, vraie pour toutes les figures) : si deux angles alternes-internes sont formés par des droites parallèles, alors ils ont la même mesure.']),
        h('p', {}, [h('strong', {}, 'Conclusion'), ' (la réponse à la question) : ', MEP.chapeau('t’Fs'), ' = 71°.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
