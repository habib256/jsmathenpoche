/*
 * 2G4s3ex3.js — « Calcul des coordonnées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s3ex3',
      titre: 'Calcul des coordonnées',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 10,
      essais: 2,
      modules: ['deroulement', 'nombres-reels'],
      remarques: { non_simplifie: 'Tu peux simplifier !' },
      preparer: function (alea) {
        const n = [], suite = function (a, b) { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };
        for (let i = -8; i < 9; i++) n.push(i);
        let p, r;
        do { p = alea.parmi(7, suite(2, 10)); r = alea.parmi(7, suite(2, 11)); } while (p.some(function (v, i) { return v === r[i]; }));
        return { x: alea.parmi(10, n.filter(Boolean)), y: alea.parmi(10, n), z: alea.parmi(10, n), t: alea.parmi(10, n), p: p, r: r };
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, k = numero - 1, pgcd = function (a, b) { return b ? pgcd(b, a % b) : Math.abs(a); };
        let v = [s.x[k], s.y[k], s.z[k], s.t[k]], d = [1, 1, 1, 1];
        if (numero === 1) v = v.map(Math.abs);
        if (numero > 5) {
          v = v.map(function (w, i) { return w || [13, 17, 15, 13][i]; });
          const p = s.p, r = s.r;
          // Dénominateurs de xA, yA, xB, yB : même dénominateur sur un axe, puis partout, puis par point, puis tous différents
          d = [[p[0], r[0], p[0], r[0]], [p[1], p[1], p[1], p[1]], [p[2], p[2], r[2], r[2]], [p[3], p[4], r[3], r[4]], [p[5], p[6], r[5], r[6]]][numero - 6];
          const lies = [[[0, 2], [1, 3]], [[0, 1, 2, 3]], [[0, 1], [2, 3]], [[0], [1], [2], [3]], [[0], [1], [2], [3]]][numero - 6];
          lies.forEach(function (l, i) { // la première fraction est simplifiée, les autres prennent son dénominateur
            const g = pgcd(v[l[0]], d[l[0]]), bas = d[l[0]] / g === 1 ? [11, 13, 7, 5][i] : d[l[0]] / g;
            v[l[0]] /= g;
            l.forEach(function (j) { d[j] = bas; while (pgcd(v[j], bas) !== 1) v[j] += v[j] > 0 ? 1 : -1; });
          });
        }
        if (v[0] * d[2] === v[2] * d[0] && v[1] * d[3] === v[3] * d[1]) v[2] += d[2]; // jamais deux fois le même point
        return { v: v, d: d };
      },
      page: function (q) {
        const v = q.v, d = q.d, entier = d[0] === 1, f = function (i, par) { const t = entier ? C.n(v[i]) : v[i] < 0 ? '−' + -v[i] + '/' + d[i] : v[i] + '/' + d[i]; return par && v[i] < 0 ? '(' + t + ')' : t; };
        const pgcd = function (a, b) { return b ? pgcd(b, a % b) : Math.abs(a); };
        const quotient = function (n, b) { const g = pgcd(n, b); return { n: n / g, d: b / g }; }, ecrit = function (x) { return x.d === 1 ? C.n(x.n) : (x.n < 0 ? '−' + -x.n : x.n) + '/' + x.d; };
        const milieu = function (i) { const c = d[i] * d[i + 2] / pgcd(d[i], d[i + 2]), a = v[i] * c / d[i], b = v[i + 2] * c / d[i + 2], r = quotient(a + b, 2 * c); return { r: r, c: c, a: a, b: b, sol: entier ? C.n(C.demi(a + b)) : ecrit(r) }; };
        const X = milieu(0), Y = milieu(1), calcul = function (c, m, i) {
          const n = function (w) { return w < 0 ? '−' + -w : String(w); }, s = '$' + c + '_M = (' + f(i) + '+' + f(i + 2, true) + ')/2';
          if (entier) return s + ' = ' + n(m.a + m.b) + '/2' + (m.sol === n(m.a + m.b) + '/2' ? '' : ' = ' + m.sol) + '$.';
          const memes = d[i] === d[i + 2] ? '' : ' = (' + n(m.a) + '/' + m.c + '+' + (m.b < 0 ? '(' + n(m.b) + '/' + m.c + ')' : m.b + '/' + m.c) + ')/2';
          return s + memes + ' = ((' + n(m.a + m.b) + ')/' + m.c + ')/2 = ' + n(m.a + m.b) + '/' + 2 * m.c + (ecrit(m.r) === n(m.a + m.b) + '/' + 2 * m.c ? '' : ' = ' + ecrit(m.r)) + '$.';
        };
        const item = function (n, m) {
          const faux = ecrit(quotient(-m.r.n || 1, m.r.d));
          return { genre: 'forme', champs: [n], sol: [m.sol], justes: entier && m.r.d === 2 ? [[ecrit(m.r)]] : [], faux: [[faux]].concat(m.r.n && !entier ? [[2 * m.r.n + '/' + 2 * m.r.d].map(function (t) { return t.replace('-', '−'); })] : []), juger: function (l) {
            if (MEP.incomplet(l[0])) return 'incomplet';
            const c = MEP.comparerReels(l[0], ecrit(m.r), { forme: 'simplifiee' });
            return c === 'juste' || c === 'non_simplifie' || c === 'incomplet' ? c : c === 'faux' || c === 'signe' || c === 'valeur_exacte' ? 'faux' : 'ecriture';
          }, composant: { type: 'deroulement:forme', nom: n, formes: [{ id: 'decimal', titre: 'Décimale' }, { id: 'fraction', titre: 'Fractionnaire' }], depart: 'decimal' } };
        };
        const pt = function (n, i) { return '[[' + n + '($' + f(i) + '$ ; $' + f(i + 1) + '$)]]'; };
        return { texte: ['Si M est le milieu du segment [AB] avec ' + pt('A', 0) + ' et ' + pt('B', 2) + ', alors les coordonnées du point M sont :', C.cote('Abscisse : {x}', 'Ordonnée : {y}')], items: [item('x', X), item('y', Y)],
          apres: entier ? C.autour({ A: [v[0], v[1]], B: [v[2], v[3]], M: [(v[0] + v[2]) / 2, (v[1] + v[3]) / 2] }, [['segment', v[0], v[1], v[2], v[3]]]) : null, exp: [calcul('x', X, 0), calcul('y', Y, 1)] };
      },
      aide: function (zone) {
        C.aideMilieu(zone);
        C.dire(zone, 'Avec des fractions, on les ajoute d’abord (même dénominateur), puis on divise par 2 : si $x_E = 2/3$ et $x_F = −1/4$, alors $2/3−1/4 = 8/12−3/12 = 5/12$ et $x_K = (5/12)/2 = 5/24$.', 'Une fraction se donne simplifiée. Une valeur approchée n’est pas acceptée.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
