/*
 * exercices/communs/4G3s1calculs.js — distances et tangentes calculées avec Pythagore ou le cosinus (4G3s1ex5, 4G3s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const K = MEP.calculs43 = MEP.calculs43 || {};

  K.modules = ['nombres', 'figures', 'champs', 'choix', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G3s1calculs'];
  // Longueurs en centièmes de centimètre : q.l = { AB: 650 }. Angles en degrés entiers.
  const s = K.s = function (v) { return MEP.saisi(MEP.decimal(v, 2)); };
  const cm = K.cm = function (v) { return MEP.t4.enCm(MEP.decimal(v, 2).texte()); };
  const n = K.nom = function (q, r) { return MEP.t4.nom(q, r); };
  const carre = function (v) { return v * v; };

  /* ---------- Tirages ---------- */

  // Triplets pythagoriciens exacts au centième : m² − n², 2mn, m² + n², avec m et n en dixièmes ; [petit côté, grand côté, hypoténuse].
  let liste = null;
  K.triplets = function () {
    if (liste) return liste;
    liste = [];
    for (let m = 4; m < 34; m++) for (let i = 1; i < m; i++) {
      const a = m * m - i * i, b = 2 * m * i;
      liste.push([Math.min(a, b), Math.max(a, b), m * m + i * i]);
    }
    return liste;
  };
  K.triplet = function (alea, test) { return alea.un(K.triplets().filter(test)); };
  const ecartes = function (a, b, c) { return Math.abs(a - b) >= 50 && Math.abs(c - Math.max(a, b)) >= 50; };
  K.grandTriplet = function (alea) { return K.triplet(alea, function (t) { return t[1] >= 540 && t[1] <= 800 && t[0] >= 0.45 * t[1] && ecartes(t[0], t[1], t[2]) && t[2] < 1000; }); };
  // Triangle rectangle mesuré au millimètre : [petit côté, grand côté, hypoténuse].
  K.grandTriangle = function (alea) {
    for (;;) {
      const b = 10 * alea.entier(54, 80), a = 10 * Math.round(b * alea.entier(50, 80) / 1000), c = 10 * Math.round(Math.sqrt(a * a + b * b) / 10);
      if (ecartes(a, b, c) && c < 1000) return [a, b, c];
    }
  };
  // Cercle de centre O, de rayon OB, et A tel que (AB) soit tangente en B : { OA, OB, AB }.
  K.cercle = function (alea, exact) {
    if (exact) { const t = K.triplet(alea, function (t) { return t[2] <= 720 && [0, 1].some(function (i) { return t[i] >= 200 && t[i] <= 330 && t[1 - i] >= 250; }); }), i = t[0] >= 200 && t[0] <= 330 && t[1] >= 250 ? 0 : 1; return { OB: t[i], AB: t[1 - i], OA: t[2] }; }
    for (;;) {
      const ob = 10 * alea.entier(23, 30), oa = 10 * alea.entier(40, 70), ab = 10 * Math.round(Math.sqrt(oa * oa - ob * ob) / 10);
      if (ab >= 250 && Math.abs(ab - ob) >= 30) return { OB: ob, AB: ab, OA: oa };
    }
  };
  // Même figure, mais l'angle en B s'écarte de 90° de 5 à 7° (cosinus de 0,087 à 0,122).
  K.cerclePresque = function (alea) {
    for (;;) {
      const t = K.cercle(alea), oa = 10 * Math.round(Math.sqrt(carre(t.OB) + carre(t.AB) + alea.signe() * 2 * t.OB * t.AB * alea.entier(87, 122) / 1000) / 10);
      if (Math.abs(oa * oa - carre(t.OB) - carre(t.AB)) >= 0.16 * t.OB * t.AB && oa > t.AB && oa > t.OB) return { OB: t.OB, AB: t.AB, OA: oa };
    }
  };
  K.lettres = function (alea, roles, parmi) { const l = alea.parmi(roles.length, (parmi || 'ABCDEF').split('')), r = {}; roles.split('').forEach(function (c, i) { r[c] = l[i]; }); return r; };

  /* ---------- Figures : construites avec les longueurs de l'énoncé ---------- */

  // Rend { P, segments, droits (visibles dès le début), solution (codés à la correction), rond }. Unités : centièmes de centimètre.
  const cote = function (q, nom) { return q.l[nom] || q.l[nom[1] + nom[0]]; };
  const autre = function (h, c) { return Math.sqrt(h * h - c * c); };
  K.decrire = function (q) {
    const rad = Math.PI / 180;
    if (q.type === 'triangle') { // rectangle en A ; angle : mesure de l'angle en B
      let ab = cote(q, 'AB'), ac = cote(q, 'AC'), bc = cote(q, 'BC');
      if (q.angle) { ab = bc * Math.cos(q.angle * rad); ac = bc * Math.sin(q.angle * rad); }
      ab = ab || autre(bc, ac); ac = ac || autre(bc, ab);
      return { P: { A: [0, 0], B: [ab, 0], C: [0, -ac] }, segments: ['AB', 'AC', 'BC'], droits: ['BAC'] };
    }
    if (q.type === 'trois') { // trois longueurs, [BC] le plus grand côté
      const bc = q.l.BC, x = (carre(q.l.AB) + carre(bc) - carre(q.l.AC)) / 2 / bc;
      return { P: { A: [x, -autre(q.l.AB, x)], B: [0, 0], C: [bc, 0] }, segments: ['AB', 'AC', 'BC'], droits: [], solution: q.oui ? ['BAC'] : [] };
    }
    if (q.type === 'hauteur') {
      const ah = q.l.AH || autre(q.l.AC, q.l.CH), bh = autre(q.l.AB, ah), ch = q.l.CH || autre(q.l.AC, ah);
      return { P: { A: [0, -ah], B: [-bh, 0], C: [ch, 0], H: [0, 0] }, segments: ['AB', 'AC', 'BC', 'AH'], droits: ['AHB'].concat(q.droit ? ['BAC'] : []) };
    }
    // cercle de centre O passant par B
    let ob = q.l.OB, ab = q.l.AB, oa = q.l.OA;
    if (q.angles) {
      const a = (q.angles.A !== undefined ? q.angles.A : 90 - q.angles.O) * rad; // angle en A
      oa = oa || (ob ? ob / Math.sin(a) : ab / Math.cos(a));
      ob = oa * Math.sin(a); ab = oa * Math.cos(a);
    }
    if (!oa) oa = Math.sqrt(ob * ob + ab * ab);
    ob = ob || autre(oa, ab); ab = ab || autre(oa, ob);
    const x = (carre(ob) + carre(oa) - carre(ab)) / 2 / oa;
    return { P: { O: [0, 0], A: [oa, 0], B: [x, -autre(ob, x)] }, segments: ['OA', 'OB'], droites: ['AB'], droits: [], solution: q.oui === false ? [] : ['OBA'], rond: ['O', ob] };
  };
  const vers = function (a, b, k) { const d = MEP.g3.distance(a, b) || 1; return [a[0] + (b[0] - a[0]) / d * k, a[1] + (b[1] - a[1]) / d * k]; };
  K.figure = function (q, zone) {
    const T = MEP.t4, G = MEP.g3, d = K.decrire(q), P0 = d.P;
    if (q.miroir) Object.keys(P0).forEach(function (r) { P0[r][0] = -P0[r][0]; });
    const f = T.cadrer(T.tourner(P0, q.tour || 0), d.rond ? [d.rond] : [], [80, 60, 440, 280]), W = f.P;
    const svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de l’énoncé : les longueurs et les angles donnés sont écrits dessus'), noms = Object.keys(W), c = G.centre((W.O ? ['O', 'A', 'B'] : ['A', 'B', 'C']).map(function (r) { return W[r]; }));
    if (d.rond) T.cercle(svg, W[d.rond[0]], d.rond[1] * f.k);
    (d.droites || []).forEach(function (r) { T.droite(svg, W[r[0]], W[r[1]], 45, 60, ''); });
    d.segments.forEach(function (r) { MEP.svg('path', { 'class': 'trait', d: 'M' + W[r[0]].join(' ') + 'L' + W[r[1]].join(' ') }, svg); });
    const coder = function (l, ou) { if (l.length) G.dessiner(ou, { points: T.renommer(q, W), lettres: false, droits: l.map(function (r) { return n(q, r); }) }); };
    coder(d.droits, svg);
    if (W.O) MEP.croix(W.O[0], W.O[1], svg);
    // Longueurs : à l'extérieur du triangle ; la hauteur, du côté le plus large et près de H, loin des côtés du triangle.
    Object.keys(q.l).forEach(function (r) {
      if ((q.muettes || []).indexOf(r) >= 0) return;
      const oppose = r === 'AH' ? (G.distance(W.H, W.B) > G.distance(W.H, W.C) ? W.C : W.B) : r === 'CH' || r === 'BH' ? W.A : W[noms.filter(function (x) { return r.indexOf(x) < 0 && x !== 'H'; })[0]];
      const debut = r === 'AH' ? vers(W.H, W.A, 0.6 * G.distance(W.H, W.A)) : W[r[0]];
      T.cotePlace(svg, debut, W[r[1]], oppose, cm(q.l[r]));
    });
    Object.keys(q.angles || {}).forEach(function (r) { const v = r === 'A' ? ['O', 'B'] : ['A', 'B']; T.angle(svg, W[v[0]], W[r], W[v[1]], q.angles[r] + '°', 36); });
    if (q.angle) T.angle(svg, W.A, W.B, W.C, q.angle + '°', 36);
    if (q.cherche) { const v = { A: ['O', 'B'], O: ['A', 'B'] }[q.cherche]; T.angle(svg, W[v[0]], W[q.cherche], W[v[1]], '?', 36); }
    noms.forEach(function (r) {
      let p = r === 'H' ? vers(W.H, W.A, -20) : vers(W[r], c, r === 'O' && q.type === 'cercle' ? -20 : -22);
      // A est au bout de [OA], près de la droite (AB) : sa lettre va de l'autre côté de (OA).
      if (q.type === 'cercle' && r === 'A') { const d = G.distance(W.O, W.A), u = [(W.A[1] - W.O[1]) / d, (W.O[0] - W.A[0]) / d], z = (W.B[0] - W.A[0]) * u[0] + (W.B[1] - W.A[1]) * u[1] > 0 ? -1 : 1; p = [W.A[0] + z * 24 * u[0], W.A[1] + z * 24 * u[1]]; }
      if (q.type === 'cercle' && r === 'B') p = vers(W.B, W.O, -22);
      MEP.svg('text', { 'class': 'lettre', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', 'text-anchor': 'middle', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, svg, q.n[r]);
    });
    return { corriger: function () { if (d.solution) coder(d.solution, MEP.svg('g', { 'class': 'reponse-svg corrige' }, svg)); } };
  };

  /* ---------- Réponses ---------- */

  // q.genre : 'nombre' (q.calcul ; q.tol : '0,1', '1', ou '' pour une valeur exacte ; q.rang10 : décimales de la correction) ou 'ouinon' (q.oui).
  K.verifier = function (q, r) {
    if (q.genre === 'ouinon') return !r ? 'vide' : (r === 'oui') === q.oui ? 'juste' : 'faux';
    return MEP.comparerReels(r, q.calcul, q.tol ? { tolerance: q.tol } : {});
  };
  K.solution = function (q) { return q.genre === 'ouinon' ? (q.oui ? 'oui' : 'non') : MEP.saisi(MEP.arrondiReel(q.calcul, q.tol === '1' ? 0 : q.tol ? 1 : 2)); };
  K.resultat = function (q) { const v = MEP.arrondiReel(q.calcul, q.tol === '1' ? 0 : q.tol ? 1 : 2); return (MEP.reel(q.calcul).egale(v) ? ' = ' : ' ≈ ') + MEP.saisi(v); };
  K.net = function (q) { return MEP.loinDuMilieu(q.calcul, q.tol === '1' ? 0 : 1); };
  K.saisie = function (q) {
    if (q.genre === 'ouinon') return { type: 'choix', colonnes: 2, choix: [['oui', 'Oui'], ['non', 'Non']] };
    return { type: 'champs', touches: q.tol === '1' ? '1234567890'.split('') : MEP.t4.DECIMAL, max: 5, champs: { reponse: { etiquette: 'Réponse' } } };
  };
  K.exemples = function (q) {
    if (q.genre === 'ouinon') return [[q.oui ? 'non' : 'oui', 'faux']];
    const v = MEP.arrondiReel(q.calcul, 1), l = (q.pieges || []).map(function (c) { return [MEP.saisi(MEP.arrondiReel(c, q.tol === '1' ? 0 : q.tol ? 1 : 2)), 'faux']; });
    if (q.tol !== '1') l.push([MEP.saisi(v.plus('0,3')), 'faux'], ['3,', 'ecriture']); else l.push([MEP.saisi(MEP.arrondiReel(q.calcul, 0).plus(3)), 'faux']);
    return l;
  };
  K.autresJustes = function (q) { // toute valeur approchée à une unité du rang près
    if (!q.tol) return [];
    const r = q.tol === '1' ? 0 : 1, u = q.tol, v = MEP.reel(q.calcul), sol = K.solution(q), t = [v.tronque(r), v.tronque(r).plus(u), v.arrondi(r + 1)], vus = {};
    return t.map(function (x) { return MEP.saisi(x); }).concat(sol + '7', sol.replace(/\d$/, function (c) { return String((Number(c) + 1) % 10); })).filter(function (x) { return x.length <= 5 && K.verifier(q, x) === 'juste' && (r || x.indexOf(',') < 0) && x !== K.solution(q) && !vus[x] && (vus[x] = true); });
  };
  K.remarques = { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' };
  K.precision = function (q) { return MEP.html('p', { 'class': 'mode' }, q.tol === '1' ? 'Donne une valeur approchée au degré près.' : q.tol ? 'Donne une valeur approchée au millimètre près.' : 'Donne la valeur exacte.'); };
  K.donne = function (q, l) { return l.map(function (r) { return MEP.t4.egal(n(q, r), cm(q.l[r])); }); };
  K.phrase = function (textes) { return MEP.html('p', {}, textes); };
  K.unite = function (champ, u) { return MEP.html('span', { style: 'white-space:nowrap' }, [champ, String.fromCharCode(160) + (u || 'cm') + (u === '°' ? '' : '.')]); };
  K.distance = function (q, champ, point, droite) {
    return K.phrase(['La distance du point ' + n(q, point) + ' à la droite (' + n(q, droite) + ') est ' + (q.tol ? 'environ égale à ' : 'égale à '), K.unite(champ('reponse'))]);
  };

  /* ---------- Corrections ---------- */

  K.lignes = function (l) { return l.map(MEP.t4.ligne); };
  K.f = function (t, champ) { return MEP.formule(t, champ); };
  // Triangle sab rectangle en « droit » : on cherche un côté. K.pythagore(q, 'BAC', 'AC', …) : sommet de l'angle droit au milieu.
  K.pythagore = function (q, triangle, cherche, resultat) {
    const h = triangle[0] + triangle[2], c1 = triangle[1] + triangle[0], c2 = triangle[1] + triangle[2], N = function (r) { return n(q, r); }, t = function (r) { return s(q.l[r] || q.l[r[1] + r[0]]); };
    const memes = function (a, b) { return a === b || a === b[1] + b[0]; }, connu = memes(cherche, c1) ? c2 : c1, res = resultat || K.resultat(q);
    const l = [['Le triangle ' + N(triangle) + ' est rectangle en ' + N(triangle[1]) + '. D’après le théorème de Pythagore :'], [K.f(N(h) + '² = ' + N(c1) + '² + ' + N(c2) + '²'), '.']];
    l.push(memes(cherche, h) ? ['Donc ', K.f(N(h) + ' = √(' + t(c1) + '² + ' + t(c2) + '²)' + res), ' cm.'] : ['Donc ', K.f(N(cherche) + '² = ' + N(h) + '² − ' + N(connu) + '²'), ',']);
    if (!memes(cherche, h)) l.push(['donc ', K.f(N(cherche) + ' = √(' + t(h) + '² − ' + t(connu) + '²)' + res), ' cm.']);
    return l;
  };
  // Comparer le carré du plus grand côté et la somme des deux autres.
  K.comparer = function (q, grand, c1, c2) {
    const N = function (r) { return n(q, r); }, v = function (r) { return MEP.decimal(q.l[r] * q.l[r], 4); }, somme = v(c1).plus(v(c2));
    return [[K.f(N(grand) + '² = ' + s(q.l[grand]) + '² = ' + MEP.saisi(v(grand)))], [K.f(N(c1) + '² + ' + N(c2) + '² = ' + s(q.l[c1]) + '² + ' + s(q.l[c2]) + '² = ' + MEP.saisi(somme))]];
  };

  /* ---------- Aides ---------- */

  const dessin = function (zone, points, droit, textes, nom) {
    const T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 400, 180], nom, 'schema');
    G.dessiner(svg, { points: points, polygones: [Object.keys(points).join('')], droits: [droit] });
    textes.forEach(function (t) { T.cotePlace(svg, points[t[0][0]], points[t[0][1]], points[t[1]], t[2]); });
    return svg;
  };
  K.liste = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); }))); };
  K.aideDistance = 'La distance d’un point à une droite est la longueur du segment qui joint ce point à la droite, perpendiculairement.';
  K.aideTangente = 'Une droite tangente à un cercle est perpendiculaire au rayon au point de contact.';
  K.aidePythagore = function (zone, debut, fin) {
    dessin(zone, { L: [70, 140], O: [70, 30], Z: [300, 140] }, 'OLZ', [['LO', 'Z', '3 cm'], ['LZ', 'O', '5 cm']], 'Triangle LOZ rectangle en L');
    K.liste(zone, [debut, ['Théorème de Pythagore : LOZ est rectangle en L, donc ', K.f('OZ² = LO² + LZ²'), '. L’hypoténuse [OZ] est le côté opposé à l’angle droit.'],
      ['On connaît LO et LZ : ', K.f('OZ² = 3² + 5² = 34'), ', donc ', K.f('OZ = √34 ≈ 5,8'), ' cm.'],
      ['Si l’on connaît plutôt OZ = 13 cm et LO = 5 cm : ', K.f('LZ² = 13² − 5² = 144'), ', donc ', K.f('LZ = √144 = 12'), ' cm.']].filter(Boolean).concat(fin || []));
  };
  K.aideReciproque = [['Pour savoir si un triangle est rectangle, calcule le carré du plus grand côté, puis la somme des carrés des deux autres côtés.'],
    ['S’ils sont égaux, le triangle est rectangle (réciproque du théorème de Pythagore). S’ils sont différents, il ne l’est pas.']];
  K.aideCosinus = function (zone, l) {
    dessin(zone, { T: [70, 140], S: [70, 30], R: [300, 140] }, 'STR', [], 'Triangle RST rectangle en T');
    K.liste(zone, l);
  };

  /* ---------- Exercice ---------- */

  // d : id, titre, tirer, consigne, explication, aide ; un essai pour « oui ou non », deux sinon, comme dans l'original (question en un seul temps).
  K.exercice = function (d) {
    const corps = { figure: K.figure, saisie: K.saisie, verifier: K.verifier, solution: K.solution, exemples: K.exemples, autresJustes: K.autresJustes, consigne: d.consigne, explication: d.explication };
    Object.keys(corps).forEach(function (c) { if (d.propres && d.propres[c]) { const base = corps[c]; corps[c] = function (q) { return q.genre === 'relation' ? d.propres[c].apply(null, arguments) : base.apply(null, arguments); }; } });
    const exo = { id: d.id, titre: d.titre, questions: 5, essais: 2, modules: K.modules.concat(d.modules || []), outils: ['calculatrice-scientifique', 'brouillon'], calculatrice: d.calculatrice,
      remarques: Object.assign({}, K.remarques, d.remarques), messages: Object.assign({ faux: 'Faux !' }, d.messages), preparer: d.preparer, tirer: d.tirer, aide: d.aide };
    if (!d.parTemps) return Object.assign(exo, corps);
    exo.temps = function (q) { return [Object.assign({ essais: q.genre === 'ouinon' ? 1 : 2 }, corps)]; };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
