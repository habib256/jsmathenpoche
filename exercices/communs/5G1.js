/*
 * exercices/communs/5G1.js — symétrie centrale : calculs, erreurs reconnues, quadrillages, aides
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const gc = MEP.gc = MEP.gc || {};
  const g5 = function () { return MEP.g5; }; // chargé avant (exercices/communs/6G5)

  /* ---------- Calculs ---------- */

  const arrondi = function (p) { return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; };
  gc.image = function (p, o) { return arrondi([2 * o[0] - p[0], 2 * o[1] - p[1]]); };
  gc.milieu = function (a, b) { return arrondi([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); };
  const dist = gc.dist = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); };
  // Les deux images par pliage : le long de la verticale, puis de l'horizontale qui passent par o.
  gc.pliages = function (p, o) { return [[2 * o[0] - p[0], p[1]], [p[0], 2 * o[1] - p[1]]]; };

  /* ---------- Un point à placer : q { A, O, S, noms: [A, O, S] } ---------- */

  gc.MESSAGES = {
    milieu: function (q) { return 'Tu as placé le milieu du segment [' + q.noms[0] + q.noms[1] + '] : attention à l’ordre des points !'; },
    ordre: function (q) { return 'Attention à l’ordre des points : le centre de la symétrie est ' + q.noms[1] + ' !'; },
    cote: function (q) { return 'Le symétrique doit être de l’autre côté du point ' + q.noms[1] + ' !'; },
    distance: function (q) { return 'Ton point est bien aligné avec ' + q.noms[0] + ' et ' + q.noms[1] + ', mais il n’est pas à la bonne distance de ' + q.noms[1] + ' !'; },
    aligne: function (q) { return 'Ton point est à la bonne distance de ' + q.noms[1] + ', mais les trois points ne sont pas alignés !'; },
    faux: 'Faux !'
  };
  gc.erreur = function (p, q, tol) {
    const A = q.A, O = q.O, d = dist(A, O), u = [(A[0] - O[0]) / d, (A[1] - O[1]) / d], v = [p[0] - O[0], p[1] - O[1]];
    const t = v[0] * u[0] + v[1] * u[1], ecart = Math.abs(v[0] * u[1] - v[1] * u[0]); // place le long de la droite (AO), et distance à cette droite
    if (dist(p, gc.milieu(A, O)) <= tol) return 'milieu';
    if (dist(p, gc.image(O, A)) <= tol) return 'ordre';
    if (ecart <= tol) return t > -tol ? 'cote' : 'distance';
    return Math.abs(dist(p, O) - d) <= tol ? 'aligne' : 'faux';
  };
  gc.expliquer = function (q) { return 'Le point ' + q.noms[1] + ' est le milieu du segment [' + q.noms[0] + q.noms[2] + '].'; };

  /* ---------- Un triangle : q { points, images, O, noms, nomsImages, nomO } ---------- */

  gc.MESSAGES_TRIANGLE = {
    pliage: function (q) { return 'Tu as retourné le triangle, comme dans un pliage. Il faut lui faire faire un demi-tour autour du point ' + q.nomO + ' !'; },
    inverse: 'Oui, mais tu as inversé les sommets !', un: 'Un des trois points est mal placé !', deux: 'Deux des trois points sont mal placés !', faux: 'Faux !'
  };
  gc.jugerTriangle = function (p, q, tol, presque) {
    const ecarts = p.map(function (x, i) { return dist(x, q.images[i]); }), bons = ecarts.filter(function (e) { return e <= tol; }).length;
    if (bons === p.length) return 'juste';
    if (Math.max.apply(null, ecarts) <= presque) return 'precision';
    if (q.images.every(function (s) { return p.some(function (x) { return dist(x, s) <= presque; }); })) return 'inverse';
    if ([0, 1].some(function (k) { return p.every(function (x, i) { return dist(x, gc.pliages(q.points[i], q.O)[k]) <= tol; }); })) return 'pliage';
    return bons ? (bons === p.length - 1 ? 'un' : 'deux') : 'faux';
  };
  gc.expliquerTriangle = function (q) {
    const l = [], fixe = [];
    q.points.forEach(function (p, i) { if (dist(p, q.O) < 0.1) fixe.push(i); else l.push('[' + q.noms[i] + q.nomsImages[i] + ']'); });
    return 'Le point ' + q.nomO + ' est le milieu des segments ' + g5().liste(l) + '.' + (fixe.length ? ' Le centre est son propre symétrique : ' + q.nomsImages[fixe[0]] + ' et ' + q.nomO + ' sont au même endroit.' : '');
  };
  gc.consigneTriangle = function (q) {
    return 'Place les points ' + g5().liste(q.nomsImages) + ', symétriques respectifs des points ' + g5().liste(q.noms) + ', afin d’obtenir le symétrique du triangle ' + q.noms.join('') + ' par rapport au point ' + q.nomO + '.';
  };
  gc.enlever = function (l, i) { return l.filter(function (x, k) { return k !== i; }); };

  /* ---------- Sur le quadrillage, 16 carreaux sur 10 ---------- */

  gc.pointGrille = function (exo) {
    return Object.assign({
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G5', 'exercices/communs/5G1'],
      remarques: { vide: 'Place le point sur le quadrillage !' },
      messages: gc.MESSAGES,
      verifier: function (q, r) { const p = r.point ? MEP.lirePoints(r.point)[0] : null; return !p ? 'vide' : dist(p, q.S) < 1e-6 ? 'juste' : gc.erreur(p, q, 0.01); },
      solution: function (q) { return { point: MEP.ecrirePoints([q.S]) }; },
      explication: gc.expliquer,
      saisie: function (q) {
        return { type: 'quadrillage', colonnes: g5().COLONNES, lignes: g5().LIGNES, champs: { point: { genre: 'point', etiquette: q.noms[2] } }, fond: g5().fondGrille([], [{ p: q.A, nom: q.noms[0] }, { p: q.O, nom: q.noms[1] }], false, [q.S]) };
      },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); }
    }, exo);
  };
  const CHAMPS = gc.CHAMPS = ['p1', 'p2', 'p3'];
  // tirage(numero, alea, O) : trois sommets ; q.centre : rang du sommet qui sert de centre, ou -1.
  gc.triangleGrille = function (exo) {
    let dessin = null; // le fond du quadrillage affiché, pour y tracer le triangle image à la correction
    const manquants = function (q, r) { return q.nomsImages.filter(function (n, i) { return !r[CHAMPS[i]]; }); };
    return Object.assign({
      questions: 5,
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G5', 'exercices/communs/5G1'],
      remarques: { vide: 'Place les trois points sur le quadrillage !', incomplet: function (q, r) { const m = manquants(q, r); return 'Il manque ' + (m.length > 1 ? 'les points ' : 'le point ') + g5().liste(m) + ' !'; } },
      messages: gc.MESSAGES_TRIANGLE,
      verifier: function (q, r) {
        const n = manquants(q, r).length;
        return n === 3 ? 'vide' : n ? 'incomplet' : gc.jugerTriangle(CHAMPS.map(function (c) { return MEP.lirePoints(r[c])[0]; }), q, 0.01, 0.01);
      },
      solution: function (q) { return CHAMPS.reduce(function (s, c, i) { s[c] = MEP.ecrirePoints([q.images[i]]); return s; }, {}); },
      explication: gc.expliquerTriangle,
      consigne: gc.consigneTriangle,
      saisie: function (q) {
        const pts = q.points.map(function (p, i) { return { p: p, nom: q.noms[i] }; }).concat(q.centre >= 0 ? [] : [{ p: q.O, nom: q.nomO }]);
        return { type: 'quadrillage', colonnes: g5().COLONNES, lignes: g5().LIGNES, champs: CHAMPS.reduce(function (s, c, i) { s[c] = { genre: 'point', etiquette: q.nomsImages[i] }; return s; }, {}),
          fond: function (g, place) { dessin = { g: g, place: place }; return g5().fondGrille([], pts, true, q.images)(g, place); } };
      },
      figure: function (q, zone, champ) {
        zone.append(champ('quadrillage'));
        return { lire: function (r) { return r; }, corriger: function () {
          if (dessin) MEP.svg('path', { d: 'M' + q.images.map(function (p) { return dessin.place(p[0], p[1]).join(' '); }).join('L') + 'Z', fill: 'none', stroke: '#1d6b32', 'stroke-width': 2.5, 'stroke-opacity': 0.45 }, dessin.g); // clair : les noms restent lisibles
        }, bloquer: function () {} };
      },
      regles: function (zone) { zone.append(MEP.html('p', {}, 'Choisis un nom de point sous le quadrillage, puis touche le quadrillage pour le placer. Tu peux commencer par n’importe quel sommet.')); }
    }, exo);
  };
  // Noms : A’ B’ C’ (primes), ou trois lettres nouvelles.
  gc.nommer = function (q, alea, primes) {
    const l = alea.lettres(primes ? 4 : 7);
    q.noms = l.slice(0, 3);
    q.nomsImages = primes ? q.noms.map(function (n) { return n + '’'; }) : l.slice(3, 6);
    q.nomO = q.centre >= 0 ? q.noms[q.centre] : l[l.length - 1];
    return q;
  };

  /* ---------- Segments à tracer : q { O, base, traits } ---------- */

  gc.imageSegment = function (s, o) { return [gc.image(s[0], o), gc.image(s[1], o)]; };
  gc.dessinerCentre = function (g, place, o, nom, d) {
    const p = place(o[0], o[1]);
    MEP.svg('circle', { cx: p[0], cy: p[1], r: 5.5, fill: '#a81414', stroke: '#fff', 'stroke-width': 2 }, g);
    MEP.texteSvg(g, p[0] + (d ? d[0] : 15), p[1] + (d ? d[1] : -15), nom || 'O', 'lettre').setAttribute('data-ancre', p.join(' '));
  };
  gc.saisieSegments = function (q, colonnes, lignes) {
    return { type: 'quadrillage', colonnes: colonnes, lignes: lignes, papier: 'points', champs: { figure: { genre: 'segments' } }, fond: function (g, place) {
      q.base.forEach(function (s) {
        MEP.svg('path', { 'class': 'trait epais', d: 'M' + place(s[0][0], s[0][1]).join(' ') + 'L' + place(s[1][0], s[1][1]).join(' ') }, g);
        if (!q.chiffres) s.forEach(function (p) { const e = place(p[0], p[1]); MEP.svg('circle', { cx: e[0], cy: e[1], r: 5, fill: '#1c2733' }, g); });
      });
      gc.dessinerCentre(g, place, q.O);
    } };
  };

  // Place du nom d'un centre : un coin dont la case reste blanche.
  gc.coinLibre = function (o, pleines) {
    const vues = pleines.map(function (c) { return c.join(); });
    return [[1, -1], [-1, -1], [1, 1], [-1, 1]].filter(function (k) { return vues.indexOf([o[0] + (k[0] - 1) / 2, o[1] + (k[1] - 1) / 2].join()) < 0; }).concat([[1, -1]])[0].map(function (v) { return 16 * v; });
  };

  /* ---------- Cases à colorier : q { cases, solution } ---------- */

  gc.imageCase = function (c, o) { return [2 * o[0] - c[0] - 1, 2 * o[1] - c[1] - 1]; };
  gc.exerciceCases = function (exo) {
    const moi = Object.assign({
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G6quadrillage', 'exercices/communs/6G5', 'exercices/communs/5G1'],
      remarques: { vide: 'Colorie des cases avant de valider !', peu: 'Tu n’as pas colorié assez de cases !', trop: 'Tu as colorié trop de cases !' },
      solution: function (q) { return { cases: MEP.ecrireCases(q.cases.map(function (c) { return moi.imageDe(q, c); })) }; },
      // Cases coloriées par l'élève ; celles qui étaient déjà coloriées ne comptent pas.
      siennes: function (q, r) { const deja = MEP.ecrireCases(q.cases).split(' '); return r.cases ? r.cases.split(' ').filter(function (c) { return deja.indexOf(c) < 0; }) : []; },
      mauvaises: function (q, r) { const s = moi.solution(q).cases.split(' '); return moi.siennes(q, r).filter(function (c) { return s.indexOf(c) < 0; }).length; },
      messages: { faux: function (q, r) { return MEP.g6.erreurs(moi.mauvaises(q, r)); } },
      verifier: function (q, r) {
        const n = moi.siennes(q, r).length;
        return !n ? 'vide' : n < q.cases.length ? 'peu' : n > q.cases.length ? 'trop' : moi.mauvaises(q, r) ? (moi.autre ? moi.autre(q, r) : 'faux') : 'juste';
      },
      explication: function (q) { return 'Chaque case déjà coloriée a sa symétrique : il ' + (q.cases.length > 1 ? 'faut donc colorier ' + MEP.g6.NOMBRES[q.cases.length] + ' cases.' : 'suffit donc de colorier une case.'); },
      saisie: function (q) { return MEP.g6.quadrillage('carreaux', { cases: { genre: 'cases' } }, function (g, place) { MEP.g6.dessinerCases(g, place, q.cases, 'quadrillage'); moi.dessiner(q, g, place, q.cases.concat(MEP.lirePoints(moi.solution(q).cases))); }); },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); }
    }, exo);
    return moi;
  };
  // n cases au hasard, dont aucune n'est la symétrique d'une autre ni d'elle-même ; les symétriques restent dans le quadrillage.
  gc.tirerCases = function (alea, n, image) {
    const l = [], vues = {};
    while (l.length < n) {
      const c = [alea.entier(0, 13), alea.entier(0, 7)], i = image(c);
      if (i[0] < 0 || i[1] < 0 || i[0] > 13 || i[1] > 7 || c.join() === i.join() || vues[c.join()]) continue;
      vues[c.join()] = vues[i.join()] = true;
      l.push(c);
    }
    return l;
  };

  gc.aideCases = function (zone) {
    const g6 = MEP.g6, O = [5, 2], c = [[1, 0], [3, 2]];
    g6.schemaQuadrillage(zone, 11, 4, 'carreaux', 'Deux cases et leurs symétriques par rapport au point M', function (g, place) {
      g6.dessinerCases(g, place, c, 'quadrillage');
      c.forEach(function (x) { const i = gc.imageCase(x, O), a = place(i[0], i[1]); MEP.svg('rect', { 'class': 'marque pleine', x: a[0] + 3, y: a[1] + 3, width: 34, height: 34 }, g); });
      g6.fleches(g, place, c.map(function (x) { const i = gc.imageCase(x, O); return [[x[0] + .5, x[1] + .5], [i[0] + .5, i[1] + .5]]; }));
      gc.dessinerCentre(g, place, O, 'M', [0, -20]);
    });
    g5().puces(zone, ['Ici, M est un centre de symétrie : après un demi-tour autour de M, la figure se superpose à elle-même.', 'Pour chaque case coloriée, cherche sa symétrique : compte les carreaux jusqu’au centre, à l’horizontale puis à la verticale, et refais le même déplacement de l’autre côté.']);
  };
  // Un segment, son milieu et le codage ; noms : [A, B, milieu]
  gc.dessinerMilieu = function (zone, l, h, A, B, O, noms) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + l + ' ' + h, 'class': 'schema', role: 'img', 'aria-label': noms[2] + ' est le milieu du segment [' + noms[0] + noms[1] + ']' }, zone), d = MEP.direction(A, B);
    g5().dessinerFeuille(svg, l, h, [], [A, B, O].map(function (p, i) { return { p: p, nom: noms[i] }; }), [[A, B]]);
    [A, B].forEach(function (p) { g5().marque(svg, gc.milieu(p, O), d, 2); });
    return svg;
  };

  /* ---------- Aides : d'autres figures que celles des questions ---------- */

  gc.aideDeplacement = function (zone) { // de E au centre M, puis de M à F
    const h = MEP.html, d = h('div', { style: 'max-width:440px;margin:0 auto' });
    zone.append(d);
    MEP.dessinerQuadrillage(d, { colonnes: 10, lignes: 6, titre: 'De E à M : 4 carreaux vers la droite et 2 vers le haut. De M à F : la même chose.', fond: function (g, place) {
      const chemin = function (a, b, c) {
        MEP.svg('path', { d: 'M' + [a, b, c].map(function (p) { return place(p[0], p[1]).join(' '); }).join('L'), fill: 'none', stroke: '#a81414', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, g);
        const m = gc.milieu(a, b), n = gc.milieu(b, c), u = place(m[0], m[1]), v = place(n[0], n[1]);
        MEP.texteSvg(g, u[0], u[1] + 16, '4', 'lettre'); MEP.texteSvg(g, v[0] + 14, v[1], '2', 'lettre');
      };
      chemin([1, 5], [5, 5], [5, 3]); chemin([5, 3], [9, 3], [9, 1]);
      MEP.formes([['point', [1, 5]], ['point', [5, 3]], ['point', [9, 1]], ['texte', [0.7, 4.55], 'E'], ['texte', [4.7, 2.5], 'M'], ['texte', [8.6, 0.6], 'F']])(g, place);
    } });
    g5().puces(zone, ['Compte les carreaux pour aller du point E au centre M : ici, 4 vers la droite, puis 2 vers le haut.', 'Refais le même déplacement en partant du centre M : tu arrives au point F.', 'F est le symétrique de E par rapport à M : M est le milieu du segment [EF].']);
  };
  gc.aideTriangle = function (zone, sommet) {
    const o = [6, 3], p = sommet ? [[1, 1], [6, 3], [3, 5]] : [[1, 2], [3, 1], [4, 5]];
    const noms = ['R', 'S', 'T'], i = p.map(function (x) { return gc.image(x, o); });
    const pts = p.concat(i).map(function (x, k) { return { p: x, nom: noms[k % 3] + (k > 2 ? '’' : '') }; }).filter(function (x, k) { return !(sommet && k === 4); }).concat(sommet ? [] : [{ p: o, nom: 'M' }]);
    const cotes = function (t) { return [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]; };
    g5().dessinAide(zone, 12, 6, 'Un triangle RST et son symétrique', [], pts, cotes(p).concat(cotes(i)));
    g5().puces(zone, sommet ? ['Ici, le centre de la symétrie est le sommet S du triangle.', 'Le centre est son propre symétrique : S et S’ sont au même endroit.', 'Pour R et T, compte les carreaux jusqu’à S, puis refais le même déplacement à partir de S.']
      : ['Construis le symétrique de chaque sommet, l’un après l’autre.', 'Compte les carreaux du sommet R jusqu’au centre M, puis refais le même déplacement à partir de M : tu obtiens R’.', 'M est le milieu de [RR’], de [SS’] et de [TT’].', 'Attention au nom de chaque image !']);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
