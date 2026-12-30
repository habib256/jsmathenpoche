/*
 * 2N8s5ex1.js — « Sur un graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.extremums2N8s5; };
  const nombre = function (t) { return Number(t.replace(/\s/g, '').replace(',', '.').replace('−', '-')); }; // pour le dessin seulement
  // Genres 1 à 5 : sommets en demi-graduations ; genre 1 : un seul extremum ; 2 : un maximum et un minimum ; 3 à 5 : trois extremums
  const courbe = function (g, alea) {
    const e = function (a, b) { return alea.entier(a, b); }, unite = function () { const c = e(0, 4); return c < 2 ? 10 * e(1, 2) : c < 3 ? 4 : e(1, 2); };
    const kx = g > 2 ? unite() : 1, ky = g > 2 ? unite() : 1, s = g === 3 ? 1 : g === 4 ? -1 : alea.signe(); // s = 1 : maximum(s) du type étudié en haut
    let X, Y, rang, de = -10, a = 10, autre = null;
    if (g === 1) {
      const m = alea.signe() * e(1, 6);
      X = [m > 0 ? e(-9, m - 5) : -10, m, m > 0 ? 10 : e(m + 5, 9)]; Y = [-10 * s, s * e(-2, 9), -10 * s]; rang = 1;
      de = e(X[0] + 1, m - 2); a = e(m + 2, X[2] - 1);
    } else if (g === 2) {
      const b = [e(-4, 4), e(-4, 4)], m = e(-8, 2);
      X = [-10, m, e(m + 3, 7), 10]; Y = [b[0], s * e(Math.max(s * b[0], s * b[1]) + 1, 9), s * -e(Math.max(-s * b[0], -s * b[1]) + 1, 9), b[1]]; rang = e(1, 2);
    } else {
      const b = [e(-5, 1), e(-5, 1)], m = e(-8, -4), c = e(m + 3, 4), h = Math.max(b[0], b[1]) + 1;
      let u, v;
      do { u = e(h, 9); v = e(h, 9); } while (u === v);
      X = [-10, m, c, e(c + 3, 7), 10]; Y = [b[0], u, -e(Math.max(-b[0], -b[1]) + 1, 9), v, b[1]].map(function (t) { return s * t; });
      rang = u > v ? 1 : 3;
      if (g === 5) { // l'intervalle demandé ne contient que le plus petit des deux sommets
        rang = 4 - rang; autre = 4 - rang;
        if (rang === 3) de = e(c, X[3] - 1); else a = e(m + 1, c);
      }
    }
    const E5 = E(), x = function (v) { return E5.demi(v * kx); }, y = function (v) { return E5.demi(v * ky); };
    return { min: Y[rang] < Y[rang - 1], kx: kx, ky: ky, p: X.map(function (v, i) { return [v / 2 * kx, Y[i] / 2 * ky]; }), x: x(X[rang]), y: y(Y[rang]), de: x(de), a: x(a), echange: true, autre: autre ? [x(X[autre]), y(Y[autre])] : null };
  };
  const repereCourbe = function (q) {
    return { finesse: q.kx / 10, depart: q.p[0][0], repere: { norme: false, x: { min: -5.5 * q.kx, max: 5.5 * q.kx, pas: q.kx, petit: q.kx / 2, ecrire: [0, q.kx] }, y: { min: -5 * q.ky, max: 5 * q.ky, pas: q.ky, petit: q.ky / 2, ecrire: [0, q.ky] }, objets: [['courbe', q.p, 'C_f']] } };
  };
  // Valeurs exactes (ou à un millionième près) : X et Y ; leurs arrondis montrés à l'élève : x et y
  const situation = function (q) {
    const f8 = function (x) { const v = '(' + x + ')'; return '(0−0,5×' + v + '^3+' + E().n(q.B) + '/10×' + v + '^2−' + q.C + '/2×' + v + ')/2'; };
    const c = {
      6: function () { return ['45', q.m + '/10', 0, 0]; }, 7: function () { return ['0,275', q.c + '/2+0,75625', 2, 1]; },
      8: function () { const x = '(' + q.B + '+√(' + (q.B * q.B - 75 * q.C) + '))/15'; return [x, f8(x), 1, 0]; },
      9: function () { return [q.b + '/8', '(' + q.b * q.b + '/16−' + q.c + ')/3', 1, 0]; },
      10: function () { return [q.c + '×(√2−1)', 2 * q.c + '×(√2−1)', 1, 1]; }, 11: function () { return [2 * q.c + '/3', 4 * q.c * q.c * q.c + '/27', 0, 0]; },
      12: function () { return [q.c + '×√2', q.c * q.c + '/2', 1, 0]; }, 13: function () { return [q.d + '/2', 'π×' + q.d * q.d + '/16', 0, 0]; }, 14: function () { return [E().n(q.B), E().n(q.C - q.A), 0, 0]; }
    }[q.genre]();
    q.X = MEP.arrondiReel(c[0], 6); q.Y = MEP.arrondiReel(c[1], 6);
    q.x = q.genre === 12 ? { 6: '8,5', 8: '11,5', 10: '14' }[q.c] : MEP.arrondiReel(c[0], c[2]); q.y = MEP.arrondiReel(c[1], c[3]); // BC à 0,5 près
    ['X', 'Y', 'x', 'y'].forEach(function (n) { if (typeof q[n] !== 'string') q[n] = q[n].texte(); });
    return q;
  };
  const cm = function (v) { return v + ' cm'; };
  const SITUATIONS = {
    6: { // la longueur maximale est tirée au dixième, le tir le plus long est à 45°
      tirer: function (alea) { return { m: alea.entier(540, 857), tx: '1', ty: '1', yAvant: true }; },
      texte: function () { return 'Lors d’une compétition, un lanceur de javelot veut choisir le meilleur angle de tir possible. Pour une vitesse initiale fixée, la courbe représente la distance du lancer en fonction de l’angle de tir.'; },
      demande: function (q, y, x) { return ['La longueur maximale du lancer est de ', y, ' m. Elle est atteinte pour un angle de ', x, ' °. (Les valeurs seront arrondies à l’unité.)']; },
      repere: function (q) { return { finesse: 1, depart: 10, repere: { norme: false, x: { min: 0, max: 90, pas: 10, petit: 5, nom: 'angle de tir (en °)' }, y: { min: 0, max: 90, pas: 10, petit: 1, nom: 'distance (en m)' }, objets: [['courbe', function (x) { return q.m / 10 * Math.sin(x * Math.PI / 90); }, '', { de: 0, a: 90 }]] } }; }
    },
    7: { // h(t) = −10t² + 5,5t + c ; sommet : 0,275 s et c + 0,75625 m
      tirer: function (alea) { return { c: alea.entier(4, 8), tx: '0,015', ty: '0,1', yAvant: true }; },
      texte: function () { return 'On lance une balle vers le haut. La courbe représente la hauteur de la balle en fonction du temps écoulé.'; },
      demande: function (q, y, x) { return ['La hauteur maximale (arrondie au dixième) atteinte par la balle est d’environ ', y, ' m. Elle est atteinte à l’instant t = ', x, ' s. (Le temps sera arrondi au centième.)']; },
      repere: function (q) { return { finesse: .01, depart: .1, repere: { norme: false, x: { min: 0, max: 1, pas: .1, petit: .02, nom: 'temps écoulé (en s)' }, y: { min: 0, max: 5, pas: 1, petit: .1, nom: 'hauteur (en m)' }, objets: [['courbe', function (t) { return -10 * t * t + 5.5 * t + q.c / 2; }, '', { de: 0, a: (5.5 + Math.sqrt(30.25 + 20 * q.c)) / 20 }]] } }; }
    },
    8: { // f(x) = (−0,5x³ + b·x² − c·x)/2 ; b en dixièmes (B), c en demis (C) ; maximum en (B + √(B² − 75C))/15
      tirer: function (alea) { return { B: alea.entier(70, 75), C: alea.entier(32, 36), tx: '0,15', ty: '1', yAvant: true }; },
      texte: function () { return 'Une entreprise produit et commercialise des engrais pour l’agriculture. La courbe représente l’évolution du bénéfice mensuel, en milliers d’euros, en fonction de la quantité d’engrais vendue (en tonnes).'; },
      demande: function (q, y, x) { return ['Le bénéfice maximal (en milliers d’euros, arrondi à l’unité) est de ', y, '. Il est atteint pour une production (arrondie au dixième) de ', x, ' t.']; },
      repere: function (q) { return { finesse: .1, depart: 1, repere: { norme: false, x: { min: 0, max: 13, pas: 1, petit: .5, nom: 'quantité (en t)' }, y: { min: -20, max: 60, pas: 10, petit: 2, nom: 'bénéfice (en milliers d’euros)' }, objets: [['courbe', function (x) { return (-.5 * x * x * x + q.B / 10 * x * x - q.C / 2 * x) / 2; }, '', { de: 0, a: 11.5 }]] } }; }
    },
    9: { // f(x) = (−4x² + b·x − c)/3 ; maximum en b/8 ; b de 54 à 58, tel que b/2 soit 27 à 29
      tirer: function (alea) { return { b: alea.entier(54, 58), c: alea.entier(70, 90), tx: '0,15', ty: '1', yAvant: true }; },
      texte: function () { return 'Une usine fabrique des produits chimiques. La courbe représente l’évolution du bénéfice (en milliers d’euros) en fonction de la quantité de produit fabriquée (en hectolitres).'; },
      demande: function (q, y, x) { return ['Le bénéfice maximal (en milliers d’euros, arrondi à l’unité) est de ', y, '. Il est atteint pour une production (arrondie au dixième) de ', x, ' hL.']; },
      repere: function (q) { return { finesse: .1, depart: 1, repere: { norme: false, x: { min: 0, max: 10, pas: 1, petit: .5, nom: 'quantité (en hL)' }, y: { min: -30, max: 60, pas: 10, petit: 2, nom: 'bénéfice (en milliers d’euros)' }, objets: [['courbe', function (x) { return (-4 * x * x + q.b * x - q.c) / 3; }, '', { de: 0, a: 10 }]] } }; }
    },
    10: { // MN = (c² + x²)/(c + x) ; minimum 2c(√2 − 1) en c(√2 − 1)
      tirer: function (alea) { return { c: alea.entier(1, 3), tx: '0,15', ty: '0,1', strict: ['y'], yAvant: true, min: true }; },
      texte: function (q) { return 'Soit un carré ABCD de côté ' + cm(q.c) + ' et le quart de cercle de centre A et de rayon ' + cm(q.c) + '. Une tangente en T à l’arc DB coupe [DC] en M et [BC] en N. La courbe représente la longueur MN en fonction de la longueur DM.'; },
      demande: function (q, y, x) { return ['La distance MN minimale est de ', y, ' cm. Elle est atteinte lorsque DM = ', x, ' cm. (Les longueurs seront arrondies au millimètre.)']; },
      dessin: function () { // carré de 160, tangente avec DM = 55 : BN = 160·(160 − 55)/(160 + 55) ; T sur l'arc
        const L = 160, m = 55, n = L * (L - m) / (L + m), M = [30 + m, 30], N = [30 + L, 30 + L - n], u = [N[0] - M[0], N[1] - M[1]], k = m / Math.hypot(u[0], u[1]), T = [M[0] + k * u[0], M[1] + k * u[1]];
        return E().dessin(220, 220, 'Carré ABCD, arc de cercle DB et tangente (MN)', [['t', 30, 30, 190, 30], ['t', 190, 30, 190, 190], ['t', 190, 190, 30, 190], ['t', 30, 190, 30, 30], ['c', 'M30 30A160 160 0 0 1 190 190'], ['t', M[0], M[1], N[0], N[1]], ['p', 30, 190, 'A', -13, 8], ['p', 190, 190, 'B', 13, 8], ['p', 190, 30, 'C', 13, -2], ['p', 30, 30, 'D', -13, -2], ['p', M[0], M[1], 'M', 0, -8], ['p', N[0], N[1], 'N', 14, 5], ['p', T[0], T[1], 'T', -9, 17]]);
      },
      repere: function (q) { return { finesse: .01 * q.c, depart: 0, repere: { norme: false, x: { min: 0, max: q.c, pas: q.c > 1 ? .5 : .1, petit: q.c > 1 ? .1 : .05, nom: 'DM (en cm)' }, y: { min: 0, max: q.c, pas: q.c > 1 ? .5 : .1, petit: q.c > 1 ? .1 : .05, nom: 'MN (en cm)' }, objets: [['courbe', function (x) { return (q.c * q.c + x * x) / (q.c + x); }, '', { de: 0, a: q.c }]] } }; }
    },
    11: { // V = x²(c − x) ; maximum 4c³/27 en 2c/3
      tirer: function (alea) { return { c: 3 * alea.entier(1, 2), tx: '0,15', ty: '0,1', strict: ['y'], yAvant: true }; },
      texte: function (q) { return 'ABCDEFGH est un cube de côté ' + cm(q.c) + ', M est un point de [AB] et I un point de [AE] tel que AM = EI. On construit à l’intérieur du cube le pavé droit AMQPIJKL tel que AMQP soit un carré. La courbe représente le volume du pavé en fonction de la longueur AM.'; },
      demande: function (q, y, x) { return ['Le volume maximal du pavé est de ', y, ' cm³. Il est atteint lorsque AM = ', x, ' cm.']; },
      dessin: function () { // perspective : A en bas à gauche devant, B à droite, D derrière, E au-dessus ; AM = 0,4 et AI = 0,6
        const P = function (x, y, z) { return [30 + 120 * x + 55 * y, 190 - 120 * z - 38 * y]; }, t = function (a, b, c) { return ['t', a[0], a[1], b[0], b[1], c]; }, p = function (a, n, x, y) { return ['p', a[0], a[1], n, x, y]; };
        const A = P(0, 0, 0), B = P(1, 0, 0), C = P(1, 1, 0), D = P(0, 1, 0), F = P(1, 0, 1), G = P(1, 1, 1), H = P(0, 1, 1), I0 = P(0, 0, 1), m = .35, M = P(m, 0, 0), Q = P(m, m, 0), R = P(0, m, 0), I = P(0, 0, 1 - m), J = P(m, 0, 1 - m), K = P(m, m, 1 - m), L = P(0, m, 1 - m);
        return E().dessin(230, 215, 'Cube ABCDEFGH et pavé AMQPIJKL', [['z', 'M' + [A, M, J, K, L, I].map(function (a) { return a.join(' '); }).join('L') + 'Z'], t(A, B), t(B, F), t(F, I0), t(I0, A), t(B, C), t(C, G), t(G, F), t(G, H), t(H, I0), t(A, D, 1), t(D, C, 1), t(D, H, 1), t(R, Q, 1), t(Q, M, 1), t(Q, K, 1), t(R, L, 1), t(I, J), t(J, M), t(J, K), t(K, L), t(L, I),
          p(A, 'A', -12, 10), p(B, 'B', 4, 20), p(C, 'C', 14, 6), p(D, 'D', 12, 12), p(I0, 'E', -13, 4), p(F, 'F', 11, 16), p(G, 'G', 12, 0), p(H, 'H', -4, -8), p(M, 'M', 0, 20), p(Q, 'Q', 13, 7), p(R, 'P', -9, -4), p(I, 'I', -11, 5), p(J, 'J', 12, 14), p(K, 'K', 13, 2), p(L, 'L', -3, -7)]);
      },
      repere: function (q) { const k = q.c / 3; return { finesse: .05 * k, depart: 0, repere: { norme: false, x: { min: 0, max: q.c, pas: k > 1 ? 1 : .5, petit: k > 1 ? .5 : .1, nom: 'AM (en cm)' }, y: { min: 0, max: k > 1 ? 36 : 5, pas: k > 1 ? 4 : 1, petit: k > 1 ? 1 : .2, nom: 'volume (en cm³)' }, objets: [['courbe', function (x) { return x * x * (q.c - x); }, '', { de: 0, a: q.c }]] } }; }
    },
    12: { // aire x/2·√(c² − x²/4) ; maximum c²/2 en c√2
      tirer: function (alea) { return { c: alea.un([6, 8, 10]), tx: '0,5', ty: '0,1', strict: ['y'], yAvant: true }; },
      texte: function (q) { return 'ABC est un triangle isocèle en A, avec AB = AC = ' + cm(q.c) + '. On note H le pied de la hauteur issue de A. La courbe représente les variations de l’aire du triangle ABC en fonction de la longueur BC.'; },
      demande: function (q, y, x) { return ['L’aire maximale du triangle ABC est de ', y, ' cm². Elle est atteinte lorsque BC = ', x, ' cm. (Arrondir BC à 0,5 près.)']; },
      dessin: function () { return E().dessin(220, 190, 'Triangle ABC isocèle en A et hauteur [AH]', [['t', 110, 30, 30, 155], ['t', 110, 30, 190, 155], ['t', 30, 155, 190, 155], ['t', 110, 30, 110, 155, 1], ['c', 'M110 143H122V155'], ['p', 110, 30, 'A', 0, -9], ['p', 30, 155, 'B', -11, 10], ['p', 190, 155, 'C', 11, 10], ['p', 110, 155, 'H', 0, 21]]); },
      repere: function (q) { return { finesse: .1, depart: 1, repere: { norme: false, x: { min: 0, max: 2 * q.c, pas: 1, petit: .5, nom: 'BC (en cm)' }, y: { min: 0, max: q.c === 6 ? 20 : q.c === 8 ? 40 : 60, pas: q.c === 6 ? 2 : 10, petit: q.c === 6 ? 1 : 2, nom: 'aire (en cm²)' }, objets: [['courbe', function (x) { return x / 2 * Math.sqrt(Math.max(0, q.c * q.c - x * x / 4)); }, '', { de: 0, a: 2 * q.c }]] } }; }
    },
    13: { // π(x² + (d − x)²)/8 ; minimum πd²/16 en d/2
      tirer: function (alea) { return { d: alea.un([8, 10]), tx: '0,5', ty: '1', strict: ['x', 'y'], yAvant: true, min: true }; },
      texte: function (q) { return 'On considère le demi-cercle de diamètre [AC] de longueur ' + cm(q.d) + '. On construit deux demi-cercles à l’intérieur du premier, de diamètres [AB] et [BC]. La courbe représente l’évolution de la somme des aires des deux petits demi-disques en fonction de la longueur AB.'; },
      demande: function (q, y, x) { return ['La somme minimale (arrondie à l’unité) des aires de ces deux demi-disques est de ', y, ' cm². Elle est atteinte lorsque AB = ', x, ' cm.']; },
      dessin: function () { return E().dessin(220, 140, 'Demi-cercle de diamètre [AC] et demi-cercles de diamètres [AB] et [BC]', [['z', 'M25 110A30 30 0 0 1 85 110Z'], ['z', 'M85 110A55 55 0 0 1 195 110Z'], ['c', 'M25 110A85 85 0 0 1 195 110Z'], ['p', 25, 110, 'A', 0, 21], ['p', 85, 110, 'B', 0, 21], ['p', 195, 110, 'C', 0, 21]]); },
      repere: function (q) { return { finesse: .1, depart: 0, repere: { norme: false, x: { min: 0, max: q.d, pas: 1, petit: .5, nom: 'AB (en cm)' }, y: { min: 0, max: q.d === 8 ? 30 : 40, pas: 5, petit: 1, nom: 'somme des aires (en cm²)' }, objets: [['courbe', function (x) { return Math.PI * (x * x + (q.d - x) * (q.d - x)) / 8; }, '', { de: 0, a: q.d }]] } }; }
    },
    14: { // AM + BM + CM : minimum en B
      tirer: function (alea) { return { A: alea.entier(-3, -2), B: alea.entier(1, 3), C: alea.entier(4, 6), tx: '0,5', ty: '1', strict: ['x', 'y'], yAvant: true, min: true }; },
      texte: function (q) { return 'Sur un axe d’origine O, on a placé les points A d’abscisse ' + E().n(q.A) + ', B d’abscisse ' + q.B + ' et C d’abscisse ' + q.C + ' (l’unité est le centimètre). On considère un point M sur cet axe. La courbe représente la somme des distances AM, BM et CM en fonction de l’abscisse de M.'; },
      demande: function (q, y, x) { return ['La somme des distances minimale est de ', y, ' cm. Elle est atteinte lorsque l’abscisse de M est ', x, '.']; },
      dessin: function (q) {
        const X = function (v) { return 110 + 17 * v - 25; }, l = [['t', 8, 40, 214, 40], ['c', 'M207 35L214 40L207 45']];
        [[q.A, 'A'], [0, 'O'], [q.B, 'B'], [q.C, 'C']].forEach(function (p) { l.push(['p', X(p[0]), 40, p[1], 0, -12], ['e', X(p[0]), 63, E().n(p[0])]); });
        return E().dessin(220, 75, 'Axe portant les points A, O, B et C', l);
      },
      repere: function (q) { return { finesse: .1, depart: -5, repere: { norme: false, x: { min: -5, max: 7, pas: 1, nom: 'abscisse de M' }, y: { min: 0, max: 22, pas: 2, petit: 1, nom: 'somme des distances (en cm)' }, objets: [['courbe', [-5, q.A, q.B, q.C, 7].map(function (x) { return [x, Math.abs(x - q.A) + Math.abs(x - q.B) + Math.abs(x - q.C)]; }), '', { lisse: false }]] } }; }
    }
  };

  const exo = {
    id: '2N8s5ex1',
    titre: 'Sur un graphique',
    essais: 2,
    toujoursExpliquer: function (q) { return q.genre < 6; }, // comme l'original
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes', 'exercices/communs/2N8s5extremums'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Les deux cases doivent être complétées !', ecriture: 'Un nombre est mal écrit !' },
    messages: { deux: 'Les deux réponses sont fausses !', premiere: 'Seule la première réponse est correcte !', seconde: 'Seule la deuxième réponse est correcte !', intervalle: 'Attention à l’intervalle !', confusion: 'Tu confonds abscisse et ordonnée !' },
    preparer: function (alea) { // cinq situations dans le désordre, puis cinq courbes
      return alea.melange([alea.entier(6, 7), alea.entier(8, 9), 14].concat(alea.melange([10, 11, 12, 13]).slice(0, 2))).concat([1, 2], alea.melange([3, 4]), 5);
    },
    tirer: function (numero, alea, partie) {
      const g = partie.serie[numero - 1];
      return g < 6 ? Object.assign({ genre: g }, courbe(g, alea)) : situation(Object.assign({ genre: g }, SITUATIONS[g].tirer(alea)));
    },
    verifier: function (q, r) { return E().verifier(q, r); },
    fautes: function (q, r) { return E().fautes(q, r); },
    solution: function (q) { return { x: q.x, y: q.y }; },
    autresJustes: function (q) { return E().voisines(q); },
    exemples: function (q) { return E().exemples(q); },
    consigne: function (q, champ) {
      if (q.genre < 6) return ['On a tracé la courbe représentative d’une fonction f définie sur ℝ.', MEP.html('br')].concat(E().demande(q, champ));
      const S = SITUATIONS[q.genre];
      return [S.texte(q), MEP.html('br')].concat(S.demande(q, champ('y'), champ('x')));
    },
    saisie: function (q) { return E().saisie(q); },
    figure: function (q, zone) {
      const s = SITUATIONS[q.genre], g = MEP.html('div', { style: 'flex:1 1 420px;min-width:0' }), d = q.genre < 6 ? repereCourbe(q) : s.repere(q);
      zone.append(MEP.html('div', { style: 'display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center' }, (s && s.dessin ? [MEP.html('div', { style: 'flex:0 1 230px' }, s.dessin(q))] : []).concat(g)));
      const l = MEP.creerLecture(g, { repere: d.repere, finesse: d.finesse, depart: d.depart });
      return { corriger: function () { const a = nombre(q.X || q.x), b = nombre(q.Y || q.y); l.corriger([['point', a, b], ['pointilles', a, b, (q.X || q.x).length < 6 && (q.Y || q.y).length < 6 ? { valeurs: true } : {}]].concat(q.genre < 6 ? [MEP.courbes2N8s4.surAxe({}, nombre(q.de), nombre(q.a))] : [])); }, bloquer: l.bloquer };
    },
    explication: function (q) { return q.genre < 6 ? E().preuve(q, 'f') : 'Le point le plus ' + (q.min ? 'bas' : 'haut') + ' de la courbe a pour abscisse ' + q.x + (q.X === q.x ? '' : ' environ') + ' et pour ordonnée ' + q.y + (q.Y === q.y ? '' : ' environ') + '.'; },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -3, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-2, 2], [2, -2], [5, 1]], 'C_g'], ['pointilles', -2, 2, { valeurs: true }], ['pointilles', 2, -2, { valeurs: true }]] });
      zone.append(MEP.html('p', {}, 'Sur [−4 ; 5], le point le plus haut de la courbe de g est (−2 ; 2) : le maximum de g vaut 2 (on le lit sur l’axe des ordonnées), il est atteint en −2 (on le lit sur l’axe des abscisses).'),
        MEP.html('p', {}, 'Sur [−4 ; 5], le minimum de g vaut −2, il est atteint en 2.'),
        MEP.html('p', {}, 'Ne regarde que la partie de la courbe qui correspond à l’intervalle demandé. Fais glisser le point pour lire plus précisément.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
