/*
 * 2N8s4ex1.js — « Signes, vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  const n = function (d) { return E().nb(d, 10); };
  const signe = function (q, k) { return (k % 2 ? -1 : 1) * (f(q)(-5) > 0 ? 1 : -1) > 0 ? '+' : '−'; };
  const f = function (q) {
    const z = q.z.map(function (v) { return v / 10; }), a = 10 / (10 + q.n);
    return [function (x) { return (x - z[0]) / (5 - z[0]); }, function (x) { return q.s * a * Math.sin(Math.PI * (x - z[0]) / 3.1); }, function (x) { return (x * x - z[0] * z[0]) / 25; },
      function (x) { return (x - 3) * (x + 4) * x / 80; }, function (x) { return q.s * a * Math.sin(Math.PI * (x - z[0]) / 3.1); }, function (x) { return .7 * Math.atan(x); }][q.g];
  };
  const intervalle = function (q) { const b = [-50].concat(q.z, 50); return ']' + n(b[q.i]) + ' ; ' + n(b[q.i + 1]) + '['; };
  const place = function (q) { const b = [-50].concat(q.z, 50); let i = 0; while (q.x > b[i + 1]) i++; return 'entre ' + n(b[i]) + ' et ' + n(b[i + 1]); };
  const tableau = function (q) { return MEP.tableauSignes({ x: [-50].concat(q.z, 50).map(n), lignes: [{ nom: q.f + '(x)', signes: q.z.concat(0).map(function (v, i) { return signe(q, i); }) }] }); };

  const exo = {
    id: '2N8s4ex1',
    titre: 'Signes, vocabulaire',
    modules: ['choix', 'nombres', 'repere', 'fonctions-et-donnees', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      let q;
      do {
        const g = alea.entier(0, 5), n = alea.entier(0, 47), z = []; // zéros en dixièmes
        if (g === 0) z.push(-n || 0);
        if (g === 1 || g === 4) for (let k = -49 + alea.entier(0, 30); k < 50; k += 31) z.push(k);
        if (g === 2) { const r = alea.entier(numero === 6 || numero === 10 ? 14 : 5, 22); // sans tableau, la courbe doit s'écarter assez de l'axe
          z.push(-r, r); }
        if (g === 3) z.push(-40, 0, 30);
        if (g === 5) z.push(0);
        q = { g: g, n: n, z: z, s: g === 4 ? -1 : 1, f: alea.un(['f', 'g', 'h']), v: alea.un([1, 5, 10, 100, 1000]) };
      } while (q.z[0] < -46 || q.z[q.z.length - 1] > 46);
      q.courbe = numero < 3 || numero === 6 || numero === 10;
      q.tableau = !(numero === 6 || numero === 10);
      const z = q.z;
      if (numero % 2 === 0) { q.genre = 'intervalle'; q.i = alea.entier(0, z.length); return q; }
      const h = alea.entier(0, 2 * z.length - 1);
      q.genre = 'nombre';
      if (h < z.length) q.x = z[h];
      else do q.x = alea.entier(-47, 48); while (z.some(function (v) { return Math.abs(q.x - v) < 2; }));
      return q;
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) {
      if (q.genre === 'nombre' && q.z.indexOf(q.x) >= 0) return 'nulle';
      const k = q.genre === 'nombre' ? q.z.filter(function (v) { return v < q.x; }).length : q.i;
      return signe(q, k) === '+' ? 'positive' : 'negative';
    },
    exemples: function (q) { const s = exo.solution(q); return ['negative', 'nulle', 'positive'].filter(function (v) { return v !== s; }).map(function (v) { return [v, 'faux']; }); },
    consigne: function (q) {
      return q.genre === 'nombre' ? 'En ' + n(q.x) + ', la fonction ' + q.f + ' prend une valeur…' : 'Sur l’intervalle ' + intervalle(q) + ', la fonction ' + q.f + ' est…';
    },
    saisie: { type: 'choix', choix: [['negative', 'négative'], ['nulle', 'nulle'], ['positive', 'positive']], colonnes: 3 },
    figure: function (q, zone) {
      let d = null;
      if (q.tableau) zone.append(E().p('Tableau de signes de ' + q.f + ' (la fonction est définie sur [−5 ; 5]) :'), tableau(q));
      if (q.courbe) {
        const y = f(q);
        d = MEP.dessinerRepere(zone, { x: { min: -5, max: 5, pas: 1, nom: 'x' }, y: { min: -1.2 * q.v, max: 1.2 * q.v, pas: q.v, nom: 'y' }, norme: false, objets: [['courbe', function (x) { return q.v * y(x); }, 'C_' + q.f, { de: -5, a: 5 }]] });
        if (q.tableau) E().reduire(d.svg);
      }
      return { corriger: function () {
        if (!d) return;
        const b = [-50].concat(q.z, 50), y = f(q);
        d.ajouter(q.genre === 'nombre' ? [['point', q.x / 10, q.v * y(q.x / 10)], ['pointilles', q.x / 10, q.v * y(q.x / 10), { vers: 'x' }]] : [['courbe', function (x) { return q.v * y(x); }, '', { de: b[q.i] / 10, a: b[q.i + 1] / 10 }]], 'correction');
      } };
    },
    explication: function (q) {
      const s = exo.solution(q), p = s === 'positive';
      if (q.genre === 'nombre') return s === 'nulle' ? 'La fonction ' + q.f + ' s’annule en ' + n(q.x) + ' : ' + q.f + '(' + n(q.x) + ') = 0. Dans le tableau de signes, il y a un 0 sous ' + n(q.x) + '.'
        : 'Dans le tableau de signes, ' + n(q.x) + ' est ' + place(q) + '. Dans cette colonne, le signe est ' + (p ? '+' : '−') + ' : ' + q.f + '(' + n(q.x) + ') est ' + (p ? 'positif.' : 'négatif.');
      const g = 'Les points de la courbe dont l’abscisse appartient à ' + intervalle(q) + ' sont situés ' + (p ? 'au-dessus' : 'en dessous') + ' de l’axe des abscisses : leurs ordonnées sont ' + (p ? 'positives.' : 'négatives.');
      return q.courbe ? g : 'Dans le tableau, le signe est ' + (p ? '+' : '−') + ' sur ' + intervalle(q) + ' : pour tout x de cet intervalle, ' + q.f + '(x) est ' + (p ? 'positif.' : 'négatif.');
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -3, max: 4, pas: 1 }, y: { min: -2, max: 2, pas: 1 }, objets: [['courbe', [[-3, 1.5], [-1, 0], [1, -1.5], [4, 0]], 'C_k', { lisse: false }]] });
      zone.append(MEP.tableauSignes({ x: ['−3', '−1', '4'], lignes: [{ nom: 'k(x)', signes: ['+', '−'], bornes: ['', '0', '0'] }] }),
        E().p('Sur ]−1 ; 4[, la courbe est en dessous de l’axe des abscisses : k(x) est négatif, on écrit le signe − dans le tableau. En −1, la courbe coupe l’axe : k(−1) = 0.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
