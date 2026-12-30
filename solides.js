/*
 * solides.js — solides : description exacte, perspective, arêtes cachées, sections planes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/solides.md. Réponses au doigt : solides-saisies.js. Patrons : patrons.js.
// Repère d'un solide : x vers la droite, y vers le fond, z vers le haut. Il est toujours décrit posé sur z = 0.
// Les coordonnées à virgule servent au dessin seulement. Volumes et aires sont des calculs exacts écrits, pour MEP.reel.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('solides', { requiert: ['figures', 'surface', 'nombres', 'formules', 'solides-saisies', 'solides-animations', 'patrons'], styles: ['solides'] });

  /* ---------- Vecteurs ---------- */

  const plus = function (a, b, k) { k = k === undefined ? 1 : k; return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; };
  const moins = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  const fois = function (a, k) { return [a[0] * k, a[1] * k, a[2] * k]; };
  const scal = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  const croix = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  const norme = function (a) { return Math.sqrt(scal(a, a)); };
  const unite = function (a) { return fois(a, 1 / (norme(a) || 1)); };
  const entre = function (a, b, t) { return plus(a, moins(b, a), t); };
  const moyenne = function (l) { return fois(l.reduce(function (s, p) { return plus(s, p); }, [0, 0, 0]), 1 / l.length); };
  const rad = function (d) { return d * Math.PI / 180; };
  const arr = function (v) { return Math.round(v * 100) / 100; };
  const normaleDe = function (points) { // somme des produits vectoriels : deux fois l'aire
    return points.reduce(function (s, p, i) { return plus(s, croix(moins(p, points[0]), moins(points[(i + 1) % points.length], points[0]))); }, [0, 0, 0]);
  };
  const perpendiculaires = function (n) { // deux vecteurs unitaires du plan de normale n
    const w = unite(n), u = unite(Math.abs(w[2]) > .9 ? croix([0, 1, 0], w) : croix([0, 0, 1], w));
    return [u, croix(w, u)];
  };
  const G = MEP.vecteurs3 = { plus: plus, moins: moins, fois: fois, scalaire: scal, croix: croix, norme: norme, unite: unite, entre: entre, moyenne: moyenne, normale: normaleDe };

  /* ---------- Nombres écrits ---------- */

  const reel = function (v) { // 2.5, '2,5' ou '7/3'
    if (typeof v === 'number') return v;
    const l = String(v).replace(/,/g, '.').replace(/−/g, '-').split('/').map(Number);
    return l.length > 1 ? l[0] / l[1] : l[0];
  };
  const ecrit = MEP.nombreSolide = function (v) { // 2.5 -> « 2,5 »
    return typeof v === 'number' ? String(Number(v.toFixed(9))).replace('.', ',').replace('-', '−') : String(v).replace('.', ',').replace('-', '−');
  };
  const facteur = function (v) { const t = ecrit(v); return /^−/.test(t) || /[+×/]/.test(t) ? '(' + t + ')' : t; };
  const exact = function (v) { const l = ecrit(v).split('/').map(function (t) { return MEP.quotient(MEP.nb(t)); }); return l[1] ? l[0].divise(l[1]) : l[0]; };
  const fraction = function (q) { const d = q.decimal(); return (d ? d.texte(0, false) : q.toString()).replace('-', '−'); };
  const nul = function () { return MEP.quotient(0); };
  const absolu = function (q) { return q.compare(0) < 0 ? q.fois(-1) : q; };
  const vecteurExact = function (p, q) { return [0, 1, 2].map(function (i) { return exact(q[i]).moins(exact(p[i])); }); };
  const croixExact = function (a, b) { return [a[1].fois(b[2]).moins(a[2].fois(b[1])), a[2].fois(b[0]).moins(a[0].fois(b[2])), a[0].fois(b[1]).moins(a[1].fois(b[0]))]; };
  const doubleAire = function (points) { // vecteur exact, deux fois l'aire du polygone
    return points.reduce(function (s, p, i) {
      const c = croixExact(vecteurExact(points[0], p), vecteurExact(points[0], points[(i + 1) % points.length]));
      return s.map(function (x, k) { return x.plus(c[k]); });
    }, [nul(), nul(), nul()]);
  };
  const aireEcrite = function (points) { // aire exacte d'une face : une fraction si possible, sinon une racine
    const v = doubleAire(points), n = v.filter(function (x) { return x.compare(0) !== 0; });
    if (n.length === 1) return fraction(absolu(n[0]).divise(2));
    return '√(' + fraction(v.reduce(function (s, x) { return s.plus(x.fois(x)); }, nul())) + ')/2';
  };
  const somme = function (l) { // regroupe les termes égaux : 2×12+4×15
    const n = {}, ordre = [];
    l.forEach(function (t) { if (!n[t]) { n[t] = 0; ordre.push(t); } n[t]++; });
    return ordre.map(function (t) { return (n[t] > 1 ? n[t] + '×' : '') + (/[+−]/.test(t) && !/^√\([^)]*\)\/2$/.test(t) ? '(' + t + ')' : t); }).join('+');
  };
  const volumePolyedre = function (sommets, faces) { // convexe : pyramides de sommet le premier point
    const o = sommets[0];
    let v = nul();
    faces.forEach(function (f) {
      const p = f.map(function (i) { return sommets[i]; }), n = doubleAire(p), w = vecteurExact(o, p[0]);
      v = v.plus(absolu(n[0].fois(w[0]).plus(n[1].fois(w[1])).plus(n[2].fois(w[2]))));
    });
    return fraction(v.divise(6));
  };

  /* ---------- Polygones et enveloppes ---------- */

  const aireSignee = function (p) { return p.reduce(function (s, a, i) { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0) / 2; };
  const dansTriangle = function (p, a, b, c) {
    const d = function (u, v) { return (v[0] - u[0]) * (p[1] - u[1]) - (v[1] - u[1]) * (p[0] - u[0]); };
    return d(a, b) > -1e-9 && d(b, c) > -1e-9 && d(c, a) > -1e-9;
  };
  const trianguler = function (base) { // triangles de rangs, base parcourue dans un sens quelconque, convexe ou non
    let l = base.map(function (p, i) { return i; });
    if (aireSignee(base) < 0) l.reverse();
    const r = [];
    while (l.length > 3) {
      const n = l.length;
      let k = -1;
      for (let i = 0; i < n && k < 0; i++) {
        const a = base[l[(i + n - 1) % n]], b = base[l[i]], c = base[l[(i + 1) % n]];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 1e-9) continue;
        if (!l.some(function (j) { const p = base[j]; return p !== a && p !== b && p !== c && dansTriangle(p, a, b, c); })) k = i;
      }
      if (k < 0) break;
      r.push([l[(k + n - 1) % n], l[k], l[(k + 1) % n]]);
      l = l.filter(function (x, i) { return i !== k; });
    }
    return r.concat([l]);
  };
  const convexe = function (p) {
    const s = aireSignee(p) < 0 ? -1 : 1;
    return p.every(function (b, i) { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length]; return s * ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) > -1e-9; });
  };
  const enveloppe2 = function (points) { // contour convexe, dans le plan du dessin
    const p = points.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    const moitie = function (l) {
      const r = [];
      l.forEach(function (q) {
        while (r.length > 1 && (r[r.length - 1][0] - r[r.length - 2][0]) * (q[1] - r[r.length - 2][1]) - (r[r.length - 1][1] - r[r.length - 2][1]) * (q[0] - r[r.length - 2][0]) <= 0) r.pop();
        r.push(q);
      });
      r.pop();
      return r;
    };
    return moitie(p).concat(moitie(p.reverse()));
  };
  const facesConvexes = function (s) { // faces du plus petit solide convexe qui contient les points
    const vues = {}, faces = [], taille = norme(moins(s.reduce(function (a, p) { return a.map(function (v, i) { return Math.max(v, p[i]); }); }), s.reduce(function (a, p) { return a.map(function (v, i) { return Math.min(v, p[i]); }); }))) || 1;
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) for (let k = j + 1; k < s.length; k++) {
      let n = croix(moins(s[j], s[i]), moins(s[k], s[i]));
      if (norme(n) < 1e-7 * taille * taille) continue;
      n = unite(n);
      const d = s.map(function (p) { return scal(n, moins(p, s[i])); }), tol = 1e-6 * taille;
      const devant = d.some(function (x) { return x > tol; }), derriere = d.some(function (x) { return x < -tol; });
      if (devant && derriere) continue;
      const l = d.map(function (x, r) { return r; }).filter(function (r) { return Math.abs(d[r]) <= tol; }), cle = l.join();
      if (vues[cle]) continue;
      vues[cle] = true;
      const c = moyenne(l.map(function (r) { return s[r]; })), u = unite(moins(s[l[0]], c)), v = croix(n, u);
      const angle = function (r) { const w = moins(s[r], c); return Math.atan2(scal(w, v), scal(w, u)); };
      l.sort(function (a, b) { return angle(a) - angle(b); });
      const debut = l.indexOf(Math.min.apply(null, l)); // on part du premier sommet, vers son plus petit voisin
      let f = l.slice(debut).concat(l.slice(0, debut));
      if (f[f.length - 1] < f[1]) f = [f[0]].concat(f.slice(1).reverse());
      faces.push(f);
    }
    return faces;
  };

  /* ---------- Corps convexes : ce qui cache ---------- */

  // poly : { demis: [{ n, d, interne }] } (n·p <= d) ; rond : { c, w, u, v, r0, r1, h } ; boule : { c, r, demi }.
  const demiEspace = function (a, b, c, dedans, interne) {
    let n = unite(croix(moins(b, a), moins(c, a)));
    if (scal(n, moins(dedans, a)) > 0) n = fois(n, -1);
    return { n: n, d: scal(n, a), interne: !!interne };
  };
  // Partie de la demi-droite M + t·o, t >= bas, intérieure au corps un peu rétréci (de e). null si elle est vide.
  const traverse = function (corps, M, o, e, bas) {
    let t0 = bas, t1 = Infinity;
    const couper = function (n, d) { // n·p <= d
      const a = scal(n, o), b = d - scal(n, M);
      if (Math.abs(a) < 1e-12) { if (b < 0) t1 = -Infinity; return; }
      if (a > 0) t1 = Math.min(t1, b / a); else t0 = Math.max(t0, b / a);
    };
    if (corps.demis) corps.demis.forEach(function (h) { couper(h.n, h.d + (h.interne ? e : -e)); });
    else if (corps.r !== undefined) {
      const p = moins(M, corps.c), a = scal(o, o), b = scal(p, o), c = scal(p, p) - (corps.r - e) * (corps.r - e), D = b * b - a * c;
      if (D <= 0) return null;
      t0 = Math.max(t0, (-b - Math.sqrt(D)) / a);
      t1 = Math.min(t1, (-b + Math.sqrt(D)) / a);
      if (corps.demi) couper(corps.demi.n, corps.demi.d - e);
    } else {
      const p = moins(M, corps.c), z = scal(p, corps.w), oz = scal(o, corps.w), k = (corps.r1 - corps.r0) / corps.h, R = corps.r0 + k * z - e;
      couper(corps.w, scal(corps.w, corps.c) + corps.h - e);
      couper(fois(corps.w, -1), -scal(corps.w, corps.c) - e);
      const q = plus(p, corps.w, -z), oq = plus(o, corps.w, -oz);
      const a = scal(oq, oq) - k * k * oz * oz, b = scal(q, oq) - R * k * oz, c = scal(q, q) - R * R;
      const garder = function (x, y) { t0 = Math.max(t0, x); t1 = Math.min(t1, y); };
      if (Math.abs(a) < 1e-12) { if (Math.abs(b) < 1e-12) { if (c > 0) return null; } else if (b > 0) garder(-Infinity, -c / (2 * b)); else garder(-c / (2 * b), Infinity); }
      else {
        const D = b * b - a * c;
        if (a > 0) { if (D <= 0) return null; garder((-b - Math.sqrt(D)) / a, (-b + Math.sqrt(D)) / a); }
        else if (D > 0) { // deux nappes : celle qui est du bon côté, entre les bases
          const x = (-b + Math.sqrt(D)) / a, y = (-b - Math.sqrt(D)) / a; // x <= y
          if (Math.min(t1, x) - t0 > t1 - Math.max(t0, y)) t1 = Math.min(t1, x); else t0 = Math.max(t0, y);
        }
      }
    }
    return t1 - t0 > 1e-9 ? [t0, t1] : null;
  };
  const cachePar = function (corps, M, oeil, e) { return corps.some(function (c) { return !!traverse(c, M, oeil, e, 0); }); };

  /* ---------- Fabrication ---------- */

  const LETTRES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const val = function (d, noms, defaut) { for (let i = 0; i < noms.length; i++) if (d[noms[i]] !== undefined) return reel(d[noms[i]]); return defaut; };
  const polygoneRegulier = function (n, rayon, tourne) { // un côté devant ; de gauche à droite
    const l = [];
    for (let i = 0; i < n; i++) { const a = rad(-90 - 180 / n + 360 * i / n + (tourne || 0)); l.push([rayon * Math.cos(a), rayon * Math.sin(a)]); }
    return l;
  };
  const baseDe = function (d) { // { points, aire et perimetre écrits, regulier }
    if (d.base) return { points: d.base.map(function (p) { return p.map(reel); }) };
    const n = d.cotes || 4, a = 'sin(' + 180 + '/' + n + ')';
    const rayon = d.cote !== undefined ? reel(d.cote) / (2 * Math.sin(Math.PI / n)) : val(d, ['rayon'], 2);
    const cote = d.cote !== undefined ? facteur(d.cote) : '2×' + facteur(d.rayon || 2) + '×' + a;
    const aire = d.cote !== undefined ? n === 4 ? cote + '²' : n === 3 ? '√3×' + cote + '²/4' : n === 6 ? '3×√3×' + cote + '²/2' : n + '×' + cote + '²/(4×tan(180/' + n + '))' : n === 4 ? '2×' + facteur(d.rayon || 2) + '²' : n + '×' + facteur(d.rayon || 2) + '²×sin(360/' + n + ')/2';
    return { points: polygoneRegulier(n, rayon, d.tourne), regulier: n, cote: cote, aire: aire };
  };
  const polyedre = function (sommets, faces, o) { return Object.assign({ sommets: sommets, faces: faces, corps: [{ demis: faces.map(function (f) { return demiEspace(sommets[f[0]], sommets[f[1]], sommets[f[2]], moyenne(sommets)); }) }], cercles: [] }, o); };
  // Deux bases polygonales (la seconde peut être un point) ; base non convexe : découpée en triangles.
  const entreBases = function (bas, haut) {
    const n = bas.length, pointe = haut.length === 1, s = bas.concat(haut), i2 = function (i) { return pointe ? n : n + i; };
    const faces = [bas.map(function (p, i) { return i; })];
    if (!pointe) faces.push(bas.map(function (p, i) { return n + i; }));
    bas.forEach(function (p, i) { const j = (i + 1) % n; faces.push(pointe ? [i, j, n] : [i, j, n + j, n + i]); });
    const plat = bas.map(function (p) { return [p[0], p[1]]; }), morceaux = convexe(plat) ? [plat.map(function (p, i) { return i; })] : trianguler(plat);
    const corps = morceaux.map(function (m) {
      const dedans = moyenne(m.map(function (i) { return s[i]; }).concat(pointe ? [s[n]] : m.map(function (i) { return s[n + i]; })));
      const demis = [demiEspace(s[m[0]], s[m[1]], s[m[2]], dedans)];
      if (!pointe) demis.push(demiEspace(s[n + m[0]], s[n + m[1]], s[n + m[2]], dedans));
      m.forEach(function (i, k) { const j = m[(k + 1) % m.length], voisins = (i + 1) % n === j || (j + 1) % n === i; demis.push(demiEspace(s[i], s[j], s[i2(i)], dedans, !voisins)); });
      return { demis: demis };
    });
    return { sommets: s, faces: faces, corps: corps, cercles: [] };
  };
  const rond = function (r0, r1, h) {
    const c = { c: [0, 0, 0], w: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], r0: r0, r1: r1, h: h }, cercles = [];
    if (r0) cercles.push({ c: [0, 0, 0], u: c.u, v: c.v, r: r0 });
    if (r1) cercles.push({ c: [0, 0, h], u: c.u, v: c.v, r: r1 });
    return { sommets: [], faces: [], corps: [c], cercles: cercles, reperes: { base: [0, 0, 0], haut: [0, 0, h], centre: [0, 0, h / 2], sommet: [0, 0, r0 ? h : 0] } };
  };
  const PHI = (1 + Math.sqrt(5)) / 2;
  const platon = function (points, arete, nom, volume, aire) { // points : arête de longueur long
    return function (d) {
      const a = val(d, ['arete', 'cote'], 3), k = a / arete, l = points().map(function (p) { return fois(p, k); }), bas = Math.min.apply(null, l.map(function (p) { return p[2]; }));
      const s = l.map(function (p) { return [p[0], p[1], p[2] - bas]; }), A = facteur(d.arete || d.cote || 3);
      return polyedre(s, facesConvexes(s), { volume: volume(A), aire: aire(A) });
    };
  };
  const signes = function (f) { const l = []; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { l.push.apply(l, f(a, b)); }); }); return l; };

  const FABRIQUES = {
    pave: function (d) {
      const c = d.cote || d.arete, L = val(d, ['longueur'], c === undefined ? 4 : reel(c)), l = val(d, ['largeur'], c === undefined ? 3 : reel(c)), h = val(d, ['hauteur'], c === undefined ? 2 : reel(c));
      const s = entreBases([[0, 0, 0], [L, 0, 0], [L, l, 0], [0, l, 0]], [[0, 0, h], [L, 0, h], [L, l, h], [0, l, h]]);
      const e = [d.longueur || c || 4, d.largeur || c || 3, d.hauteur || c || 2].map(facteur);
      s.volume = c && !d.hauteur ? e[0] + '³' : e.join('×');
      s.aire = c && !d.hauteur ? '6×' + e[0] + '²' : '2×(' + e[0] + '×' + e[1] + '+' + e[0] + '×' + e[2] + '+' + e[1] + '×' + e[2] + ')';
      s.cotesAuto = [[0, 1, d.longueur || c || 4], [1, 2, d.largeur || c || 3], [0, 4, d.hauteur || c || 2]];
      return s;
    },
    prisme: function (d) { // decalage : [dx, dy] de la seconde base (prisme penché)
      const b = baseDe(d), h = val(d, ['hauteur'], 4), k = (d.decalage || [0, 0]).map(reel);
      const s = entreBases(b.points.map(function (p) { return [p[0], p[1], 0]; }), b.points.map(function (p) { return [p[0] + k[0], p[1] + k[1], h]; }));
      const H = facteur(d.hauteur || 4), droit = !k[0] && !k[1];
      const B = b.regulier ? b.aire : aireEcrite(s.sommets.slice(0, b.points.length));
      s.volume = (/[+−]/.test(B) ? '(' + B + ')' : B) + '×' + H;
      s.aire = b.regulier && droit ? '2×(' + B + ')+' + b.regulier + '×' + b.cote + '×' + H : somme(s.faces.map(function (f) { return aireEcrite(f.map(function (i) { return s.sommets[i]; })); }));
      s.cotesAuto = [[0, 1, d.cote], [0, b.points.length, d.hauteur || 4]];
      return s;
    },
    pyramide: function (d) { // sommet : [x, y, z], ou au-dessus du centre de la base
      const b = baseDe(d), h = d.sommet ? reel(d.sommet[2]) : val(d, ['hauteur'], 4), g = moyenne(b.points.map(function (p) { return [p[0], p[1], 0]; }));
      const S = d.sommet ? d.sommet.map(reel) : [g[0], g[1], h], s = entreBases(b.points.map(function (p) { return [p[0], p[1], 0]; }), [S]);
      const H = facteur(d.sommet ? d.sommet[2] : d.hauteur || 4), n = b.points.length, B = b.regulier ? b.aire : aireEcrite(s.sommets.slice(0, n));
      s.volume = (/[+−]/.test(B) ? '(' + B + ')' : B) + '×' + H + '/3';
      if (b.regulier && !d.sommet) { // apothème : √(h² + (côté / 2 tan)²)
        const ap = n === 4 ? '(' + b.cote + ')²/4' : '(' + b.cote + '/(2×tan(180/' + n + ')))²';
        s.aire = b.aire + '+' + n + '×' + b.cote + '×√(' + H + '²+' + ap + ')/2';
      } else s.aire = b.regulier ? null : somme(s.faces.map(function (f) { return aireEcrite(f.map(function (i) { return s.sommets[i]; })); }));
      s.reperes = { sommet: S, base: g, haut: S, pied: [S[0], S[1], 0] };
      s.cotesAuto = [[0, 1, d.cote], ['pied', 'sommet', d.sommet ? d.sommet[2] : d.hauteur || 4]];
      return s;
    },
    tetraedre: platon(function () { const r = 1 / Math.sqrt(3); return polygoneRegulier(3, r).map(function (p) { return [p[0], p[1], 0]; }).concat([[0, 0, Math.sqrt(2 / 3)]]); }, 1, '', function (a) { return '√2×' + a + '³/12'; }, function (a) { return '√3×' + a + '²'; }),
    octaedre: platon(function () { const r = Math.SQRT1_2; return [[0, 0, -r]].concat(polygoneRegulier(4, r).map(function (p) { return [p[0], p[1], 0]; }), [[0, 0, r]]); }, 1, '', function (a) { return '√2×' + a + '³/3'; }, function (a) { return '2×√3×' + a + '²'; }),
    icosaedre: platon(function () { return signes(function (a, b) { return [[0, a, b * PHI], [a, b * PHI, 0], [b * PHI, 0, a]]; }); }, 2, '', function (a) { return '5×(3+√5)×' + a + '³/12'; }, function (a) { return '5×√3×' + a + '²'; }),
    dodecaedre: platon(function () { const f = 1 / PHI; return signes(function (a, b) { return [[a, b, -1], [a, b, 1], [0, a * f, b * PHI], [a * f, b * PHI, 0], [b * PHI, 0, a * f]]; }); }, 2 / PHI, '', function (a) { return '(15+7×√5)×' + a + '³/4'; }, function (a) { return '15×' + a + '²/tan(36)'; }),
    polyedre: function (d) { // convexe : { sommets }, faces calculées si elles manquent
      const s = d.sommets.map(function (p) { return p.map(reel); }), f = d.faces || facesConvexes(s);
      return polyedre(s, f, { volume: volumePolyedre(d.sommets, f), aire: somme(f.map(function (x) { return aireEcrite(x.map(function (i) { return d.sommets[i]; })); })) });
    },
    cylindre: function (d) {
      const r = val(d, ['rayon'], 2), h = val(d, ['hauteur'], 4), s = rond(r, r, h), R = facteur(d.rayon || 2), H = facteur(d.hauteur || 4);
      s.volume = 'π×' + R + '²×' + H;
      s.aire = '2×π×' + R + '²+2×π×' + R + '×' + H;
      s.cotesAuto = [['haut', ['cercle', 'haut', 0], d.rayon || 2], [['cercle', 'base', 180], ['cercle', 'haut', 180], d.hauteur || 4]];
      return s;
    },
    cone: function (d) {
      const r = val(d, ['rayon'], 2), h = val(d, ['hauteur'], 4), s = rond(r, 0, h), R = facteur(d.rayon || 2), H = facteur(d.hauteur || 4);
      s.volume = 'π×' + R + '²×' + H + '/3';
      s.aire = 'π×' + R + '²+π×' + R + '×√(' + R + '²+' + H + '²)';
      s.cotesAuto = [['base', ['cercle', 'base', 0], d.rayon || 2], ['base', 'sommet', d.hauteur || 4]];
      return s;
    },
    tronc: function (d) { // de cône { rayon, petit, hauteur }, ou de pyramide { base…, hauteur, rapport }
      const h = val(d, ['hauteur'], 3), H = facteur(d.hauteur || 3);
      if (d.rapport !== undefined) { // sommet au-dessus du centre de la base
        const b = baseDe(d), k = d.rapport, K = facteur(k), n = b.points.length, g = moyenne(b.points.map(function (p) { return [p[0], p[1], 0]; })), kn = function (t) { const l = String(t).split('/'); return reel(l[0]) / (l[1] ? reel(l[1]) : 1); }(k);
        const s = entreBases(b.points.map(function (p) { return [p[0], p[1], 0]; }), b.points.map(function (p) { return [g[0] + kn * (p[0] - g[0]), g[1] + kn * (p[1] - g[1]), h]; }));
        const B = b.regulier ? b.aire : aireEcrite(s.sommets.slice(0, n));
        s.volume = '(' + B + ')×' + H + '×(1+' + K + '+' + K + '²)/3';
        s.aire = null;
        s.reperes = { base: g, haut: [g[0], g[1], h] };
        s.cotesAuto = [[0, 1, d.cote], ['base', 'haut', d.hauteur || 3]];
        return s;
      }
      const r = val(d, ['rayon'], 3), p = val(d, ['petit'], 1.5), s = rond(r, p, h), R = facteur(d.rayon || 3), P = facteur(d.petit || 1.5);
      s.volume = 'π×' + H + '×(' + R + '²+' + R + '×' + P + '+' + P + '²)/3';
      s.aire = 'π×(' + R + '²+' + P + '²+(' + R + '+' + P + ')×√(' + H + '²+(' + R + '−' + P + ')²))';
      s.cotesAuto = [['base', ['cercle', 'base', 0], d.rayon || 3], ['haut', ['cercle', 'haut', 0], d.petit || 1.5], ['base', 'haut', d.hauteur || 3]];
      return s;
    },
    sphere: function (d) {
      const r = val(d, ['rayon'], 3), R = facteur(d.rayon || 3), c = [0, 0, r];
      return { sommets: [], faces: [], corps: [{ c: c, r: r }], cercles: [{ c: c, u: [1, 0, 0], v: [0, 1, 0], r: r, equateur: true }], volume: '4×π×' + R + '³/3', aire: '4×π×' + R + '²',
        reperes: { centre: c, base: [0, 0, 0], haut: [0, 0, 2 * r] }, cotesAuto: [['centre', ['cercle', 'centre', 0], d.rayon || 3]] };
    },
    'demi-boule': function (d) { // posée sur son disque ; renverse : le disque en haut
      const r = val(d, ['rayon'], 3), R = facteur(d.rayon || 3), c = [0, 0, 0];
      return { sommets: [], faces: [], corps: [{ c: c, r: r, demi: { n: [0, 0, -1], d: 0 } }], cercles: [{ c: c, u: [1, 0, 0], v: [0, 1, 0], r: r }], volume: '2×π×' + R + '³/3', aire: '3×π×' + R + '²',
        reperes: { centre: c, base: c, haut: [0, 0, r] }, cotesAuto: [['centre', ['cercle', 'centre', 0], d.rayon || 3]] };
    }
  };
  FABRIQUES.cube = FABRIQUES.pave;

  const etendue = function (s) { // plus petite et plus grande altitude
    const z = [];
    s.sommets.forEach(function (p) { z.push(p[2]); });
    s.corps.forEach(function (c) { echantillon(c).forEach(function (p) { z.push(p[2]); }); });
    return [Math.min.apply(null, z), Math.max.apply(null, z)];
  };
  const surCercle = function (c, a) { return plus(plus(c.c, c.u, c.r * Math.cos(a)), c.v, c.r * Math.sin(a)); };
  function echantillon(c) { // points de la surface d'un corps rond
    const l = [];
    if (c.demis) return l;
    for (let i = 0; i < 48; i++) {
      const a = i * Math.PI / 24;
      if (c.r === undefined) { l.push(surCercle({ c: c.c, u: c.u, v: c.v, r: c.r0 }, a), surCercle({ c: plus(c.c, c.w, c.h), u: c.u, v: c.v, r: c.r1 }, a)); continue; }
      for (let j = -6; j <= 6; j++) {
        const b = j * Math.PI / 12, p = plus(c.c, [c.r * Math.cos(b) * Math.cos(a), c.r * Math.cos(b) * Math.sin(a), c.r * Math.sin(b)]);
        if (!c.demi || scal(c.demi.n, p) <= c.demi.d + 1e-9) l.push(p);
      }
    }
    return l;
  }
  // Déplace un solide : f est affine et conserve les longueurs.
  const transformer = function (s, f) {
    const o = f([0, 0, 0]), v = function (x) { return moins(f(x), o); };
    s.sommets = s.sommets.map(f);
    s.cercles.forEach(function (c) { c.c = f(c.c); c.u = v(c.u); c.v = v(c.v); });
    s.corps.forEach(function (c) {
      if (c.demis) { c.demis = c.demis.map(function (h) { const n = v(h.n); return { n: n, d: h.d + scal(n, o), interne: h.interne }; }); return; }
      c.c = f(c.c);
      if (c.demi) { const n = v(c.demi.n); c.demi = { n: n, d: c.demi.d + scal(n, o) }; }
      if (c.w) { c.w = v(c.w); c.u = v(c.u); c.v = v(c.v); }
    });
    Object.keys(s.reperes || {}).forEach(function (k) { s.reperes[k] = f(s.reperes[k]); });
    return s;
  };
  const poser = function (s, d) { // options communes : renverse, axe, place
    if (d.renverse) { const e = etendue(s); transformer(s, function (p) { return [p[0], p[1], e[0] + e[1] - p[2]]; }); }
    if (d.axe === 'y') transformer(s, function (p) { return [p[0], p[2], p[1]]; });
    if (d.axe === 'x') transformer(s, function (p) { return [p[2], p[1], p[0]]; });
    if (d.place) { const o = d.place.map(reel); transformer(s, function (p) { return plus(p, o); }); }
    return s;
  };
  const aretesDe = function (faces) {
    const vues = {}, r = [];
    faces.forEach(function (f) { f.forEach(function (a, i) { const b = f[(i + 1) % f.length], cle = Math.min(a, b) + '-' + Math.max(a, b); if (!vues[cle]) { vues[cle] = true; r.push(a < b ? [a, b] : [b, a]); } }); });
    return r;
  };

  // MEP.solide(genre, dimensions) : voir solides.md. dimensions.noms : lettres des sommets, dans l'ordre de « sommets ».
  MEP.solide = function (genre, dimensions) {
    const d = dimensions || {};
    let s;
    if (genre === 'assemblage') {
      s = { sommets: [], faces: [], corps: [], cercles: [], reperes: {}, volume: [], aire: null, parties: [] };
      let z = 0;
      d.parties.forEach(function (p, i) { // sans place : posée sur la précédente
        const x = MEP.solide(p.genre, p), e = etendue(x), dz = p.place ? 0 : z - e[0], n = s.sommets.length;
        transformer(x, function (q) { return [q[0], q[1], q[2] + dz]; });
        z = e[1] + dz;
        s.sommets = s.sommets.concat(x.sommets);
        x.faces = x.faces.map(function (f) { return f.map(function (r) { return r + n; }); });
        s.faces = s.faces.concat(x.faces);
        s.corps = s.corps.concat(x.corps);
        s.cercles = s.cercles.concat(x.cercles);
        Object.keys(x.reperes).forEach(function (k) { s.reperes[i + ':' + k] = x.reperes[k]; });
        if (p.creux) x.creux = true;
        s.volume.push((p.creux ? '−' : i ? '+' : '') + '(' + x.volume + ')');
        s.parties.push(x);
      });
      s.volume = s.volume.join('');
      const e = etendue(s);
      s.reperes.base = [0, 0, e[0]]; s.reperes.haut = [0, 0, e[1]];
    } else {
      if (!FABRIQUES[genre]) throw new Error('Solide inconnu : ' + genre);
      s = FABRIQUES[genre](d);
      s.reperes = s.reperes || {};
      if (s.sommets.length && !s.reperes.base) {
        const f = s.faces, c = function (i) { return moyenne(f[i].map(function (r) { return s.sommets[r]; })); };
        s.reperes.base = c(0);
        if (genre === 'pave' || genre === 'cube' || genre === 'prisme') s.reperes.haut = c(1);
      }
      if (s.sommets.length && !s.reperes.centre) s.reperes.centre = moyenne(s.sommets);
    }
    poser(s, d);
    s.genre = genre;
    s.dimensions = d;
    s.nommes = !!d.noms;
    s.noms = d.noms ? typeof d.noms === 'string' ? d.noms.split(/ +/).length > 1 ? d.noms.split(/ +/) : d.noms.split('') : d.noms.slice() : s.sommets.map(function (p, i) { return LETTRES[i % 26] + (i > 25 ? '’' : ''); });
    s.aretes = aretesDe(s.faces);
    s.nomsFaces = s.faces.map(function (f) { return f.map(function (i) { return s.noms[i]; }).join(''); });
    s.nomsAretes = s.aretes.map(function (a) { return s.noms[a[0]] + s.noms[a[1]]; });
    const tous = s.sommets.concat(s.corps.reduce(function (l, c) { return l.concat(echantillon(c)); }, []));
    const bornes = [0, 1, 2].map(function (i) { const l = tous.map(function (p) { return p[i]; }); return [Math.min.apply(null, l), Math.max.apply(null, l)]; });
    s.bornes = bornes;
    s.milieu = bornes.map(function (b) { return (b[0] + b[1]) / 2; });
    s.taille = Math.max.apply(null, tous.map(function (p) { return norme(moins(p, s.milieu)); }));
    s.contour = tous; // points qui suffisent à cadrer le dessin
    return s;
  };
  // Solide convexe dont les sommets sont des points d'un autre : MEP.solideInscrit(cube, 'ACDH'). Il garde leurs noms.
  MEP.solideInscrit = function (solide, noms, points) {
    const l = typeof noms === 'string' ? / /.test(noms) ? noms.split(' ') : noms.split('') : noms;
    return MEP.solide('polyedre', { sommets: l.map(function (n) { return MEP.pointSolide(solide, n, points); }), noms: l });
  };

  // Un point : [x, y, z] ; nom d'un sommet ou d'un point ajouté ; 'base', 'haut', 'sommet', 'centre', 'pied' ('0:base' dans un assemblage) ;
  // ['milieu', a, b] ; ['sur', a, b, .3] ; ['cercle', 'base', angle] ; ['cercle', centre, angle, rayon] ; ['sphere', latitude, longitude] ; ['intersection', a, b, c, d].
  const pointSolide = MEP.pointSolide = function (s, ref, points) {
    const pt = function (r) { return pointSolide(s, r, points); };
    if (typeof ref === 'number') return s.sommets[ref];
    if (typeof ref === 'string') {
      if (points && points[ref] !== undefined && points[ref] !== ref) return pt(points[ref]);
      const i = s.noms.indexOf(ref);
      if (i >= 0) return s.sommets[i];
      if (s.reperes[ref]) return s.reperes[ref];
      throw new Error('Point inconnu dans le solide : ' + ref);
    }
    if (typeof ref[0] !== 'string') return ref.map(reel);
    if (ref[0] === 'milieu') return entre(pt(ref[1]), pt(ref[2]), .5);
    if (ref[0] === 'sur') return entre(pt(ref[1]), pt(ref[2]), reel(ref[3]));
    if (ref[0] === 'cercle') { // angle 0 à droite (ou en haut si le solide est couché)
      const c = pt(ref[1]), l = s.cercles.filter(function (x) { return norme(moins(x.c, c)) < 1e-6 * s.taille; })[0] || s.cercles[0], corps = s.corps[0];
      if (!l) throw new Error('Pas de cercle à cet endroit');
      const z = corps.w ? scal(moins(c, corps.c), corps.w) : 0;
      const r = ref[3] !== undefined ? reel(ref[3]) : norme(moins(l.c, c)) < 1e-6 * s.taille ? l.r : corps.w ? corps.r0 + (corps.r1 - corps.r0) * z / corps.h : Math.sqrt(Math.max(0, corps.r * corps.r - Math.pow(norme(moins(c, corps.c)), 2)));
      return surCercle({ c: c, u: l.u, v: l.v, r: r }, rad(ref[2]));
    }
    if (ref[0] === 'sphere') { const b = s.corps.filter(function (c) { return c.r !== undefined; })[0], a = rad(ref[1]), l = rad(ref[2]); return plus(b.c, [Math.cos(a) * Math.sin(l), -Math.cos(a) * Math.cos(l), Math.sin(a)], b.r); }
    if (ref[0] === 'intersection') { // droites (ab) et (cd) d'un même plan
      const a = pt(ref[1]), u = moins(pt(ref[2]), a), c = pt(ref[3]), v = moins(pt(ref[4]), c), n = croix(u, v);
      return plus(a, u, scal(croix(moins(c, a), v), n) / scal(n, n));
    }
    throw new Error('Point illisible : ' + ref);
  };

  /* ---------- Sections planes ---------- */

  // plan : { points: [a, b, c] } ; { hauteur: 3 } (horizontal, compté depuis le bas) ; { point: ref, normale: [x, y, z] } ; { point: ref, parallele: 'ABCD' }.
  const planDe = function (s, plan, points) {
    const pt = function (r) { return pointSolide(s, r, points); };
    let n, p;
    if (plan.points) { const l = plan.points.map(pt); n = croix(moins(l[1], l[0]), moins(l[2], l[0])); p = l[0]; }
    else if (plan.hauteur !== undefined) { n = [0, 0, 1]; p = [0, 0, s.bornes[2][0] + reel(plan.hauteur)]; }
    else if (plan.parallele) { const l = (/ /.test(plan.parallele) ? plan.parallele.split(' ') : plan.parallele.split('')).map(pt); n = normaleDe(l); p = pt(plan.point); }
    else { n = plan.normale.map(reel); p = pt(plan.point); }
    if (norme(n) < 1e-9) throw new Error('Plan mal défini');
    n = unite(n);
    return { n: n, d: scal(n, p), p: p };
  };
  const sectionFaces = function (s, faces, P) {
    const tol = 1e-6 * s.taille, segments = [], cle = function (p) { return p.map(function (v) { return Math.round(v / tol / 20); }).join(); };
    let plate = null;
    const ajouter = function (a, b) {
      if (norme(moins(a, b)) < 10 * tol) return;
      if (!segments.some(function (x) { return norme(moins(x[0], a)) + norme(moins(x[1], b)) < 20 * tol || norme(moins(x[0], b)) + norme(moins(x[1], a)) < 20 * tol; })) segments.push([a, b]);
    };
    faces.forEach(function (f) {
      const p = f.map(function (i) { return s.sommets[i]; }), e = p.map(function (q) { return scal(P.n, q) - P.d; });
      if (e.every(function (x) { return Math.abs(x) < tol; })) { plate = p; return; }
      const l = [];
      p.forEach(function (q, i) { const j = (i + 1) % p.length; if (Math.abs(e[i]) < tol) l.push(q); else if (Math.abs(e[j]) >= tol && e[i] * e[j] < 0) l.push(entre(q, p[j], e[i] / (e[i] - e[j]))); });
      if (l.length < 2) return;
      const u = croix(P.n, normaleDe(p));
      l.sort(function (a, b) { return scal(a, u) - scal(b, u); });
      for (let i = 0; i + 1 < l.length; i += 2) ajouter(l[i], l[i + 1]);
    });
    if (plate) return [{ nature: 'polygone', sommets: plate }];
    const r = [];
    while (segments.length) {
      const d = segments.pop(), b = [d[0], d[1]];
      for (let suite = true; suite;) {
        const fin = b[b.length - 1], i = segments.map(function (x) { return norme(moins(x[0], fin)) < 20 * tol ? 1 : norme(moins(x[1], fin)) < 20 * tol ? 2 : 0; }).reduce(function (k, v, j) { return k < 0 && v ? j : k; }, -1);
        suite = i >= 0;
        if (suite) { const x = segments.splice(i, 1)[0]; b.push(norme(moins(x[0], fin)) < 20 * tol ? x[1] : x[0]); }
      }
      if (norme(moins(b[0], b[b.length - 1])) < 20 * tol) b.pop();
      if (b.length > 2) r.push({ nature: 'polygone', sommets: b });
    }
    return r;
  };
  const sectionCorps = function (s, c, P) {
    const tol = 1e-6 * s.taille;
    if (c.r !== undefined) {
      const k = P.d - scal(P.n, c.c), o = plus(c.c, P.n, k), r2 = c.r * c.r - k * k, e = perpendiculaires(P.n);
      if (r2 <= tol) return [];
      const cercle = { nature: 'cercle', centre: o, rayon: Math.sqrt(r2), u: e[0], v: e[1] };
      if (!c.demi) return [cercle];
      const a = scal(c.demi.n, P.n);
      if (Math.abs(Math.abs(a) - 1) < 1e-9) return scal(c.demi.n, o) <= c.demi.d + tol ? [cercle] : [];
    } else {
      const a = scal(P.n, c.w), k = (P.d - scal(P.n, c.c));
      if (Math.abs(Math.abs(a) - 1) < 1e-9) {
        const z = k / a, r = c.r0 + (c.r1 - c.r0) * z / c.h;
        return z < -tol || z > c.h + tol || r < tol ? [] : [{ nature: 'cercle', centre: plus(c.c, c.w, z), rayon: r, u: c.u, v: c.v }];
      }
      const pointe = !c.r1 ? plus(c.c, c.w, c.h) : !c.r0 ? c.c : null;
      if (c.r0 === c.r1 && Math.abs(a) < 1e-9 || pointe && Math.abs(scal(P.n, pointe) - P.d) < tol) {
        // Le plan contient l'axe ou lui est parallèle, ou passe par le sommet : deux points sur le cercle de base.
        const b = c.r0 ? { c: c.c, r: c.r0 } : { c: plus(c.c, c.w, c.h), r: c.r1 }, u = unite(plus(P.n, c.w, -a)), l = (P.d - scal(P.n, b.c)) / scal(P.n, u), dir = croix(c.w, u);
        if (Math.abs(l) >= b.r - tol) return [];
        const m = plus(b.c, u, l), t = Math.sqrt(b.r * b.r - l * l), A = plus(m, dir, -t), B = plus(m, dir, t);
        return [{ nature: 'polygone', sommets: pointe ? [A, B, pointe] : [A, B, plus(B, c.w, c.h), plus(A, c.w, c.h)] }];
      }
    }
    // Autre plan : contour calculé point par point autour d'un point intérieur.
    const l = echantillon(c), dessus = l.filter(function (p) { return scal(P.n, p) > P.d + tol; }), dessous = l.filter(function (p) { return scal(P.n, p) < P.d - tol; });
    if (!dessus.length || !dessous.length) return [];
    const x = [];
    for (let i = 0; i < 40; i++) { const p = dessus[Math.floor(i * dessus.length / 40)], q = dessous[Math.floor((i * 7 % 40) * dessous.length / 40)], a = scal(P.n, p) - P.d, b = P.d - scal(P.n, q); x.push(entre(p, q, a / (a + b))); }
    const o = moyenne(x), e = perpendiculaires(P.n), points = [];
    for (let i = 0; i < 180; i++) { const a = i * Math.PI / 90, d = plus(fois(e[0], Math.cos(a)), e[1], Math.sin(a)), t = traverse(c, o, d, 0, 0); if (t) points.push(plus(o, d, t[1])); }
    return points.length > 2 ? [{ nature: 'courbe', points: points }] : [];
  };
  // -> [{ nature: 'polygone', sommets } | { nature: 'cercle', centre, rayon } | { nature: 'courbe', points }], vide si le plan ne coupe pas ; creux: true pour un trou.
  MEP.sectionSolide = function (s, plan, points) {
    const P = planDe(s, plan, points), r = s.parties || [s];
    return r.reduce(function (l, p) { 
      const x = p.faces.length ? sectionFaces(s, p.faces, P) : p.corps.reduce(function (m, c) { return m.concat(sectionCorps(s, c, P)); }, []);
      if (p.creux) x.forEach(function (y) { y.creux = true; });
      return l.concat(x);
    }, []);
  };

  /* ---------- Point de vue ---------- */

  // vue : [tour, hauteur] en degrés (on tourne autour du solide vers la droite, puis on monte) ; 'cavaliere' ;
  // { cavaliere: [angle des fuyantes, rapport] } ; { fuyante: [dx, dy] } : ce que devient sur le dessin 1 unité vers le fond.
  const regard = MEP.regardSolide = function (vue) {
    let v = vue === undefined ? [30, 20] : vue === 'cavaliere' ? { cavaliere: [45, .5] } : vue;
    if (v.cavaliere) { const a = rad(v.cavaliere[0]), k = v.cavaliere[1] === undefined ? .5 : v.cavaliere[1]; v = { fuyante: [k * Math.cos(a), k * Math.sin(a)] }; }
    if (v.fuyante) return { X: [1, v.fuyante[0], 0], Y: [0, v.fuyante[1], 1], oeil: [v.fuyante[0], -1, v.fuyante[1]] };
    const a = rad(v[0]), h = rad(v[1]), ca = Math.cos(a), sa = Math.sin(a), ch = Math.cos(h), sh = Math.sin(h);
    return { X: [ca, sa, 0], Y: [-sa * sh, ca * sh, ch], oeil: [sa * ch, -ca * ch, sh] };
  };
  const cadreDe = function (svg, marge) { const v = (svg.getAttribute('viewBox') || '0 0 400 300').split(/[ ,]+/).map(Number); return [v[0] + marge, v[1] + marge, v[2] - 2 * marge, v[3] - 2 * marge]; };
  const cadrer = function (r, points, cadre, o) {
    const p = points.map(function (q) { return [scal(r.X, q), -scal(r.Y, q)]; }), b = [0, 1].map(function (i) { const l = p.map(function (q) { return q[i]; }); return [Math.min.apply(null, l), Math.max.apply(null, l)]; });
    const e = o.echelle || Math.min(cadre[2] / (b[0][1] - b[0][0] || 1), cadre[3] / (b[1][1] - b[1][0] || 1));
    return { e: e, x: cadre[0] + cadre[2] / 2 - e * (b[0][0] + b[0][1]) / 2, y: o.pose === 'bas' ? cadre[1] + cadre[3] - e * b[1][1] : cadre[1] + cadre[3] / 2 - e * (b[1][0] + b[1][1]) / 2 };
  };

  /* ---------- Lignes visibles et cachées ---------- */

  // Ligne : { f: t -> point, n: essais, pas: points du tracé }. Renvoie [{ de, a, cache }].
  const decouper = function (ligne, corps, oeil, e) {
    const cache = function (t) { return cachePar(corps, ligne.f(t), oeil, e); };
    const r = [], n = ligne.n;
    let avant = cache(n === 1 ? .5 : .5 / n), debut = 0;
    for (let i = 1; i < n; i++) {
      const ici = cache((i + .5) / n);
      if (ici === avant) continue;
      let a = (i - .5) / n, b = (i + .5) / n;
      for (let k = 0; k < 12; k++) { const m = (a + b) / 2; if (cache(m) === avant) a = m; else b = m; }
      r.push({ de: debut, a: a, cache: avant });
      debut = a; avant = ici;
    }
    r.push({ de: debut, a: 1, cache: avant });
    return r;
  };
  const segment = function (a, b, n) { return { f: function (t) { return entre(a, b, t); }, n: n || 40, pas: 1 }; };
  const cercleLigne = function (c, de, a) { const d = de === undefined ? 0 : de, x = a === undefined ? 2 * Math.PI : a; return { f: function (t) { return surCercle(c, d + (x - d) * t); }, n: 90, pas: Math.max(8, Math.ceil(90 * Math.abs(x - d) / 6.3)) }; };
  // Angles des génératrices de contour ; [] si aucune (vu du dessus).
  const generatrices = function (c, oeil) {
    const x = scal(oeil, c.u), y = scal(oeil, c.v), z = scal(oeil, c.w), k = (c.r0 - c.r1) / c.h, l = Math.hypot(x, y);
    if (l < 1e-9 || Math.abs(k * z) >= l - 1e-9) return [];
    const m = Math.atan2(y, x), a = Math.acos(-k * z / l);
    return [m - a, m + a]; // entre les deux, la surface est tournée vers l'œil
  };
  const lignesDe = function (s, oeil) { // les arêtes, les cercles et les contours
    const l = [], vues = {}, seul = s.corps.length === 1 && !!s.corps[0].demis, cle = function (p) { return p.map(function (v) { return Math.round(v / s.taille * 1e4); }).join(); };
    s.aretes.forEach(function (a) {
      const p = s.sommets[a[0]], q = s.sommets[a[1]], k = [cle(p), cle(q)].sort().join('|');
      if (vues[k]) return;
      vues[k] = true;
      l.push(segment(p, q, seul ? 1 : 40));
    });
    s.cercles.forEach(function (c) { const k = cle(c.c) + '|' + Math.round(c.r / s.taille * 1e4); if (vues[k] || c.equateur && s.dimensions.equateur === false) return; vues[k] = true; l.push(cercleLigne(c)); });
    s.corps.forEach(function (c) {
      if (c.w) generatrices(c, oeil).forEach(function (a) { l.push(segment(surCercle({ c: c.c, u: c.u, v: c.v, r: c.r0 }, a), surCercle({ c: plus(c.c, c.w, c.h), u: c.u, v: c.v, r: c.r1 }, a), s.corps.length > 1 ? 40 : 1)); });
      if (c.r === undefined) return;
      const e = perpendiculaires(oeil), g = { c: c.c, u: e[0], v: e[1], r: c.r };
      if (!c.demi) { l.push(cercleLigne(g)); return; }
      const x = -scal(c.demi.n, g.u) * c.r, y = -scal(c.demi.n, g.v) * c.r, m = Math.hypot(x, y); // garde le côté de la demi-boule
      if (m < 1e-9) l.push(cercleLigne(g)); else { const t = Math.atan2(y, x); l.push(cercleLigne(g, t - Math.PI / 2, t + Math.PI / 2)); }
    });
    return l;
  };

  /* ---------- Dessin ---------- */

  let numero = 0;
  const avecUnite = function (t) { return String(t).replace(/ ([a-zA-Z]+[²³]?)$/, ' "$1"'); }; // « √2 cm » : l'unité n'est pas une lettre du calcul
  const chemin = function (points, ferme) { return 'M' + points.map(function (p) { return arr(p[0]) + ' ' + arr(p[1]); }).join('L') + (ferme ? 'Z' : ''); };
  const melange = function (t) { const a = [189, 212, 234], b = [246, 250, 254]; return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join() + ')'; };
  const liste = function (v) { return v === undefined || v === false ? [] : Array.isArray(v) ? v : [v]; };
  const lettresDe = function (t) { return Array.isArray(t) ? t : / /.test(t) ? t.split(' ') : t.match(/[A-Za-z][’'0-9₀-₉]*/g) || [t]; };
  const distanceSegment = function (p, s) {
    const dx = s[2] - s[0], dy = s[3] - s[1], t = Math.max(0, Math.min(1, ((p[0] - s[0]) * dx + (p[1] - s[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p[0] - s[0] - t * dx, p[1] - s[1] - t * dy);
  };

  // Toutes les options sont décrites dans solides.md.
  MEP.dessinerSolide = function (svg, solide, options) {
    const o = options || {}, s = solide, id = 'solide-' + ++numero, r = o.regard || regard(o.vue === undefined && s.corps.every(function (c) { return !c.demis && !(c.w && Math.abs(c.w[2]) < .99); }) ? [0, 20] : o.vue); // solide rond debout : de face
    const supplement = o.dedans ? typeof o.dedans === 'string' || Array.isArray(o.dedans) ? MEP.solideInscrit(s, o.dedans, o.points) : o.dedans : null;
    const cadre = o.cadre || cadreDe(svg, o.marge === undefined ? 34 : o.marge);
    const place = o.fixe ? { e: o.echelle || Math.min(cadre[2], cadre[3]) / 2 / s.taille } : cadrer(r, s.contour.concat(liste(o.cadrer).map(function (p) { return pointSolide(s, p, o.points); })), cadre, o);
    if (o.fixe) { place.x = cadre[0] + cadre[2] / 2 - place.e * scal(r.X, s.milieu); place.y = cadre[1] + cadre[3] / 2 + place.e * scal(r.Y, s.milieu); }
    const ecran = function (p) { return [place.x + place.e * scal(r.X, p), place.y - place.e * scal(r.Y, p)]; };
    const pt = function (ref) { return pointSolide(s, ref, o.points); }, eps = 1e-4 * s.taille;
    const g = MEP.svg('g', { 'class': 'sol' + (o.classe ? ' ' + o.classe : '') }, svg), couche = function (c) { return MEP.svg('g', { 'class': c }, g); };
    const fonds = couche('sol-fonds'), caches = couche('sol-caches'), milieu = couche('sol-milieu'), vus = couche('sol-vus'), dessus = couche('sol-dessus'), textes = couche('sol-textes');
    const traits = []; // ce que les noms doivent éviter
    const noter = function (p) { for (let i = 1; i < p.length; i++) traits.push([p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]]); };

    const tracer = function (ligne, corps, classe, ou) {
      decouper(ligne, corps, r.oeil, eps).forEach(function (m) {
        if (m.cache && o.cachees === false) return;
        const n = Math.max(1, Math.ceil(ligne.pas * (m.a - m.de))), p = [];
        for (let i = 0; i <= n; i++) p.push(ecran(ligne.f(m.de + (m.a - m.de) * i / n)));
        if (p.length === 2 && Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) < .3) return;
        noter(p);
        MEP.svg('path', { 'class': 'sol-trait' + (m.cache ? ' sol-cache' : '') + (classe ? ' ' + classe : ''), d: chemin(p) }, ou || (m.cache ? caches : vus));
      });
    };
    const remplir = function (x, classe, uni) { // solide vu : faces éclairées, ou silhouette de chaque corps
      if (x.corps.length === 1 && x.corps[0].demis && !uni) {
        x.faces.forEach(function (f) {
          const p = f.map(function (i) { return x.sommets[i]; });
          let n = unite(normaleDe(p));
          if (scal(n, moins(p[0], moyenne(x.sommets))) < 0) n = fois(n, -1);
          if (scal(n, r.oeil) > 1e-9) MEP.svg('path', { 'class': classe, d: chemin(p.map(ecran), true), style: 'fill:' + melange(.5 + .5 * scal(n, unite([-.5, -.6, 1]))) }, fonds);
        });
        return;
      }
      x.corps.forEach(function (c) {
        const l = c.demis ? sommetsDe(c, x) : c.r === undefined ? echantillon(c) : (function () { const e = perpendiculaires(r.oeil), m = []; for (let i = 0; i < 72; i++) { const p = surCercle({ c: c.c, u: e[0], v: e[1], r: c.r }, i * Math.PI / 36); if (!c.demi || scal(c.demi.n, p) <= c.demi.d) m.push(p); } if (c.demi) x.cercles.forEach(function (k) { if (norme(moins(k.c, c.c)) < eps) for (let i = 0; i < 72; i++) m.push(surCercle(k, i * Math.PI / 36)); }); return m; })();
        if (l.length > 2) MEP.svg('path', { 'class': classe, d: chemin(enveloppe2(l.map(ecran)), true) }, fonds);
      });
      x.cercles.forEach(function (c) { // disque de base tourné vers l'œil
        const m = plus(c.c, r.oeil, 10 * eps);
        if (c.equateur || cachePar(x.corps, plus(m, c.u, c.r * .5), r.oeil, eps)) return;
        const p = []; for (let i = 0; i < 72; i++) p.push(ecran(surCercle(c, i * Math.PI / 36)));
        MEP.svg('path', { 'class': classe + ' sol-disque', d: chemin(p, true) }, fonds);
      });
    };
    const sommetsDe = function (c, x) { return x.sommets.filter(function (p) { return c.demis.every(function (h) { return scal(h.n, p) <= h.d + eps; }); }); };
    const motif = function () {
      if (motif.fait) return motif.fait;
      const m = MEP.svg('pattern', { id: id + '-h', width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, MEP.svg('defs', {}, g));
      MEP.svg('path', { 'class': 'sol-hachure', d: 'M0 0V9' }, m);
      return (motif.fait = 'url(#' + id + '-h)');
    };
    const colorier = function (p, classe, ou, hachures, trous) {
      const d = [p].concat(trous || []).map(function (l) { return chemin(l.map(ecran), true); }).join('');
      MEP.svg('path', { 'class': classe, d: d, 'fill-rule': 'evenodd' }, ou);
      if (hachures) MEP.svg('path', { d: d, 'fill-rule': 'evenodd', style: 'stroke:none;fill:' + motif() }, ou);
    };
    const pointsPiece = function (x) { if (x.nature !== 'cercle') return x.sommets || x.points; const l = []; for (let i = 0; i < 90; i++) l.push(surCercle({ c: x.centre, u: x.u, v: x.v, r: x.rayon }, i * Math.PI / 45)); return l; };
    const lignesPiece = function (x) {
      if (x.nature === 'cercle') return [cercleLigne({ c: x.centre, u: x.u, v: x.v, r: x.rayon })];
      const l = pointsPiece(x);
      if (x.nature === 'polygone') return l.map(function (p, i) { return segment(p, l[(i + 1) % l.length]); });
      return [{ f: function (t) { const k = t * l.length, i = Math.floor(k) % l.length; return entre(l[i], l[(i + 1) % l.length], k - Math.floor(k)); }, n: 90, pas: 180 }];
    };

    if (!o.transparent) remplir(s, 'sol-fond', !!o.dedans);
    if (o.liquide !== undefined && o.liquide !== null) (function () { // niveau : hauteur du liquide, comptée depuis le bas
      const h = Math.min(reel(o.liquide), s.bornes[2][1] - s.bornes[2][0]), z = s.bornes[2][0] + h;
      if (h <= 0) return;
      s.corps.forEach(function (c) {
        const l = c.demis ? sommetsDe(c, s) : echantillon(c), bas = l.filter(function (p) { return p[2] <= z + eps; });
        const hauts = l.filter(function (p) { return p[2] > z + eps; });
        if (!bas.length) return;
        const coupe = hauts.length ? c.demis ? sectionFaces(s, (s.parties || [s]).filter(function (p) { return p.corps.indexOf(c) >= 0; })[0].faces, { n: [0, 0, 1], d: z }) : sectionCorps(s, c, { n: [0, 0, 1], d: z }) : [];
        const bord = coupe.reduce(function (m, x) { return m.concat(pointsPiece(x)); }, []);
        MEP.svg('path', { 'class': 'sol-liquide', d: chemin(enveloppe2(bas.concat(bord).map(ecran)), true) }, fonds);
        coupe.forEach(function (x) { MEP.svg('path', { 'class': 'sol-niveau', d: chemin(pointsPiece(x).map(ecran), true) }, fonds); });
      });
    })();
    if (supplement) remplir(supplement, 'sol-fond-dedans', true);
    lignesDe(s, r.oeil).forEach(function (l) { tracer(l, s.corps, supplement ? 'sol-autour' : ''); });
    if (supplement) lignesDe(supplement, r.oeil).forEach(function (l) { tracer(l, supplement.corps, 'sol-dedans'); });

    // Disques et cercles ajoutés : { centre, rayon, normale, style, disque }.
    liste(o.cercles).forEach(function (c) {
      const e = perpendiculaires((c.normale || [0, 0, 1]).map(reel)), k = { c: pt(c.centre || 'centre'), u: e[0], v: e[1], r: reel(c.rayon) };
      if (c.disque) colorier(pointsPiece({ nature: 'cercle', centre: k.c, rayon: k.r, u: k.u, v: k.v }), 'sol-section', milieu, true);
      tracer(cercleLigne(k), s.corps, 'sol-' + (c.style || 'fort'));
    });
    let section = null;
    if (o.section) {
      const plan = o.section.plan || o.section, P = planDe(s, plan, o.points);
      section = MEP.sectionSolide(s, plan, o.points);
      if (o.section.cadre) { // le plan lui-même, un parallélogramme autour de la section
        const e = Math.abs(P.n[2]) > .99 ? [[1, 0, 0], [0, 1, 0]] : perpendiculaires(P.n), c = section.length ? moyenne(pointsPiece(section[0])) : P.p, l = section.reduce(function (m, x) { return m.concat(pointsPiece(x)); }, []);
        const t = e.map(function (v) { return Math.max.apply(null, l.map(function (p) { return Math.abs(scal(moins(p, c), v)); }).concat(s.taille / 3)) * 1.25; });
        const coins = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (k) { return plus(plus(c, e[0], k[0] * t[0]), e[1], k[1] * t[1]); });
        MEP.svg('path', { 'class': 'sol-plan', d: chemin(coins.map(ecran), true) }, fonds);
        coins.forEach(function (p, i) { tracer(segment(p, coins[(i + 1) % 4]), s.corps, 'sol-bord-plan'); });
      }
      const trous = section.filter(function (x) { return x.creux; }).map(pointsPiece);
      section.forEach(function (x) {
        if (!x.creux) colorier(pointsPiece(x), 'sol-section', milieu, true, trous);
        lignesPiece(x).forEach(function (l) { tracer(l, s.corps, 'sol-coupe'); });
      });
    }
    // Polygones coloriés, dans l'espace ou sur une face : ['SOA', …] ou [{ points: ['S', 'O', 'A'], style }].
    liste(o.polygones).forEach(function (p) {
      const l = (p.points || lettresDe(p)).map(pt);
      colorier(l, 'sol-polygone' + (p.style ? ' sol-p-' + p.style : ''), milieu, p.style === 'choisi');
      l.forEach(function (a, i) { tracer(segment(a, l[(i + 1) % l.length]), s.corps, 'sol-' + (p.style || 'fort')); });
    });
    liste(o.faces).forEach(function (n) { const l = lettresDe(n).map(pt); colorier(l, 'sol-section', milieu, true); l.forEach(function (a, i) { tracer(segment(a, l[(i + 1) % l.length]), s.corps, 'sol-coupe'); }); });
    // Segments : 'SO' ou ['S', 'O', style]. Styles : fin (défaut), fort, correction, refuse, vert.
    const traces = {};
    const segmentDe = function (x) { const l = typeof x === 'string' ? lettresDe(x) : x; return [pt(l[0]), pt(l[1]), l[2]]; };
    const tracerSegment = function (x, defaut) { const l = segmentDe(x); traces[l[0].concat(l[1]).map(arr).join()] = true; tracer(segment(l[0], l[1]), s.corps, 'sol-' + (l[2] || defaut)); };
    liste(o.segments).forEach(function (x) { tracerSegment(x, 'fin'); });
    liste(o.aretes).forEach(function (x) { tracerSegment(x, 'fort'); });
    const places = []; // place prise par les textes (un angle peut porter un nom)
    // Angles droits : 'SOA' ou ['S', 'O', 'A'], le sommet au milieu.
    liste(o.droits).forEach(function (x) {
      const l = (typeof x === 'string' ? lettresDe(x) : x).map(pt), t = Math.min(.1 * s.taille, norme(moins(l[0], l[1])) / 3, norme(moins(l[2], l[1])) / 3), u = fois(unite(moins(l[0], l[1])), t), v = fois(unite(moins(l[2], l[1])), t);
      const p = [plus(l[1], u), plus(plus(l[1], u), v), plus(l[1], v)].map(ecran);
      noter(p);
      MEP.svg('path', { 'class': 'sol-droit', d: chemin(p) }, dessus);
    });
    // Angle marqué : ['A', 'S', 'O'] ou { points, nom }.
    liste(o.angles).forEach(function (x) {
      const l = (x.points || (typeof x === 'string' ? lettresDe(x) : x)).map(pt), u = unite(moins(l[0], l[1])), v = unite(moins(l[2], l[1])), t = Math.min(.24 * s.taille, norme(moins(l[0], l[1])) / 2, norme(moins(l[2], l[1])) / 2), p = [];
      for (let i = 0; i <= 12; i++) p.push(ecran(plus(l[1], unite(entre(u, v, i / 12)), t)));
      noter(p);
      MEP.svg('path', { 'class': 'sol-angle', d: chemin(p) }, dessus);
      if (x.nom) { const m = unite(plus(u, v)), q = ecran(plus(l[1], m, t)), a = ecran(l[1]), d = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1; ecrire(q[0] + 13 * (q[0] - a[0]) / d, q[1] + 13 * (q[1] - a[1]) / d, x.nom, 'legende sol-cote'); }
    });

    /* Noms et mesures : chacun à la place la plus dégagée. */
    const centre = ecran(s.milieu);
    function ecrire(x, y, t, classe) {
      const large = 5.2 * String(t).length;
      places.push([x - large, y - 9, x + large, y + 9]);
      if (/[√/^π]/.test(t) && /[√/^]/.test(t) && MEP.formuleSvg) { const f = MEP.formuleSvg(avecUnite(t), { x: x, y: y, taille: 19, ancre: 'milieu' }); f.setAttribute('class', (f.getAttribute('class') || '') + ' sol-formule'); textes.append(f); return f; }
      return MEP.svg('text', { 'class': classe, x: arr(x), y: arr(y), dy: '.35em' }, textes, String(t));
    }
    const degagement = function (x, y, large) { // distance libre autour d'un texte
      let d = 99;
      [-1, 0, 1].forEach(function (k) { traits.forEach(function (t) { const e = distanceSegment([x + k * large, y], t); if (e < d) d = e; }); });
      places.forEach(function (b) { d = Math.min(d, Math.max(b[0] - x - large, x - large - b[2], b[1] - y - 9, y - 9 - b[3]) + 9); });
      if (x - large < cadre[0] - 32 || x + large > cadre[0] + cadre[2] + 32 || y < cadre[1] - 26 || y > cadre[1] + cadre[3] + 26) d -= 30;
      return d;
    };
    const nommer = function (p, nom, classe) {
      const large = 5 * (nom.length - 1), sens = Math.atan2(p[1] - centre[1], p[0] - centre[0]);
      let mieux = -Infinity, choix = null;
      [16, 21, 27].forEach(function (d, k) {
        for (let i = 0; i < 24; i++) {
          const a = i * Math.PI / 12, x = p[0] + (d + large) * Math.cos(a), y = p[1] + d * Math.sin(a), v = Math.min(11, degagement(x, y, large)) + 1.6 * Math.cos(a - sens) - 2.5 * k;
          if (v > mieux) { mieux = v; choix = [x, y]; }
        }
      });
      ecrire(choix[0], choix[1], nom, classe || 'lettre sol-nom').setAttribute('data-ancre', p.map(arr).join(' '));
    };
    const vusALEcran = {}, aNommer = [];
    const ajouterPoint = function (nom, p, montrer, marque) { const q = ecran(p); vusALEcran[nom] = q; if (montrer) aNommer.push([q, nom]); if (marque) MEP.svg('circle', { 'class': 'sol-point', cx: arr(q[0]), cy: arr(q[1]), r: 3.5 }, dessus); };
    const nommes = o.noms === false ? [] : Array.isArray(o.noms) ? o.noms : o.noms || s.nommes ? s.noms : supplement ? supplement.noms : [];
    s.noms.forEach(function (n, i) { ajouterPoint(n, s.sommets[i], nommes.indexOf(n) >= 0); });
    Object.keys(o.points || {}).forEach(function (n) { const cachee = /^_/.test(n); ajouterPoint(n, pt(n), !cachee && o.noms !== false, !cachee); });
    liste(o.sommets).forEach(function (x) { const l = Array.isArray(x) ? x : [x], p = ecran(pt(l[0])); MEP.svg('circle', { 'class': 'sol-marque sol-m-' + (l[1] || 'fort'), cx: arr(p[0]), cy: arr(p[1]), r: 8 }, dessus); });

    // Mesures : true (celles du genre), ou [[a, b, '5 cm'], …] ; le segment est tracé s'il n'existe pas déjà.
    // 4e élément : style du segment, 'sans' ou rien ; 5e : côté où écrire, 'gauche', 'droite', 'haut' ou 'bas'.
    // Un trait passe-t-il dans le rectangle du texte (demi-largeur large, demi-hauteur 8) ?
    const coupe = function (x, y, large) {
      return traits.some(function (t) {
        let debut = 0, fin = 1;
        return [[t[0] - x, t[2] - t[0], large + 2], [t[1] - y, t[3] - t[1], 8]].every(function (k) {
          if (Math.abs(k[1]) < 1e-9) return Math.abs(k[0]) < k[2];
          const u = (-k[2] - k[0]) / k[1], v = (k[2] - k[0]) / k[1];
          debut = Math.max(debut, Math.min(u, v)); fin = Math.min(fin, Math.max(u, v));
          return debut < fin;
        });
      });
    };
    // Le texte recouvre-t-il un texte déjà écrit ?
    const pose = function (x, y, large) { return places.some(function (p) { return x - large < p[2] && x + large > p[0] && y - 8 < p[3] - 1 && y + 8 > p[1] + 1; }); };
    // Aucune place le long du segment : la mesure est écrite à l'écart, un trait de rappel la relie à un point du segment.
    const reporter = function (a, b, large, cote) {
      let mieux = -Infinity, choix = null;
      const bord = enveloppe2(traits.reduce(function (l, t) { return l.concat([[t[0], t[1]], [t[2], t[3]]]); }, []));
      const dansContour = function (x, y) { let s = 0; return bord.every(function (p, i) { const q = bord[(i + 1) % bord.length], c = (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); if (Math.abs(c) < 1e-9) return true; if (!s) s = c > 0 ? 1 : -1; return c * s > 0; }); };
      [.5, .35, .65].forEach(function (t, i) {
        const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        for (let k = 0; k < 32; k++) for (let d = 24; d <= 220; d += 7) {
          const u = [Math.cos(k * Math.PI / 16), Math.sin(k * Math.PI / 16)], x = p[0] + (d + large * Math.abs(u[0])) * u[0], y = p[1] + (d + large * Math.abs(u[0])) * u[1];
          if (cote && cote[0] * u[0] + cote[1] * u[1] < .1) continue;
          if (x - large < cadre[0] - 32 || x + large > cadre[0] + cadre[2] + 32 || y < cadre[1] - 26 || y > cadre[1] + cadre[3] + 26 || coupe(x, y, large) || pose(x, y, large)) continue;
          // Le trait s'arrête au bord du texte, ne suit pas le segment mesuré et ne traverse aucun texte.
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, biais = Math.abs(u[0] * (b[1] - a[1]) - u[1] * (b[0] - a[0])) / l;
          const s = Math.min((large + 3) / Math.max(1e-6, Math.abs(u[0])), 11 / Math.max(1e-6, Math.abs(u[1]))), fin = [x - s * u[0], y - s * u[1]];
          if (biais < .4) continue;
          const long = Math.hypot(fin[0] - p[0], fin[1] - p[1]);
          if (long < 8 || (fin[0] - p[0]) * u[0] + (fin[1] - p[1]) * u[1] < 0) continue;
          let barre = false;
          for (let j = 0; j <= 20 && !barre; j++) barre = pose(p[0] + (fin[0] - p[0]) * j / 20, p[1] + (fin[1] - p[1]) * j / 20 , 1);
          if (barre) continue;
          const v = -long - 14 * i + 12 * biais + Math.min(12, degagement(x, y, large)) - (dansContour(x, y) ? 110 : 0); // plutôt hors du solide
          if (v > mieux) { mieux = v; choix = [x, y, p, fin]; }
        }
      });
      if (!choix) return null;
      const p = choix[2], fin = choix[3];
      noter([p, fin]);
      MEP.svg('path', { 'class': 'sol-rappel', d: chemin([p, fin]) }, dessus);
      MEP.svg('circle', { 'class': 'sol-rappel-point', cx: arr(p[0]), cy: arr(p[1]), r: 3 }, dessus);
      return choix;
    };
    const COTES = { gauche: [-1, 0], droite: [1, 0], haut: [0, -1], bas: [0, 1] };
    const cotes = o.cotes === true ? (s.cotesAuto || []).filter(function (c) { return c[2] !== undefined; }).map(function (c) { return [c[0], c[1], ecrit(c[2]) + (o.unite ? ' ' + o.unite : '')]; }) : liste(o.cotes);
    const aretesConnues = {};
    s.aretes.forEach(function (a) { const c = s.sommets[a[0]].concat(s.sommets[a[1]]).map(arr), d = s.sommets[a[1]].concat(s.sommets[a[0]]).map(arr); aretesConnues[c.join()] = aretesConnues[d.join()] = true; });
    cotes.forEach(function (c) {
      const a = pt(c[0]), b = pt(c[1]), k = a.concat(b).map(arr).join(), k2 = b.concat(a).map(arr).join();
      if (c[3] !== 'sans' && !aretesConnues[k] && !aretesConnues[k2] && !traces[k] && !traces[k2]) tracer(segment(a, b), s.corps, 'sol-' + (c[3] || 'fin'));
    });
    aNommer.forEach(function (x) { nommer(x[0], x[1]); });
    cotes.forEach(function (c) {
      const a = ecran(pt(c[0])), b = ecran(pt(c[1])), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / l, (a[0] - b[0]) / l], large = 4.6 * String(c[2]).length;
      const cote = COTES[c[4]] || null; // côté demandé par l'exercice
      let mieux = -Infinity, choix = null;
      const chercher = function (places, ecarts, noter) { places.forEach(function (t, i) {
        [1, -1].forEach(function (sens) {
          if (cote && (cote[0] * n[0] + cote[1] * n[1]) * sens < -1e-6) return;
          ecarts.forEach(function (d, j) {
            const e = sens * (12 + d + large * Math.abs(n[0])), pied = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], x = pied[0] + e * n[0], y = pied[1] + e * n[1], v = noter(x, y, i, j, pied, sens, d);
            if (v > mieux) { mieux = v; choix = [x, y]; }
          });
        });
      }); };
      chercher([.5, .4, .6, .3, .7], [0, 6, 13], function (x, y, i, j, pied, sens) { return Math.min(12, degagement(x, y, large)) - i - 1.5 * j + ((x - centre[0]) * n[0] * sens + (y - centre[1]) * n[1] * sens > 0 ? 1 : 0); });
      // À cheval sur un trait : on cherche une place tout à fait libre, sans autre trait entre la longueur et son segment (on la lirait sur ce trait).
      if (coupe(choix[0], choix[1], large) || pose(choix[0], choix[1], large)) {
        const autres = traits.filter(function (t) { return [[t[0], t[1]], [t[2], t[3]]].some(function (p) { return Math.abs((p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1]) > 1; }); });
        const cote2 = function (p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); };
        const separe = function (p, q) { return autres.some(function (t) { const u = [t[0], t[1]], w = [t[2], t[3]]; return cote2(p, q, u) * cote2(p, q, w) < 0 && cote2(u, w, p) * cote2(u, w, q) < 0; }); };
        mieux = -Infinity;
        const avant = choix;
        choix = null;
        chercher([.5, .45, .55, .4, .6, .35, .65, .3, .7, .25, .75, .2, .8, .15, .85], [0, -4, 4, -7, 8, 13], function (x, y, i, j, pied, sens, d) { return (d < 0 && Math.abs(n[0]) < .9) || coupe(x, y, large) || pose(x, y, large) || separe(pied, [x, y]) ? -Infinity : -i - 1.5 * j; });
        choix = choix || reporter(a, b, large, cote) || avant;
      }
      ecrire(choix[0], choix[1], c[2], 'legende sol-cote');
    });

    // Contour d'un élément, pour le toucher (composant « zones ») : 'ABCD', 'base', 'haut', 'laterale'.
    const contourDe = function (ref) {
      const c = s.corps.filter(function (x) { return x.w; })[0];
      if (ref === 'laterale' && c) {
        const l = generatrices(c, r.oeil), bas = { c: c.c, u: c.u, v: c.v, r: c.r0 }, haut = { c: plus(c.c, c.w, c.h), u: c.u, v: c.v, r: c.r1 }, p = [], q = [];
        const a = l.length ? l : [0, 2 * Math.PI];
        for (let i = 0; i <= 40; i++) { const t = a[0] + (a[1] - a[0]) * i / 40; p.push(surCercle(bas, t)); q.unshift(surCercle(haut, t)); }
        return p.concat(q).map(ecran);
      }
      if (/^(\d+:)?(base|haut|centre)$/.test(ref) && s.cercles.length) { const m = pt(ref), k = s.cercles.filter(function (x) { return norme(moins(x.c, m)) < eps; })[0]; if (k) return pointsPiece({ nature: 'cercle', centre: k.c, rayon: k.r, u: k.u, v: k.v }).map(ecran); }
      if (ref === 'base' && s.faces.length) return s.faces[0].map(function (i) { return ecran(s.sommets[i]); });
      return lettresDe(ref).map(function (n) { return ecran(pt(n)); });
    };
    return {
      groupe: g, points: vusALEcran, echelle: place.e, section: section, regard: r, solide: s,
      ecran: function (ref) { return ecran(pt(ref)); },
      contour: contourDe,
      chemin: function (ref) { return chemin(contourDe(ref), true); },
      visible: function (ref) { return !cachePar(s.corps, pt(ref), r.oeil, eps); }
    };
  };

  /* ---------- Vérifications ---------- */

  const lireMots = function (t) { return t ? t.split(' ') : []; };
  // Tous les noms d'un polygone : on part de n'importe quel sommet, dans les deux sens.
  MEP.nomsPolygone = function (noms) {
    const l = Array.isArray(noms) ? noms : lettresDe(noms), r = [];
    [l, l.slice().reverse()].forEach(function (s) { s.forEach(function (x, i) { r.push(s.slice(i).concat(s.slice(0, i))); }); });
    return r;
  };
  // Section tracée en touchant ses sommets dans l'ordre : r = 'I J K L' ; attendues : ['IJKL', …].
  // vide, incomplet, juste, croise (bons points, mauvais ordre), plan (points non coplanaires), faux.
  MEP.verifierSection = function (solide, r, attendues, points) {
    const l = lireMots(r), a = [].concat(attendues).map(function (t) { return Array.isArray(t) ? t : lettresDe(t); }), meme = function (x, y) { return x.join(' ') === y.join(' '); };
    if (!l.length) return 'vide';
    if (l.length < Math.min.apply(null, a.map(function (x) { return x.length; }))) return 'incomplet';
    if (a.some(function (x) { return MEP.nomsPolygone(x).some(function (y) { return meme(x.length === l.length ? y : [], l); }); })) return 'juste';
    if (a.some(function (x) { return meme(x.slice().sort(), l.slice().sort()); })) return 'croise';
    return MEP.coplanaires(solide, l, points) ? 'faux' : 'plan';
  };
  MEP.coplanaires = function (solide, noms, points) { // à un millionième de la taille près : une base régulière ou un tiers d'arête n'a pas de coordonnées décimales
    const p = noms.map(function (n) { return MEP.pointSolide(solide, n, points); });
    if (p.length < 4) return true;
    for (let i = 1; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const n = croix(moins(p[i], p[0]), moins(p[j], p[0]));
      if (norme(n) < 1e-6 * solide.taille * solide.taille) continue;
      return p.every(function (q) { return Math.abs(scal(unite(n), moins(q, p[0]))) < 1e-6 * solide.taille; });
    }
    return true;
  };
  // Éléments choisis, dans un ordre quelconque : juste vide manque trop faux.
  MEP.comparerElements = function (r, attendus) {
    const cle = function (n) { return lettresDe(n).sort().join(' '); }; // AB et BA, ABFE et FEAB : le même élément
    const l = lireMots(r).map(cle).filter(function (x, i, t) { return t.indexOf(x) === i; }), a = (Array.isArray(attendus) ? attendus : lireMots(attendus)).map(cle), bons = l.filter(function (x) { return a.indexOf(x) >= 0; }).length;
    if (!l.length) return a.length ? 'vide' : 'juste';
    return bons === l.length ? bons === a.length ? 'juste' : 'manque' : bons === a.length ? 'trop' : 'faux';
  };

  // Ce dont se servent patrons.js et solides-saisies.js.
  MEP.outilsSolides = { formule: avecUnite, reel: reel, ecrit: ecrit, chemin: chemin, arrondir: arr, cadreDe: cadreDe, enveloppe: enveloppe2, distanceSegment: distanceSegment, lettres: lettresDe, liste: liste, melange: melange, rad: rad, ecritFacteur: facteur, traverse: traverse };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
