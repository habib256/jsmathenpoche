/*
 * exercices/communs/2G5s3transformations.js — reconnaître, décrire et montrer translation, symétries et rotation
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après exercices/communs/2G5s3rotations.js.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.transfo2G5 = {}, R = MEP.rot2G5;
  T.COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3transformations'];
  T.GENRES = ['translation', 'axiale', 'centrale', 'rotation'];
  T.p = function (t) { return MEP.html('p', {}, t); };
  // Ordre des cinq questions : une permutation, puis une autre
  T.series = function (alea) { const l = T.GENRES.concat('rotation'); return alea.melange(l).concat(alea.melange(l)); };

  /* ---------- Dire et dessiner : le vecteur v, l'axe Δ, le centre O ---------- */

  // t : ['translation', a, b] ['axiale', a, b] ['centrale', O] ['rotation', O, angle, sens]
  T.dire = function (t) { // morceaux de phrase, après « par »
    if (t[0] === 'translation') return ['la translation de ', MEP.vecteur('v')];
    if (t[0] === 'axiale') return ['la symétrie d’axe (Δ)'];
    if (t[0] === 'centrale') return ['la symétrie de centre O'];
    return ['la rotation de centre O, d’angle ' + t[2] + '°, dans le sens ' + t[3] + ' (indiqué par la flèche)'];
  };
  const couper = function (a, b, L, H, marge) { // la droite (ab) dans le cadre
    const c = MEP.direction(a, b), u = [Math.cos(c * Math.PI / 180), Math.sin(c * Math.PI / 180)], l = [];
    [[0, marge], [0, L - marge], [1, marge], [1, H - marge]].forEach(function (x) { if (Math.abs(u[x[0]]) > 1e-9) l.push((x[1] - a[x[0]]) / u[x[0]]); });
    const p = l.map(function (k) { return [a[0] + k * u[0], a[1] + k * u[1]]; }).filter(function (q) { return q[0] >= marge - 0.1 && q[0] <= L - marge + 0.1 && q[1] >= marge - 0.1 && q[1] <= H - marge + 0.1; });
    return p.length ? [p.reduce(function (m, q) { return q[0] + q[1] / 9 < m[0] + m[1] / 9 ? q : m; }), p.reduce(function (m, q) { return q[0] + q[1] / 9 > m[0] + m[1] / 9 ? q : m; })] : [a, b];
  };
  // o : L, H (cadre), A (point de départ de l'arc), rayon, fleche (coin où dessiner le sens), nomO ('' : aucun), noms (false : ni v ni Δ)
  T.dessiner = function (svg, t, o) {
    const g = MEP.svg('g', { 'pointer-events': 'none', 'class': 'tr2g5' }, svg), COUL = '#7a1010';
    const texte = function (p, s) { const e = MEP.svg('text', { x: p[0], y: p[1], dy: '.35em', 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, 'class': 'halo-blanc', fill: COUL }, g); e.textContent = s; };
    if (t[0] === 'translation') MEP.flecheVecteur(g, t[1], t[2], { nom: o.noms === false ? '' : 'v', couleur: COUL });
    else if (t[0] === 'axiale') {
      const b = couper(t[1], t[2], o.L, o.H, 6), c = MEP.direction(b[0], b[1]);
      MEP.svg('path', { d: 'M' + b[0].join(' ') + 'L' + b[1].join(' '), stroke: COUL, 'stroke-width': 2.6, 'stroke-dasharray': '18 5 4 5', fill: 'none' }, g);
      if (o.noms !== false) { const n = [b[0][0] + 26 * Math.cos(c * Math.PI / 180), b[0][1] + 26 * Math.sin(c * Math.PI / 180)]; texte(Math.abs(b[1][0] - b[0][0]) < 60 ? [n[0] + (n[0] > o.L - 40 ? -24 : 24), n[1]] : [n[0], n[1] + (n[1] > 40 ? -20 : 20)], '(Δ)'); }
    } else {
      MEP.svg('path', { d: 'M' + (t[1][0] - 7) + ' ' + (t[1][1] - 7) + 'l14 14m0 -14l-14 14', stroke: COUL, 'stroke-width': 3.2, fill: 'none' }, g);
      if (o.nomO !== '') texte([t[1][0] + (t[1][0] > o.L - 40 ? -20 : 20), t[1][1] + (t[1][1] < 30 ? 18 : -14)], o.nomO || 'O');
      if (t[0] === 'rotation' && o.A) MEP.dessinerRotation(g, t[1], o.A, t[2], t[3], { rayon: o.rayon || 40, texte: false });
      if (t[0] === 'rotation' && o.fleche) R.fleche(g, o.fleche, t[3], 30);
    }
    return g;
  };
  // Place d'un représentant du vecteur v, dans le cadre [x0, y0, x1, y1], le plus loin possible des points à éviter
  T.placerVecteur = function (alea, d, cadre, eviter, pas) {
    let mieux = null, loin = -1;
    const g = pas || 1, x = [Math.max(cadre[0], cadre[0] - d[0]), Math.min(cadre[2], cadre[2] - d[0])], y = [Math.max(cadre[1], cadre[1] - d[1]), Math.min(cadre[3], cadre[3] - d[1])];
    if (x[0] > x[1] || y[0] > y[1]) return null;
    for (let n = 0; n < 60; n++) {
      const a = [alea.entier(Math.ceil(x[0] / g), Math.floor(x[1] / g)) * g, alea.entier(Math.ceil(y[0] / g), Math.floor(y[1] / g)) * g], b = [a[0] + d[0], a[1] + d[1]];
      const l = Math.min.apply(null, eviter.map(function (p) { return R.auSegment(p, a, b); }));
      if (l > loin) { loin = l; mieux = [a, b]; }
    }
    return mieux;
  };
  // Formes en mouvement, du départ à l'image
  T.animer = function (svg, formes, t) { MEP.animerTransformation(MEP.svg('g', { 'pointer-events': 'none' }, svg), formes, t, { duree: 2000 }).lancer(); };

  // Ce que l'on peut dire de chaque transformation
  T.INDICES = {
    translation: 'La figure a glissé sans tourner ni se retourner : c’est une translation.',
    axiale: 'La figure s’est retournée, comme si on pliait la feuille : c’est une symétrie axiale.',
    centrale: 'La figure a fait un demi-tour : c’est une symétrie centrale.',
    rotation: 'La figure a tourné, mais pas d’un demi-tour : c’est une rotation.'
  };
  T.aide = function (zone, plus) {
    const s = MEP.svg('svg', { viewBox: '0 0 640 330', 'class': 'schema', role: 'img', 'aria-label': 'Un drapeau et son image par une translation, une symétrie axiale, une symétrie centrale et une rotation' }, zone);
    [['translation', [30, 130], [150, 100]], ['axiale', [80, 0], [80, 150]], ['centrale', [80, 80]], ['rotation', [70, 110], 90, 'indirect']].forEach(function (t, i) {
      const g = MEP.svg('g', { transform: 'translate(' + (i % 2 * 330 + 30) + ' ' + Math.floor(i / 2) * 168 + ')' }, s), D = i === 0 ? [[20, 30], [20, 95], [55, 48]] : i === 1 ? [[20, 40], [20, 105], [55, 58]] : i === 2 ? [[20, 20], [20, 75], [55, 36]] : [[40, 85], [40, 20], [5, 38]];
      const f = [['segment', D[0], D[1]], ['polygone', [D[i === 3 ? 1 : 0], D[2], [D[0][0], (D[0][1] + D[1][1]) / 2]]]];
      MEP.tracerFormes(g, f, { classe: 'tr-bleu' }); MEP.tracerFormes(g, MEP.imageFormes(f, t), { classe: 'tr-tirets' });
      T.dessiner(g, t, { L: 170, H: 150, A: [70, 60], rayon: 30, noms: false, nomO: '' });
      const e = MEP.svg('text', { x: 205, y: 80, 'font-size': 17, 'text-anchor': 'middle' }, g); [['translation'], ['symétrie', 'axiale'], ['symétrie', 'centrale'], ['rotation']][i].forEach(function (m, k) { MEP.svg('tspan', { x: 225, dy: k ? 20 : 0 }, e).textContent = m; });
    });
    R.puces(zone, [T.INDICES.translation, T.INDICES.axiale, T.INDICES.centrale + ' C’est aussi une rotation d’angle 180°.', T.INDICES.rotation].concat(plus || []));
  };

  /* ---------- Phrase à compléter : la transformation et ses éléments ---------- */

  T.SELON = { champ: 't', valeurs: { translation: 'C’est une translation de vecteur {v}.', axiale: 'C’est une symétrie d’axe ({d}).', centrale: 'C’est une symétrie de centre {c}.', rotation: 'C’est une rotation de centre {r}, d’angle {a}°, dans le sens {s}.' } };
  const CHAMPS = ['v', 'd', 'c', 'r', 'a', 's'];
  T.reponse = function (o) { return CHAMPS.reduce(function (r, c) { r[c] = o[c] || ''; return r; }, { t: o.t }); };
  // Transformation décrite par la réponse ; null si elle n'existe pas (AA, point inconnu)
  T.lue = function (q, r) {
    const P = function (l) { return q.points[l]; }, deux = function (m) { return m.length === 2 && P(m[0]) && P(m[1]) && m[0] !== m[1] ? [P(m[0]), P(m[1])] : null; };
    if (r.t === 'translation' || r.t === 'axiale') { const l = deux(r.t === 'axiale' ? r.d : r.v); return l && [r.t].concat(l); }
    if (r.t === 'centrale') return P(r.c) ? ['centrale', P(r.c)] : null;
    return P(r.r) && /^[1-9]\d*$/.test(r.a) ? ['rotation', P(r.r), Number(r.a), r.s] : null;
  };
  // q : { points: { A: [x, y] }, paires: [[départ, arrivée], …], t }. Toute description juste est acceptée.
  T.juger = function (q, r) {
    const e = MEP.etatSelon(T.SELON, r);
    if (!r.t) return 'vide';
    if (e) return r.t === 'rotation' && r.r && r.a && !r.s ? 'sens_vide' : 'incomplet';
    const t = T.lue(q, r), bon = function (u) { return q.paires.every(function (p) { return R.dist(MEP.image(p[0], u), p[1]) < 0.01; }); };
    if (r.t === 'rotation' && q.t[0] === 'centrale' && Number(r.a) === 180) return 'demi_tour';
    if (t && bon(t)) return 'juste';
    if (r.t !== q.t[0]) return 'genre';
    if (t && t[0] === 'rotation' && bon(['rotation', t[1], t[2], t[3] === 'direct' ? 'indirect' : 'direct'])) return 'sens';
    return 'element';
  };
  T.REMARQUES = { vide: 'Il faut sélectionner une transformation !', sens_vide: 'Il faut choisir un sens !', incomplet: 'Il faut compléter la phrase !', demi_tour: 'Une rotation d’angle 180° est une symétrie centrale : choisis plutôt cette réponse !' };
  T.MESSAGES = { genre: 'Ce n’est pas la bonne transformation !', sens: 'Tu t’es trompé de sens !', element: 'C’est la bonne transformation, mais la phrase est mal complétée !' };
  T.exemples = function (q) {
    const S = function (o) { return T.reponse(o); }, n = Object.keys(q.points), b = T.lue(q, q.solution), autre = q.solution.t === 'axiale' ? 'centrale' : 'axiale', l = [];
    l.push([S(autre === 'axiale' ? { t: autre, d: n[0] + n[1] } : { t: autre, c: n[0] }), 'genre']);
    l.push([S({ t: 'rotation', r: n[0], a: '90' }), 'sens_vide'], [S({ t: 'translation' }), 'incomplet'], [S({ t: '' }), 'vide']);
    if (b[0] === 'rotation') l.push([S(Object.assign({}, q.solution, { s: b[3] === 'direct' ? 'indirect' : 'direct' })), 'sens'], [S(Object.assign({}, q.solution, { a: '60' })), 'element']);
    if (b[0] === 'centrale') l.push([S({ t: 'rotation', r: q.solution.c, a: '180', s: 'direct' }), 'demi_tour'], [S({ t: 'centrale', c: n.filter(function (x) { return x !== q.solution.c; })[0] }), 'element']);
    if (b[0] === 'translation') l.push([S({ t: 'translation', v: q.solution.v[1] + q.solution.v[0] }), 'element']);
    if (b[0] === 'axiale') l.push([S({ t: 'axiale', d: n[0] + n[0] }), 'element']);
    return l;
  };
  T.autresJustes = function (q) {
    const s = q.solution, l = [];
    if (s.t === 'rotation') l.push(Object.assign({}, s, { a: String(360 - Number(s.a)), s: s.s === 'direct' ? 'indirect' : 'direct' }));
    if (s.t === 'axiale') l.push(Object.assign({}, s, { d: s.d[1] + s.d[0] }));
    return l;
  };
  T.saisie = function (q) {
    return { type: 'champs', touches: Object.keys(q.points).sort().concat('1234567890'.split('')), selon: T.SELON, champs: {
      t: { choix: [['translation', 'translation'], ['axiale', 'symétrie axiale'], ['centrale', 'symétrie centrale'], ['rotation', 'rotation (qui n’est pas une symétrie centrale)']], boutons: true, etiquette: 'Transformation' },
      v: { max: 2, etiquette: 'Vecteur : deux points' }, d: { max: 2, etiquette: 'Axe : deux points' }, c: { max: 1, etiquette: 'Centre de la symétrie' }, r: { max: 1, etiquette: 'Centre de la rotation' },
      a: { max: 3, etiquette: 'Angle en degrés' }, s: { choix: [['direct', 'direct'], ['indirect', 'indirect']], etiquette: 'Sens' } } };
  };
  T.phrase = function (q) {
    const s = q.solution;
    if (s.t === 'translation') return ['C’est la translation de ', MEP.vecteur(s.v), '.'];
    if (s.t === 'axiale') return ['C’est la symétrie d’axe (' + s.d + ').'];
    if (s.t === 'centrale') return ['C’est la symétrie de centre ' + s.c + '.'];
    return ['C’est la rotation de centre ' + s.r + ', d’angle ' + s.a + '°, dans le sens ' + s.s + '.'];
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
