/*
 * 4G1s3ex7.js — « Appliquer le théorème »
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

  // Deux façons d'écrire le même carré d'hypoténuse : 85 = 9² + 2² = 7² + 6².
  const DOUBLES = [[85, [9, 2], [7, 6]], [65, [8, 1], [7, 4]], [125, [11, 2], [10, 5]]];

  const definir = function () {
    const g = MEP.g41, g3 = MEP.g3;
    // Point X tel que 12X soit rectangle en X, avec 1X = a et 12 = h ; dessus ou dessous de [12].
    const place = function (h, a, sens) { const c = a / h; return [a * c, -sens * a * Math.sqrt(1 - c * c)]; };
    const lisible = function (h, a) { return a / h > 0.42 && a / h < 0.9; };
    const exo = g.exercicePythagore({
      id: '4G1s3ex7',
      titre: 'Appliquer le théorème',
      // Longueurs en dixièmes de centimètre : { '12': 85 } veut dire que le côté 12 mesure 8,5 cm.
      tirer: function (numero, alea) {
        for (;;) {
          const L = {}, l = g3.lettres(alea, 5, 5), m = l.slice(0, numero < 3 ? 3 : numero === 4 ? 5 : 4);
          let N, h, cherche, cas = ['123'], pts, ordre;
          if (numero === 1) {
            L[13] = alea.entier(20, 150); L[23] = alea.entier(20, 150); N = L[13] * L[13] + L[23] * L[23]; h = Math.sqrt(N); cherche = '12';
          } else if (numero === 2) {
            h = L[12] = alea.entier(40, 199); L[23] = alea.entier(20, h - 1); N = h * h - L[23] * L[23]; cherche = '13';
          } else if (numero < 5) {
            const b = alea.entier(2, 6), a = alea.entier(b + 1, b + 5), t = alea.melange([a * a - b * b, 2 * a * b]);
            h = L[12] = a * a + b * b; L[24] = t[0]; L[14] = t[1];
            const c = alea.entier(20, 199);
            if (c >= h) continue;
            N = h * h - c * c;
            if (numero === 3) { L[23] = c; cherche = '13'; } else { L[13] = c; L[15] = alea.entier(20, 199); cherche = '23'; if (L[15] >= h) continue; }
          } else {
            const d = alea.un(DOUBLES), u = alea.melange([d[1], d[2]]), v = u.map(function (x) { return alea.melange(x); });
            L[13] = 10 * v[0][0]; L[23] = 10 * v[0][1]; L[14] = 10 * v[1][0]; L[24] = 10 * v[1][1];
            N = 100 * d[0]; h = Math.sqrt(N); cherche = '12'; cas = ['123', '124'];
          }
          const T = g.racineArrondie(N, 1);
          if (T === null || T % 10 === 0 || Object.keys(L).some(function (k) { return L[k] === T; })) continue; // le résultat n'est pas un nombre entier
          if (numero === 5) pts = [[0, 0], [100, 0], place(100, 55 + alea.entier(0, 8), 1), place(100, 75 + alea.entier(0, 8), -1)];
          else {
            const a13 = L[13] || Math.sqrt(N);
            if (!lisible(h, a13)) continue;
            pts = [[0, 0], [h, 0], place(h, a13, 1)];
            if (numero > 2) { if (!lisible(h, L[14])) continue; pts.push(place(h, L[14], -1)); }
            if (numero === 4) { if (!lisible(h, L[15]) || Math.abs(L[15] - a13) / h < 0.28) continue; pts.push(place(h, L[15], 1)); }
          }
          const w = alea.entier(-20, 20) * Math.PI / 180; // la figure est un peu tournée
          pts = g3.cadrer(pts.map(function (p) { return [p[0] * Math.cos(w) - p[1] * Math.sin(w), p[0] * Math.sin(w) + p[1] * Math.cos(w)]; }), [70, 55, 580, 290]);
          ordre = numero < 3 ? Object.keys(L) : numero === 3 ? ['12', '24', '23', '14'] : numero === 4 ? ['12', '24', '13', '15', '14'] : ['13', '24', '23', '14'];
          const nom = g.nomsDe(l);
          return { l: m, cas: cas.map(nom), cherche: nom(cherche), N: N, T: T, points: pts, donnees: ordre.map(function (k) { return [nom(k), L[k]]; }), numero: numero };
        }
      },
      enonce: function (q) {
        const m = q.donnees.map(function (d) { return d[0] + ' = ' + g.dixiemes(d[1]); }), liste = m.slice(0, -1).join(', ') + ' et ' + m[m.length - 1];
        return [q.numero < 3 ? q.cas[0] + ' est un triangle rectangle en ' + q.cas[0][2] + ' tel que : ' + liste + '.' : 'Sur la figure, on donne : ' + liste + '.', 'Calcule ' + q.cherche + ', arrondi au dixième de centimètre.']
          .concat(q.numero === 5 ? ['(La figure n’est pas en vraies grandeurs.)'] : []);
      },
      dessiner: function (zone, q) {
        const P = {}, l = q.l, hyp = l[0] + l[1], f = { points: P, segments: [hyp], droits: [], mesures: {} };
        l.forEach(function (n, i) { P[n] = q.points[i]; });
        l.slice(2).forEach(function (n) { f.segments.push(l[0] + n, n + l[1]); f.droits.push(l[0] + n + l[1]); });
        g3.dessiner(g3.feuille(zone, [0, 0, 720, 400], 'Triangles rectangles d’hypoténuse ' + hyp, 'schema'), f);
      },
      phrases: g.phrasesPythagore,
      explication: function (q) {
        const c = q.cas[0], autre = q.donnees.filter(function (d) { return d[0] !== c[0] + c[1] && d[0] !== q.cherche && c.indexOf(d[0][0]) >= 0 && c.indexOf(d[0][1]) >= 0; }), v = function (n) { return MEP.decimal(n, 1).texte() + '²'; };
        const hyp = q.donnees.filter(function (d) { return d[0] === c[0] + c[1]; })[0];
        return q.cherche + '² = ' + (hyp ? v(hyp[1]) + ' − ' + v(autre[0][1]) : v(autre[0][1]) + ' + ' + v(autre[1][1])) + ' = ' + MEP.decimal(q.N, 2).texte() + (hyp ? ' : on cherche un côté de l’angle droit, on soustrait.' : ' : on cherche l’hypoténuse, on additionne.') +
          (q.cas.length > 1 ? ' On peut aussi utiliser le triangle ' + q.cas[1] + '.' : '');
      },
      aide: function (zone) { g.aidePythagore(zone); }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
