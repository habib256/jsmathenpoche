/*
 * 4G2s5ex6.js — « Parallélogramme des milieux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // #AB# : rôles remplacés par les lettres de la figure. ABCD : quadrilatère ; E, F, G, H : milieux de [AB], [BC], [CD], [DA].
  const M = function () { return MEP.demontrer4G2; };
  const COTES = { E: 'AB', F: 'BC', G: 'CD', H: 'DA' };
  const MILIEUX = ['milieux-parallele', 'milieux-longueur', 'milieux-reciproque'];
  const triangle = function (sommets, X, sx, Y, sy) { // [XY] joint deux milieux du triangle : (XY) // (AC) et AC = 2 × XY
    return { ordre: MILIEUX, paires: [['d1', 'd2']], blocs: [['Dans le triangle #' + sommets + '#, on sait que', '#' + X + '# est le {m1} de [#' + sx + '#] et #' + Y + '# est le {m2} de [#' + sy + '#].'], ['Première propriété', '{p1}'], ['Donc', '{d1} et {d2} sont parallèles.'], ['Deuxième propriété', '{p2}'], ['Donc', '#AC# = {n} × #' + X + Y + '#']],
      places: { m1: { genre: 'mot', juste: ['milieu'] }, m2: { genre: 'mot', juste: ['milieu'] }, p1: { genre: 'propriete', juste: ['milieux-parallele'] }, d1: { genre: 'droite', juste: [X + Y] }, d2: { genre: 'droite', juste: ['AC'] }, p2: { genre: 'propriete', juste: ['milieux-longueur'] }, n: { genre: 'nombre', juste: ['2'] } },
      explication: '[#' + X + Y + '#] joint les milieux de deux côtés du triangle #' + sommets + '# : (#' + X + Y + '#) est parallèle au troisième côté [#AC#] et #' + X + Y + '# est la moitié de #AC#.' };
  };
  const ETAPES = {
    2: triangle('ABC', 'E', 'AB', 'F', 'BC'),
    3: triangle('DAC', 'G', 'CD', 'H', 'DA'),
    4: { paires: [['d1', 'd2'], ['l1', 'l2']], avant: ['On a prouvé que (#EF#) et (#GH#) sont parallèles à (#AC#), et que #AC# = 2 × #EF# = 2 × #GH#.'], blocs: [['On en déduit que', '{d1} et {d2} sont parallèles'], ['et que', '{l1} = {l2}']],
      places: { d1: { genre: 'droite', juste: ['EF'] }, d2: { genre: 'droite', juste: ['GH'] }, l1: { genre: 'longueur', juste: ['EF'] }, l2: { genre: 'longueur', juste: ['GH'] } },
      explication: 'Deux droites parallèles à une même droite, ici (#AC#), sont parallèles entre elles. De plus, #EF# et #GH# sont toutes les deux égales à la moitié de #AC#.' },
    5: { paires: [], avant: ['On a prouvé que (#EF#) et (#GH#) sont parallèles et que #EF# = #GH#.'], blocs: [['On sait que', '(#EF#) et (#GH#) sont parallèles et #EF# = #GH#.'], ['Propriété', '{p}'], ['Donc', 'le quadrilatère #EFGH# est un {m}.']],
      places: { p: { genre: 'propriete', juste: ['est-para-deux-cotes'] }, m: { genre: 'mot', juste: ['parallélogramme'] } },
      explication: 'Le quadrilatère #EFGH# a deux côtés opposés parallèles et de même longueur : c’est un parallélogramme. C’est vrai pour tous les quadrilatères #ABCD#.' }
  };
  const exo = {
    id: '4G2s5ex6',
    titre: 'Parallélogramme des milieux',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s2demontrer'],
    remarques: {
      vide: function (q) { return q && q.numero === 1 ? 'Il faut déplacer les quatre points !' : 'Il faut compléter la démonstration !'; }, incomplet: 'Il faut compléter toutes les réponses !', accent: 'Il manque un accent !',
      droite: 'Une droite se note avec deux points entre parenthèses !', longueur: 'Une longueur se note avec deux lettres, sans parenthèses ni crochets !', double: 'Tu as écrit deux fois le même point !'
    },
    messages: {
      milieux: function (q, r) { const n = 4 - exo.nombreBien(q, r); return n === 1 ? 'Faux ! Un seul point est mal placé !' : 'Faux ! ' + n + ' points sont mal placés !'; }, faux: 'Faux !', propriete: 'Faux ! Ce n’est pas la bonne propriété !',
      plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); }
    },
    // Quadrilatère convexe sur la feuille de 720 × 420 ; la même figure sert aux cinq questions.
    preparer: function (alea) {
      const l = alea.parmi(8, 'ABCDEFGHIJKL'.split('')), n = {}, t = {};
      'ABCDEFGH'.split('').forEach(function (r, i) { n[r] = l[i]; });
      ['E', 'F', 'G', 'H'].forEach(function (r) { t[r] = alea.un([0.18, 0.22, 0.27, 0.73, 0.78, 0.82]); });
      const P = { A: [alea.entier(90, 170), alea.entier(45, 100)], B: [alea.entier(470, 640), alea.entier(45, 90)], C: [alea.entier(560, 660), alea.entier(310, 375)], D: [alea.entier(60, 220), alea.entier(320, 375)] };
      return { n: n, P: P, t: t, melange: alea.melange(MILIEUX), para: alea.melange(['est-para-cotes-paralleles', 'est-para-deux-cotes', 'est-para-cotes-egaux', 'est-para-diagonales', 'est-para-angles']) };
    },
    tirer: function (numero, alea, partie) { const s = partie.serie; return { numero: numero, n: s.n, P: s.P, t: s.t, faux: 'BE', ordre: numero < 4 ? s.melange : s.para }; },
    fig: function (q) {
      const o = {}, n = q.n;
      ['A', 'B', 'C', 'D'].forEach(function (r) { o[n[r]] = ['point', q.P[r][0], q.P[r][1]]; });
      Object.keys(COTES).forEach(function (r) { const c = COTES[r], a = n[c[0]], b = n[c[1]]; o['s' + r] = ['segment', a, b]; o[n[r]] = ['sur', 's' + r, q.t[r]]; });
      o.interieur = ['polygone', n.E, n.F, n.G, n.H, { style: '2' }];
      return { objets: o, mobiles: ['E', 'F', 'G', 'H'].map(function (r) { return n[r]; }), titre: 'Quadrilatère ' + M().nom(q, 'ABCD'),
        mesures: [].concat.apply([], Object.keys(COTES).map(function (r) { return COTES[r].split('').map(function (s) { const nom = r === 'E' || r === 'F' || r === 'G' || r === 'H' ? (s === COTES[r][0] ? n[s] + n[r] : n[r] + n[s]) : ''; return { nom: nom, valeur: function (g) { return g.distance(nom[0], nom[1]); }, unite: 'cm' }; }); })) };
    },
    places: function (q) { return ETAPES[q.numero].places; },
    // Les deux noms d'une même relation peuvent s'écrire dans un ordre ou dans l'autre.
    ranger: function (q, r) {
      const E = ETAPES[q.numero], t = Object.assign({}, r), echange = {};
      E.paires.forEach(function (p) {
        const s = Object.assign({}, t);
        s[p[0]] = t[p[1]]; s[p[1]] = t[p[0]];
        if (r[p[0]] && r[p[1]] && M().fautes(q, E.places, s).length < M().fautes(q, E.places, t).length) { t[p[0]] = s[p[0]]; t[p[1]] = s[p[1]]; echange[p[0]] = p[1]; echange[p[1]] = p[0]; }
      });
      return { r: t, echange: echange };
    },
    malPlaces: function (q, r) { const g = MEP.figureDe(exo.fig(q), r.figure); return ['E', 'F', 'G', 'H'].filter(function (x) { return !g.estMilieu(q.n[x], q.n[COTES[x][0]], q.n[COTES[x][1]], 5); }); },
    nombreBien: function (q, r) { return 4 - exo.malPlaces(q, r).length; },
    bien: function (q, r) { return exo.nombreBien(q, r) === 4; },
    verifier: function (q, r) {
      if (q.numero > 1) return M().verifier(q, exo.places(q), exo.ranger(q, r).r);
      if (!r.figure) return 'vide';
      if (!r.m) return 'incomplet';
      const mot = MEP.comparerMot(r.m, ['parallélogramme']), bien = exo.bien(q, r);
      return !bien ? (mot === 'faux' ? 'plusieurs' : 'milieux') : mot;
    },
    fautes: function (q, r) {
      if (q.numero === 1) return exo.malPlaces(q, r).map(function (x) { return 'figure:' + q.n[x]; }).concat(MEP.comparerMot(r.m, ['parallélogramme']) === 'faux' ? ['m'] : []);
      const t = exo.ranger(q, r);
      return M().fautes(q, exo.places(q), t.r).map(function (n) { return t.echange[n] || n; });
    },
    solution: function (q) {
      if (q.numero > 1) return M().solution(q, exo.places(q));
      const p = {};
      ['E', 'F', 'G', 'H'].forEach(function (r) { p[q.n[r]] = 0.5; });
      return { figure: MEP.ecrireFigure(exo.fig(q), p), m: 'parallélogramme' };
    },
    exemples: function (q) {
      const s = exo.solution(q);
      if (q.numero === 1) {
        const f = function (t) { const p = {}; ['E', 'F', 'G', 'H'].forEach(function (r, i) { p[q.n[r]] = i ? 0.5 : t; }); return MEP.ecrireFigure(exo.fig(q), p); };
        return [[{ figure: f(0.505), m: 'parallélogramme' }, 'juste'], [{ figure: f(0.4), m: s.m }, 'milieux'], [{ figure: s.figure, m: 'rectangle' }, 'faux'], [{ figure: f(0.7), m: 'losange' }, 'plusieurs'], [{ figure: s.figure, m: 'parallelogramme' }, 'accent'], [{ figure: s.figure, m: '' }, 'incomplet']];
      }
      const l = M().exemples(q, exo.places(q));
      ETAPES[q.numero].paires.forEach(function (p) { const t = Object.assign({}, s); t[p[0]] = s[p[1]]; t[p[1]] = s[p[0]]; l.push([t, 'juste']); });
      if (q.numero === 5) l.push([{ p: s.p, m: 'Parallélogramme' }, 'juste']);
      return l;
    },
    explication: function (q) {
      if (q.numero > 1) return M().dire(q, ETAPES[q.numero].explication);
      return M().dire(q, 'Chaque milieu partage son segment en deux longueurs égales. Le quadrilatère #EFGH# semble être un parallélogramme : c’est une conjecture, que l’on démontre dans les questions suivantes.');
    },
    consigne: function (q, champ) {
      const h = MEP.html, dire = function (t) { return M().dire(q, t); }, p = function (t) { return h('p', {}, dire(t)); };
      if (q.numero === 1) return [p('#ABCD# est un quadrilatère. Déplace les points #E#, #F#, #G# et #H# pour que #E# soit le milieu de [#AB#], #F# celui de [#BC#], #G# celui de [#CD#] et #H# celui de [#DA#].'), h('p', {}, [dire('Le quadrilatère #EFGH# semble alors être un '), M().serrer(champ('m'), '.')])];
      const e = ETAPES[q.numero], morceaux = function (t) { return dire(t).split(/(\{\w+\})/).filter(Boolean).map(function (m) { return m[0] === '{' ? champ(m.slice(1, -1)) : m; }); };
      return [p('Dans le quadrilatère #ABCD#, #E# est le milieu de [#AB#], #F# celui de [#BC#], #G# celui de [#CD#] et #H# celui de [#DA#].')].concat((e.avant || []).map(p), p('Complète la démonstration :'), MEP.redaction(e.blocs.map(function (b) { return [dire(b[0]), /^\{p\d?\}$/.test(b[1]) ? b[1] : morceaux(b[1])]; }), champ, { etroit: true }));
    },
    saisie: function (q) {
      if (q.numero > 1) return M().saisie(q, exo.places(q));
      return [Object.assign({ type: 'figure-dynamique' }, exo.fig(q)), { type: 'champs', touches: function () { return MEP.TOUCHES.lettres; }, champs: { m: { max: 16, classe: 'mot-libre', etiquette: 'Mot à écrire' } } }];
    },
    figure: function (q, zone, champ) {
      if (q.numero === 1) { zone.append(champ('figure')); return; }
      const n = function (t) { return M().nom(q, t); }, P = {}, m = {}, G = MEP.g3;
      ['A', 'B', 'C', 'D'].forEach(function (r) { P[q.n[r]] = [q.P[r][0] * 0.62, q.P[r][1] * 0.62]; });
      Object.keys(COTES).forEach(function (r, i) { const c = COTES[r], a = P[q.n[c[0]]], b = P[q.n[c[1]]]; P[q.n[r]] = G.milieu(a, b); m[n(c[0] + r)] = m[n(r + c[1])] = [1, 2, 3, 'o'][i]; });
      MEP.preuves4G2.figure(zone, { points: P, segments: ['AB', 'BC', 'CD', 'DA', 'AC', 'EF', 'FG', 'GH', 'HE'].map(n), marques: m, titre: 'Quadrilatère ' + n('ABCD') + ', sa diagonale [' + n('AC') + '] et les milieux de ses côtés' });
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Le milieu d’un segment partage ce segment en deux longueurs égales : lis les longueurs affichées pendant que tu déplaces le point.'),
        h('p', {}, 'Pour démontrer, cherche un triangle dont deux côtés ont leurs milieux marqués : deux propriétés parlent alors du troisième côté, l’une pour les droites parallèles, l’autre pour les longueurs.'),
        h('p', {}, 'Pour reconnaître la nature d’un quadrilatère, regarde ce que l’on sait de ses côtés opposés, puis choisis la propriété qui commence par les mêmes mots.'));
      MEP.preuves4G2.figure(zone, { points: { R: [150, 0], S: [0, 170], T: [330, 190], U: [75, 85], V: [240, 95] }, segments: ['RS', 'ST', 'TR', 'UV'], marques: { RU: 1, US: 1, RV: 2, VT: 2 }, classe: 'schema', titre: 'Triangle RST, U milieu de [RS] et V milieu de [RT]' });
      zone.append(h('p', {}, 'Exemple : U et V sont les milieux de [RS] et de [RT]. Donc (UV) est parallèle à (ST), et ST = 2 × UV.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
