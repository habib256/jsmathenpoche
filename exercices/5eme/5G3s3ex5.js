/*
 * 5G3s3ex5.js — « Caractérisation des parallélogrammes particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LISTES = {
    2: [['bon', 'un angle droit'], ['b', 'deux côtés parallèles'], ['c', 'deux côtés de même longueur']],
    4: [['b', 'ses diagonales perpendiculaires'], ['bon', 'ses diagonales de même longueur'], ['c', 'ses diagonales parallèles']],
    6: [['bon', 'ses diagonales perpendiculaires'], ['b', 'ses diagonales de même longueur'], ['c', 'ses diagonales parallèles']],
    8: [['b', 'ses diagonales de même longueur'], ['c', 'deux côtés opposés de même longueur'], ['bon', 'deux côtés consécutifs de même longueur']]
  };
  const PREUVES = [['egales', 'que ses diagonales sont de même longueur'], ['perp', 'que ses diagonales sont perpendiculaires'], ['cotes', 'qu’il a deux côtés consécutifs de même longueur'], ['droit', 'qu’il possède un angle droit']];
  const DOUBLES = { 9: ['cotes', 'perp'], 10: ['egales', 'droit'] };
  const NOM = { 1: 'rectangle', 2: 'rectangle', 3: 'rectangle', 4: 'rectangle', 5: 'losange', 6: 'losange', 7: 'losange', 8: 'losange' };
  const GRANDEURS = { 1: ['a'], 3: ['AC', 'BD'], 5: ['a'], 7: ['AB', 'AD'] };
  const u = 30;
  // Parallélogramme de centre fixe. 1, 7 : côtés et angle en A ; 3, 5 : diagonales et angle AOB.
  const points = function (n, c, v) {
    const R = MEP.regler5, O = [360, 210], w = Object.assign({}, c, v);
    if (n === 1 || n === 7) {
      const b = R.vers([0, 0], u * w.AB, w.t), d = R.vers([0, 0], u * w.AD, w.t + w.a), s = [(b[0] + d[0]) / 2, (b[1] + d[1]) / 2], p = function (q) { return [O[0] + q[0] - s[0], O[1] + q[1] - s[1]]; };
      return { A: p([0, 0]), B: p(b), C: p([b[0] + d[0], b[1] + d[1]]), D: p(d) };
    }
    return { A: R.vers(O, u * w.AC / 2, w.t + 180), B: R.vers(O, u * w.BD / 2, w.t + 180 + w.a), C: R.vers(O, u * w.AC / 2, w.t), D: R.vers(O, u * w.BD / 2, w.t + w.a), O: O };
  };
  const accepte = function (n, c, v) { return MEP.regler5.dans(points(n, c, v), 28); };
  const but = function (n, v) { return n === 1 || n === 5 ? { a: 90 } : n === 3 ? { BD: v.AC } : { AD: v.AB }; };
  const tirerFigure = function (n, alea) {
    for (;;) {
      const oblique = function () { return 90 + alea.signe() * alea.entier(12, 35); }, d = function (a, b) { return alea.entier(a, b) / 10; };
      const c = { t: alea.entier(-14, 14) }, v = {};
      if (n === 1) { c.AB = d(85, 120); c.AD = d(50, 75); v.a = oblique(); }
      if (n === 5) { c.t += 20; c.AC = d(125, 150); c.BD = d(75, 105); v.a = oblique(); }
      if (n === 3) { c.t += 20; c.a = alea.entier(50, 125); v.AC = d(100, 140); v.BD = d(80, 140); }
      if (n === 7) { c.a = alea.un([alea.entier(60, 78), alea.entier(102, 120)]); v.AB = d(70, 95); v.AD = d(45, 95); }
      const e = n === 3 ? Math.abs(v.AC - v.BD) : n === 7 ? Math.abs(v.AB - v.AD) : 1;
      if (e >= 1 && e <= 3.5 && (n !== 3 || Math.abs(c.a - 90) > 12) && MEP.regler5.chemin(v, but(n, v), v.a ? 1 : .1, function (w) { return accepte(n, c, w); })) return { n: n, c: c, v: v };
    }
  };
  const objets = function (f, v, fin) { // v : grandeurs réglées
    const n = f.n, o = MEP.regler5.points(points(n, f.c, v)), egal = function (a, b) { return Math.abs(v[a] - v[b]) < .01; };
    o.q = ['polygone', 'A', 'B', 'C', 'D'];
    if (n === 3 || n === 5) { o.d1 = ['segment', 'A', 'C']; o.d2 = ['segment', 'B', 'D']; }
    if (n === 1) o.x = ['angle', 'D', 'A', 'B', { mesure: 'mesure', rayon: 36, droit: v.a === 90 }];
    if (n === 5) o.x = ['angle', 'A', 'O', 'B', { mesure: 'mesure', rayon: 32, droit: v.a === 90 }];
    if (n === 3 && egal('AC', 'BD')) ['A', 'B', 'C', 'D'].forEach(function (p, i) { o['k' + i] = ['codage', 'O', p, 1]; });
    if (n === 7 && egal('AB', 'AD')) ['AB', 'BC', 'CD', 'DA'].forEach(function (p, i) { o['k' + i] = ['codage', p[0], p[1], 1]; });
    return o;
  };
  const phrase = function (n) { return LISTES[n].filter(function (l) { return l[0] === 'bon'; })[0][1]; };
  const exo = {
    id: '5G3s3ex5',
    titre: 'Caractérisation des parallélogrammes particuliers',
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler'],
    remarques: { vide: function (q) { return GRANDEURS[q.numero] ? 'Il faut modifier la figure !' : 'Il faut faire un choix dans la liste !'; }, incomplet: 'Il faut faire un choix dans chaque liste !', double: 'Tu as choisi deux fois la même réponse !' },
    messages: {
      faux: 'Faux !',
      deja: function (q) { return 'Tout ' + (q.numero === 9 ? 'rectangle' : 'losange') + ' a déjà cette propriété : elle ne prouve rien de plus !'; }
    },
    preparer: function (alea) { const s = {}; [1, 3, 5, 7].forEach(function (n) { s[n] = tirerFigure(n, alea); }); return s; },
    tirer: function (numero, alea, partie) { return { numero: numero, f: numero > 8 ? null : partie.serie[numero % 2 ? numero : numero - 1] }; },
    verifier: function (q, r) {
      const n = q.numero;
      if (GRANDEURS[n]) {
        if (!r[GRANDEURS[n][0]]) return 'vide';
        return (n === 1 || n === 5 ? r.a === '90' : n === 3 ? r.AC === r.BD : r.AB === r.AD) ? 'juste' : 'faux';
      }
      if (LISTES[n]) return !r.c ? 'vide' : r.c === 'bon' ? 'juste' : 'faux';
      if (!r.c && !r.d) return 'vide';
      if (!r.c || !r.d) return 'incomplet';
      if (r.c === r.d) return 'double';
      const l = DOUBLES[n];
      return l.indexOf(r.c) >= 0 && l.indexOf(r.d) >= 0 ? 'juste' : 'deja';
    },
    fautes: function (q, r) { return DOUBLES[q.numero] && r.c && r.d ? ['c', 'd'].filter(function (k) { return DOUBLES[q.numero].indexOf(r[k]) < 0; }) : []; },
    solution: function (q) {
      if (LISTES[q.numero]) return { c: 'bon' };
      if (DOUBLES[q.numero]) return { c: DOUBLES[q.numero][0], d: DOUBLES[q.numero][1] };
      const v = Object.assign({}, q.f.v, but(q.numero, q.f.v)), r = {};
      Object.keys(v).forEach(function (n) { r[n] = String(v[n]); });
      return r;
    },
    autresJustes: function (q) { const l = DOUBLES[q.numero]; return l ? [{ c: l[1], d: l[0] }] : []; },
    explication: function (q) {
      const n = q.numero;
      if (n === 9) return 'Un rectangle qui a deux côtés consécutifs de même longueur, ou des diagonales perpendiculaires, est aussi un losange : c’est un carré.';
      if (n === 10) return 'Un losange qui possède un angle droit, ou des diagonales de même longueur, est aussi un rectangle : c’est un carré.';
      const k = n % 2 ? n + 1 : n;
      return (n % 2 ? { 1: 'L’angle DAB doit mesurer 90°. ', 3: 'Par exemple, AC = BD. ', 5: 'L’angle AOB doit mesurer 90°. ', 7: 'Par exemple, AB = AD. ' }[n] : '') + 'Si un parallélogramme a ' + phrase(k) + ', alors c’est un ' + NOM[n] + '.';
    },
    consigne: function (q, champ) {
      const n = q.numero, h = MEP.html, suite = 'afin que le parallélogramme ABCD soit un ' + NOM[n] + '.';
      if (n === 1) return h('p', { 'class': 'phrase' }, ['Corrige la mesure de l’angle ', MEP.chapeau('DAB'), ' ' + suite]);
      if (n === 5) return h('p', { 'class': 'phrase' }, ['Corrige la mesure de l’angle ', MEP.chapeau('AOB'), ' ' + suite]);
      if (n === 3) return 'Corrige les longueurs AC et BD ' + suite;
      if (n === 7) return 'Corrige les longueurs AB et AD ' + suite;
      if (LISTES[n]) return 'Complète maintenant la propriété.';
      return [h('p', {}, 'On a démontré qu’un quadrilatère est un ' + (n === 9 ? 'rectangle' : 'losange') + '. Que reste-t-il à prouver pour démontrer que c’est un carré ? Donne les deux possibilités.')];
    },
    saisie: function (q) {
      const n = q.numero, f = q.f;
      if (LISTES[n]) return { type: 'champs', champs: { c: { choix: LISTES[n], etiquette: 'Propriété' } } };
      if (DOUBLES[n]) return { type: 'champs', champs: { c: { choix: PREUVES, etiquette: 'Première possibilité' }, d: { choix: PREUVES, etiquette: 'Deuxième possibilité' } } };
      const g = {}, nombre = function (v) { const w = {}; GRANDEURS[n].forEach(function (k) { w[k] = Number(v[k]); }); return w; };
      GRANDEURS[n].forEach(function (k) {
        g[k] = k === 'a' ? { nom: 'Angle ' + (n === 1 ? 'DAB' : 'AOB'), min: 40, max: 140, pas: 1, initial: f.v.a, unite: '°' } : { nom: k, min: 4, max: n === 3 ? 16 : 12, pas: .1, initial: f.v[k], unite: 'cm' };
      });
      const s = { type: 'figure-dynamique:reglage', grandeurs: g, objets: function (v) { return objets(f, nombre(v)); }, accepte: function (v) { return accepte(n, f.c, nombre(v)); } };
      if (g.a) s.mesures = [{ nom: 'mesure', calcul: function (v) { return v.a; }, unite: '°', visible: false }];
      return s;
    },
    figure: function (q, zone, champ) {
      const n = q.numero, h = MEP.html;
      if (n > 8) { zone.append(h('p', {}, 'Pour démontrer que ce ' + (n === 9 ? 'rectangle' : 'losange') + ' est un carré, il reste à prouver :'), h('p', {}, champ('c')), h('p', {}, 'ou'), h('p', {}, champ('d'))); return; }
      if (GRANDEURS[n]) { zone.append(champ('reglage')); return; }
      const f = q.f, S = points(f.n, f.c, Object.assign({}, f.v, but(f.n, f.v))), d = { points: S, polygones: ['ABCD'], marques: {}, droits: [] };
      if (S.O) { d.segments = ['AC', 'BD']; d.centre = S.O; d.lettres = { O: f.n === 5 ? MEP.regler5.vers([0, 0], 30, f.c.t + 45) : MEP.regler5.vers([0, 0], 32, f.c.t + f.c.a / 2 + (f.c.a < 90 ? 90 : 0)) }; }
      if (f.n === 1) d.droits = ['DAB'];
      if (f.n === 3) d.marques = { OA: 1, OB: 1, OC: 1, OD: 1 };
      if (f.n === 5) d.droits = ['AOB'];
      if (f.n === 7) d.marques = { AB: 1, BC: 1, CD: 1, DA: 1 };
      MEP.g3.dessiner(MEP.g3.feuille(zone, [0, 0, 720, 420], 'Parallélogramme ABCD codé'), d);
      zone.append(h('p', {}, ['Si un parallélogramme a ', champ('c'), ',']), h('p', {}, 'alors c’est un ' + NOM[n] + '.'));
    },
    exemples: function (q) {
      const n = q.numero;
      if (LISTES[n]) return [[{ c: 'b' }, 'faux'], [{ c: 'c' }, 'faux']];
      if (DOUBLES[n]) { const a = DOUBLES[n], b = n === 9 ? DOUBLES[10] : DOUBLES[9]; return [[{ c: a[0], d: b[0] }, 'deja'], [{ c: b[0], d: b[1] }, 'deja'], [{ c: a[0], d: a[0] }, 'double'], [{ c: a[0], d: '' }, 'incomplet']]; }
      return [];
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { zone.append(h('p', {}, t)); }, svg = MEP.g3.feuille(zone, [0, 0, 420, 165], 'Un rectangle et un losange, avec leurs diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [40, 40], F: [180, 40], G: [180, 130], H: [40, 130] }, polygones: ['EFGH'], tirets: ['EG', 'FH'] });
      MEP.g3.dessiner(svg, { points: { I: [240, 85], J: [315, 30], K: [390, 85], L: [315, 140] }, polygones: ['IJKL'], tirets: ['IK', 'JL'] });
      p('Un parallélogramme a déjà ses côtés opposés parallèles et de même longueur, et ses diagonales ont déjà le même milieu. Cherche ce qui lui manque.');
      p('Un rectangle a des côtés consécutifs perpendiculaires. Compare aussi les longueurs de ses diagonales EG et FH.');
      p('Un losange a tous ses côtés de même longueur. Regarde aussi la direction de ses diagonales (IK) et (JL).');
      p('Un carré est à la fois un rectangle et un losange. Si l’on sait déjà que c’est l’un des deux, il reste à prouver une propriété de l’autre.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
