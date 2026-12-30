/*
 * 2N8s5ex2.js — « À partir d’un tableau de variations »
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
  // Tableaux 1 à 5, en demis
  const tableau = function (g, alea) {
    const e = function (a, b) { return alea.entier(a, b); }, s = g === 3 ? -1 : g === 4 ? 1 : alea.signe(), x = [g === 1 ? e(-20, 10) : g === 2 ? e(-40, -10) : e(-30, 0)]; // s = 1 : la fonction commence par croître
    x.push(x[0] + e(6, 20));
    while (x.length < [0, 3, 4, 5, 5, 5][g]) x.push(x[x.length - 1] + (g === 1 ? e(6, 20) : e(4, 14)));
    const b = g === 1 ? [e(-30, 6), e(-30, 6)] : [e(-14, 10), e(-14, 10)], haut = Math.max(b[0], b[1]), bas = Math.min(b[0], b[1]), p = g === 1 ? 11 : g === 2 ? 15 : 18;
    let l, rang, de = x[0], a = x[x.length - 1], autre = 0;
    if (g === 1) { l = [b[0], haut + e(4, p), b[1]]; rang = 1; }
    else if (g === 2) { l = [b[0], haut + e(4, p), bas - e(4, p), b[1]]; rang = e(1, 2); }
    else {
      l = [b[0], haut + e(4, p), bas - e(4, p), 0, b[1]];
      do l[3] = haut + e(4, p); while (l[3] === l[1]);
      rang = l[1] > l[3] ? 1 : 3;
      if (g === 5) { autre = rang; rang = 4 - rang; if (rang === 3) de = e(x[2], x[3] - 1); else a = e(x[1] + 1, x[2]); }
    }
    const y = l.map(function (v) { return E().demi(s * v); }), X = x.map(function (v) { return E().demi(v); }), min = (rang % 2 === 1) === (s < 0);
    return { min: min, t: { x: X, y: y, sens: x.slice(1).map(function (v, i) { return (i % 2 === 0) === (s > 0) ? 'monte' : 'descend'; }) }, x: X[rang], y: y[rang], de: E().demi(de), a: E().demi(a), autre: autre ? [X[autre], y[autre]] : null };
  };
  const maxi = ['monte', 'descend'], mini = ['descend', 'monte'];
  const SITUATIONS = {
    6: function () { return { x: '18', y: '576', t: { x: ['0', '2', '18', '20'], y: ['−72', '−106,67', '?', '541,33'], sens: ['descend', 'monte', 'descend'] }, demande: ['Le bénéfice est maximal pour une production de ', ' kg.'], calcul: '−(1/3) × 18³ + 10 × 18² − 36 × 18 − 72 = −1 944 + 3 240 − 648 − 72' }; },
    7: function () { return { x: '15', y: '10000', t: { x: ['0', '15', '35'], y: ['−12 500', '?', '−30 000'], sens: maxi }, demande: ['Le bénéfice est maximal pour une production de ', ' ordinateurs.'], calcul: '−100 × 15² + 3 000 × 15 − 12 500 = −22 500 + 45 000 − 12 500' }; },
    8: function (alea) { const l = 2 * alea.entier(5, 14), n = MEP.courbes2N8s4.nb; return { l: l, x: n(l, 4), y: n(l * l, 16), t: { x: ['0', n(l, 4), n(l, 2)], y: ['0', '?', '0'], sens: maxi }, demande: ['L’aire est maximale lorsque x = ', '.'], calcul: n(l, 4) + ' × (' + l / 2 + ' − ' + n(l, 4) + ')' }; },
    9: function (alea) { const b = alea.entier(6, 10), c = b < 8 ? 2 : 3, d = b - c, n = MEP.courbes2N8s4.nb; return { AB: b, CD: c, AD: d, x: n(b, 2), y: n(b * b, 4), t: { x: ['0', n(b, 2), String(d)], y: ['0', '?', String(d * c)], sens: maxi }, demande: ['L’aire de AMNP est maximale lorsque x = ', '.'], calcul: b + ' × ' + n(b, 2) + ' − ' + n(b, 2) + '²' }; },
    10: function (alea) { const k = alea.entier(1, 4), b = 6 * k, h = 5 * k, n = MEP.courbes2N8s4.nb; return { BC: b, AH: h, x: n(h, 2), y: n(b * h, 4), t: { x: ['0', n(h, 2), String(h)], y: ['0', '?', '0'], sens: maxi }, demande: ['L’aire de JKFE est maximale lorsque x = ', '.'], calcul: b + ' × ' + n(h, 2) + ' − (6/5) × ' + n(h, 2) + '²' }; },
    11: function (alea) { const k = alea.entier(3, 9), l = 8 * k; return { min: true, l: l, x: String(4 * k), y: String(2 * k * k), t: { x: ['0', String(4 * k), String(l)], y: [String(4 * k * k), '?', String(4 * k * k)], sens: mini }, demande: ['La somme des aires des deux carrés est minimale lorsque x = ', '.'], calcul: 4 * k + '²/16 + (' + l + ' − ' + 4 * k + ')²/16' }; },
    12: function (alea) { const o = 2 * alea.entier(4, 15), h = o / 2; return { OA: o, x: String(h), y: MEP.arrondiReel(h * h + '√2', 2).texte().replace(/\s/g, ''), Y: MEP.arrondiReel(h * h + '√2', 6).texte().replace(/\s/g, ''), ty: '0,01', t: { x: ['0', String(h), String(o)], y: ['0', '?', '0'], sens: maxi }, demande: ['L’aire de MNPQ est maximale lorsque x = ', '.'], calcul: h * h + '√2 − √2 × (' + h + ' − ' + h + ')² = ' + h * h + '√2' }; },
    13: function (alea) { const r = alea.entier(1, 10), a = r * r, n = MEP.courbes2N8s4.nb; return { min: true, aire: a, x: String(r), y: String(4 * r), t: { x: ['0,01', String(r), '1 000'], y: [n(20000 * a + 2, 100), '?', n(1000000 + a, 500)], sens: mini }, demande: ['Le périmètre de ce rectangle est minimal lorsque x = ', '.'], calcul: '2 × (' + r + ' + ' + a + '/' + r + ')' }; }
  };
  const texte = function (q) {
    const F = MEP.fraction, SEUL = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
    return {
      6: function () { return ['Une entreprise fabrique et commercialise un produit. On note x la quantité de produit fabriquée, exprimée en kg et limitée à 20 kg. Le bénéfice fait par l’entreprise est donné par la fonction ', SEUL(['f(x) = −', F('1', '3'), 'x³ + 10x² − 36x − 72']), '. (Dans le tableau, deux images sont arrondies au centième.)']; },
      7: function () { return ['Une petite entreprise fabrique au plus 35 ordinateurs par mois. On note x le nombre d’ordinateurs produits. Le bénéfice (en euros) réalisé par l’entreprise est donné par la fonction f(x) = −100x² + 3 000x − 12 500.']; },
      8: function () { return ['Avec un fil de ' + q.l + ' cm de longueur, on construit des rectangles de différents formats. On note x la longueur (en cm) d’un côté d’un de ces rectangles. L’aire de ce rectangle est donnée par la fonction f(x) = x(' + q.l / 2 + ' − x).']; },
      9: function () { return ['ABCD est un trapèze rectangle tel que AB = ' + q.AB + ', CD = ' + q.CD + ' et AD = ' + q.AD + ' (l’unité de longueur est le centimètre). M est un point de [AD] ; on pose AM = x. On construit le rectangle AMNP inscrit dans ABCD, avec N sur [BC] et P sur [AB]. L’aire de AMNP est donnée par la fonction f(x) = ' + q.AB + 'x − x².']; },
      10: function () { return ['ABC est un triangle isocèle en A, de hauteur [AH], tel que BC = ' + q.BC + ' et AH = ' + q.AH + '. M est un point de [AH]. La parallèle à (BC) passant par M coupe [AB] en J et [AC] en K. E et F sont les projetés orthogonaux respectifs de J et K sur la droite (BC). On pose AM = x. L’aire du rectangle JKFE est donnée par la fonction ', SEUL(['f(x) = ' + q.BC + 'x − ', F('6', '5'), 'x²']), '.']; },
      11: function () { return ['On coupe une ficelle de longueur ' + q.l + ' cm en deux morceaux avec lesquels on forme deux carrés. On note x la longueur (en cm) d’un des deux bouts de ficelle. La somme des aires des deux carrés est donnée par la fonction ', SEUL(['f(x) = ', F('x²', '16'), ' + ', F('(' + q.l + ' − x)²', '16')]), '.']; },
      12: function () { return ['OABC est un tétraèdre tel que OA = OB = OC = ' + q.OA + ' cm et OAB, OAC et OBC sont des triangles rectangles en O. Soit M un point du segment [OA] : MNPQ est l’intersection du tétraèdre et du plan parallèle à (OC) et à (AB) passant par M. On pose OM = x. L’aire du rectangle MNPQ est donnée par la fonction f(x) = ' + q.OA * q.OA / 4 + '√2 − √2(x − ' + q.OA / 2 + ')².']; },
      13: function () { return ['On se donne un rectangle d’aire ' + q.aire + ' cm². On note x la longueur (en cm) de l’un de ses côtés (x est limité à l’intervalle [0,01 ; 1 000]). Le périmètre de ce rectangle est donné par la fonction ', SEUL(['f(x) = 2(x + ', F(String(q.aire), 'x'), ')']), '.']; }
    }[q.genre]();
  };
  const DESSINS = {
    9: function (q) { // A en bas à gauche, (AB) horizontale, (AD) verticale
      const u = 200 / q.AB, m = q.AD * .45, X = function (v) { return 30 + v * u; }, Y = function (v) { return 25 + (q.AD - v) * u; };
      return E().dessin(260, Math.round(60 + q.AD * u), 'Trapèze ABCD et rectangle AMNP inscrit', [['z', 'M' + X(0) + ' ' + Y(0) + 'H' + X(q.AB - m) + 'V' + Y(m) + 'H' + X(0) + 'Z'], ['c', 'M' + X(0) + ' ' + Y(0) + 'H' + X(q.AB) + 'L' + X(q.CD) + ' ' + Y(q.AD) + 'H' + X(0) + 'Z'],
        ['p', X(0), Y(0), 'A', -13, 10], ['p', X(q.AB), Y(0), 'B', 12, 10], ['p', X(q.CD), Y(q.AD), 'C', 11, -5], ['p', X(0), Y(q.AD), 'D', -13, 0], ['p', X(0), Y(m), 'M', -15, 5], ['p', X(q.AB - m), Y(m), 'N', 13, -3], ['p', X(q.AB - m), Y(0), 'P', 0, 21]]);
    },
    10: function () { // BC = 228 et AH = 190 à l'écran, AM = 80
      const m = 80, d = .6 * m;
      return E().dessin(280, 245, 'Triangle ABC isocèle en A, hauteur [AH] et rectangle JKFE', [['z', 'M' + (140 - d) + ' ' + (25 + m) + 'H' + (140 + d) + 'V215H' + (140 - d) + 'Z'], ['c', 'M140 25L26 215H254Z'], ['t', 140, 25, 140, 215, 1],
        ['p', 140, 25, 'A', 0, -8], ['p', 26, 215, 'B', -12, 8], ['p', 254, 215, 'C', 12, 8], ['p', 140, 215, 'H', 0, 21], ['p', 140, 25 + m, 'M', 13, -6], ['p', 140 - d, 25 + m, 'J', -11, -2], ['p', 140 + d, 25 + m, 'K', 12, -2], ['p', 140 - d, 215, 'E', 0, 21], ['p', 140 + d, 215, 'F', 0, 21]]);
    },
    12: function () { // O au fond ; M sur [OA], N sur [OB], P sur [BC], Q sur [AC]
      const O = [120, 140], A = [30, 215], B = [250, 175], C = [120, 25], k = .55, mil = function (a, b, t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
      const M = mil(O, A, k), N = mil(O, B, k), P = mil(C, B, k), Q = mil(C, A, k), t = function (a, b, c) { return ['t', a[0], a[1], b[0], b[1], c]; }, p = function (a, n, x, y) { return ['p', a[0], a[1], n, x, y]; };
      return E().dessin(275, 240, 'Tétraèdre OABC et section MNPQ', [['z', 'M' + [M, N, P, Q].map(function (a) { return a.join(' '); }).join('L') + 'Z'], t(A, B), t(B, C), t(C, A), t(O, A, 1), t(O, B, 1), t(O, C, 1), p(O, 'O', 11, -6), p(A, 'A', -12, 8), p(B, 'B', 13, 6), p(C, 'C', 0, -8), p(M, 'M', 2, 19), p(N, 'N', 2, 20), p(P, 'P', 12, -4), p(Q, 'Q', -12, -2)]);
    }
  };

  const exo = {
    id: '2N8s5ex2',
    titre: 'À partir d’un tableau de variations',
    essais: 2,
    toujoursExpliquer: function (q) { return q.genre < 6; }, // comme l'original
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes', 'exercices/communs/2N8s5extremums'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Les deux cases doivent être complétées !', ecriture: 'Un nombre est mal écrit !' },
    messages: { deux: 'Les deux réponses sont fausses !', premiere: 'Seule la première réponse est correcte !', seconde: 'Seule la deuxième réponse est correcte !', intervalle: 'Attention à l’intervalle !' },
    preparer: function (alea) { // cinq tableaux, puis cinq situations dans le désordre
      return [1, 2].concat(alea.melange([3, 4]), 5, alea.melange([alea.entier(6, 7)].concat(alea.melange([8, 9, 10]).slice(0, 2), alea.melange([11, 12, 13]).slice(0, 2))));
    },
    tirer: function (numero, alea, partie) {
      const g = partie.serie[numero - 1];
      return Object.assign({ genre: g }, g < 6 ? tableau(g, alea) : SITUATIONS[g](alea));
    },
    verifier: function (q, r) { return E().verifier(q, r); },
    fautes: function (q, r) { return E().fautes(q, r); },
    solution: function (q) { return { x: q.x, y: q.y }; },
    autresJustes: function (q) { return E().voisines(q); },
    exemples: function (q) { return E().exemples(q); },
    consigne: function (q, champ) {
      const br = function () { return MEP.html('br'); };
      if (q.genre < 6) return ['On donne le tableau de variations d’une fonction f définie sur l’intervalle [' + q.t.x[0] + ' ; ' + q.t.x[q.t.x.length - 1] + '].', br()].concat(E().demande(q, champ));
      return ['On a construit le tableau de variations (incomplet) de la fonction f.', br(), q.demande[0], champ('x'), q.demande[1], br(), q.genre === 12 ? 'Calcule une valeur approchée à 0,01 près de ce maximum : ' : 'Calcule la valeur exacte de ce ' + (q.min ? 'minimum' : 'maximum') + ' : ', champ('y')];
    },
    saisie: function (q) { return E().saisie(q); },
    figure: function (q, zone) {
      if (q.genre > 5) zone.append(MEP.html('p', {}, texte(q)));
      if (q.genre > 8 && q.genre < 11 || q.genre === 12) zone.append(MEP.html('div', { style: 'max-width:300px;margin:0 auto 12px' }, DESSINS[q.genre](q)));
      zone.append(MEP.html('p', {}, 'Tableau de variations de f :'), MEP.tableauVariations({ x: q.t.x, nom: 'f', images: q.t.y, sens: q.t.sens }));
    },
    explication: function (q) { return q.genre < 6 ? E().preuve(q, 'f') : 'Dans le tableau, f atteint son ' + (q.min ? 'minimum' : 'maximum') + ' en ' + q.x + '. On calcule f(' + q.x + ') = ' + q.calcul + (q.genre === 12 ? ' ≈ ' : ' = ') + q.y + '.'; },
    aide: function (zone) {
      zone.append(MEP.tableauVariations({ x: ['−4', '−1', '2', '5'], nom: 'g', images: ['1', '3', '−2', '6'], sens: ['monte', 'descend', 'monte'] }),
        MEP.html('p', {}, 'La première ligne donne les abscisses, la flèche relie les images. Sur [−4 ; 5], la plus petite image est −2 : c’est le minimum de g, atteint en 2. La plus grande image est 6 : c’est le maximum de g, atteint en 5.'),
        MEP.html('p', {}, 'Sur l’intervalle [−4 ; 2], le maximum de g est 3, atteint en −1 : ne regarde que la partie du tableau qui correspond à l’intervalle demandé.'),
        MEP.html('p', {}, 'Pour calculer un extremum quand on connaît la valeur où il est atteint, on remplace x par cette valeur dans l’expression de la fonction. Si g(x) = x² − 4x + 2, alors g(2) = 2² − 4 × 2 + 2 = −2.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
