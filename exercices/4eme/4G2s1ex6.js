/*
 * 4G2s1ex6.js — « Droites parallèles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETES = {
    droites: ['Si deux droites sont perpendiculaires à une même droite, alors ces deux droites sont parallèles.',
      'Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.',
      'Si deux droites sont parallèles et si une troisième droite est parallèle à l’une, alors elle est parallèle à l’autre.'],
    quadrilatere: ['Si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme, et ses côtés opposés sont donc parallèles.',
      'Si un quadrilatère non croisé a deux côtés opposés parallèles et de même longueur, alors c’est un parallélogramme, et ses côtés opposés sont donc parallèles.',
      'Si un quadrilatère non croisé a ses côtés opposés de même longueur, alors c’est un parallélogramme, et ses côtés opposés sont donc parallèles.'],
    angles: ['Si deux droites coupées par une sécante forment deux angles alternes-internes de même mesure, alors ces droites sont parallèles.',
      'Si deux droites coupées par une sécante forment deux angles correspondants de même mesure, alors ces droites sont parallèles.']
  };
  const exo = {
    id: '4G2s1ex6',
    titre: 'Droites parallèles',
    essais: 2,
    large: true,
    modules: ['demonstration', 'etiquettes', 'figures', 'nombres', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: { vide: 'Il faut placer les deux étiquettes !', incomplet: 'Il faut placer les deux étiquettes !', deduit: 'Ce raisonnement serait possible, mais cette égalité n’est pas donnée par l’énoncé ! Pars des mesures données.' },
    messages: {
      donnee: 'Faux ! La propriété convient, mais pas les données !',
      propriete: 'Faux ! Les données conviennent, mais pas la propriété !',
      faux: 'Faux ! Les deux étiquettes sont à revoir !'
    },
    // Cinq types d'abord, puis leurs jumeaux, sans deux fois de suite la même famille ; le huitième reprend l'un des cas du parallélogramme.
    preparer: function (alea) {
      const a = alea.melange([1, 3, 5, 7, 9]);
      let b = alea.melange([2, 4, 6, 8, 10]);
      while (b[0] - a[4] === 1) b = alea.melange(b);
      return a.concat(b).map(function (t) { return t === 8 ? alea.entier(5, 7) : t; });
    },
    tirer: function (numero, alea, partie) {
      const G = MEP.g3, t = partie.serie[numero - 1], q = { type: t, od: alea.melange([0, 1, 2, 3, 4]), op: alea.melange(t >= 9 ? [0, 1] : [0, 1, 2]) };
      if (t <= 4) {
        q.d = alea.melange(['(d)', '(D)', '(Δ)']);
        q.pente = alea.signe() * alea.entier(4, 13);
        q.haut = alea.melange([0, 1, 2]); // ordre des trois parallèles, de haut en bas
        q.ecarts = [alea.entier(60, 85), alea.entier(60, 85)];
        q.decale = alea.entier(-40, 40);
      } else if (t <= 7) {
        const l = alea.parmi(4, 'ABCDEFGH'.split(''));
        q.n = { A: l[0], B: l[1], C: l[2], D: l[3] };
        q.hyp = alea.entier(0, 1);
        let P;
        do {
          P = { A: [alea.entier(0, 90), alea.entier(0, 60)], C: [alea.entier(0, 90), alea.entier(180, 230)] };
          P.B = [P.A[0] + alea.entier(210, 300), P.A[1] + alea.signe() * alea.entier(12, 45)];
          P.D = [P.C[0] + P.B[0] - P.A[0], P.C[1] + P.B[1] - P.A[1]];
        } while (Math.abs(P.A[0] - P.C[0]) < 12 || Math.abs(G.cosinus(P.B, P.A, P.C)) < 0.2 || Math.abs(G.distance(P.A, P.B) - G.distance(P.A, P.C)) < 25);
        q.P = P;
      } else {
        q.d = alea.melange(['(d)', '(D)', '(Δ)']);
        q.l = alea.melange(['a', 'b', 'c', 'e', 'f']);
        q.pente = alea.signe() * alea.entier(4, 13);
        q.angle = alea.un([[48, 76], [104, 132]]);
        q.angle = alea.entier(q.angle[0], q.angle[1]);
      }
      return q;
    },
    n: function (q, t) { return t.replace(/[ABCD]/g, function (r) { return q.n[r]; }); },
    famille: function (q) { return q.type <= 4 ? 'droites' : q.type <= 7 ? 'quadrilatere' : 'angles'; },
    donnees: function (q) {
      if (q.type <= 4) {
        const a = q.d[0], b = q.d[1], c = q.d[2], para = ' est parallèle à ', perp = ' est perpendiculaire à ';
        return [a + perp + c + '\n' + b + perp + c, a + para + c + '\n' + b + para + c, a + para + c + '\n' + b + perp + c, c + para + a + '\n' + c + perp + b, a + perp + c + '\n' + b + para + c];
      }
      if (q.type <= 7) return ['BA = DC\nDB = CA', 'O est le milieu de [DA] et de [CB]', '(BA) est parallèle à (DC)\nBA = DC', '(CA) est parallèle à (DB)\nCA = DB', '(AB) est parallèle à (CD)\n(AC) est parallèle à (BD)'].map(function (t) { return t.replace(/\b[ABCD]{2}\b/g, function (m) { return exo.n(q, m); }); });
      const l = q.l.map(function (x) { return '^' + x + '^'; });
      return [l[3] + ' = ' + l[2], l[0] + ' = ' + l[3], l[3] + ' + ' + l[4] + ' = 180°', l[0] + ' = ' + l[2], l[1] + ' = ' + l[4]];
    },
    bonne: function (q) { return { 1: [0, 0], 2: [0, 0], 3: [1, 2], 4: [1, 2], 5: [0, 2], 6: [1, 0], 7: [2 + (q.hyp || 0), 1], 9: [0, 0], 10: [1, 1] }[q.type]; },
    but: function (q) {
      if (q.type <= 4 || q.type >= 9) return 'les droites ' + q.d[0] + ' et ' + q.d[1] + ' sont parallèles';
      return exo.n(q, q.type === 7 && !q.hyp ? 'les droites (AC) et (BD) sont parallèles' : 'les droites (AB) et (CD) sont parallèles');
    },
    enonce: function (q) {
      const t = q.type, n = function (x) { return exo.n(q, x); };
      if (t <= 4) return 'Les droites ' + q.d[0] + ', ' + q.d[1] + ' et ' + q.d[2] + ' sont telles que ' + q.d[0] + ' et ' + q.d[2] + ' sont ' + (t <= 2 ? 'perpendiculaires' : 'parallèles') + ', et ' + q.d[1] + ' et ' + q.d[2] + ' sont ' + (t <= 2 ? 'perpendiculaires.' : 'parallèles.');
      if (t === 5) return n('ABDC') + ' est un quadrilatère non croisé tel que ' + n('AB') + ' = ' + n('CD') + ' et ' + n('BD') + ' = ' + n('AC') + '.';
      if (t === 6) return 'Les diagonales du quadrilatère ' + n('ABDC') + ' se coupent en O. De plus, O est le milieu de ' + n('[AD]') + ' et de ' + n('[BC]') + '.';
      if (t === 7) return n('ABDC') + ' est un quadrilatère non croisé. Les droites ' + n(q.hyp ? '(AC)' : '(AB)') + ' et ' + n(q.hyp ? '(BD)' : '(CD)') + ' sont parallèles et ' + n(q.hyp ? 'AC = BD' : 'AB = CD') + '.';
      return 'La droite ' + q.d[2] + ' coupe les droites ' + q.d[0] + ' et ' + q.d[1] + '. On sait que : ^' + q.l[3] + '^ = ' + q.angle + '° ; ^' + q.l[t === 9 ? 2 : 0] + '^ = ' + q.angle + '° ; ^' + q.l[4] + '^ = ' + (180 - q.angle) + '°.';
    },
    verifier: function (q, r) {
      const b = exo.bonne(q), d = r.d === 'd' + b[0], p = r.p === 'p' + b[1];
      if (!r.d || !r.p) return r.d || r.p ? 'incomplet' : 'vide';
      if (d && p) return 'juste';
      if (q.type === 9 && r.d === 'd1' && r.p === 'p1' || q.type === 10 && r.d === 'd0' && r.p === 'p0') return 'deduit';
      return d ? 'propriete' : p ? 'donnee' : 'faux';
    },
    fautes: function (q, r) { const s = exo.solution(q); return ['d', 'p'].filter(function (n) { return r[n] !== s[n]; }); },
    solution: function (q) { const b = exo.bonne(q); return { d: 'd' + b[0], p: 'p' + b[1] }; },
    exemples: function (q) {
      const b = exo.bonne(q), x = 'd' + (b[0] + 2) % 5, y = 'p' + (b[1] + 1) % q.op.length, l = [[{ d: x, p: 'p' + b[1] }, 'donnee'], [{ d: 'd' + b[0], p: y }, 'propriete'], [{ d: x, p: y }, 'faux'], [{ d: '', p: y }, 'incomplet']];
      if (q.type >= 9) l.push([{ d: 'd' + (1 - b[0]), p: 'p' + (1 - b[1]) }, 'deduit']);
      return l;
    },
    explication: function (q) {
      return 'On part de ce que l’énoncé donne ; la propriété choisie commence par les mêmes mots, après « si ». ' +
        [, 'Ici, deux droites sont perpendiculaires à la même droite.', 'Ici, deux droites sont perpendiculaires à la même droite.', 'Ici, deux droites sont parallèles à la même droite.', 'Ici, deux droites sont parallèles à la même droite.', 'Ici, les côtés opposés ont la même longueur.', 'Ici, les diagonales ont le même milieu.', 'Ici, deux côtés opposés sont parallèles et de même longueur.', '', 'Ici, les deux angles égaux sont alternes-internes : entre les deux droites, de part et d’autre de la sécante.', 'Ici, les deux angles égaux sont correspondants : du même côté de la sécante, l’un entre les deux droites et l’autre à l’extérieur.'][q.type];
    },
    consigne: function (q, champ) {
      const T = MEP.preuves4G2;
      return [T.ecrire(exo.enonce(q)), T.p('Complète l’organigramme pour démontrer que ' + exo.but(q) + '.'), MEP.organigramme({
        boites: { a: { rang: 1, colonne: 1, genre: 'donnee', titre: 'On sait que', contenu: '{d}' }, b: { rang: 1, colonne: 2, genre: 'propriete', titre: 'Propriété', contenu: '{p}' }, c: { rang: 2, colonne: 1, largeur: 2, genre: 'conclusion', titre: 'Donc', contenu: exo.but(q).replace('les', 'Les') + '.' } },
        liens: [['a', 'c'], ['b', 'c']]
      }, champ)];
    },
    saisie: function (q) {
      const D = MEP.preuves4G2, d = {}, p = {};
      exo.donnees(q).forEach(function (t, i) { d['d' + i] = t; });
      PROPRIETES[exo.famille(q)].forEach(function (t, i) { p['p' + i] = t; });
      return [D.reserve(d, q.od.map(function (i) { return 'd' + i; }), { d: { etiquette: 'Ce que l’on sait' } }), D.reserve(p, q.op.map(function (i) { return 'p' + i; }), { p: { etiquette: 'La propriété' } })];
    },
    figure: function (q, zone) {
      const D = MEP.preuves4G2, G = MEP.g3, t = q.type, pol = MEP.polaire;
      if (t >= 5 && t <= 7) {
        const P = {}, n = function (l) { return l.map(function (s) { return exo.n(q, s); }); }, m = {};
        Object.keys(q.P).forEach(function (r) { P[q.n[r]] = q.P[r]; });
        if (t === 5 || t === 7 && !q.hyp) { m[exo.n(q, 'AB')] = 1; m[exo.n(q, 'CD')] = 1; }
        if (t === 5 || t === 7 && q.hyp) { m[exo.n(q, 'AC')] = 2; m[exo.n(q, 'BD')] = 2; }
        if (t === 6) { P.O = G.milieu(q.P.A, q.P.D).map(Math.round); m[exo.n(q, 'A') + 'O'] = 1; m['O' + exo.n(q, 'D')] = 1; m[exo.n(q, 'B') + 'O'] = 2; m['O' + exo.n(q, 'C')] = 2; }
        D.figure(zone, { points: P, segments: n(['AB', 'BD', 'DC', 'CA']).concat(t === 6 ? n(['AD', 'BC']) : []), marques: m, titre: 'Quadrilatère ' + exo.n(q, 'ABDC') });
        return;
      }
      const svg = G.feuille(zone, t >= 9 ? [-215, -182, 430, 340] : [-215, -155, 430, 310], 'Les droites ' + q.d.join(', ')), a = q.pente;
      const droite = function (x, y, cap, long) { const u = pol(x, y, long, cap), v = pol(x, y, -long, cap); MEP.svg('path', { 'class': 'trait', d: 'M' + u.map(Math.round).join(' ') + 'L' + v.map(Math.round).join(' ') }, svg); };
      const nommer = function (x, y, cap, long, texte, ecart) { G.ecrire(pol(pol(x, y, long, cap)[0], pol(x, y, long, cap)[1], ecart, cap - 90), texte, svg, 'lettre'); };
      if (t >= 3 && t <= 4) {
        const y = [-q.ecarts[0], 0, q.ecarts[1]];
        q.haut.forEach(function (d, i) { droite(0, y[i], a, 185); nommer(0, y[i], a, 160, q.d[d], 17); });
        return;
      }
      const y0 = -60, y1 = 62;
      if (t <= 2) {
        const c = q.decale, k = Math.tan(a * Math.PI / 180), g = [y0, y1].map(function (y) { return pol(0, y, c, a); });
        // La droite q.d[2] est perpendiculaire aux deux autres : elle passe par un point de chacune.
        const pied = g[0], cap = a + 90, h = [0, 1].map(function (i) { const u = pol(0, 0, 1, cap), y = [y0, y1][i], s = (y + k * pied[0] - pied[1]) / (u[1] - k * u[0]); return pol(pied[0], pied[1], s, cap); });
        [y0, y1].forEach(function (y, i) { droite(0, y, a, 185); nommer(0, y, a, 160, q.d[i], 17); });
        const m = G.milieu(h[0], h[1]);
        droite(m[0], m[1], cap, 145);
        nommer(m[0], m[1], cap, -128, q.d[2], -24);
        h.forEach(function (p) { const u = pol(p[0], p[1], 13, a), v = pol(u[0], u[1], 13, cap), w = pol(p[0], p[1], 13, cap); MEP.svg('path', { 'class': 'trait codage', fill: 'none', d: 'M' + [u, v, w].map(function (z) { return z[0].toFixed(1) + ' ' + z[1].toFixed(1); }).join('L') }, svg); });
        return;
      }
      const cap = a - q.angle, u = pol(0, 0, 1, cap), k = Math.tan(a * Math.PI / 180), s0 = y0 / (u[1] - k * u[0]), s1 = y1 / (u[1] - k * u[0]), H = [pol(0, 0, s0, cap), pol(0, 0, s1, cap)];
      [y0, y1].forEach(function (y, i) { droite(0, y, a, 190); nommer(0, y, a, -168, q.d[i], 17); });
      droite(0, 0, cap, 145);
      nommer(0, 0, cap, 164, q.d[2], 0);
      // G : intersection du haut, H : celle du bas. Les angles sont mesurés à partir de la direction a.
      const arc = function (p, de, vers, nom, r) {
        const b = pol(p[0], p[1], r, de), c = pol(p[0], p[1], r, vers);
        MEP.svg('path', { 'class': 'arc', fill: 'none', d: 'M' + b.map(function (v) { return v.toFixed(1); }).join(' ') + 'A' + r + ' ' + r + ' 0 0 0 ' + c.map(function (v) { return v.toFixed(1); }).join(' ') }, svg);
        const m = pol(p[0], p[1], r + 15, (de + vers) / 2);
        G.ecrire(m, nom, svg);
        MEP.svg('path', { 'class': 'arc', fill: 'none', 'stroke-width': 1.5, d: 'M' + (m[0] - 7) + ' ' + (m[1] - 8) + 'l7 -5l7 5' }, svg);
      };
      const g = H[0], b = H[1], o = q.angle;
      arc(g, a, a - o, q.l[0], 20);
      arc(g, a - o, a - 180, q.l[1], 26);
      arc(g, a + 180, a + 180 - o, q.l[2], 20);
      arc(b, a, a - o, q.l[3], 20);
      arc(b, a + 180 - o, a, q.l[4], 26);
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Dans une propriété, ce qui suit « si » est ce que l’on doit savoir ; ce qui suit « alors » est ce que l’on obtient.'),
        h('p', {}, 'Cherche d’abord dans l’énoncé ce que l’on sait : des droites perpendiculaires ou parallèles, des longueurs égales, un milieu, des angles égaux. Choisis l’étiquette qui dit exactement cela, puis la propriété dont le début (« si… ») dit la même chose.'),
        h('p', {}, 'Exemple pour une autre conclusion : on sait que (r) est parallèle à (s) et que (t) est perpendiculaire à (r). Propriété : « Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre. » Donc (t) est perpendiculaire à (s).'),
        h('p', {}, 'Vocabulaire. Angles alternes-internes : entre les deux droites, de part et d’autre de la sécante. Angles correspondants : du même côté de la sécante, un seul des deux est entre les deux droites.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
