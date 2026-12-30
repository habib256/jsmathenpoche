/*
 * 4N2s2ex5.js — « Comparer (assisté) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Conditions des tirages, questions 1, 3, 5, 7 et 9 : [signe, plus grand numérateur, plus grand dénominateur, écart des produits en croix].
  const TIRAGES = { 1: [1, 49, 25, 5], 3: [1, 49, 25, 5], 5: [-1, 49, 25, 5], 7: [1, 30, 30, 10], 9: [-1, 30, 30, 10] };
  const paires = function (alea, numero) {
    const t = TIRAGES[numero], R = alea.entier, P = MEP.fractions.pgcd, min = numero > 6 ? 2 : 1;
    const c = MEP.fractions.jusqua(function () { return [R(min, t[1]), R(2, t[2]), R(min, t[1]), R(2, t[2])]; }, function (c) {
      const e = c[0], f = c[1], g = c[2], h = c[3], ecart = Math.abs(e * h - f * g), d = P(f, h);
      if (!ecart || ecart >= t[3]) return false;
      if (numero === 3) return (d === f || d === h) && f !== h && g % h !== 0 && e % f !== 0;
      if (P(e, f) !== 1 || P(g, h) !== 1) return false;
      return numero < 6 ? d === 1 && (numero === 5 || e !== g) && f * h < (numero === 1 ? 100 : 200) : d !== 1 && d !== f && d !== h;
    });
    return { a: [t[0] * c[0], c[1]], b: [t[0] * c[2], c[3]] };
  };

  const exo = {
    id: '4N2s2ex5',
    titre: 'Comparer (assisté)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    get remarques() { return MEP.fractions4N2.REMARQUES; },
    get messages() { return MEP.fractions4N2.MESSAGES; },
    // Les questions vont par deux : un multiple commun, puis la comparaison des mêmes fractions.
    preparer: function (alea) { return [1, 3, 5, 7, 9].map(function (n) { return paires(alea, n); }); },
    tirer: function (numero, alea, partie) {
      const f = partie.serie[Math.floor((numero - 1) / 2)];
      return { multiple: numero % 2 === 1, a: f.a, b: f.b, l: [f.a[1], f.b[1]] };
    },
    consigne: function (q) { return MEP.fractions4N2.enonce(q); },
    figure: function (q, zone) { if (q.multiple) return MEP.fractions4N2.multiples.figure(q, zone); zone.hidden = true; return {}; },
    // Fractions à transformer (celle qui a déjà le bon dénominateur reste comme elle est).
    parts: function (q) { const D = MEP.fractions4N2.ppcm(q.l); return [['A', q.a], ['B', q.b]].filter(function (p) { return p[1][1] !== D; }); },
    noms: function (q) { return [].concat.apply([], exo.parts(q).map(function (p) { return ['x', 'y', 'n', 'd'].map(function (c) { return c + p[0]; }); })); },
    lire: function (q, r) {
      const n = exo.noms(q), a = MEP.fractions4N2.lire(r, n.filter(function (x) { return /^[xy]/.test(x); })), b = MEP.fractions4N2.lire(r, n.filter(function (x) { return /^[nd]/.test(x); }), MEP.fractions4N2.calcul), c = [a.code, b.code];
      const code = c[0] === 'vide' && c[1] === 'vide' ? 'vide' : ['vide', 'incomplet', 'ecriture', 'zeros'].filter(function (x) { return c.indexOf(x) >= 0; })[0] || '';
      return { code: code === 'vide' && c[0] !== c[1] ? 'incomplet' : code, v: Object.assign(a.v, b.v) };
    },
    examiner: function (q, r) {
      const R = MEP.fractions4N2, lu = exo.lire(q, r), v = lu.v, D = R.ppcm(q.l), P = exo.parts(q), dans = function (c) { return P.map(function (p) { return c + p[0]; }); };
      if (lu.code) return { code: lu.code, fautes: [] };
      const nuls = dans('d').filter(function (n) { return v[n] === 0; });
      if (nuls.length) return { code: 'zero', fautes: nuls };
      if (P.length === 2 ? v.dA !== v.dB : v['d' + P[0][0]] !== D) return { code: 'denominateurs', fautes: dans('d') };
      const mal = P.filter(function (p) { return !R.egales([v['n' + p[0]], v['d' + p[0]]], p[1]); }).map(function (p) { return p[0]; });
      if (mal.length) return { code: mal.join(''), fautes: mal.map(function (l) { return 'n' + l; }) };
      if (v['d' + P[0][0]] !== D) return { code: 'autre', fautes: dans('d') };
      const facteurs = [].concat.apply([], P.map(function (p) { return ['x' + p[0], 'y' + p[0]].filter(function (n) { return v[n] !== D / p[1][1]; }); }));
      return facteurs.length ? { code: 'calculs', fautes: facteurs } : { code: 'juste', fautes: [] };
    },
    temps: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, D = R.ppcm(q.l), P = exo.parts(q);
      if (q.multiple) return [{
        remarques: R.multiples.REMARQUES, messages: R.multiples.MESSAGES,
        consigne: function (q, champ) { return [F.p('Propose un multiple commun aux dénominateurs des fractions A et B, différent de 0.'), F.p(['Multiple commun : ', champ('reponse')])]; },
        saisie: R.multiples.saisie,
        verifier: function (q, r) { return R.multiples.verifier(q.l, r); },
        solution: function (q) { return String(D); },
        autresJustes: function (q) { return R.multiples.autres(q.l); },
        explication: function (q) { return R.multiples.expliquer(q.l); },
        exemples: function (q) { return R.multiples.exemples(q.l); }
      }];
      const mots = { x: 'facteur du numérateur', y: 'facteur du dénominateur', n: 'numérateur', d: 'dénominateur' };
      return [{
        titre: 'Même dénominateur', echec: 'clore',
        messages: { calculs: 'Des erreurs sont présentes dans les calculs intermédiaires !', autre: 'Tes fractions sont égales à A et B, mais le dénominateur commun demandé est ' + D + ' !' },
        consigne: function (q, champ) {
          return [F.p(['Pour comparer A et B, le plus simple est d’écrire les deux fractions avec le dénominateur commun ', MEP.html('strong', {}, R.n(D)), '. ' + (P.length < 2 ? 'La fraction ' + (P[0][0] === 'A' ? 'B' : 'A') + ' a déjà ce dénominateur. ' : '') + 'Complète :'])].concat(P.map(function (p) {
            const l = p[0], f = p[1];
            return MEP.html('p', { 'class': 'calcul5' }, F.ensemble([l + ' = ', MEP.fraction([R.n(f[0]) + ' × ', champ('x' + l)], [R.n(f[1]) + ' × ', champ('y' + l)]), ' = ', MEP.fraction(champ('n' + l), champ('d' + l))]));
          }));
        },
        saisie: function (q) { const c = {}; exo.noms(q).forEach(function (n) { c[n] = { max: /^[xy]/.test(n) ? 4 : 6, etiquette: n[1] + ', ' + mots[n[0]] }; }); return { type: 'champs', touches: '1234567890−'.split(''), champs: c }; },
        verifier: function (q, r) { return exo.examiner(q, r).code; },
        fautes: function (q, r) { return exo.examiner(q, r).fautes; },
        solution: function (q) { const o = {}; P.forEach(function (p) { const k = D / p[1][1]; o['x' + p[0]] = o['y' + p[0]] = String(k); o['n' + p[0]] = R.n(p[1][0] * k); o['d' + p[0]] = String(D); }); return o; },
        explication: function (q) { return 'On multiplie le numérateur et le dénominateur par le même nombre : ' + P.map(function (p) { return 'par ' + D / p[1][1] + ' pour ' + p[0] + ', car ' + p[1][1] + ' × ' + D / p[1][1] + ' = ' + D; }).join(' ; ') + '.'; },
        exemples: function (q) {
          const s = this.solution(q), avec = function (o) { return Object.assign({}, s, o); }, un = P[0][0], l = [], x = {};
          x['x' + un] = String(D / P[0][1][1] + 1); l.push([avec(x), 'calculs']);
          P.forEach(function (p) { const o = {}; o['n' + p[0]] = R.n(p[1][0] * D / p[1][1] + 1); l.push([avec(o), p[0]]); });
          const d = {}, z = {}, v = {}, o = {}, e = {};
          d['d' + un] = String(D + 1); z['d' + un] = '0'; v['n' + un] = ''; o['x' + un] = '0' + s['x' + un]; e['n' + un] = '3−';
          l.push([avec(d), 'denominateurs'], [avec(z), 'zero'], [avec(v), 'incomplet'], [avec(o), 'zeros'], [avec(e), 'ecriture']);
          if (P.length > 1) {
            l.push([avec({ nA: R.n(q.a[0] * D / q.a[1] + 1), nB: R.n(q.b[0] * D / q.b[1] - 1) }), 'AB']);
            l.push([avec({ nA: R.n(2 * q.a[0] * D / q.a[1]), dA: String(2 * D), nB: R.n(2 * q.b[0] * D / q.b[1]), dB: String(2 * D) }), 'autre']);
          }
          return l;
        }
      }, R.tempsSigne(q)];
    },
    aide: function (zone) {
      const F = MEP.fractions;
      MEP.fractions4N2.aideComparer(zone);
      zone.append(F.p('Le produit des deux dénominateurs est toujours un multiple commun : 14 × 21 = 294 convient, mais 42 donne des calculs plus simples.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
