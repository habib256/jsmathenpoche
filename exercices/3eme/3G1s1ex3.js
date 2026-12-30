/*
 * 3G1s1ex3.js — « Rapports de longueur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Rapports possibles : [numérateur, dénominateur, côté gradué] ; X est M sur (AB), N sur (AC).
  const RAPPORTS = [['AX', 'AB', 'AB'], ['AX', 'AC', 'AC'], ['AB', 'AX', 'AB'], ['AC', 'AX', 'AC'], ['BX', 'AB', 'AB'], ['CX', 'AC', 'AC'], ['AB', 'BX', 'AB'], ['AC', 'CX', 'AC']];
  // Longueur à calculer : [cherchée, données]. Les autres données ne servent pas.
  const LONGUEURS = [['AB', ['AC', 'AM', 'BM', 'AN']], ['AC', ['AN', 'NC', 'AM', 'AB']], ['BM', ['AM', 'AB', 'AN', 'AC']], ['AN', ['NC', 'AC', 'AM', 'BC']], ['AN', ['AC', 'NC', 'AM', 'MN']]];
  const PARALLELES = ['BM', ['AM', 'AB', 'BC', 'NC']], TRIO = { AB: ['AM', 'BM'], AC: ['AN', 'NC'] };
  const pgcd = function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; };

  const exo = {
    id: '3G1s1ex3',
    titre: 'Rapports de longueur',
    essais: 2,
    // Fraction juste mais simplifiable : acceptée, avec le message et la correction de l'original.
    toujoursExpliquer: function (q, r) { return q.type === 'lire' && pgcd(Number(r.num), Number(r.den)) > 1 ? 'Bien, mais la fraction n’est pas irréductible !' : false; },
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: {
      vide: function (q) { return q && q.type === 'placer' ? 'Le point ' + q.n.M + ' doit être placé !' : 'Il faut saisir une réponse !'; },
      incomplet: 'Les deux cases doivent être complétées !',
      zero: 'On ne divise pas par 0 !',
      ecriture: 'Le nombre est mal écrit !'
    },
    messages: {
      faux: 'Faux !',
      addition: function (q) { return 'Faux ! Regarde bien si ' + q.n[q.but === 'AC' || q.but === 'AN' ? 'N' : 'M'] + ' est entre les deux autres points de la droite !'; },
      inverse: 'Faux ! Tu as inversé le numérateur et le dénominateur !',
      bout: 'Faux ! Regarde bien à partir de quelle extrémité il faut compter !',
      cote: function (q) { return 'Faux ! Le point ' + q.n.M + ' n’est pas sur la bonne droite !'; },
      dedans: function (q) { return 'Faux ! Le point ' + q.n.M + ' doit être à l’extérieur des segments [' + MEP.t4.nom(q, 'AB') + '] et [' + MEP.t4.nom(q, 'AC') + '] !'; }
    },
    // Q1-2 et Q3-4 : longueur à calculer (dans un triangle, puis A entre les points), une fois sur deux avec des parallèles.
    // Q5, puis Q6-7 : rapport à lire ; Q8, puis Q9-10 : point à placer.
    preparer: function (alea) { return alea.entier(0, 1); },
    tirer: function (numero, alea, partie) {
      if (numero < 5) return exo.longueurs(alea, numero > 2, (numero + partie.serie) % 2 === 0);
      return exo.gradues(alea, numero > 7, numero !== 5 && numero !== 8);
    },
    longueurs: function (alea, dehors, paralleles) { // longueurs en dixièmes
      const T = MEP.t4, G = MEP.g3;
      for (;;) {
        const pas = paralleles ? 10 : 1, l = T.cotes(alea, 60, 100, 1), ab = Math.round(l[0] / pas) * pas, ac = Math.round(l[1] / pas) * pas, k = alea.un([2, 3, 4, 6, 7, 8]), s = dehors ? -1 : 1;
        if (ab === ac) continue;
        const u = paralleles ? k / 10 : alea.un([1, 6]) * 0.1 + alea.entier(5, 25) / 100, v = paralleles ? k / 10 : alea.un([1, 6]) * 0.1 + alea.entier(5, 25) / 100;
        if (!paralleles && Math.abs(u - v) < 0.12) continue;
        const am = Math.round(u * ab), an = Math.round(v * ac), P = T.triangle(alea, ab, ac, l[2], [0, 0, 340, 240]);
        P.M = T.sur(P.A, P.B, s * am / ab); P.N = T.sur(P.A, P.C, s * an / ac);
        const f = G.cadrer([P.A, P.B, P.C, P.M, P.N], [0, 0, 340, 260]);
        const mn = Math.round(G.distance(P.M, P.N) / G.distance(P.A, P.B) * ab);
        const L = { AB: ab, AC: ac, BC: l[2], AM: am, AN: an, BM: ab - s * am, NC: ac - s * an, MN: mn }, c = paralleles ? PARALLELES : alea.un([LONGUEURS[0], LONGUEURS[1], LONGUEURS[2], LONGUEURS[2], LONGUEURS[3], LONGUEURS[3], LONGUEURS[4], LONGUEURS[4]]);
        const val = [c[0]].concat(c[1]).map(function (r) { return L[r]; });
        if (val.some(function (x, i) { return x < 8 || val.indexOf(x) !== i; }) || ab === l[2] || ac === l[2]) continue;
        return { type: 'longueur', dehors: dehors, paralleles: paralleles, n: T.lettres(alea), L: L, but: c[0], donnees: c[1], P: { A: f[0], B: f[1], C: f[2], M: f[3], N: f[4] } };
      }
    },
    // parts : nombre de parts de [AB] et de [AC] ; rang : place du point cherché, comptée depuis A.
    gradues: function (alea, placer, dehors) {
      const T = MEP.t4, G = MEP.g3;
      for (;;) {
        const l = T.cotes(alea, 60, 95, 1), max = dehors ? 7 : 10, n = { AB: alea.entier(3, max), AC: alea.entier(3, max) }, s = dehors ? -1 : 1;
        if (n.AB === n.AC) continue;
        const i = { AB: alea.entier(dehors && !placer ? 2 : 1, n.AB - 1), AC: alea.entier(dehors && !placer ? 2 : 1, n.AC - 1) };
        if (!(dehors && !placer) && (2 * i.AB === n.AB || 2 * i.AC === n.AC)) continue;
        const r = alea.un(placer && dehors ? RAPPORTS.slice(0, 4) : RAPPORTS), c = r[2], x = placer ? 'M' : c === 'AB' ? 'M' : 'N', rang = i[c], part = r[0][0] === 'A' && r[0][1] === 'X' || r[1] === 'AX' ? rang : n[c] - s * rang, inverse = r[1].indexOf('X') > 0;
        const q = { type: placer ? 'placer' : 'lire', dehors: dehors, n: T.lettres(alea), parts: n, i: i, cote: c, rang: rang, haut: r[0].replace('X', x), bas: r[1].replace('X', x), num: inverse ? n[c] : part, den: inverse ? part : n[c] };
        if (q.num % q.den === 0 || !dehors && !placer && 10 * q.num % q.den === 0) continue;
        // Demi-droites graduées de l'autre côté de A : une graduation de plus que la longueur du segment, au moins.
        q.bout = dehors ? { AB: placer ? n.AB : i.AB, AC: placer ? n.AC : i.AC } : null;
        const t = T.triangle(alea, l[0], l[1], l[2], [0, 0, 480, 280]), pts = [t.A, t.B, t.C].concat(dehors ? [T.sur(t.A, t.B, -q.bout.AB / n.AB), T.sur(t.A, t.C, -q.bout.AC / n.AC)] : []), f = G.cadrer(pts, [60, 45, 480, 310]);
        q.P = { A: f[0], B: f[1], C: f[2] };
        if (dehors) { q.P.U = f[3]; q.P.V = f[4]; }
        if (['AB', 'AC'].some(function (c) { return G.distance(q.P.A, q.P[c[1]]) / n[c] < 17; })) continue;
        if (placer && exo.douteux(q)) continue;
        return q;
      }
    },
    // Graduations proposées : { cle, a, b, n } ; « AU:2 » est la deuxième graduation depuis A, à l'opposé de B.
    segments: function (q) {
      const P = q.P, T = MEP.t4, l = [{ cle: 'AB', a: P.A, b: P.B, n: q.parts.AB, v: T.dehors(P.A, P.B, P.C, 28) }, { cle: 'AC', a: P.A, b: P.C, n: q.parts.AC, v: T.dehors(P.A, P.C, P.B, 28) }];
      return q.dehors ? l.concat({ cle: 'AU', a: P.A, b: P.U, n: q.bout.AB, v: T.dehors(P.A, P.U, P.V, 28) }, { cle: 'AV', a: P.A, b: P.V, n: q.bout.AC, v: T.dehors(P.A, P.V, P.U, 28) }) : l;
    },
    ligne: function (q) { return q.dehors ? { AB: 'AU', AC: 'AV' }[q.cote] : q.cote; },
    // Une autre graduation permise donnerait presque le même rapport : question à écarter.
    douteux: function (q) {
      const P = q.P, G = MEP.g3, T = MEP.t4, depart = P[(q.haut.indexOf('M') > 0 ? q.haut : q.bas)[0]], juste = exo.solution(q), l = {};
      exo.segments(q).forEach(function (s) { for (let i = 1; i < s.n; i++) l[s.cle + ':' + i] = T.sur(s.a, s.b, i / s.n); });
      const bon = G.distance(depart, l[juste]);
      return Object.keys(l).some(function (c) { return c !== juste && !(q.dehors && 'BC'.indexOf(c[1]) >= 0) && Math.abs(G.distance(depart, l[c]) - bon) < 12; });
    },
    solution: function (q) {
      if (q.type === 'longueur') return MEP.saisi(MEP.decimal(q.L[q.but], 1));
      return q.type === 'placer' ? exo.ligne(q) + ':' + q.rang : { num: String(q.num), den: String(q.den) };
    },
    // Les deux autres longueurs de la même droite, la plus grande en premier ; somme ou différence.
    calcul: function (q) {
      const s = 'AB AM BM'.indexOf(q.but) >= 0 ? ['AB', 'AM', 'BM'] : ['AC', 'AN', 'NC'], l = s.filter(function (r) { return r !== q.but; }).sort(function (a, b) { return q.L[b] - q.L[a]; }), plus = q.L[l[0]] + q.L[l[1]] === q.L[q.but];
      return { l: l, plus: plus, autre: plus ? q.L[l[0]] - q.L[l[1]] : q.L[l[0]] + q.L[l[1]] };
    },
    verifier: function (q, r) {
      if (q.type === 'longueur') {
        if (!r) return 'vide';
        const lu = MEP.lireNombre(r).valeur;
        if (!lu) return 'ecriture';
        return lu.egale(MEP.decimal(q.L[q.but], 1)) ? 'juste' : lu.egale(MEP.decimal(exo.calcul(q).autre, 1)) ? 'addition' : 'faux';
      }
      if (q.type === 'placer') {
        if (!r) return 'vide';
        if (r === exo.solution(q)) return 'juste';
        const m = r.split(':');
        if (q.dehors && (m[0] === 'AB' || m[0] === 'AC')) return 'dedans';
        return m[0] !== exo.ligne(q) ? 'cote' : !q.dehors && Number(m[1]) === q.parts[q.cote] - q.rang ? 'bout' : 'faux';
      }
      if (!r.num && !r.den) return 'vide';
      if (!r.num || !r.den) return 'incomplet';
      const a = Number(r.num), b = Number(r.den);
      if (!b) return 'zero';
      return a * q.den === b * q.num ? 'juste' : a * q.num === b * q.den ? 'inverse' : 'faux';
    },
    explication: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); };
      if (q.type === 'longueur') {
        const c = exo.calcul(q), v = function (r) { return MEP.decimal(q.L[r], 1).texte(); }, s = c.plus ? ' + ' : ' − ', d = 'AB AM BM'.indexOf(q.but) >= 0 ? ['M', 'A', 'B'] : ['N', 'A', 'C'], milieu = q.dehors ? 'A' : d[0], bouts = d.filter(function (x) { return x !== milieu; });
        return n(milieu) + ' est entre ' + n(bouts[0]) + ' et ' + n(bouts[1]) + '. Donc ' + n(q.but) + ' = ' + n(c.l[0]) + s + n(c.l[1]) + ' = ' + v(c.l[0]) + s + v(c.l[1]) + ' = ' + T.mesure(q.L[q.but], 1) + '. Les autres données ne servent pas ici.';
      }
      const d = pgcd(q.num, q.den), petit = /[MN]/.test(q.haut) ? q.haut : q.bas, part = q.haut === petit ? q.num : q.den, total = q.parts[q.cote];
      const f = MEP.fraction(String(q.num), String(q.den)), s = MEP.fraction(String(q.num / d), String(q.den / d)), rapport = MEP.fraction(n(q.haut), n(q.bas)), compte = '[' + n(q.cote) + '] est partagé en ' + total + ' parts égales';
      if (q.type === 'placer') return [compte + '. '].concat(d > 1 ? [s, ' = ', f, ' : '] : [], [(d > 1 ? 'il' : 'Il') + ' faut que [' + n(petit) + '] compte ' + part + ' de ces parts' + ' à partir de ' + n(petit[0]) + (q.dehors ? ', de l’autre côté de ' + n('A') : '') + ', pour avoir ', rapport, ' = ', MEP.fraction(String(q.num / d), String(q.den / d)), '.']);
      return [compte + ' et [' + n(petit) + '] compte ' + part + ' de ces parts, donc ', rapport, ' = ', f].concat(d > 1 ? [' = ', s, ', fraction irréductible'] : [], '.');
    },
    consigne: function (q, champ) {
      const T = MEP.t4, h = MEP.html, n = function (r) { return T.nom(q, r); }, M = n('M'), N = n('N'), AB = '[' + n('AB') + ']', AC = '[' + n('AC') + ']';
      const points = q.dehors ? M + ' est un point de la droite (' + n('AB') + ') et ' + N + ' est un point de la droite (' + n('AC') + ').' : 'Dans le triangle ' + n('ABC') + ', ' + M + ' est un point de ' + AB + ' et ' + N + ' est un point de ' + AC + '.';
      if (q.type === 'longueur') return [T.p(points), T.p('On donne : ' + T.liste(q.donnees.map(function (r) { return T.egal(n(r), T.mesure(q.L[r], 1)); })) + '.' + (q.paralleles ? ' De plus, (' + n('MN') + ') et (' + n('BC') + ') sont parallèles.' : '')), T.p(['On a alors : ' + n(q.but) + ' = ', T.unite(champ('reponse')), '.'])];
      const rapport = MEP.fraction(n(q.haut), n(q.bas)), d = pgcd(q.num, q.den);
      if (q.type === 'lire') return [T.p(points + ' Les segments ' + (q.dehors ? '[' + n('BM') + '] et [' + n('CN') + ']' : AB + ' et ' + AC) + ' ont des graduations régulières.'), T.p('Exprime le rapport de longueurs :'), h('p', {}, [rapport, ' = ', MEP.fraction(champ('num'), champ('den'))])];
      return [T.p(q.dehors ? 'Les demi-droites [' + n('BA') + ') et [' + n('CA') + ') ont des graduations régulières. Place le point ' + M + ' sur l’une de ces deux demi-droites, à l’extérieur des segments ' + AB + ' et ' + AC + ', pour avoir l’égalité :' : 'Dans le triangle ' + n('ABC') + ', les segments ' + AB + ' et ' + AC + ' ont des graduations régulières. Place le point ' + M + ' sur l’un de ces deux côtés pour avoir l’égalité :'),
        h('p', {}, [rapport, ' = ', MEP.fraction(String(q.num / d), String(q.den / d))])];
    },
    saisie: function (q) {
      if (q.type === 'placer') return [];
      return q.type === 'lire' ? { type: 'champs', max: 3, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } } : { type: 'champs', touches: MEP.t4.DECIMAL, max: 6 };
    },
    exemples: function (q) {
      if (q.type === 'longueur') return [[MEP.saisi(MEP.decimal(exo.calcul(q).autre, 1)), 'addition'], [MEP.saisi(MEP.decimal(q.L[q.but] + 500, 1)), 'faux'], [',', 'ecriture']];
      if (q.type === 'lire') return [[{ num: String(q.den), den: String(q.num) }, 'inverse'], [{ num: String(3 * q.num), den: String(3 * q.den) }, 'juste'], [{ num: '1', den: '99' }, 'faux'], [{ num: '4', den: '' }, 'incomplet'], [{ num: '4', den: '0' }, 'zero']];
      const l = [];
      exo.segments(q).forEach(function (s) { for (let i = 1; i < s.n; i++) { const c = s.cle + ':' + i; if (c !== exo.solution(q)) l.push([c, exo.verifier(q, c)]); } });
      l.push([q.dehors ? 'AB:1' : (q.cote === 'AB' ? 'AC' : 'AB') + ':1', q.dehors ? 'dedans' : 'cote']);
      if (q.dehors) l.push([(q.cote === 'AB' ? 'AV' : 'AU') + ':1', 'cote']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, P = q.P;
      if (q.type === 'longueur') {
        const n = function (r) { return T.nom(q, r); };
        MEP.preuves4G2.figure(zone, { points: T.renommer(q, P), segments: (q.dehors ? ['BM', 'CN', 'BC', 'MN'] : ['AB', 'AC', 'BC', 'MN']).map(n), depasse: 20, titre: 'Points ' + n('M') + ' et ' + n('N') + ' sur les droites (' + n('AB') + ') et (' + n('AC') + ')' });
        return;
      }
      const segments = exo.segments(q), lettres = {};
      const dessin = function (svg) {
        segments.forEach(function (s) { T.graduer(svg, s.a, s.b, s.n); });
        if (q.dehors) {
          const A = P.A, c = MEP.direction(A, P.B), e = MEP.direction(A, P.C);
          let m = (c + e) / 2; if (Math.abs(c - e) > 180) m += 180;
          lettres.A = MEP.polaire(0, 0, 30, m + 90).map(Math.round); // dans l'angle vide, à côté du sommet
          const v = T.cote(A, P.B, 9); MEP.svg('path', { 'class': 'trait', d: 'M' + [A[0] - v[0], A[1] - v[1]].join(' ') + 'L' + [A[0] + v[0], A[1] + v[1]].join(' ') }, svg);
        }
        const pts = { A: P.A, B: P.B, C: P.C };
        const trait = function (a, b) { MEP.svg('path', { 'class': 'trait', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, svg); };
        if (q.dehors) { trait(P.B, P.U); trait(P.C, P.V); if (q.type === 'lire') trait(P.B, P.C); }
        G.dessiner(svg, { points: T.renommer(q, pts), polygones: q.dehors ? [] : [T.nom(q, 'ABC')], lettres: T.renommer(q, lettres), centre: q.dehors ? P.A : undefined });
      };
      if (q.type === 'placer') {
        const g = T.glisser(zone, { segments: segments, nom: q.n.M, dessin: dessin });
        return { lire: function () { return g.lire(); }, corriger: function () { g.corriger(exo.solution(q)); }, bloquer: g.bloquer };
      }
      const svg = G.feuille(zone, [0, 0, 600, 400], 'Figure graduée');
      dessin(svg);
      const s = q.dehors ? segments.slice(2) : segments, pts = s.map(function (x, k) { return T.arrondi(T.sur(x.a, x.b, q.dehors ? 1 : q.i[k ? 'AC' : 'AB'] / x.n)); });
      ['M', 'N'].forEach(function (r, k) {
        MEP.svg('circle', { cx: pts[k][0], cy: pts[k][1], r: 6, fill: '#1c2733' }, svg);
        G.ecrire(q.dehors ? T.sur(P.A, pts[k], 1 + 24 / G.distance(P.A, pts[k])) : [pts[k][0] + s[k].v[0], pts[k][1] + s[k].v[1]], q.n[r], svg, 'lettre');
      });
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html, f = MEP.fraction, G = MEP.g3;
      const un = function (P, n, titre) {
        const svg = G.feuille(zone, [0, 0, 420, 90], titre, 'schema'), l = Object.keys(P), lettres = {};
        T.graduer(svg, P[l[0]], P[l[2]], n);
        l.forEach(function (k) { lettres[k] = [0, -28]; });
        G.dessiner(svg, { points: P, segments: [l[0] + l[2]], lettres: lettres });
        l.forEach(function (k) { MEP.svg('circle', { cx: P[k][0], cy: P[k][1], r: 6, fill: '#1c2733' }, svg); });
      };
      zone.append(T.p('Regarde d’abord l’ordre des points sur la droite.'));
      un({ G: [35, 55], K: [135, 55], H: [385, 55] }, 7, 'K est entre G et H : [GK] compte 2 parts et [KH] en compte 5');
      zone.append(h('p', {}, ['K est entre G et H : GH = GK + KH et KH = GH − GK. [GK] compte 2 parts, [KH] en compte 5 et [GH] en compte 7. Donc ', f('GK', 'GH'), ' = ', f('2', '7'), ' et ', h('span', { style: 'white-space:nowrap' }, [f('GH', 'KH'), ' = ', f('7', '5'), '.'])]));
      un({ K: [35, 55], G: [135, 55], H: [385, 55] }, 7, 'G est entre K et H : [KG] compte 2 parts et [GH] en compte 5');
      zone.append(h('p', {}, ['G est entre K et H : KH = KG + GH. Donc ', f('GK', 'GH'), ' = ', f('2', '5'), ' et ', f('KH', 'GH'), ' = ', f('7', '5'), '.']),
        h('p', {}, ['Le rapport de l’énoncé peut être simplifié. Par exemple, sur un segment de 12 parts, ', f('3', '4'), ' = ', f('9', '12'), ' correspond à 9 parts.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
