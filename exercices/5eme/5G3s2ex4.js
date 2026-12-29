/*
 * 5G3s2ex4.js — « Reconnaître un parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = ['sécants', 'axe', 'opposés', 'côtés', 'centre', 'parallélogramme', 'parallèles', 'diagonales', 'consécutifs', 'perpendiculaires'];
  const P = 'parallélogramme';
  // Questions à compléter : figure de la question réglée juste avant, texte, mot attendu.
  const PHRASES = {
    1: { fig: 'cotes', texte: ['Si un quadrilatère a ses côtés opposés {m1} deux à deux,', 'alors c’est un {m2}.'], mot: 'parallèles', donnees: 'Sur la figure : (AB) // (CD) et (AD) // (BC). Complète la propriété qui permet de reconnaître un parallélogramme à partir de sa définition.' },
    3: { fig: 'cotes', texte: ['Si un quadrilatère non croisé a ses côtés {m1} deux à deux de même longueur,', 'alors c’est un {m2}.'], mot: 'opposés' },
    5: { fig: 'deux', texte: ['Si un quadrilatère non croisé a deux de ses côtés {m1} parallèles et de même longueur,', 'alors c’est un {m2}.'], mot: 'opposés' },
    7: { fig: 'diagonales', texte: ['Si un quadrilatère a ses {m1} qui se coupent en leur milieu,', 'alors c’est un {m2}.'], mot: 'diagonales' },
    8: { fig: 'diagonales', texte: ['Si un quadrilatère non croisé a un {m1} de symétrie,', 'alors c’est un {m2}.'], mot: 'centre' },
    10: { fig: 'angles', texte: ['Si un quadrilatère non croisé a ses angles {m1} de même mesure,', 'alors c’est un {m2}.'], mot: 'opposés' }
  };
  const REGLAGES = { 2: 'cotes', 4: 'deux', 6: 'diagonales', 9: 'angles' };
  const u = 30; // unités par centimètre
  // Sommets d'après les grandeurs v (en cm et en degrés) et les constantes c de la figure ; null : figure impossible.
  const FIGURES = {
    cotes: function (c, v) { // la diagonale [AC] ne bouge pas
      const R = MEP.regler5, B = R.troisieme(c.A, c.C, u * v.AB, u * v.BC, -1), D = R.troisieme(c.A, c.C, u * v.AD, u * v.CD, 1);
      return B && D ? { A: c.A, B: B, C: c.C, D: D } : null;
    },
    deux: function (c, v) { const R = MEP.regler5; return { A: c.A, B: R.vers(c.A, u * v.AB, v.t), C: R.vers(c.D, u * v.CD, c.t), D: c.D }; },
    diagonales: function (c, v) { const R = MEP.regler5, O = [360, 210]; return { A: R.vers(O, u * v.OA, c.t + 180), B: R.vers(O, u * v.OB, -c.s), C: R.vers(O, u * v.OC, c.t), D: R.vers(O, u * v.OD, 180 - c.s), O: O }; },
    angles: function (c, v) { // A, B et la longueur AD ne bougent pas ; C est à la rencontre des deux côtés
      const R = MEP.regler5, D = R.vers(c.A, c.AD, c.t + v.A), b = c.t + 180 - v.B, d = c.t + v.A - 180 + (360 - v.A - v.B - v.C);
      const k = Math.PI / 180, x = Math.cos(b * k), y = Math.sin(b * k), z = Math.cos(d * k), w = Math.sin(d * k), n = x * w - y * z;
      if (Math.abs(n) < .1) return null;
      const s = ((D[0] - c.B[0]) * w - (D[1] - c.B[1]) * z) / n, r = ((D[0] - c.B[0]) * y - (D[1] - c.B[1]) * x) / n;
      return s > 60 && r > 60 ? { A: c.A, B: c.B, C: [c.B[0] + s * x, c.B[1] + s * y], D: D } : null;
    }
  };
  const quatrieme = function (v) { return 360 - v.A - v.B - v.C; };
  const accepte = function (genre, c, v) {
    if (genre === 'angles' && [v.A, v.B, v.C, quatrieme(v)].some(function (a) { return a < 25 || a > 155; })) return false;
    const S = FIGURES[genre](c, v);
    return !!S && MEP.regler5.dans(S, 30) && MEP.g3.convexe([S.A, S.B, S.C, S.D]);
  };
  // Grandeurs de la solution : on garde les premières, on change les autres (comme l'original).
  const but = function (genre, c, v) { return genre === 'cotes' ? { CD: v.AB, AD: v.BC } : genre === 'deux' ? { t: c.t, AB: v.CD } : genre === 'diagonales' ? { OC: v.OA, OD: v.OB } : { C: v.A, B: 180 - v.A }; };
  const TIRAGES = {
    cotes: function (alea) {
      const l = function (a, b) { return alea.entier(a, b) / 10; }, t = alea.entier(14, 26), d = l(125, 145) * u / 2;
      return { c: { A: MEP.regler5.vers([360, 210], d, t + 180), C: MEP.regler5.vers([360, 210], d, t) }, v: { AB: l(80, 120), BC: l(50, 90), CD: l(80, 120), AD: l(50, 90) } };
    },
    deux: function (alea) {
      const t = alea.entier(-10, 10);
      return { c: { A: [alea.entier(90, 200), alea.entier(75, 135)], D: [alea.entier(90, 200), alea.entier(290, 340)], t: t }, v: { AB: alea.entier(80, 140) / 10, CD: alea.entier(80, 140) / 10, t: t + alea.signe() * alea.entier(4, 10) } };
    },
    diagonales: function (alea) { const l = function () { return alea.entier(45, 80) / 10; }; return { c: { t: alea.entier(15, 32), s: alea.entier(20, 38) }, v: { OA: l(), OB: l(), OC: l(), OD: l() } }; },
    angles: function (alea) {
      const t = alea.entier(-8, 8), A = [alea.entier(150, 260), alea.entier(70, 120)], a = alea.un([alea.entier(55, 80), alea.entier(100, 125)]);
      return { c: { A: A, B: MEP.regler5.vers(A, alea.entier(270, 360), t), AD: alea.entier(190, 250), t: t }, v: { A: a, B: 180 - a + alea.signe() * alea.entier(4, 15), C: a + alea.signe() * alea.entier(4, 15) } };
    }
  };
  const differe = function (genre, v) {
    const e = function (a, b) { return Math.abs(v[a] - v[b]); };
    return genre === 'cotes' ? e('AB', 'CD') >= .5 && e('AB', 'CD') <= 2 && e('BC', 'AD') >= .5 && e('BC', 'AD') <= 2 : genre === 'deux' ? e('AB', 'CD') >= .5 && e('AB', 'CD') <= 2.5
      : genre === 'diagonales' ? e('OA', 'OC') >= .5 && e('OA', 'OC') <= 2 && e('OB', 'OD') >= .5 && e('OB', 'OD') <= 2 : v.A + v.B !== 180 && v.B !== quatrieme(v) && v.B + v.C !== 180;
  };
  const tirerFigure = function (genre, alea) {
    for (;;) {
      const f = TIRAGES[genre](alea);
      if (differe(genre, f.v) && MEP.regler5.chemin(f.v, but(genre, f.c, f.v), genre === 'angles' ? 1 : .1, function (v) { return accepte(genre, f.c, v); })) return { genre: genre, c: f.c, v: f.v };
    }
  };
  const finale = function (f) { return Object.assign({}, f.v, but(f.genre, f.c, f.v)); };
  const ecrire = function (v) { const r = {}; Object.keys(v).forEach(function (n) { r[n] = String(v[n]); }); return r; };
  // Figure pour figure-dynamique : codages quand deux longueurs sont égales, mesures des angles.
  const objets = function (f, v) {
    const S = FIGURES[f.genre](f.c, v), o = MEP.regler5.points(S), egal = function (a, b) { return Math.abs(v[a] - v[b]) < .01; };
    o.q = ['polygone', 'A', 'B', 'C', 'D'];
    if (f.genre === 'cotes') {
      if (egal('AB', 'CD')) { o.k1 = ['codage', 'A', 'B', 1]; o.k2 = ['codage', 'C', 'D', 1]; }
      if (egal('BC', 'AD')) { o.k3 = ['codage', 'B', 'C', 2]; o.k4 = ['codage', 'A', 'D', 2]; }
    }
    if (f.genre === 'deux') {
      if (egal('AB', 'CD')) { o.k1 = ['codage', 'A', 'B', 1]; o.k2 = ['codage', 'C', 'D', 1]; }
      if (v.t === f.c.t) o.dit = ['texte', 600, 30, '(AB) // (CD)'];
    }
    if (f.genre === 'diagonales') {
      o.d1 = ['segment', 'A', 'C']; o.d2 = ['segment', 'B', 'D'];
      if (egal('OA', 'OC')) { o.k1 = ['codage', 'O', 'A', 1]; o.k2 = ['codage', 'O', 'C', 1]; }
      if (egal('OB', 'OD')) { o.k3 = ['codage', 'O', 'B', 2]; o.k4 = ['codage', 'O', 'D', 2]; }
    }
    if (f.genre === 'angles') [['D', 'A', 'B'], ['A', 'B', 'C'], ['B', 'C', 'D'], ['C', 'D', 'A']].forEach(function (a) { o['x' + a[1]] = ['angle', a[0], a[1], a[2], { mesure: 'm' + a[1], rayon: 34 }]; });
    return o;
  };
  const GRANDEURS = {
    cotes: ['AB', 'BC', 'CD', 'AD'], deux: ['AB', 'CD', 't'], diagonales: ['OA', 'OB', 'OC', 'OD'], angles: ['A', 'B', 'C']
  };
  const DIRE = {
    cotes: 'Par exemple, AB = CD et BC = AD : le quadrilatère non croisé ABCD a ses côtés opposés deux à deux de même longueur, donc c’est un parallélogramme.',
    deux: 'Par exemple, (AB) // (CD) et AB = CD : le quadrilatère non croisé ABCD a deux côtés opposés parallèles et de même longueur, donc c’est un parallélogramme.',
    diagonales: 'Par exemple, OA = OC et OB = OD : les diagonales de ABCD ont le même milieu O, donc c’est un parallélogramme.',
    angles: 'Par exemple, les angles de sommets A et C ont la même mesure, ceux de sommets B et D aussi : le quadrilatère non croisé ABCD est donc un parallélogramme.'
  };
  const exo = {
    id: '5G3s2ex4',
    titre: 'Reconnaître un parallélogramme',
    essais: 2,
    modules: ['figure-dynamique', 'deroulement', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler'],
    remarques: {
      vide: function (q) { return PHRASES[q.numero] ? 'Il faut compléter la phrase !' : 'Il faut modifier la figure !'; },
      incomplet: 'Ta phrase est incomplète !', orthographe: 'Attention à l’orthographe !'
    },
    messages: {
      faux: 'Faux !',
      longueur: 'Le quadrilatère a seulement deux côtés opposés de même longueur !',
      trapeze: 'Le quadrilatère ABCD est seulement un trapèze !',
      milieu: 'Le point O est seulement le milieu d’une diagonale !',
      parallele: 'Le quadrilatère a seulement deux côtés opposés parallèles !'
    },
    preparer: function (alea) { const s = {}; Object.keys(TIRAGES).forEach(function (g) { s[g] = tirerFigure(g, alea); }); return s; },
    tirer: function (numero, alea, partie) { return { numero: numero, f: partie.serie[REGLAGES[numero] || PHRASES[numero].fig] }; },
    attendus: function (q) { return { m1: [PHRASES[q.numero].mot], m2: [P] }; },
    verifier: function (q, r) {
      if (PHRASES[q.numero]) return MEP.regler5.jugerMots(r, exo.attendus(q), MOTS);
      const g = q.f.genre, v = {};
      if (!r[GRANDEURS[g][0]]) return 'vide';
      GRANDEURS[g].forEach(function (n) { v[n] = r[n]; });
      if (g === 'cotes') { const a = v.AB === v.CD, b = v.BC === v.AD; return a && b ? 'juste' : a || b ? 'longueur' : 'faux'; }
      if (g === 'deux') { const a = v.AB === v.CD, b = Number(v.t) === q.f.c.t; return a && b ? 'juste' : b ? 'trapeze' : a ? 'longueur' : 'faux'; }
      if (g === 'diagonales') { const a = v.OA === v.OC, b = v.OB === v.OD; return a && b ? 'juste' : a || b ? 'milieu' : 'faux'; }
      const A = Number(v.A), B = Number(v.B), C = Number(v.C), un = A + B === 180, deux = B + C === 180; // (AD) // (BC) ; (AB) // (CD)
      return un && deux ? 'juste' : un || deux ? 'parallele' : 'faux';
    },
    fautes: function (q, r) { return PHRASES[q.numero] ? MEP.regler5.fautes(r, exo.attendus(q), MOTS) : []; },
    solution: function (q) { return PHRASES[q.numero] ? { m1: PHRASES[q.numero].mot, m2: P } : ecrire(finale(q.f)); },
    exemples: function (q) { return PHRASES[q.numero] ? [[{ m1: 'sécants', m2: P }, 'faux'], [{ m1: PHRASES[q.numero].mot, m2: 'axe' }, 'faux'], [{ m1: '', m2: P }, 'incomplet'], [{ m1: PHRASES[q.numero].mot, m2: 'parallélograme' }, 'orthographe']] : []; },
    explication: function (q) {
      const f = PHRASES[q.numero];
      return f ? f.texte.join(' ').replace('{m1}', f.mot).replace('{m2}', P) : DIRE[q.f.genre];
    },
    consigne: function (q, champ) {
      const h = MEP.html, f = PHRASES[q.numero];
      if (!f) return { cotes: 'Modifie les longueurs des côtés du quadrilatère ABCD pour obtenir un parallélogramme.', deux: 'Modifie les longueurs AB et CD et l’inclinaison de la droite (AB) pour que le quadrilatère ABCD soit un parallélogramme.', diagonales: 'Corrige les longueurs OA, OB, OC et OD pour que le quadrilatère ABCD de centre O soit un parallélogramme.', angles: 'Corrige les mesures des angles de sommets A, B et C pour que le quadrilatère ABCD soit un parallélogramme. L’angle de sommet D suit : la somme des quatre angles est toujours 360°.' }[q.f.genre];
      const ligne = function (t) { return h('p', { 'class': 'phrase' }, t.split(/(\{m\d\})/).map(function (m) { return m[0] === '{' ? champ(m.slice(1, -1)) : m; })); };
      return [h('p', {}, f.donnees || (q.numero === 8 ? 'Complète maintenant cette autre propriété.' : 'Complète maintenant la propriété.')), ligne(f.texte[0]), ligne(f.texte[1]), MEP.regler5.liste(MOTS)];
    },
    saisie: function (q) {
      if (PHRASES[q.numero]) return { type: 'deroulement:mot', champs: { m1: { max: 16, etiquette: 'Premier mot' }, m2: { max: 17, etiquette: 'Deuxième mot' } } };
      const f = q.f, g = {};
      GRANDEURS[f.genre].forEach(function (n) {
        g[n] = f.genre === 'angles' ? { nom: 'Angle ' + { A: 'DAB', B: 'ABC', C: 'BCD' }[n], min: 25, max: 155, pas: 1, initial: f.v[n], unite: '°' }
          : n === 't' ? { nom: 'Inclinaison de (AB)', min: -25, max: 25, pas: 1, initial: f.v.t, unite: '°' }
            : { nom: n, min: f.genre === 'diagonales' ? 3 : 4, max: f.genre === 'diagonales' ? 10 : 16, pas: .1, initial: f.v[n], unite: 'cm' };
      });
      const s = { type: 'figure-dynamique:reglage', grandeurs: g, objets: function (v) { return objets(f, v); }, accepte: function (v) {
        const w = {}; GRANDEURS[f.genre].forEach(function (n) { w[n] = Number(v[n]); }); return accepte(f.genre, f.c, w);
      } };
      if (f.genre === 'angles') s.mesures = ['A', 'B', 'C', 'D'].map(function (n) { return { nom: 'm' + n, calcul: function (v) { return n === 'D' ? MEP.nb(360).moins(v.A).moins(v.B).moins(v.C) : v[n]; }, unite: '°', visible: false }; });
      return s;
    },
    figure: function (q, zone, champ) {
      if (!PHRASES[q.numero]) { zone.append(champ('reglage')); return; }
      const f = q.f, v = finale(f), S = FIGURES[f.genre](f.c, v), d = { points: S, polygones: ['ABCD'], marques: {}, angles: {} };
      if (q.numero === 3) d.marques = { AB: 1, CD: 1, BC: 2, DA: 2 };
      if (q.numero === 5) d.marques = { AB: 1, CD: 1 };
      if (f.genre === 'diagonales') { d.segments = ['AC', 'BD']; d.marques = { OA: 1, OC: 1, OB: 2, OD: 2 }; d.centre = S.O; d.lettres = { O: [0, 30] }; }
      if (f.genre === 'angles') d.angles = { DAB: { traits: 1 }, BCD: { traits: 1 }, ABC: { traits: 2 }, CDA: { traits: 2 } };
      const svg = MEP.g3.feuille(zone, [0, 0, 720, 420], 'Parallélogramme ABCD');
      MEP.g3.dessiner(svg, d);
      if (q.numero === 5) MEP.g3.ecrire([600, 30], '(AB) // (CD)', svg);
      if (q.numero === 1) MEP.g3.ecrire([560, 30], '(AB) // (CD) ; (AD) // (BC)', svg);
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { zone.append(h('p', {}, t)); };
      const svg = MEP.g3.feuille(zone, [0, 0, 420, 170], 'Quadrilatère EFGH, ses côtés opposés et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [60, 35], F: [330, 35], G: [370, 140], H: [100, 140] }, polygones: ['EFGH'], tirets: ['EG', 'FH'] });
      p('Dans EFGH, les côtés [EF] et [GH] sont opposés, [FG] et [HE] aussi. Un quadrilatère est un parallélogramme dès que l’une de ces conditions est vraie. Pour l’étudier :');
      p('• avec les côtés : compare chaque côté au côté opposé (longueur, direction). Une seule paire de même longueur ne suffit pas ; une seule paire de côtés parallèles donne un trapèze ;');
      p('• avec les diagonales : leur point d’intersection doit partager chacune en deux moitiés égales ;');
      p('• avec les angles : compare chaque angle à l’angle opposé.');
      p('« Non croisé » veut dire que deux côtés opposés ne se coupent pas.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
