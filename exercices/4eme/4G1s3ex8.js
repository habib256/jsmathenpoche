/*
 * 4G1s3ex8.js — « En deux étapes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  // Figures d'origine, points numérotés : 1, 2 et 3 forment le triangle rectangle en 3.
  const FIGURES = {
    1: { points: { 4: [250, 90], 5: [120, 330], 2: [530, 330], 1: [660, 90], 3: [660, 330] }, polygones: ['4125'], segments: ['23', '31'], droits: ['231'], mesures: { 13: '?' }, lettres: { 1: [18, -10], 3: [18, 14] } },
    2: { points: { 3: [100, 90], 4: [640, 90], 5: [640, 320], 1: [100, 320], 2: [500, 90] }, polygones: ['3451'], segments: ['12'], droits: ['431'], dedans: { 12: '?' }, lettres: { 2: [0, -20] } },
    3: { points: { 4: [170, 330], 3: [310, 330], 2: [570, 330], 1: [310, 80] }, polygones: ['412'], segments: ['13'], droits: ['132'], mesures: { 12: '?' }, lettres: { 3: [0, 24] } },
    4: { points: { 3: [250, 90], 1: [610, 90], 2: [250, 330], 4: [148, 273] }, polygones: ['132', '234'], droits: ['132', '243'], mesures: { 13: '?' }, lettres: { 3: [-8, -20], 2: [6, 24] } },
    6: { points: { 4: [170, 80], 3: [320, 80], 2: [580, 80], 1: [320, 320] }, polygones: ['412'], segments: ['13'], droits: ['132'], mesures: { 12: '?' }, lettres: { 3: [0, -20] } }
  };
  FIGURES[5] = { points: { 1: [130, 80], 3: [500, 80], 2: [500, 320], 4: [602, 263] }, polygones: ['132', '234'], droits: ['132', '243'], mesures: { 13: '?' }, lettres: { 3: [8, -20], 2: [-6, 24] } };

  const definir = function () {
    const g = MEP.g41, g3 = MEP.g3;
    const carres = function (a, signe, b) { return MEP.decimal(a, 1).texte() + '² ' + signe + ' ' + MEP.decimal(b, 1).texte() + '²'; };
    return g.exercicePythagore({
      id: '4G1s3ex8',
      titre: 'En deux étapes',
      // Les deux premières questions commencent par une égalité ou une différence de longueurs ; les suivantes demandent deux fois le théorème.
      preparer: function (alea) { return alea.melange([1, 2]).concat(alea.melange([3, 4, 5, 6]).slice(0, 3)); },
      tirer: function (numero, alea, partie) {
        const t = partie.serie[numero - 1];
        for (;;) {
          const x = alea.entier(100, 198), y = alea.entier(31, x - 1), z = alea.entier(30, y - 1); // en dixièmes, x > y > z
          let q, N2 = null, proche = null;
          if (t === 1) q = { a: y, b: x, c: z, N: y * y - z * z, autre: y };
          else if (t === 2) q = { a: z, b: x, c: y, N: (x - z) * (x - z) + y * y, autre: x - z };
          else if (t === 3 || t === 6) q = { a: y, b: z, c: x, N: y * y - z * z };
          else q = { a: x, b: z, c: y, N: y * y + z * z };
          const T = g.racineArrondie(q.N, 1);
          if (!T || T < 20 || T % 10 === 0) continue;
          if (t > 2) { // le même arrondi, que l'on garde la valeur affichée ou la valeur arrondie
            const s = t === 3 || t === 6 ? 1 : -1, k = s > 0 ? q.c : q.a;
            N2 = k * k + s * q.N; proche = k * k + s * T * T;
            if (N2 < 400 || proche < 400) continue;
            q.autre = g.racineArrondie(N2, 1);
            if (!q.autre || q.autre !== g.racineArrondie(proche, 1) || q.autre % 10 === 0) continue;
          }
          const l = g3.lettres(alea, 5, 5), nom = g.nomsDe(l);
          return Object.assign(q, { type: t, l: t > 2 ? l.slice(0, 4) : l, T: T, N2: N2, cas: [nom(t === 3 || t === 6 ? '143' : t > 3 ? '234' : '123')], cherche: nom(t === 1 || t === 3 || t === 6 ? '13' : t === 2 ? '12' : '23'),
            avant: t < 3 ? 'nombre' : '', apres: t > 2 ? 'nombre' : '' });
        }
      },
      enonce: function (q) {
        const n = g.nomsDe(q.l), cm = g.dixiemes, donnees = {
          1: n('4125 est un parallélogramme, 45 = ') + cm(q.a) + n(', 14 = ') + cm(q.b) + n(' et 23 = ') + cm(q.c),
          2: n('3451 est un rectangle, 24 = ') + cm(q.a) + n(', 34 = ') + cm(q.b) + n(' et 13 = ') + cm(q.c),
          3: n('(13) est une hauteur du triangle 412, 14 = ') + cm(q.a) + n(', 34 = ') + cm(q.b) + n(' et 23 = ') + cm(q.c),
          4: n('les triangles 423 et 123 sont rectangles, 12 = ') + cm(q.a) + n(', 24 = ') + cm(q.b) + n(' et 34 = ') + cm(q.c)
        };
        return ['Dans la figure ci-contre, on sait que : ' + donnees[{ 5: 4, 6: 3 }[q.type] || q.type] + '. (La figure n’est pas en vraies grandeurs.)', 'Calcule la longueur ' + n({ 1: '13', 2: '12', 3: '12', 4: '13', 5: '13', 6: '12' }[q.type]) + '. Arrondis les résultats au dixième.'];
      },
      dessiner: function (zone, q) { g.dessinerNumeros(g3.feuille(zone, [0, 0, 720, 400], 'Figure de l’énoncé ; un point d’interrogation marque la longueur cherchée', 'schema'), q.l, FIGURES[q.type]); },
      phrases: function (q) {
        const n = g.nomsDe(q.l), p = g.phrasesPythagore(q);
        if (q.type === 1) return ['1) ' + n('Le quadrilatère 4125 est un parallélogramme, donc ses côtés opposés [12] et [45] sont de même longueur. On en déduit que 12 = {autre} cm.'), '2) ' + p[0], p[1]];
        if (q.type === 2) return ['1) ' + n('Les points 3, 2 et 4 sont alignés dans cet ordre. On en déduit que 23 = 34 − 24 = {autre} cm.'), '2) ' + p[0], p[1]];
        return ['1) ' + p[0], p[1], '2) ' + n('En procédant de la même façon dans le triangle 123, rectangle en 3, on obtient : ') + n(q.type === 3 || q.type === 6 ? '12' : '13') + ' ≈ {autre} cm.'];
      },
      explication: function (q) {
        const N = MEP.decimal(q.N, 2).texte(), N2 = q.N2 && MEP.decimal(q.N2, 2).texte(), n = g.nomsDe(q.l);
        if (q.type === 1) return q.cherche + '² = ' + carres(q.autre, '−', q.c) + ' = ' + N + '.';
        if (q.type === 2) return q.cherche + '² = ' + carres(q.autre, '+', q.c) + ' = ' + N + '.';
        if (q.type === 3 || q.type === 6) return q.cherche + '² = ' + carres(q.a, '−', q.b) + ' = ' + N + ', puis ' + n('12² = 13² + 23² = ') + N + ' + ' + MEP.decimal(q.c, 1).texte() + '² = ' + N2 + '.';
        return q.cherche + '² = ' + carres(q.b, '+', q.c) + ' = ' + N + ', puis ' + n('13² = 12² − 23² = ') + MEP.decimal(q.a, 1).texte() + '² − ' + N + ' = ' + N2 + '.';
      },
      aide: function (zone) { g.aidePythagore(zone, ['Dans l’un des triangles rectangles, une seule longueur est connue : cherche d’abord celle qui manque.', 'Pour la seconde étape, garde le carré déjà calculé : il est exact, alors que la longueur est arrondie.']); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
