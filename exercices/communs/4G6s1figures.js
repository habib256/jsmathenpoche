/*
 * exercices/communs/4G6s1figures.js — triangles, droites et points remarquables : figures, lecture des noms, aides
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const F = MEP.fig4G6 = {};
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  F.p = function () { return h('p', {}, [].slice.call(arguments)); };

  /* ---------- Calculs ---------- */

  const dist = F.dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  F.sur = function (a, b, t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  F.milieu = function (a, b) { return F.sur(a, b, .5); };
  F.pied = function (p, a, b) { const u = [b[0] - a[0], b[1] - a[1]]; return F.sur(a, b, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])); };
  F.croise = function (a, b, c, d) { return MEP.g3.croisement(a, b, c, d); };
  F.tourner = function (P, degres, miroir) {
    const c = Math.cos(degres * Math.PI / 180), s = Math.sin(degres * Math.PI / 180), Q = {};
    Object.keys(P).forEach(function (n) { const x = miroir ? -P[n][0] : P[n][0], y = P[n][1]; Q[n] = [x * c - y * s, x * s + y * c]; });
    return Q;
  };
  const loinDroite = function (p, a, b) { return dist(p, F.pied(p, a, b)); };
  const loinSegment = function (p, a, b) {
    const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1] || 1);
    return dist(p, F.sur(a, b, Math.max(0, Math.min(1, t))));
  };
  const angleDroites = function (a, b, c, d) { const e = Math.abs(MEP.direction(a, b) - MEP.direction(c, d)) % 180; return Math.min(e, 180 - e); };

  // Les quatre centres d'un triangle.
  F.centre = function (nom, a, b, c) {
    const perp = function (p, q, m) { return [m[0] - (q[1] - p[1]), m[1] + (q[0] - p[0])]; };
    if (nom === 'gravite') return [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
    if (nom === 'inscrit') { const x = dist(b, c), y = dist(a, c), z = dist(a, b), s = x + y + z; return [(x * a[0] + y * b[0] + z * c[0]) / s, (x * a[1] + y * b[1] + z * c[1]) / s]; }
    if (nom === 'orthocentre') return F.croise(a, perp(b, c, a), b, perp(a, c, b));
    const m = F.milieu(a, b), n = F.milieu(a, c);
    return F.croise(m, perp(a, b, m), n, perp(a, c, n));
  };

  // Écart (0 : exact) entre la droite (uv) et chacune des douze droites remarquables du triangle t : [[nature, sommet, écart], …]
  F.ecarts = function (P, t, d, e) {
    const u = P[d], v = P[e];
    const l = [], taille = Math.max(dist(P[t[0]], P[t[1]]), dist(P[t[0]], P[t[2]]), dist(P[t[1]], P[t[2]]));
    t.split('').forEach(function (n, i) {
      const S = P[n], U = P[t[(i + 1) % 3]], V = P[t[(i + 2) % 3]], M = F.milieu(U, V), H = [S[0] - (V[1] - U[1]), S[1] + (V[0] - U[0])], K = F.sur(U, V, dist(S, U) / (dist(S, U) + dist(S, V)));
      const par = loinDroite(S, u, v) / taille * 100;
      l.push(['mediane', n, par + angleDroites(u, v, S, M)], ['hauteur', n, par + angleDroites(u, v, S, H)], ['bissectrice', n, par + angleDroites(u, v, S, K)],
        ['mediatrice', n, loinDroite(M, u, v) / taille * 100 + angleDroites(u, v, S, H)]);
    });
    return l;
  };
  // La droite est exactement la droite voulue, et n'est pas près d'en être une autre.
  F.claire = function (P, t, u, v, nature, sommet, marge) {
    return F.ecarts(P, t, u, v).every(function (e) { return e[0] === nature && e[1] === sommet ? e[2] < 1e-3 : e[2] > (marge || 7); });
  };

  /* ---------- Dessin ---------- */

  // Agrandit les points pour remplir le cadre.
  F.poser = function (P, L, H, marge) {
    const n = Object.keys(P), xs = n.map(function (k) { return P[k][0]; }), ys = n.map(function (k) { return P[k][1]; }), m = marge || 40;
    const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    const k = Math.min((L - 2 * m) / (x1 - x0 || 1), (H - 2 * m) / (y1 - y0 || 1)), Q = {};
    n.forEach(function (c) { Q[c] = [Math.round(((L - k * (x1 + x0)) / 2 + k * P[c][0]) * 100) / 100, Math.round(((H - k * (y1 + y0)) / 2 + k * P[c][1]) * 100) / 100]; });
    return Q;
  };
  F.lisible = function (P, L, H, marge, ecart) { // les points nommés ne se touchent pas
    const Q = F.poser(P, L, H, marge), n = Object.keys(Q).filter(function (k) { return /[A-Z1-9]/.test(k); });
    return n.every(function (a, i) { return n.every(function (b, j) { return j <= i || dist(Q[a], Q[b]) >= ecart; }); });
  };
  const bouts = function (a, b, L, H) { // partie visible de la droite (ab), à 12 du bord
    let t0 = -1e9, t1 = 1e9;
    [[0, L], [1, H]].forEach(function (c) {
      const d = b[c[0]] - a[c[0]];
      if (Math.abs(d) < 1e-9) return;
      const u = (12 - a[c[0]]) / d, v = (c[1] - 12 - a[c[0]]) / d;
      t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
    });
    return [F.sur(a, b, t0), F.sur(a, b, t1)];
  };
  // f : ce que lit MEP.g3.dessiner (points d'un caractère, polygones, segments, tirets, marques, droits, angles, mesures), et
  //   titre ; L, H, marge ; lignes [[deux points, nom]] : droites entières ; forte 'xy' : droite mise en valeur, avec forteNom ;
  //   ronds : un rond sur chaque point nommé ; noms { P: 'A’' } ; un point en minuscule reste sans nom ; paralleles [['AB', 'CD'], …] : flèches sur les côtés ; arcs [[centre, point]] : demi-cercle ;
  //   textes [[point, 'x']] : nom écrit près d'un point sans nom ; legende : textes sous la figure ; classe 'schema'.
  F.figure = function (zone, f) {
    const G = MEP.g3, L = f.L || 640, H = f.H || 340, P = F.poser(f.points, L, H, f.marge), svg = G.feuille(zone, [0, 0, L, H], f.titre, f.classe), traits = [], points = [], sans = {};
    const lignes = (f.lignes || []).concat(f.forte ? [[f.forte, f.forteNom, true]] : []).map(function (l) { return { b: bouts(P[l[0][0]], P[l[0][1]], L, H), nom: l[1], forte: l[2] }; });
    lignes.forEach(function (l) {
      traits.push(l.b);
      MEP.svg('line', { x1: l.b[0][0].toFixed(1), y1: l.b[0][1].toFixed(1), x2: l.b[1][0].toFixed(1), y2: l.b[1][1].toFixed(1), stroke: l.forte ? '#0b4f9e' : '#1c2733', 'stroke-width': l.forte ? 3.5 : 1.8, 'class': l.forte ? 'forte' : 'ligne' }, svg);
    });
    (f.arcs || []).forEach(function (c) {
      const a = P[c[1]], o = P[c[0]], b = [2 * o[0] - a[0], 2 * o[1] - a[1]], r = dist(o, a).toFixed(1);
      MEP.svg('path', { 'class': 'trait', fill: 'none', d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + b.join(' ') }, svg);
      for (let i = 0; i < 12; i++) { const d = MEP.direction(o, a); traits.push([MEP.polaire(o[0], o[1], +r, d + 15 * i), MEP.polaire(o[0], o[1], +r, d + 15 * i + 15)]); }
    });
    Object.keys(P).forEach(function (n) { sans[n] = null; });
    G.dessiner(svg, Object.assign({}, f, { points: P, lettres: sans }));
    (f.polygones || []).forEach(function (n) { n.split('').forEach(function (c, i) { traits.push([P[c], P[n[(i + 1) % n.length]]]); }); });
    (f.segments || []).concat(f.tirets || []).forEach(function (s) { traits.push([P[s[0]], P[s[1]]]); });
    Object.keys(f.marques || {}).forEach(function (s) { points.push(F.milieu(P[s[0]], P[s[1]])); });
    (f.droits || []).forEach(function (n) {
      const s = P[n[1]], u = [n[0], n[2]].map(function (c) { const d = dist(P[c], s); return [(P[c][0] - s[0]) / d * 9, (P[c][1] - s[1]) / d * 9]; });
      points.push([s[0] + u[0][0] + u[1][0], s[1] + u[0][1] + u[1][1]]);
    });
    Object.keys(f.angles || {}).forEach(function (n) {
      const s = P[n[1]], d = MEP.direction(s, P[n[0]]), e = ((MEP.direction(s, P[n[2]]) - d + 540) % 360 + 360) % 360 - 180;
      points.push(MEP.polaire(s[0], s[1], (f.angles[n].rayon || 24) + (f.angles[n].texte ? 19 : 0), d + e / 2), MEP.polaire(s[0], s[1], 14, d + e / 2));
    });
    // Flèches sur des côtés parallèles : une sur les deux premiers, deux sur les suivants.
    (f.paralleles || []).forEach(function (paire, k) {
      paire.forEach(function (s) {
        const a = P[s[0]], b = P[s[1]], d = dist(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], m = F.milieu(a, b);
        points.push(m);
        for (let i = 0; i <= k; i++) {
          const x = m[0] + u[0] * 9 * (i - k / 2 + .5), y = m[1] + u[1] * 9 * (i - k / 2 + .5);
          MEP.svg('path', { 'class': 'trait codage', fill: 'none', d: 'M' + (x - 9 * u[0] - 8 * u[1]).toFixed(1) + ' ' + (y - 9 * u[1] + 8 * u[0]).toFixed(1) + 'L' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + (x - 9 * u[0] + 8 * u[1]).toFixed(1) + ' ' + (y - 9 * u[1] - 8 * u[0]).toFixed(1) }, svg);
        }
      });
    });
    // Chaque nom va là où il y a le plus de place autour de son point.
    const nommes = Object.keys(P).filter(function (n) { return /[A-Z]/.test(n); }).map(function (n) { return P[n]; });
    if (f.ronds) nommes.forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 4, fill: '#0b4f9e' }, svg); });
    const ecrits = [], large = function (t) { return 5 + 5 * t.length; };
    const placer = function (depart, texte, loins, classe) {
      let mieux = null, note = -1e9;
      loins.forEach(function (r) {
        for (let i = 0; i < 24; i++) {
          const q = MEP.polaire(depart[0], depart[1], r + large(texte) - 10, i * 15 + 7), w = large(texte);
          if (q[0] < w || q[0] > L - w || q[1] < 11 || q[1] > H - 11) continue;
          const pres = Math.min.apply(null, traits.map(function (t) { return loinSegment(q, t[0], t[1]); }).concat(points.map(function (p) { return dist(p, q) - 3; }), ecrits.map(function (e) { return dist(e, q) - 9; }), [99]));
          const autre = Math.min.apply(null, [99].concat(nommes.map(function (p) { const e = dist(p, q); return dist(p, depart) < 1 ? 99 : e; })));
          const v = Math.min(pres, w + 6) - .12 * r - (autre < dist(q, depart) + 8 ? 6 : 0); // plus près de son point que des autres
          if (v > note) { note = v; mieux = q; }
        }
      });
      if (!mieux) mieux = depart;
      ecrits.push(mieux);
      G.ecrire(mieux, texte, svg, classe || 'lettre');
    };
    Object.keys(P).forEach(function (n) { if (/[A-Z]/.test(n)) placer(P[n], f.noms && f.noms[n] || n, [18, 22, 27, 33]); });
    (f.textes || []).forEach(function (t) { placer(P[t[0]], t[1], [16, 20]); });
    lignes.forEach(function (l) { if (l.nom) { // du côté le plus éloigné des points
      const proche = function (p) { return Math.min.apply(null, Object.keys(P).map(function (n) { return dist(P[n], p); })); };
      const b = proche(l.b[0]) > proche(l.b[1]) ? l.b : [l.b[1], l.b[0]];
      placer(F.sur(b[0], b[1], 14 / dist(b[0], b[1])), l.nom, [18, 23, 28]);
    } });
    if (f.legende) zone.append(h('div', { 'class': 'legende-figure', style: 'padding:0 14px 8px' }, f.legende.map(function (t) { return F.p(t); })));
    return svg;
  };

  /* ---------- Droites remarquables ---------- */

  F.NATURES = [['mediane', 'une médiane'], ['hauteur', 'une hauteur'], ['mediatrice', 'une médiatrice'], ['bissectrice', 'une bissectrice']];
  F.nomNature = { mediane: 'médiane', hauteur: 'hauteur', mediatrice: 'médiatrice', bissectrice: 'bissectrice' };
  F.autres = function (t, s) { return t.split('').filter(function (n) { return n !== s; }).sort().join(''); };
  // Triangle t (trois lettres), droite issue de s ou relative au côté opposé, avec son codage. x, y : points sans nom.
  F.codee = function (P, t, nature, s) {
    const a = F.autres(t, s), U = a[0], V = a[1], S = P[s], Q = Object.assign({}, P), f = { points: Q, polygones: [t], marques: {}, droits: [], angles: {}, tirets: [] };
    if (nature === 'bissectrice') {
      Q.x = F.sur(P[U], P[V], dist(S, P[U]) / (dist(S, P[U]) + dist(S, P[V])));
      f.angles[U + s + 'x'] = { traits: 1, rayon: 34 }; f.angles['x' + s + V] = { traits: 1, rayon: 40 };
      f.forte = s + 'x';
    } else if (nature === 'hauteur') {
      Q.x = F.pied(S, P[U], P[V]);
      const pres = dist(Q.x, P[U]) < dist(Q.x, P[V]) ? U : V, loin = pres === U ? V : U, dehors = dist(Q.x, P[loin]) > dist(P[U], P[V]);
      if (dehors) f.tirets.push(pres + 'x');
      f.droits.push(s + 'x' + loin);
      f.forte = s + 'x';
    } else {
      Q.x = F.milieu(P[U], P[V]);
      f.marques[U + 'x'] = 1; f.marques['x' + V] = 1;
      if (nature === 'mediane') f.forte = s + 'x';
      else { Q.y = [Q.x[0] - (P[V][1] - P[U][1]) * .3, Q.x[1] + (P[V][0] - P[U][0]) * .3]; if (F.dist(S, Q.y) > F.dist(S, Q.x)) Q.y = F.sur(Q.x, Q.y, -1); f.droits.push(U + 'xy'); f.forte = 'xy'; }
    }
    return f;
  };
  // Nom attendu ; forme : 'issue' (d'un sommet) ou 'relative' (à un côté).
  F.element = function (q) { const a = F.autres(q.t, q.s); return q.nature === 'bissectrice' ? a[0] + q.s + a[1] : q.nature === 'mediatrice' || q.forme === 'relative' ? '[' + a + ']' : q.s; };
  F.debut = function (q) {
    return q.nature === 'bissectrice' ? 'C’est la bissectrice de l’angle ' : q.nature === 'mediatrice' ? 'C’est la médiatrice du côté ' :
      'C’est la ' + F.nomNature[q.nature] + (q.forme === 'relative' ? ' relative au côté ' : ' issue du sommet ');
  };
  F.jugerElement = function (q, r) {
    if (!r) return 'vide';
    const but = F.element(q), seul = /^[A-Z]$/.test(r), genre = but.length === 1 ? 'point' : but[0] === '[' ? 'segment' : 'angle';
    if (genre === 'point') return !seul ? 'point' : r === but ? 'juste' : 'faux';
    if (genre === 'angle' && seul) return r === q.s ? 'juste' : 'faux'; // l'angle d'un triangle se nomme aussi par son sommet
    const c = MEP.comparerNoms(r, but, genre).code;
    return c === 'juste' ? 'juste' : c === 'faux' || c === 'sommet' ? 'faux' : genre;
  };
  // Remarques utiles à la question : selon ce qu'il faut nommer.
  F.remarquesDe = function (q) { const b = F.element(q), g = b.length === 1 ? 'point' : b[0] === '[' ? 'segment' : 'angle', r = { vide: F.REMARQUES.vide }; r[g] = F.REMARQUES[g]; return r; };
  F.REMARQUES = { vide: 'Il faut donner une réponse !', point: 'Un sommet se note avec une seule lettre.', segment: 'Un côté se note avec deux lettres entre crochets.', angle: 'Un angle se note avec trois lettres, sans crochets ni parenthèses.' };
  F.expliquer = function (q) {
    const a = F.autres(q.t, q.s), d = 'La droite ' + q.droite + ' ';
    return d + { mediane: 'passe par le sommet ' + q.s + ' et par le milieu du côté opposé [' + a + '] : c’est la médiane issue de ' + q.s + ', relative au côté [' + a + '].',
      hauteur: 'passe par le sommet ' + q.s + ' et est perpendiculaire à (' + a + ') : c’est la hauteur issue de ' + q.s + ', relative au côté [' + a + '].',
      mediatrice: 'est perpendiculaire à [' + a + '] et passe par son milieu : c’est la médiatrice du côté [' + a + '].',
      bissectrice: 'partage l’angle de sommet ' + q.s + ' en deux angles de même mesure : c’est la bissectrice de cet angle.' }[q.nature];
  };
  // Les deux temps de la question : nature de la droite, puis sommet, côté ou angle.
  F.temps = function (q, lettres) {
    return [
      { titre: 'Nature de la droite', consigne: 'Dans le triangle ' + q.nom + ', la droite ' + q.droite + ' est :', saisie: { type: 'choix', choix: F.NATURES, colonnes: 2 }, echec: 'clore',
        verifier: function (q, r) { return !r ? 'vide' : r === q.nature ? 'juste' : 'faux'; }, messages: { faux: 'Non !' }, solution: function (q) { return q.nature; }, explication: function (q) { return F.expliquer(q); } },
      { titre: 'Complète', consigne: F.debut(q) + '{reponse}.', saisie: { type: 'champs', touches: lettres.concat('[', ']', '(', ')'), max: 4, majuscules: true }, remarques: F.remarquesDe(q),
        verifier: function (q, r) { return F.jugerElement(q, r); }, messages: { faux: 'Non !' }, solution: function (q) { return F.element(q); },
        exemples: function (q) {
          const b = F.element(q), a = F.autres(q.t, q.s), l = [[b.length === 1 ? a[0] : b[0] === '[' ? '[' + q.s + a[0] + ']' : q.s + a, 'faux']];
          return l.concat(b.length === 1 ? [['[' + a + ']', 'point']] : b[0] === '[' ? [[a, 'segment'], ['(' + a + ')', 'segment'], [q.s, 'segment']] : [[a, 'angle'], [a[0], 'faux'], ['[' + a + ']', 'angle']]);
        },
        autresJustes: function (q) { const b = F.element(q), a = F.autres(q.t, q.s); return b.length === 1 ? [] : b[0] === '[' ? ['[' + a[1] + a[0] + ']'] : [a[1] + q.s + a[0], q.s]; },
        explication: function (q) { return F.expliquer(q); } }
    ];
  };

  /* ---------- Aides ---------- */

  const MODELE = { E: [0, 0], F: [260, 0], G: [80, -150] };
  F.DEFINITIONS = {
    mediane: 'La médiane passe par un sommet et par le milieu du côté opposé.', hauteur: 'La hauteur passe par un sommet et est perpendiculaire au côté opposé. Elle peut être en dehors du triangle.',
    mediatrice: 'La médiatrice d’un côté passe par le milieu de ce côté et lui est perpendiculaire.', bissectrice: 'La bissectrice partage un angle en deux angles de même mesure.'
  };
  const grille = function (zone, liste) { const g = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));grid-gap:10px' }); liste.forEach(function (faire) { const c = h('div'); faire(c); g.append(c); }); zone.append(g); };
  F.modele = function (zone, nature, tri) {
    F.figure(zone, Object.assign(F.codee(tri || MODELE, 'EFG', nature, 'G'), { L: 300, H: 210, marge: 34, classe: 'schema', titre: 'Triangle EFG et ' + F.nomNature[nature] }));
  };
  F.aideDroites = function (zone, noms) {
    zone.append(F.p('Exemples dans le triangle EFG :'));
    grille(zone, ['mediane', 'hauteur', 'mediatrice', 'bissectrice'].map(function (n) { return function (c) {
      F.modele(c, n);
      c.append(F.p(h('strong', {}, F.nomNature[n][0].toUpperCase() + F.nomNature[n].slice(1)), ' : ' + F.DEFINITIONS[n]));
      if (noms) c.append(F.p({ mediane: 'Ici : médiane issue de G, relative au côté [EF].', hauteur: 'Ici : hauteur issue de G, relative au côté [EF].', mediatrice: 'Ici : médiatrice du côté [EF].', bissectrice: 'Ici : bissectrice de l’angle EGF, de sommet G.' }[n]));
    }; }));
  };
  F.CENTRES = { circonscrit: ['le centre du cercle circonscrit', 'médiatrices', 'mediatrice'], orthocentre: ['l’orthocentre', 'hauteurs', 'hauteur'], gravite: ['le centre de gravité', 'médianes', 'mediane'], inscrit: ['le centre du cercle inscrit', 'bissectrices', 'bissectrice'] };
  F.aideCentres = function (zone, seulement) {
    zone.append(F.p('Deux droites remarquables de la même sorte suffisent pour trouver le point. Exemples dans le triangle EFG :'));
    grille(zone, (seulement || Object.keys(F.CENTRES)).map(function (n) { return function (c) {
      const T = { E: [0, 0], F: [260, 0], G: [95, -165] }, a = F.codee(T, 'EFG', F.CENTRES[n][2], 'G'), b = F.codee(T, 'EFG', F.CENTRES[n][2], 'E'), f = { polygones: ['EFG'], L: 300, H: 220, marge: 34, classe: 'schema' }, m = function (t) { return t.replace(/x/g, 'u').replace(/y/g, 'v'); };
      f.points = Object.assign({}, a.points, { u: b.points.x }); if (b.points.y) f.points.v = b.points.y;
      f.points.o = F.centre(n, T.E, T.F, T.G);
      f.lignes = [[a.forte], [m(b.forte)]];
      f.droits = a.droits.concat(b.droits.map(m)); f.marques = Object.assign({}, a.marques); f.angles = Object.assign({}, a.angles);
      Object.keys(b.marques).forEach(function (k) { f.marques[m(k)] = 2; });
      Object.keys(b.angles).forEach(function (k) { f.angles[m(k)] = Object.assign({}, b.angles[k], { traits: 2 }); });
      f.titre = 'Triangle EFG : deux ' + F.CENTRES[n][1] + ' et leur point commun';
      const svg = F.figure(c, f), o = F.poser(f.points, 300, 220, 34).o;
      MEP.svg('circle', { cx: o[0], cy: o[1], r: 5, fill: '#a81414' }, svg);
      const t = F.CENTRES[n][0];
      c.append(F.p(h('strong', {}, t[0].toUpperCase() + t.slice(1)), ' est le point de concours des ' + F.CENTRES[n][1] + '.'));
    }; }));
  };
})(typeof window !== 'undefined' ? window : global);
