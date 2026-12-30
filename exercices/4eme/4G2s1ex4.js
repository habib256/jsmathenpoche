/*
 * 4G2s1ex4.js — « Rapports de longueurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Rapports possibles : [numérateur, dénominateur, côté gradué] ; le point X est M sur [AB], N sur [AC].
  const RAPPORTS = [['AX', 'AB', 'AB'], ['BX', 'AB', 'AB'], ['AB', 'AX', 'AB'], ['AB', 'BX', 'AB'], ['AX', 'AC', 'AC'], ['CX', 'AC', 'AC'], ['AC', 'AX', 'AC'], ['AC', 'CX', 'AC']];
  let derniere = null; // dernière fraction écrite
  const pgcd = function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; };

  const exo = {
    id: '4G2s1ex4',
    titre: 'Rapports de longueurs',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'],
    remarques: {
      vide: function (q) { return q && q.placer ? 'Le point ' + q.n.M + ' doit être placé !' : 'Il faut saisir une réponse !'; },
      incomplet: 'Les deux cases doivent être complétées !',
      zero: 'On ne divise pas par 0 !'
    },
    messages: {
      faux: 'Faux !',
      inverse: 'Faux ! Tu as inversé le numérateur et le dénominateur !',
      bout: 'Faux ! Regarde bien à partir de quelle extrémité il faut compter !',
      cote: function (q) { return 'Faux ! Le point ' + q.n.M + ' n’est pas sur le bon côté !'; }
    },
    // Q1-2 : lire un rapport sur un segment ; Q3-5 : dans un triangle (5 : un milieu) ; Q6-7 : placer M sur un segment ; Q8-10 : sur un côté d'un triangle (10 : un milieu)
    preparer: function (alea) { return [1, 2].concat(alea.melange([3, 4, 5]), 6, 7, alea.melange([8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, type = partie.serie[numero - 1], triangle = [3, 4, 5, 8, 9, 10].indexOf(type) >= 0, milieu = type === 5 || type === 10, placer = type > 5;
      for (;;) {
        const q = { type: type, placer: placer, n: T.lettres(alea), i: {} }, n = q.parts = {};
        if (triangle) {
          const l = T.cotes(alea, 60, 95, 1);
          q.P = T.triangle(alea, l[0], l[1], l[2], [60, 60, 480, 280]);
          n.AB = alea.entier(3, 10); n.AC = alea.entier(3, 10);
          if (n.AB === n.AC) continue;
        } else {
          const y = alea.entier(50, 110), s = alea.signe();
          q.P = { A: [60, 200 - s * y], B: [540, 200 + s * y] };
          n.AB = alea.entier(3, 12);
        }
        const r = milieu ? alea.un([RAPPORTS[0], RAPPORTS[4]]) : alea.un(triangle ? RAPPORTS : RAPPORTS.slice(0, 4)), c = r[2];
        q.i.M = alea.entier(1, n.AB - 1);
        q.i.N = alea.entier(1, (triangle ? n.AC : n.AB) - 1);
        const k = c === 'AB' ? 'M' : 'N';
        if (milieu) { if (n[c] % 2) continue; q.i[k] = n[c] / 2; }
        if (triangle && ['M', 'N'].some(function (p) { return !(milieu && p === k) && 2 * q.i[p] === n[p === 'M' ? 'AB' : 'AC']; })) continue;
        if (!triangle && !placer && (q.i.M === q.i.N)) continue;
        q.cote = c;
        q.x = placer ? 'M' : triangle ? k : alea.un(['M', 'N']);
        q.rang = q.i[placer ? k : q.x]; // graduation du point, comptée depuis A
        const part = r[0][0] === 'A' && r[0][1] === 'X' || r[1] === 'AX' ? q.rang : n[c] - q.rang, inverse = r[1].indexOf('X') > 0;
        q.haut = r[0].replace('X', q.x); q.bas = r[1].replace('X', q.x);
        q.num = inverse ? n[c] : part; q.den = inverse ? part : n[c];
        if (!milieu && 10 * q.num % q.den === 0) continue; // ni un entier ni un nombre à un chiffre après la virgule
        if (placer && exo.douteux(q)) continue;
        return q;
      }
    },
    // Une autre graduation donnerait presque le même rapport : question à écarter.
    douteux: function (q) {
      const P = q.P, G = MEP.g3, T = MEP.t4, depart = P[(q.haut.indexOf('M') > 0 ? q.haut : q.bas)[0]], place = function (c, i) { return T.sur(P.A, P[c[1]], i / q.parts[c]); }, bon = G.distance(depart, place(q.cote, q.rang));
      return Object.keys(q.parts).some(function (c) {
        for (let i = 1; i < q.parts[c]; i++) if ((c !== q.cote || i !== q.rang) && Math.abs(G.distance(depart, place(c, i)) - bon) < 14) return true;
        return false;
      });
    },
    verifier: function (q, r) {
      if (q.placer) {
        if (!r) return 'vide';
        if (r === exo.solution(q)) return 'juste';
        const m = r.split(':');
        return m[0] !== q.cote ? 'cote' : Number(m[1]) === q.parts[q.cote] - q.rang ? 'bout' : 'faux';
      }
      if (!r.num && !r.den) return 'vide';
      if (!r.num || !r.den) return 'incomplet';
      const a = Number(r.num), b = Number(r.den);
      derniere = { q: q, pgcd: pgcd(a, b), a: a, b: b };
      if (!b) return 'zero';
      return a * q.den === b * q.num ? 'juste' : a * q.num === b * q.den ? 'inverse' : 'faux';
    },
    // L'original accepte une fraction juste non irréductible, et le dit à la place de « Bravo ! ».
    reductible: function (q) { return !q.placer && !!derniere && derniere.q === q && derniere.pgcd > 1 && derniere.a * q.den === derniere.b * q.num; },
    toujoursExpliquer: function (q) { return exo.reductible(q) ? 'Bien, mais la fraction n’est pas irréductible !' : ''; },
    solution: function (q) { return q.placer ? q.cote + ':' + q.rang : { num: String(q.num), den: String(q.den) }; },
    explication: function (q) {
      if (exo.reductible(q)) { const k = derniere, r = MEP.fraction; return ['Fraction simplifiée : ', r(String(k.a), String(k.b)), ' = ', r(String(k.a / k.pgcd), String(k.b / k.pgcd)), '.']; }
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, d = pgcd(q.num, q.den), petit = q.haut.indexOf(q.x) > 0 ? q.haut : q.bas, part = q.haut === petit ? q.num : q.den, total = q.parts[q.cote];
      const f = MEP.fraction(String(q.num), String(q.den)), s = MEP.fraction(String(q.num / d), String(q.den / d)), rapport = MEP.fraction(n(q.haut), n(q.bas));
      const compte = '[' + n(q.cote) + '] est partagé en ' + total + ' parts égales';
      if (q.placer) return [compte + '. '].concat(d > 1 ? [s, ' = ', f, ' : '] : [], [(d > 1 ? 'il' : 'Il') + ' faut que [' + n(petit) + '] compte ' + part + (part > 1 ? ' parts' : ' part') + ' à partir de ' + n(petit[0]) + ', pour avoir ', rapport, ' = ', MEP.fraction(String(q.num / d), String(q.den / d)), '.']);
      return [compte + ' et [' + n(petit) + '] compte ' + part + ' de ces parts, donc ', rapport, ' = ', f].concat(d > 1 ? [' = ', s] : [], '.');
    },
    consigne: function (q, champ) {
      const T = MEP.t4, h = MEP.html, n = function (r) { return T.nom(q, r); }, M = n('M'), N = n('N'), AB = '[' + n('AB') + ']', AC = '[' + n('AC') + ']', d = pgcd(q.num, q.den);
      const rapport = MEP.fraction(n(q.haut), n(q.bas));
      if (!q.placer) return [T.p(q.P.C ? 'Dans le triangle ' + n('ABC') + ', ' + M + ' est un point de ' + AB + ' et ' + N + ' est un point de ' + AC + '. Les segments ' + AB + ' et ' + AC + ' sont gradués régulièrement.' : M + ' et ' + N + ' sont deux points du segment ' + AB + ', gradué régulièrement.'),
        T.p('Exprime le rapport de longueurs :'), h('p', {}, [rapport, ' = ', MEP.fraction(champ('num'), champ('den'))])];
      return [T.p(q.P.C ? 'Dans le triangle ' + n('ABC') + ', les segments ' + AB + ' et ' + AC + ' sont gradués régulièrement. Place le point ' + M + ' sur une graduation de l’un de ces deux côtés pour avoir l’égalité :' : 'Le segment ' + AB + ' est gradué régulièrement. Place le point ' + M + ' sur une graduation pour avoir l’égalité :'),
        h('p', {}, [rapport, ' = ', MEP.fraction(String(q.num / d), String(q.den / d))])];
    },
    saisie: function (q) { return q.placer ? [] : { type: 'champs', max: 3, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } }; },
    exemples: function (q) {
      if (!q.placer) return [[{ num: String(q.den), den: String(q.num) }, q.num === q.den ? 'juste' : 'inverse'], [{ num: String(3 * q.num), den: String(3 * q.den) }, 'juste'], [{ num: '4', den: '' }, 'incomplet'], [{ num: '4', den: '0' }, 'zero']];
      const n = q.parts[q.cote], l = [];
      for (let i = 1; i < n; i++) if (i !== q.rang) l.push([q.cote + ':' + i, i === n - q.rang ? 'bout' : 'faux']);
      if (q.parts.AC) l.push([(q.cote === 'AB' ? 'AC' : 'AB') + ':1', 'cote']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, P = q.P, pts = Object.assign({}, P), lettres = {};
      const dessin = function (svg) {
        if (!P.C) { lettres.A = T.bout(P.B, P.A, 26); lettres.B = T.bout(P.A, P.B, 26); }
        T.graduer(svg, P.A, P.B, q.parts.AB);
        if (P.C) T.graduer(svg, P.A, P.C, q.parts.AC);
        G.dessiner(svg, { points: T.renommer(q, pts), polygones: P.C ? [T.nom(q, 'ABC')] : [], segments: P.C ? [] : [T.nom(q, 'AB')], lettres: T.renommer(q, lettres) });
        if (!P.C) ['A', 'B'].forEach(function (k) { MEP.svg('circle', { cx: P[k][0], cy: P[k][1], r: 4, fill: '#1c2733' }, svg); });
      };
      const vM = P.C ? T.dehors(P.A, P.B, P.C, 28) : T.cote(P.A, P.B, -28);
      if (q.placer) {
        const s = [{ cle: 'AB', a: P.A, b: P.B, n: q.parts.AB, v: vM }];
        if (P.C) s.push({ cle: 'AC', a: P.A, b: P.C, n: q.parts.AC, v: T.dehors(P.A, P.C, P.B, 28) });
        const g = T.glisser(zone, { segments: s, nom: q.n.M, dessin: dessin });
        return { lire: function () { return g.lire(); }, corriger: function () { g.corriger(exo.solution(q)); }, bloquer: g.bloquer };
      }
      pts.M = T.arrondi(T.sur(P.A, P.B, q.i.M / q.parts.AB));
      pts.N = T.arrondi(T.sur(P.A, P.C || P.B, q.i.N / q.parts[P.C ? 'AC' : 'AB']));
      lettres.M = vM; lettres.N = P.C ? T.dehors(P.A, P.C, P.B, 28) : T.cote(P.A, P.B, 28);
      const svg = G.feuille(zone, [0, 0, 600, 400], 'Figure graduée');
      dessin(svg);
      [pts.M, pts.N].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 6, fill: '#1c2733' }, svg); });
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 90], 'Segment [GH] partagé en 7 parts égales ; K est à la deuxième graduation', 'schema'), P = { G: [35, 45], H: [385, 45], K: [135, 45] };
      T.graduer(svg, P.G, P.H, 7);
      MEP.g3.dessiner(svg, { points: P, segments: ['GH'], lettres: { G: [-20, 0], H: [20, 0], K: [0, -26] } });
      MEP.svg('circle', { cx: 135, cy: 45, r: 6, fill: '#1c2733' }, svg);
      zone.append(T.p('Compte les parts égales : prends cette part comme unité de longueur.'),
        h('p', {}, ['Ici, [GH] compte 7 parts, [GK] en compte 2 et [HK] en compte 5. Donc ', MEP.fraction('GK', 'GH'), ' = ', MEP.fraction('2', '7'), ', ', MEP.fraction('HK', 'GH'), ' = ', MEP.fraction('5', '7'), ' et ', MEP.fraction('GH', 'GK'), ' = ', MEP.fraction('7', '2'), '.']),
        h('p', {}, ['Le rapport de l’énoncé peut être simplifié. Par exemple, sur un segment de 12 parts, ', MEP.fraction('3', '4'), ' = ', MEP.fraction('9', '12'), ' correspond à 9 parts.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
