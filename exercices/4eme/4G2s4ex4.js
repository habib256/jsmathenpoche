/*
 * 4G2s4ex4.js — « Constructions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PAS = 30; // un carreau
  const COTES = [['A', 'B'], ['B', 'C'], ['C', 'A']], AUTRES = [['D', 'E'], ['E', 'F'], ['F', 'D']];
  const exo = {
    id: '4G2s4ex4',
    titre: 'Constructions',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: {
      vide: function (q) { return !q ? 'Il faut compléter la figure !' : q.genre === 'trame' ? 'Il faut déplacer le point ' + q.n.D + ' !' : 'Il faut construire un point ' + exo.but(q) + ' !'; },
      absent: function (q) { return 'Il faut construire un point ' + exo.but(q) + ' !'; }
    },
    messages: {
      faux: 'Faux !', deforme: 'Faux ! Il suffit de déplacer les points pour s’en rendre compte !',
      taille: function (q) { return 'Faux ! On demande ' + exo.quoi(q) + ' ' + (q.genre === 'trame' ? 'de ' + exo.nom(q, 'ABC') : 'de ABC') + ' !'; }
    },
    but: function (q) { return q.numero === 1 ? 'N' : 'F'; },
    quoi: function (q) { return q.grand ? 'un agrandissement' : 'une réduction'; },
    nom: function (q, t) { return t.split('').map(function (r) { return q.n[r]; }).join(''); },
    preparer: function (alea) { return alea.entier(0, 1); },
    tirer: function (numero, alea, partie) {
      if (numero === 1) return { numero: 1, genre: 'construire', grand: false, A: [alea.entier(230, 430), alea.entier(50, 80)], B: [alea.entier(80, 150), alea.entier(320, 370)], C: [alea.entier(560, 650), alea.entier(300, 370)], m: alea.un([0.35, 0.4, 0.55, 0.6]) };
      if (numero > 3) { // DE = k × AB (agrandissement) ou k × AC (réduction)
        const grand = (numero + partie.serie) % 2 === 0, s = alea.signe(), q = { numero: numero, genre: 'construire', grand: grand };
        if (grand) { q.k = alea.un([1.3, 1.4, 1.5]); q.A = [alea.entier(75, 110), alea.entier(80, 110)]; q.B = [alea.entier(50, 75), alea.entier(235, 255)]; q.C = [alea.entier(200, 235), alea.entier(150, 205)]; q.D = [alea.entier(385, 440), alea.entier(65, 95)]; }
        else { q.k = alea.un([0.5, 0.6, 0.7]); q.A = [alea.entier(60, 90), alea.entier(330, 370)]; q.B = [alea.entier(100, 180), alea.entier(60, 100)]; q.C = [alea.entier(330, 370), alea.entier(290, 370)]; q.D = [alea.entier(440, 480), alea.entier(230, 280)]; }
        if (s < 0) ['A', 'B', 'C', 'D'].forEach(function (r) { q[r] = [q[r][0], 420 - q[r][1]]; });
        return q;
      }
      // Quadrillage de 24 carreaux sur 14 ; q.t : coordonnées en carreaux.
      const l = alea.parmi(6, 'ABCDEFGHIJK'.split('')), n = {}, t = {};
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach(function (r, i) { n[r] = l[i]; });
      const q = { numero: numero, genre: 'trame', n: n, t: t };
      if (numero === 2) { // ABC isocèle en A, [EF] correspond à [BC]
        let b, e, h;
        do { b = alea.entier(2, 5); e = alea.entier(1, 4); h = alea.entier(2, 10); } while (b === e || h * e % b || h * e / b < 2 || h * e / b > 10 || h < 0.6 * b || h > 2.6 * b || h === b && e === 1);
        q.grand = e > b;
        const x = alea.entier(1, 12 - 2 * b), y = alea.entier(h + 1, 13);
        t.B = [x, y]; t.C = [x + 2 * b, y]; t.A = [x + b, y - h];
        t.E = [alea.entier(14, 22 - 2 * e), 12]; t.F = [t.E[0] + 2 * e, 12]; t.S = [t.E[0] + e, 12 - h * e / b];
      } else { // ABC rectangle en A ; [EF] correspond à [AB]
        let b, c, k;
        do { b = alea.entier(2, 4); c = alea.entier(1, 3); k = alea.entier(2, 5); } while (b <= c || k * b > 14 || k * c > 11);
        q.grand = true;
        const x = alea.entier(1, 2), y = alea.entier(c + 1, 6), d = alea.entier(0, 1);
        t.A = [x + (d ? b : 0), y]; t.B = [x + (d ? 0 : b), y]; t.C = [t.A[0], y - c];
        t.E = [alea.entier(8, 22 - k * b), 12]; t.F = [t.E[0] + k * b, 12]; t.S = [t.E[0], 12 - k * c];
        if (alea.entier(0, 1)) { const z = t.E; t.E = t.F; t.F = z; t.S = [t.E[0], 12 - k * c]; }
      }
      do t.D = [alea.entier(14, 22), alea.entier(3, 10)]; while (exo.juger(q, t.D) !== 'faux' || t.D[0] === t.S[0] && t.D[1] === t.S[1]);
      return q;
    },
    // Triangles à sommets sur le quadrillage : comparaison exacte des carrés des côtés.
    juger: function (q, D) {
      const t = q.t, carres = function (l) { return l.map(function (p, i) { const s = l[(i + 1) % 3]; return (p[0] - s[0]) * (p[0] - s[0]) + (p[1] - s[1]) * (p[1] - s[1]); }).sort(function (a, b) { return a - b; }); };
      const a = carres([t.A, t.B, t.C]), d = carres([D, t.E, t.F]);
      if (D[1] === t.E[1] || a[0] * d[1] !== a[1] * d[0] || a[0] * d[2] !== a[2] * d[0]) return 'faux';
      return (q.grand ? d[0] > a[0] : d[0] < a[0]) ? 'juste' : 'taille';
    },
    depart: function (q) {
      const o = { A: ['point', q.A[0], q.A[1]], B: ['point', q.B[0], q.B[1]], C: ['point', q.C[0], q.C[1]], t: ['polygone', 'A', 'B', 'C'] };
      if (q.numero === 1) { o.M = ['sur', 'BC', q.m]; return { objets: o, titre: 'Triangle ABC et point M de [BC]' }; }
      o.D = ['point', q.D[0], q.D[1]];
      o.E = ['calcul', function (g) { const a = g.point('A'), b = g.point(q.grand ? 'B' : 'C'), d = g.point('D'); return [d[0] + q.k * (b[0] - a[0]), d[1] + q.k * (b[1] - a[1])]; }];
      o.u = ['segment', 'D', 'E'];
      return { objets: o, mobiles: ['A', 'B', 'C', 'D'], garder: ['E'], titre: 'Triangle ABC et segment [DE]' };
    },
    // Même forme : côtés rangés proportionnels, dans n'importe quel ordre des sommets.
    condition: function (q) {
      return function (g) {
        if (!g.existe(exo.but(q))) return 'absent';
        const tri = function (l) { return l.map(function (c) { return g.distance(c[0], c[1]); }).sort(function (a, b) { return a - b; }); };
        const a = tri(COTES), d = tri(q.numero === 1 ? [['C', 'M'], ['M', 'N'], ['N', 'C']] : AUTRES), k = d.map(function (x, i) { return x / a[i]; });
        if (d[0] < 0.01 || Math.max.apply(null, k) / Math.min.apply(null, k) > 1.008) return false;
        return (q.grand ? k[2] > 0.999 : k[2] < 1.001) ? true : 'taille';
      };
    },
    fig: function (q) {
      const o = {}, n = q.n, t = q.t;
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach(function (r) { o[n[r]] = ['point', t[r][0] * PAS, t[r][1] * PAS]; });
      o.t1 = ['polygone', n.A, n.B, n.C]; o.t2 = ['polygone', n.D, n.E, n.F, { style: '2' }];
      return { objets: o, mobiles: [n.D], pas: PAS, titre: 'Triangles ' + exo.nom(q, 'ABC') + ' et ' + exo.nom(q, 'DEF') + ' sur un quadrillage', conseil: 'Le point ' + n.D + ' se place sur les nœuds du quadrillage.',
        dessin: function (g, groupe) {
          let d = '';
          for (let x = 0; x <= 720; x += PAS) d += 'M' + x + ' 0V420';
          for (let y = 0; y <= 420; y += PAS) d += 'M0 ' + y + 'H720';
          MEP.svg('path', { d: d, fill: 'none', stroke: '#9fb0c2', 'stroke-width': 1 }, groupe);
        } };
    },
    verifier: function (q, r) {
      if (q.genre !== 'trame') return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q));
      if (!r.figure) return 'vide';
      const p = MEP.figureDe(exo.fig(q), r.figure).point(q.n.D);
      return exo.juger(q, p.map(function (v) { return Math.round(v / PAS); }));
    },
    solution: function (q) {
      if (q.numero === 1) return { figure: MEP.ecrireConstruction({ d1: ['parallele', 'AB', 'M'], N: ['intersection', 'd1', 'AC'] }) };
      if (q.genre !== 'trame') return { figure: MEP.ecrireConstruction({ d1: ['parallele', q.grand ? 'AC' : 'AB', 'D'], d2: ['parallele', 'BC', 'E'], F: ['intersection', 'd1', 'd2'] }) };
      const p = {};
      p[q.n.D] = [q.t.S[0] * PAS, q.t.S[1] * PAS];
      return { figure: MEP.ecrireFigure(exo.fig(q), p) };
    },
    explication: function (q) {
      if (q.numero === 1) return 'On trace la parallèle à (AB) passant par M : elle coupe (AC) en N. D’après la propriété de Thalès dans le triangle ABC, les côtés de CMN sont proportionnels à ceux de ABC, et CMN reste plus petit que ABC quand M se déplace sur [BC].';
      if (q.genre !== 'trame') return 'On trace la parallèle à (' + (q.grand ? 'AC' : 'AB') + ') passant par D et la parallèle à (BC) passant par E : elles se coupent en F. Les triangles ABC et DEF ont alors les mêmes angles, et DEF est ' + exo.quoi(q) + ' de ABC, car DE est ' + (q.grand ? 'plus grand que AB.' : 'plus petit que AC.');
      const t = q.t, n = function (r) { return exo.nom(q, r); }, l = function (a, b) { return Math.abs(t[a][0] - t[b][0]) + Math.abs(t[a][1] - t[b][1]); };
      if (q.numero === 2) return '[' + n('BC') + '] mesure ' + l('B', 'C') + ' carreaux et la hauteur issue de ' + n('A') + ' mesure ' + (t.B[1] - t.A[1]) + ' carreaux. [' + n('EF') + '] mesure ' + l('E', 'F') + ' carreaux : la hauteur issue de ' + n('D') + ' doit mesurer ' + (t.B[1] - t.A[1]) + ' × ' + l('E', 'F') + ' ÷ ' + l('B', 'C') + ' = ' + (12 - t.S[1]) + ' carreaux. D’autres positions peuvent convenir.';
      return 'Les côtés de l’angle droit de ' + n('ABC') + ' mesurent ' + l('A', 'B') + ' et ' + l('A', 'C') + ' carreaux. [' + n('EF') + '] mesure ' + l('E', 'F') + ' carreaux, soit ' + l('E', 'F') / l('A', 'B') + ' × ' + l('A', 'B') + ' : l’autre côté de l’angle droit mesure ' + l('E', 'F') / l('A', 'B') + ' × ' + l('A', 'C') + ' = ' + (12 - t.S[1]) + ' carreaux. D’autres positions conviennent aussi.';
    },
    consigne: function (q) {
      const T = MEP.t4, bouge = T.p('La figure est dynamique : ta construction doit rester juste quand on déplace les points.');
      if (q.numero === 1) return [T.p('M est un point du segment [BC]. Construis et nomme un point N pour que le triangle CMN soit une réduction du triangle ABC.'), bouge];
      if (q.genre !== 'trame') return [T.p('Les droites (' + (q.grand ? 'AB' : 'AC') + ') et (DE) sont parallèles. Construis et nomme un point F pour que le triangle DEF soit ' + exo.quoi(q) + ' du triangle ABC.'), bouge];
      return T.p('Déplace le point ' + q.n.D + ' pour que le triangle ' + exo.nom(q, 'DEF') + ' soit ' + exo.quoi(q) + ' du triangle ' + exo.nom(q, 'ABC') + '.');
    },
    saisie: function (q) {
      if (q.genre === 'trame') return Object.assign({ type: 'figure-dynamique' }, exo.fig(q));
      return { type: 'figure-dynamique:outils', outils: ['point', 'segment', 'droite', 'parallele', 'perpendiculaire', 'intersection', 'nommer'], noms: [exo.but(q)], depart: exo.depart(q) };
    },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    aide: function (zone) {
      const T = MEP.t4;
      MEP.preuves4G2.figure(zone, { points: { R: [150, 0], S: [0, 150], T: [330, 165], U: [90, 60], V: [222, 66] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, classe: 'schema', titre: 'Triangle RST coupé par la droite (UV)' });
      zone.append(T.p('(UV) est parallèle à (ST) : RUV est une réduction de RST, et RST est un agrandissement de RUV. Les longueurs sont proportionnelles et les angles sont les mêmes.'),
        T.p('Sur un quadrillage, compte les carreaux des côtés qui se correspondent, puis cherche par quel nombre on multiplie les longueurs.'),
        T.p('Un point placé à l’œil ne reste pas à la bonne place quand la figure bouge. Une intersection de droites, elle, suit la figure : pense à tracer des parallèles, puis déplace les points pour contrôler.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
