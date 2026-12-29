/*
 * 5N2s3ex5.js — « Synthèse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '5N2s3ex5',
    titre: 'Synthèse',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // termes : [numérateur, dénominateur, signe] ; le dernier résultat s'écrit avec le dénominateur d.
    tirer: function (numero, alea) {
      const F = MEP.fractions, n = alea.entier.bind(alea), D = F.pgcd;
      const tirage = function () {
        if (numero < 3) return [[n(1, 19), n(2, 20)], [n(2, 12), n(2, 12)]];
        if (numero < 5) return [[n(1, 29), n(2, 10)], [n(2, 10), 1]];
        if (numero < 7) return [[1, n(2, 20)], [1, n(2, 12)], [1, n(2, 12)]];
        if (numero === 7) return [[n(1, 19), n(2, 20)], [n(2, 12), n(2, 12)], [n(2, 10), 1]];
        if (numero === 8) return [[n(1, 19), n(2, 20)], [n(2, 12), n(2, 12)], [n(2, 20), n(2, 12)]];
        if (numero === 9) return [[n(1, 19), n(2, 20)], [n(2, 12), n(2, 12)], [n(2, 20), n(2, 12)], [n(2, 20), n(2, 12)], [n(2, 20), n(2, 12)]];
        return [[n(1, 29), n(2, 30)], [n(2, 20), n(2, 20)], [n(2, 10), 1], [n(2, 30), n(2, 20)], [n(2, 30), n(2, 20)]];
      };
      const signe = function (t, i) { return !i || i % 2 === (t[0][0] % 2 ? 0 : 1) ? 1 : -1; };
      const commun = function (t) { return numero === 3 || numero === 4 ? t[0][1] : t[1][1]; };
      const t = F.jusqua(tirage, function (c) {
        const d = commun(c);
        let s = 0;
        if (c.some(function (x) { return d % x[1]; })) return false;
        // Aucun résultat négatif ou nul en route.
        if (c.some(function (x, i) { s += signe(c, i) * x[0] * d / x[1]; return s <= 0; })) return false;
        const f = c[0][1], h = d, g = c[1][0], e = c[0][0];
        if (numero < 3) return e !== f && h !== f && D(s, h) === 1;
        if (numero < 5) return D(e, f) === 1;
        const bas = c.map(function (x) { return x[1]; });
        if (numero < 9 && (bas[0] === bas[1] || bas[1] === bas[2] || bas[0] === bas[2])) return false;
        if (numero === 7) return h !== g;
        if (numero === 8) return c[2][0] !== c[2][1];
        return numero < 7 || e !== f && f !== h && bas[2] !== h && bas[3] !== h && bas[4] !== h;
      });
      return { lettre: MEP.fractions5.lettre(alea), termes: t.map(function (x, i) { return [x[0], x[1], signe(t, i)]; }), d: commun(t), etape: numero < 9 };
    },
    hauts: function (q) { return q.termes.map(function (t) { return t[0] * q.d / t[1]; }); },
    res: function (q) { return exo.hauts(q).reduce(function (s, n, i) { return s + q.termes[i][2] * n; }, 0); },
    noms: function (q) { const l = []; if (q.etape) q.termes.forEach(function (t, i) { l.push('a' + i, 'b' + i); }); return l.concat('n', 'm'); },
    examiner: function (q, r) {
      const C = MEP.fractions5, noms = exo.noms(q);
      return C.examiner(r, noms, noms.filter(function (n) { return /^[bm]/.test(n); }), ['n', 'm'], function (v) {
        const fin = C.fin(v, 'n', 'm', exo.res(q), q.d);
        if (!q.etape) return { fautes: fin };
        // Chaque fraction écrite est égale à un terme ; les termes ajoutés peuvent changer de place entre eux.
        const plus = [], ordres = [];
        q.termes.forEach(function (t, i) { if (t[2] > 0) plus.push(i); });
        const o = q.termes.map(function (t, i) { return i; });
        ordres.push(o);
        if (plus.length === 2) { const p = o.slice(); p[plus[0]] = plus[1]; p[plus[1]] = plus[0]; ordres.push(p); }
        const essais = ordres.map(function (p) {
          return q.termes.reduce(function (l, t, i) { const u = q.termes[p[i]]; return l.concat(C.fin(v, 'a' + i, 'b' + i, u[0] * q.d / u[1], q.d)); }, []);
        });
        return { fautes: (essais[1] && essais[1].length < essais[0].length ? essais[1] : essais[0]).concat(fin) };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const o = {};
      if (q.etape) exo.hauts(q).forEach(function (n, i) { o['a' + i] = n; o['b' + i] = q.d; });
      return MEP.fractions5.ecrire(Object.assign(o, { n: exo.res(q), m: q.d }));
    },
    // Les termes séparés par leurs signes.
    suite: function (q, ecrire) { return q.termes.reduce(function (l, t, i) { return l.concat(i ? MEP.fractions5.signe(t[2] > 0) : [], ecrire(t, i)); }, []); },
    explication: function (q) {
      const F = MEP.fractions, C = MEP.fractions5, h = exo.hauts(q), r = exo.res(q);
      return ['On écrit tous les nombres avec le dénominateur ' + q.d + ' :', C.calculs(q.lettre, [exo.suite(q, function (t, i) { return F.fr(h[i], q.d); }),
        [MEP.fraction(exo.suite(q, function (t, i) { return String(h[i]); }).join(''), String(q.d)), ' = ', F.fr(r, q.d)]])].concat(C.remarque(q.lettre, r, q.d));
    },
    consigne: function (q, champ) {
      const C = MEP.fractions5, deux = q.termes.length === 2, l = [exo.suite(q, function (t) { return C.terme(t[0], t[1]); })];
      if (q.etape) l.push(exo.suite(q, function (t, i) { return MEP.fraction(champ('a' + i), champ('b' + i)); }));
      l.push([MEP.fraction(champ('n'), champ('m'))]);
      return [MEP.fractions.p(!q.etape ? 'Calcule ' + q.lettre + '. Écris les étapes sur une feuille : seul le résultat est demandé.' : 'Complète pour effectuer ' + (!deux ? 'ce calcul' : q.termes[1][2] > 0 ? 'cette addition' : 'cette soustraction') + ' :'), C.calculs(q.lettre, l)];
    },
    saisie: function (q) {
      const o = {}, rang = ['première', 'deuxième', 'troisième'];
      if (q.etape) q.termes.forEach(function (t, i) { o['a' + i] = 'Numérateur de la ' + rang[i] + ' fraction'; o['b' + i] = 'Dénominateur de la ' + rang[i] + ' fraction'; });
      return MEP.fractions5.saisie(Object.assign(o, { n: 'Numérateur du résultat', m: 'Dénominateur du résultat' }), 4);
    },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec, plus1 = function (n) { return String(Number(n) + 1); };
      const l = [[A(s, { n: plus1(s.n) }), q.etape ? 'resultat' : 'faux'], [A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste'], [A(s, { m: '0' }), 'zero'], [A(s, { n: '' }), 'incomplet'], [A(s, { n: '0' + s.n }), 'zeros']];
      if (q.etape) {
        const p = q.termes.map(function (t, i) { return i; }).filter(function (i) { return q.termes[i][2] > 0; });
        if (p.length === 2) { const o = {}; o['a' + p[0]] = s['a' + p[1]]; o['a' + p[1]] = s['a' + p[0]]; l.push([A(s, o), 'juste']); }
        l.push([A(s, { a0: plus1(s.a0) }), 'faux'], [A(s, { a0: String(q.termes[0][0]), b0: String(q.termes[0][1]) }), 'juste']);
      }
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions, C = MEP.fractions5;
      zone.append(F.p('Pour ajouter ou soustraire, on écrit d’abord tous les nombres avec le même dénominateur : ici, l’un des dénominateurs est un multiple de tous les autres.'),
        F.p('Exemple :'), C.calculs('Z', [[F.fr(5, 21), ' + ', F.fr(3, 7), ' − ', F.fr(1, 3)], [F.fr(5, 21), ' + ', F.fr(9, 21), ' − ', F.fr(7, 21)], [MEP.fraction('5 + 9 − 7', '21'), ' = ', F.fr(7, 21)]]),
        F.p(['En effet, 21 = 7 × 3, donc ', F.ensemble([F.fr(3, 7), ' = ', F.produits(3, 3, 7, 3), ' = ', F.fr(9, 21)]), '. Pour un entier : ', F.ensemble(['2 = ', F.fr(2, 1), ' = ', F.fr(42, 21)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
