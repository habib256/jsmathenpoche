/*
 * patrons.js — patrons des solides : calcul, dessin, patrons à régler
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/solides.md.
// Un patron est calculé par rotation autour des arêtes gardées : une face « racine » reste en place, les autres s'ouvrent.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('patrons', { requiert: ['solides'], styles: ['solides'] });
  const V = function () { return MEP.vecteurs3; }, O = function () { return MEP.outilsSolides; };
  const rad = function (d) { return d * Math.PI / 180; };

  /* ---------- Ouverture d'un solide à faces planes ---------- */

  // Rotation d'angle a autour de l'axe passant par p, dirigé par u (unitaire), suivie de f.
  const tourner = function (p, u, a, f) {
    const v = V(), c = Math.cos(a), s = Math.sin(a);
    return function (q) {
      const w = v.moins(q, p);
      return f(v.plus(p, v.plus(v.plus(v.fois(w, c), v.croix(u, w), s), u, v.scalaire(u, w) * (1 - c))));
    };
  };
  // arbre : rang de la face -> rang de la face à laquelle elle reste attachée (null : la racine).
  // Renvoie t -> [points de chaque face], t = 0 fermé, t = 1 à plat ; normale : celle de la racine, vers l'extérieur.
  const ouverture = MEP.ouvertureSolide = function (solide, arbre) {
    const v = V(), s = solide.sommets, faces = solide.faces, coeur = v.moyenne(s);
    const normales = faces.map(function (f) { const p = f.map(function (i) { return s[i]; }), n = v.unite(v.normale(p)); return v.scalaire(n, v.moins(p[0], coeur)) < 0 ? v.fois(n, -1) : n; });
    const charnieres = faces.map(function (f, i) {
      const m = arbre[i];
      if (m === null || m === undefined) return null;
      const communs = f.filter(function (x) { return faces[m].indexOf(x) >= 0; });
      if (communs.length < 2) throw new Error('Faces sans arête commune : ' + solide.nomsFaces[i] + ' et ' + solide.nomsFaces[m]);
      const a = s[communs[0]], u = v.unite(v.moins(s[communs[1]], a));
      return { a: a, u: u, angle: Math.atan2(v.scalaire(v.croix(normales[i], normales[m]), u), v.scalaire(normales[i], normales[m])) };
    });
    const r = function (t) {
      const f = [];
      const de = function (i) {
        if (f[i]) return f[i];
        const c = charnieres[i];
        return (f[i] = c ? tourner(c.a, c.u, c.angle * t, de(arbre[i])) : function (q) { return q; });
      };
      return faces.map(function (x, i) { const g = de(i); return x.map(function (k) { return g(s[k]); }); });
    };
    r.normale = normales[arbre.indexOf(null)];
    return r;
  };
  const rangFace = function (s, nom) {
    if (typeof nom === 'number') return nom;
    const cle = function (l) { return l.slice().sort().join(' '); }, voulu = cle(O().lettres(nom));
    const i = s.faces.map(function (f) { return cle(f.map(function (k) { return s.noms[k]; })); }).indexOf(voulu);
    if (i < 0) throw new Error('Face inconnue : ' + nom);
    return i;
  };
  // options.arbre : { 'EFGH': 'ABCD' } (face : face voisine qui la porte) ; options.racine : la face qui ne bouge pas.
  const arbreDe = MEP.arbrePatron = function (s, options) {
    const o = options || {}, n = s.faces.length, a = [], prisme = /^(pave|cube|prisme)$/.test(s.genre), voulu = {};
    Object.keys(o.arbre || {}).forEach(function (k) { voulu[rangFace(s, k)] = rangFace(s, o.arbre[k]); });
    let r = o.racine === undefined ? null : rangFace(s, o.racine);
    if (r === null && !o.arbre) {
      if (prisme) { for (let i = 0; i < n; i++) a[i] = i === 2 ? null : i < 2 ? 2 : i - 1; return a; } // bande des faces latérales, une base de chaque côté
      if (s.genre === 'pyramide' || s.genre === 'tetraedre') { for (let i = 0; i < n; i++) a[i] = i ? 0 : null; return a; } // étoile
      if (s.genre === 'tronc') { for (let i = 0; i < n; i++) a[i] = i === 0 ? null : i === 1 ? 2 : 0; return a; }
    }
    if (r === null) { r = 0; for (let k = 0; voulu[r] !== undefined && k < n; k++) r = voulu[r]; } // la face que rien ne porte
    delete voulu[r];
    for (let i = 0; i < n; i++) a[i] = i === r ? null : undefined;
    const voisines = function (i, j) { return s.faces[i].filter(function (x) { return s.faces[j].indexOf(x) >= 0; }).length > 1; };
    for (let suite = true; suite;) { // de proche en proche
      suite = false;
      for (let i = 0; i < n; i++) if (a[i] === undefined) {
        const porte = voulu[i] !== undefined ? a[voulu[i]] !== undefined ? voulu[i] : -1 : s.faces.map(function (f, j) { return j; }).filter(function (j) { return a[j] !== undefined && voisines(i, j); })[0];
        if (porte !== undefined && porte >= 0) { a[i] = porte; suite = true; }
      }
    }
    for (let i = 0; i < n; i++) if (a[i] === undefined) throw new Error('Patron impossible : la face ' + s.nomsFaces[i] + ' n’est attachée à rien');
    return a;
  };

  /* ---------- Patron à plat : { pieces, points } en unités du solide, y vers le bas ---------- */

  const valeur = function (o, noms, defaut) { for (let i = 0; i < noms.length; i++) if (o[noms[i]] !== undefined) return O().reel(o[noms[i]]); return defaut; };
  const patronPlat = function (s, o) {
    const v = V(), arbre = arbreDe(s, o), f = ouverture(s, arbre), n = f.normale, r = arbre.indexOf(null), dessous = Math.abs(n[2]) > .99 && n[2] < 0;
    // Une base horizontale est vue de dessus (les lettres tournent comme sur la perspective), une face latérale de l'extérieur.
    let X = Math.abs(n[2]) > .99 ? [1, 0, 0] : v.unite(v.croix([0, 0, 1], n)), Y = dessous || n[2] > .99 ? [0, 1, 0] : v.croix(n, X);
    const c = v.moyenne(s.faces[r].map(function (i) { return s.sommets[i]; })), a = rad(o.tourner || 0);
    const plat = f(1).map(function (l) { return l.map(function (p) { const w = v.moins(p, c), x = v.scalaire(w, X), y = -v.scalaire(w, Y); return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }); });
    const points = [], pieces = plat.map(function (l, i) {
      const face = s.nomsFaces[i], noms = s.faces[i].map(function (k) { return s.noms[k]; });
      return { id: face, genre: 'polygone', noms: noms, rangs: s.faces[i], points: l.map(function (p, k) {
        let q = points.filter(function (x) { return x.nom === noms[k] && Math.hypot(x.p[0] - p[0], x.p[1] - p[1]) < 1e-5 * s.taille; })[0];
        if (!q) { q = { cles: [], nom: noms[k], p: p }; points.push(q); }
        q.cles.push(face + ':' + noms[k]);
        return q;
      }) };
    });
    Object.keys(o.deplacer || {}).forEach(function (cle) { const q = chercher(points, cle), d = o.deplacer[cle]; q.p = [q.p[0] + O().reel(d[0]), q.p[1] + O().reel(d[1])]; });
    pieces.forEach(function (p) { p.contour = p.points.map(function (q) { return q.p; }); });
    return { pieces: pieces, points: points };
  };
  // 'SAB:S' (le point S de la face SAB) ou 'S' (le premier point de ce nom).
  function chercher(points, cle) {
    if (Array.isArray(cle)) return { p: cle };
    const c = String(cle).split(':'), tri = function (t) { return O().lettres(t).slice().sort().join(' '); };
    const l = points.filter(function (q) { return c.length === 1 ? q.nom === cle : q.nom === c[1] && q.cles.some(function (k) { return tri(k.split(':')[0]) === tri(c[0]); }); })[0];
    if (!l) throw new Error('Point absent du patron : ' + cle);
    return l;
  }
  const arc = function (c, r, de, a, n) { const l = []; for (let i = 0; i <= n; i++) { const t = rad(de + (a - de) * i / n); l.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); } return l; };
  // Longueurs du patron d'un solide rond ; o les remplace (patron faux exprès, ou patron que l'on règle).
  MEP.mesuresPatron = function (s, options) {
    const d = s.dimensions, o = options || {}, r = valeur(d, ['rayon'], s.genre === 'tronc' ? 3 : 2), h = valeur(d, ['hauteur'], s.genre === 'tronc' ? 3 : 4), p = s.genre === 'tronc' ? valeur(d, ['petit'], 1.5) : s.genre === 'cylindre' ? r : 0;
    const m = { rayon: valeur(o, ['rayon'], r), rayon2: valeur(o, ['rayon2', 'rayon'], p) };
    if (s.genre === 'cylindre') { m.hauteur = valeur(o, ['hauteur'], h); m.longueur = valeur(o, ['longueur'], 2 * Math.PI * r); return m; }
    const g = Math.hypot(r - p, h), k = r / (r - p); // génératrice du cône entier : k fois celle du tronc
    m.generatrice = valeur(o, ['generatrice'], g * k);
    m.interieur = s.genre === 'tronc' ? m.generatrice * (k - 1) / k : 0;
    m.angle = valeur(o, ['angle'], 360 * r / (g * k));
    return m;
  };
  const patronRond = function (s, o) {
    const m = MEP.mesuresPatron(s, o), pieces = [], points = [], point = function (nom, p) { points.push({ nom: nom, p: p, cles: [nom] }); };
    if (s.genre === 'cylindre') {
      const L = m.longueur, H = m.hauteur;
      pieces.push({ id: 'laterale', genre: 'polygone', contour: [[-L / 2, -H / 2], [L / 2, -H / 2], [L / 2, H / 2], [-L / 2, H / 2]] },
        { id: 'haut', genre: 'disque', centre: [0, -H / 2 - m.rayon2], rayon: m.rayon2 }, { id: 'base', genre: 'disque', centre: [0, H / 2 + m.rayon], rayon: m.rayon });
      point('hg', [-L / 2, -H / 2]); point('hd', [L / 2, -H / 2]); point('bd', [L / 2, H / 2]); point('bg', [-L / 2, H / 2]);
      point('O', [0, H / 2 + m.rayon]); point('M', [m.rayon, H / 2 + m.rayon]);
    } else {
      const G = m.generatrice, a = m.angle;
      pieces.push({ id: 'laterale', genre: 'secteur', centre: [0, 0], rayon: G, interieur: m.interieur, de: 90 - a / 2, a: 90 + a / 2 }, { id: 'base', genre: 'disque', centre: [0, G + m.rayon], rayon: m.rayon });
      if (s.genre === 'tronc') pieces.push({ id: 'haut', genre: 'disque', centre: [0, m.interieur - m.rayon2], rayon: m.rayon2 });
      point('S', [0, 0]); point('O', [0, G + m.rayon]); point('M', [m.rayon, G + m.rayon]); point('T', [0, G]);
      point('A', [G * Math.cos(rad(90 + a / 2)), G * Math.sin(rad(90 + a / 2))]); point('B', [G * Math.cos(rad(90 - a / 2)), G * Math.sin(rad(90 - a / 2))]);
    }
    pieces.forEach(function (p) {
      if (p.genre === 'disque') p.contour = arc(p.centre, p.rayon, 0, 360, 72).slice(1);
      if (p.genre === 'secteur') p.contour = arc(p.centre, p.rayon, p.de, p.a, 72).concat(p.interieur ? arc(p.centre, p.interieur, p.a, p.de, 72) : p.a - p.de < 359.99 ? [p.centre] : []);
    });
    return { pieces: pieces, points: points, mesures: m };
  };
  const estRond = function (s) { return s.genre === 'cylindre' || s.genre === 'cone' || s.genre === 'tronc' && !s.faces.length; };
  // MEP.patron(solide, options) : les pièces calculées, sans dessin.
  MEP.patron = function (solide, options) {
    const s = Array.isArray(solide) ? MEP.solide(solide[0], solide[1]) : solide, o = options || {};
    if (!estRond(s) && !s.faces.length || s.genre === 'assemblage') throw new Error('Pas de patron pour ce solide : ' + s.genre);
    const p = estRond(s) ? patronRond(s, o) : patronPlat(s, o);
    p.solide = s;
    p.point = function (cle) { return chercher(p.points, cle).p; };
    return p;
  };

  /* ---------- Dessin ---------- */

  const trouverPiece = function (p, id) {
    if (p.solide.faces.length) { const i = rangFace(p.solide, id); return p.pieces[i]; }
    return p.pieces.filter(function (x) { return x.id === id; })[0];
  };
  const bornes = MEP.bornesPatron = function (p) { // [x min, y min, x max, y max]
    const l = p.pieces.reduce(function (m, x) { return m.concat(x.contour); }, []);
    return [Math.min, Math.max].reduce(function (r, f) { return r.concat([0, 1].map(function (i) { return f.apply(null, l.map(function (q) { return q[i]; })); })); }, []);
  };
  // options : arbre, racine, tourner, deplacer, longueurs du patron rond ; cadre, marge, echelle, centre ;
  //           noms, codages, cotes, marqueAngle, accent, faute, couleur, classe. Tout est décrit dans solides.md.
  MEP.dessinerPatron = function (svg, solide, options) {
    const o = options || {}, p = o.patron || MEP.patron(solide, o), s = p.solide, U = O(), cadre = o.cadre || U.cadreDe(svg, o.marge === undefined ? 30 : o.marge), b = bornes(p);
    const e = o.echelle || Math.min(cadre[2] / (b[2] - b[0]), cadre[3] / (b[3] - b[1]));
    const m = o.centre || [cadre[0] + cadre[2] / 2 - e * (b[0] + b[2]) / 2, cadre[1] + cadre[3] / 2 - e * (b[1] + b[3]) / 2]; // où tombe (0 ; 0)
    const ecran = function (q) { return [m[0] + e * q[0], m[1] + e * q[1]]; }, pt = function (cle) { return ecran(p.point(cle)); };
    const g = MEP.svg('g', { 'class': 'pat' + (o.classe ? ' ' + o.classe : '') }, svg), textes = [], traits = [];
    const no = ++numero;    if (o.faute) { const t = MEP.svg('pattern', { id: 'patron-' + no, width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, MEP.svg('defs', {}, g)); MEP.svg('path', { 'class': 'pat-hachure', d: 'M0 0V9' }, t); }
    p.pieces.forEach(function (x) {
      const l = x.contour.map(ecran);
      MEP.svg('path', { 'class': 'pat-piece', d: U.chemin(l, true), 'data-piece': x.id }, g);
      l.forEach(function (q, i) { const r = l[(i + 1) % l.length]; traits.push([q[0], q[1], r[0], r[1]]); });
    });
    [].concat(o.faute || []).forEach(function (id) { MEP.svg('path', { 'class': 'pat-faute', d: U.chemin(trouverPiece(p, id).contour.map(ecran), true), style: 'fill:url(#patron-' + no + ')' }, g); });
    const ecrire = function (x, y, t, classe) {
      if (/[√/^]/.test(t) && MEP.formuleSvg) { const f = MEP.formuleSvg(U.formule(t), { x: x, y: y, taille: 19, ancre: 'milieu' }); g.append(f); return; }
      MEP.svg('text', { 'class': classe, x: U.arrondir(x), y: U.arrondir(y), dy: '.35em' }, g, String(t));
    };
    const libre = function (x, y, large, autres) { // autres : places prises, [gauche, droite, haut, bas]
      let d = 60;
      [-large, 0, large].forEach(function (k) { traits.forEach(function (t) { d = Math.min(d, U.distanceSegment([x + k, y], t)); }); });
      textes.concat(autres || []).forEach(function (c) { d = Math.min(d, Math.max(c[0] - x - large, x - large - c[1], c[2] - y - 9, y - 9 - c[3]) + 9); });
      if (x - large < cadre[0] - 28 || x + large > cadre[0] + cadre[2] + 28 || y < cadre[1] - 22 || y > cadre[1] + cadre[3] + 22) d -= 40;
      return d;
    };
    const poserTexte = function (essais, t, classe, autres) {
      const large = 4.8 * String(t).length;
      let mieux = -Infinity, c = null;
      essais(large).forEach(function (q, i) { const v = Math.min(13, libre(q[0], q[1], large, autres)) - .15 * i; if (v > mieux) { mieux = v; c = q; } });
      textes.push([c[0] - large, c[0] + large, c[1] - 9, c[1] + 9]);
      ecrire(c[0], c[1], t, classe);
    };
    const autourDe = function (q, d) { return function (large) { const l = []; [0, 5, 11].forEach(function (k) { for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; l.push([q[0] + (d + k + large - 5) * Math.cos(a), q[1] + (d + k) * Math.sin(a)]); } }); return l; }; };

    // Éléments en couleur et en trait épais : 'arc', 'perimetre', 'rayon', 'generatrice', 'longueur', 'hauteur', ou ['SAB:S', 'SAB:A'].
    const ligneDe = function (x) {
      if (Array.isArray(x)) return x.map(pt);
      const lat = p.pieces[0], mes = p.mesures;
      if (x === 'arc') return arc(lat.centre, lat.rayon, lat.de, lat.a, 72).map(ecran);
      if (x === 'perimetre') { const c = trouverPiece(p, 'base').contour; return c.concat([c[0]]).map(ecran); }
      if (x === 'rayon') return [pt('O'), pt('M')];
      if (x === 'generatrice') return [ecran(mes.interieur ? [mes.interieur * Math.cos(rad(lat.a)), mes.interieur * Math.sin(rad(lat.a))] : [0, 0]), pt('A')];
      if (x === 'longueur') return [pt('hg'), pt('hd')];
      if (x === 'hauteur') return [pt('hd'), pt('bd')];
      throw new Error('Élément de patron inconnu : ' + x);
    };
    [].concat(o.accent || []).forEach(function (x, i) { const a = x && x.element || x; MEP.svg('path', { 'class': 'pat-accent pat-a' + (x.style || i % 3 + 1), d: U.chemin(ligneDe(a)) }, g); });
    (o.segments || []).forEach(function (x) { MEP.svg('path', { 'class': 'pat-accent pat-a' + (x[2] || 1), d: U.chemin([pt(x[0]), pt(x[1])]) }, g); });

    // Longueurs égales : le même code sur toutes les arêtes de même longueur.
    if (o.codages && s.faces.length) (function () {
      const vues = {}, groupes = [];
      p.pieces.forEach(function (x) { x.points.forEach(function (a, i) {
        const c = x.points[(i + 1) % x.points.length], cle = [a.p, c.p].map(function (q) { return q.map(function (z) { return Math.round(z * 1e4); }).join(); }).sort().join('|');
        if (vues[cle]) return;
        vues[cle] = true;
        const long = Math.hypot(a.p[0] - c.p[0], a.p[1] - c.p[1]);
        let k = groupes.filter(function (y) { return Math.abs(y.long - long) < 1e-3 * s.taille; })[0];
        if (!k) { k = { long: long, traits: [] }; groupes.push(k); }
        k.traits.push([ecran(a.p), ecran(c.p)]);
      }); });
      groupes.filter(function (k) { return k.traits.length > 1; }).forEach(function (k, rang) {
        k.traits.forEach(function (t) {
          const x = (t[0][0] + t[1][0]) / 2, y = (t[0][1] + t[1][1]) / 2, l = Math.hypot(t[1][0] - t[0][0], t[1][1] - t[0][1]), u = [(t[1][0] - t[0][0]) / l, (t[1][1] - t[0][1]) / l];
          if (rang === 3) { MEP.svg('circle', { 'class': 'pat-code', cx: U.arrondir(x), cy: U.arrondir(y), r: 5 }, g); return; }
          for (let i = 0; i < (rang > 3 ? 1 : rang + 1); i++) {
            const d = (i - (rang > 3 ? 0 : rang) / 2) * 5, cx = x + d * u[0], cy = y + d * u[1], w = [u[0] * .35 - u[1], u[1] * .35 + u[0]];
            MEP.svg('path', { 'class': 'pat-code', d: U.chemin([[cx - 7 * w[0], cy - 7 * w[1]], [cx + 7 * w[0], cy + 7 * w[1]]]) }, g);
            if (rang > 3) MEP.svg('path', { 'class': 'pat-code', d: U.chemin([[cx - 7 * w[0], cy + 7 * w[1]], [cx + 7 * w[0], cy - 7 * w[1]]]) }, g);
          }
        });
      });
    })();
    // Angle du secteur.
    if (o.marqueAngle && p.pieces[0].genre === 'secteur') {
      const c = p.pieces[0], q = ecran([0, 0]), r = Math.min(34, e * c.rayon / 3), l = arc(q, r, c.de, c.a, 40);
      MEP.svg('path', { 'class': 'pat-angle', d: U.chemin(l) }, g);
      if (o.marqueAngle !== true) poserTexte(function () { return [[q[0], q[1] + r + 15], [q[0], q[1] - 16], [q[0] + r + 24, q[1] - 14]]; }, o.marqueAngle, 'legende sol-cote');
    }
    // Noms des points.
    const noms = o.noms === undefined ? s.faces.length && s.nommes : o.noms;
    if (noms && s.faces.length) p.points.forEach(function (q) { if (noms === true || noms.indexOf(q.nom) >= 0 || q.cles.some(function (c) { return noms.indexOf(c) >= 0; })) poserTexte(autourDe(ecran(q.p), 15), q.nom, 'lettre sol-nom'); });
    if (noms && !s.faces.length) Object.keys(noms).forEach(function (cle) { const q = pt(cle); MEP.svg('circle', { 'class': 'sol-point', cx: q[0], cy: q[1], r: 3.5 }, g); poserTexte(autourDe(q, 15), noms[cle], 'lettre sol-nom'); });
    // Mesures : [['rayon', '3 cm'], ['SAB:S', 'SAB:A', '5 cm']].
    (o.cotes || []).forEach(function (c) {
      const nomme = c.length === 2, l = nomme ? ligneDe(c[0]) : [pt(c[0]), pt(c[1])], t = c[c.length - 1];
      if (nomme && c[0] === 'rayon') MEP.svg('path', { 'class': 'pat-fin', d: U.chemin(l) }, g);
      const a = l[0], z = l[l.length - 1], k = nomme && (c[0] === 'arc' || c[0] === 'perimetre') ? l[Math.floor(l.length / 2)] : null, n = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1, w = [(z[1] - a[1]) / n, (a[0] - z[0]) / n];
      const gene = c[0] === 'rayon' && o.eviter; // la poignée du rayon est au bout du trait : on écrit plus loin, ou plus près du centre
      poserTexte(k ? autourDe(k, 16) : function (large) {
        const r = [];
        (gene ? [.5, .35, .2, 0] : [.5, .35, .65]).forEach(function (f) { [1, -1].forEach(function (sens) { (gene ? [0, 6, 11] : [0, 6]).forEach(function (d) { const q = sens * (14 + d + large * Math.abs(w[0])); r.push([a[0] + (z[0] - a[0]) * f + q * w[0], a[1] + (z[1] - a[1]) * f + q * w[1]]); }); }); });
        return r;
      }, t, 'legende sol-cote', gene);
    });
    return {
      groupe: g, patron: p, echelle: e, centre: m, ecran: pt,
      place: ecran,
      contour: function (id) { return trouverPiece(p, id).contour.map(ecran); }, // pour le composant « zones » : ['polygone', …]
      ligne: function (x) { return ligneDe(x); }
    };
  };
  let numero = 0;

  /* ---------- Patron à régler ---------- */

  // Un nombre réglé par pas fixes : le calcul se fait sur le rang du pas, jamais sur un nombre à virgule.
  const decimales = function (v) { return (String(v).split('.')[1] || '').length; };
  const graduer = function (g) {
    const n = Math.max(decimales(g.min), decimales(g.pas)), dernier = Math.round((g.max - g.min) / g.pas);
    return { dernier: dernier, texte: function (k) { return String(Number((g.min + k * g.pas).toFixed(n))); }, rang: function (v) { return Math.max(0, Math.min(dernier, Math.round((Number(v) - g.min) / g.pas))); } };
  };
  const REGLAGES = {
    rayon: { min: 1, max: 5, pas: 1, depart: 2, etiquette: 'Rayon' }, longueur: { min: 4, max: 32, pas: .1, depart: 10, etiquette: 'Longueur' }, hauteur: { min: 1, max: 8, pas: 1, depart: 3, etiquette: 'Hauteur' },
    generatrice: { min: 2, max: 10, pas: 1, depart: 6, etiquette: 'Génératrice' }, angle: { min: 10, max: 350, pas: 5, depart: 90, etiquette: 'Angle', unite: '°' }, cote: { min: 1, max: 8, pas: 1, depart: 3, etiquette: 'Côté' }
  };
  const COTE = { min: 1, max: 9, pas: 1, depart: 4 };
  // Longueurs des côtés d'une base -> points. Triangle quelconque, parallélogramme d'angle donné, polygone régulier.
  const baseReglee = function (o, v) {
    const n = o.base;
    if (n.length === 3 && !o.regulier) {
      const a = v[n[0] + n[1]], b = v[n[1] + n[2]], c = v[n[2] + n[0]], x = (a * a + c * c - b * b) / (2 * a), y2 = c * c - x * x;
      return y2 > 1e-9 ? [[0, 0], [a, 0], [x, Math.sqrt(y2)]] : null;
    }
    if (n.length === 4 && !o.regulier) { const a = v[n[0] + n[1]], b = v[n[1] + n[2]], t = rad(o.angleBase || 90); return [[0, 0], [a, 0], [a + b * Math.cos(t), b * Math.sin(t)], [b * Math.cos(t), b * Math.sin(t)]]; }
    const l = []; for (let i = 0; i < n.length; i++) { const t = rad(-90 - 180 / n.length + 360 * i / n.length), r = v.cote / (2 * Math.sin(Math.PI / n.length)); l.push([r * Math.cos(t), r * Math.sin(t)]); }
    return l;
  };
  /*
   * { type: 'solides:patron', nom: 'patron', solide: 'cylindre' | 'cone' | 'prisme', reglages: ['rayon', 'longueur'], fixes: { hauteur: 4 } }
   * reglages : une liste, ou { rayon: { min, max, pas, depart, etiquette, unite } }. fixes : longueurs du patron que l'on ne règle pas.
   * Prisme : base: ['A', 'B', 'C'] ; réglages 'AB', 'BC', 'CA', 'hauteur' ; quatre points : parallélogramme (angleBase) ; regulier: true : 'cote'.
   * Réponse : une chaîne par réglage, écriture machine, toutes vides tant que rien n'a bougé.
   */
  MEP.saisies['solides:patron'] = function (options, q, changer) {
    const h = MEP.html, genre = options.solide || 'cylindre', o = Object.assign({ base: ['A', 'B', 'C'] }, options), liste = Array.isArray(options.reglages) ? options.reglages : Object.keys(options.reglages);
    const s = MEP.surface(options.nom || 'patron', 'solides:patron', options.largeur || 720, options.hauteurDessin || 400, options.etiquette || 'Patron à régler'), svg = s.svg;
    const R = {}, elements = {};
    let touche = false;
    liste.forEach(function (n) {
      const g = Object.assign({ etiquette: n }, REGLAGES[n] || COTE, (options.reglages || {})[n] || {});
      R[n] = { nom: n, g: g, d: graduer(g) };
      R[n].k = R[n].d.rang(g.depart);
    });
    const valeurs = function (extreme) {
      const v = {};
      Object.keys(options.fixes || {}).forEach(function (n) { v[n] = O().reel(options.fixes[n]); });
      liste.forEach(function (n) { v[n] = Number(R[n].d.texte(extreme === undefined ? R[n].k : extreme ? R[n].d.dernier : 0)); });
      return v;
    };
    const patronDe = function (v) {
      if (genre === 'prisme') { const b = baseReglee(o, v); return b && MEP.patron(MEP.solide('prisme', { base: b, hauteur: v.hauteur, noms: o.base.concat(o.base.map(function (n) { return n + '’'; })) })); }
      if (genre === 'cone') return MEP.patron(MEP.solide('cone', { rayon: v.rayon, hauteur: 1 }), Object.assign({ generatrice: 6, angle: 90 }, v));
      return MEP.patron(MEP.solide('cylindre', { rayon: v.rayon, hauteur: v.hauteur }), v);
    };
    // Plus grande échelle qui convient à ces longueurs.
    let dessusCone = 0, echelle = 0, tire = false;
    const echellePour = function (v, large) { // large : compter la plus grande place que la base peut prendre
      const W = s.largeur - (genre === 'prisme' ? 120 : 90), H = s.hauteur - (genre === 'cone' ? 60 : 40);
      if (genre === 'cylindre') return Math.min(W / v.longueur, H / (v.hauteur + 4 * v.rayon));
      if (genre === 'cone') { dessusCone = v.angle > 180 ? -Math.cos(rad(v.angle / 2)) * v.generatrice : 0; return Math.min(W / (2 * v.generatrice), H / (dessusCone + v.generatrice + 2 * v.rayon)); }
      const p = large ? null : patronDe(v);
      if (p) { // la place vraiment prise : les bases peuvent dépasser à gauche ou à droite des rectangles
        const b = bornes(p), g = Math.min.apply(null, p.pieces[2].contour.map(function (c) { return c[0]; }));
        return Math.min(W / (b[2] - g), 62 / Math.max(g - b[0], .01), H / (2 * Math.max(-b[1], b[3])));
      }
      let tour = 0, cote = 0;
      const n = o.base;
      n.forEach(function (x, i) { const c = o.regulier ? v.cote : v[x + n[(i + 1) % n.length]] || v[n[(i + 2) % 4] + n[(i + 3) % 4]]; tour += c; cote = Math.max(cote, c); });
      return Math.min(W / tour, H / (v.hauteur + 2 * cote * (n.length < 5 ? 1 : n.length / 3)));
    };
    // L'échelle ne change pas pendant que l'on tire ; elle diminue, avec de la place en réserve, si le patron ne tient plus,
    // et augmente s'il est devenu bien trop petit : les poignées se chevaucheraient.
    const ajuster = function () {
      const v = valeurs(), e = echellePour(v);
      if (!tire && (!echelle || e < echelle || e > 1.6 * echelle)) echelle = Math.max(echellePour(Object.assign({}, v, valeurs(true)), true), e / 1.35);
      echellePour(v);
    };
    const dessin = MEP.svg('g', {}, svg), prises = MEP.svg('g', {}, svg);
    const milieu = [s.largeur / 2, s.hauteur / 2];
    let courant = null;
    // Où se trouve la poignée d'un réglage (en unités du patron), et la valeur qui correspond à un point tiré.
    const poignee = function (n) {
      const p = courant.patron, b = p.points, L = function (a, c) { return Math.hypot(a[0] - c[0], a[1] - c[1]); };
      if (genre === 'cylindre') {
        const m = p.mesures;
        if (n === 'longueur') return { p: [m.longueur / 2, -m.hauteur / 4], sens: 'h', lire: function (x) { return 2 * x[0]; } };
        if (n === 'hauteur') return { p: [-m.longueur / 4, -m.hauteur / 2], sens: 'v', lire: function (x) { return -2 * x[1]; } };
        return { p: [m.rayon, m.hauteur / 2 + m.rayon], sens: 'h', lire: function (x) { return x[0]; } };
      }
      if (genre === 'cone') {
        const m = p.mesures, A = p.point('A'), B = p.point('B');
        if (n === 'generatrice') return { p: [A[0] * .8, A[1] * .8], sens: 'l', lire: function (x) { return m.generatrice + (Math.hypot(x[0], x[1]) - .8 * m.generatrice); } };
        if (n === 'angle') return { p: B, sens: 'a', lire: function (x) { let a = Math.atan2(x[1], x[0]) * 180 / Math.PI; if (a > 90) a -= 360; return 2 * (90 - a); } };
        return { p: [m.rayon, m.generatrice + m.rayon], sens: 'h', lire: function (x) { return x[0]; } };
      }
      const lat = p.pieces.slice(2).map(function (f) { return f.contour; }), x = function (f) { return f.map(function (c) { return c[0]; }); }, y = function (f) { return f.map(function (c) { return c[1]; }); };
      if (n === 'hauteur') { const f = lat[lat.length - 1], xs = x(f); return { p: [(Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, Math.min.apply(null, y(f))], sens: 'v', lire: function (c) { return -2 * c[1]; } }; }
      const i = o.regulier ? 0 : o.base.reduce(function (r, a, k) { return a + o.base[(k + 1) % o.base.length] === n ? k : r; }, 0), xs = x(lat[i]), gauche = Math.min.apply(null, xs), droite = Math.max.apply(null, xs), h0 = Math.max.apply(null, y(lat[i]));
      return { p: [droite, h0 - (i % 2 ? .68 : .5) * /* plus haut que la longueur écrite en bas du rectangle */ (h0 - Math.min.apply(null, y(lat[i])))], sens: 'h', lire: function (c) { return c[0] - gauche; } };
    };
    const possible = function (n, k) { const r = R[n], avant = r.k; r.k = k; const ok = genre !== 'prisme' || !!baseReglee(o, valeurs()); r.k = avant; return ok; };
    const alerte = h('p', { 'class': 'pat-alerte', role: 'status' });
    const regler = function (n, k) {
      const r = R[n];
      k = Math.max(0, Math.min(r.d.dernier, k));
      const refuse = !possible(n, k);
      alerte.textContent = refuse ? MEP.typographie('Impossible : avec ces longueurs, la base ne se ferme pas !') : '';
      if (refuse || k === r.k && touche) return;
      const bouge = k !== r.k;
      r.k = k; touche = touche || bouge;
      montrer();
      if (bouge) changer();
    };
    liste.forEach(function (n) {
      const r = R[n], g = r.g;
      r.vu = h('output', { 'class': 'pat-valeur' });
      const bouton = function (t, nom, pas) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': nom + ' : ' + g.etiquette, clic: function () { if (!s.bloquee) regler(n, r.k + pas); } }, t); };
      const gros = r.d.dernier > 40 ? Math.round(r.d.dernier / 20 / 5) * 5 || 5 : 0;
      r.noeud = h('div', { 'class': 'pat-reglage', 'data-champ': n, 'data-manipuler': 'solides:patron', role: 'group', 'aria-label': g.etiquette }, [h('span', { 'class': 'pat-nom' }, g.etiquette)].concat(gros ? [bouton('−−', 'Beaucoup moins', -gros)] : [], [bouton('−', 'Moins', -1), r.vu, bouton('+', 'Plus', 1)], gros ? [bouton('++', 'Beaucoup plus', gros)] : []));
      r.gros = gros || 1;
      s.bas.append(r.noeud);
      if (options.poignees === false) return;
      r.prise = MEP.svg('g', { 'class': 'pat-prise' }, prises);
      r.rond = MEP.svg('circle', { 'class': 'toucher prise', r: 25, 'data-prise': n }, r.prise);
      MEP.svg('circle', { 'class': 'pat-bouton', r: 11 }, r.prise);
      r.fleche = MEP.svg('path', { 'class': 'pat-fleche', d: 'M-19 0H19M-19 0l6 -5M-19 0l6 5M19 0l-6 -5M19 0l-6 5' }, r.prise);
      s.glisser(r.prise, function (p) {
        const but = poignee(n), ici = courant.place(but.p), d = [ici[0] - p[0], ici[1] - p[1]];
        tire = true;
        return function (x) { regler(n, r.d.rang(poignee(n).lire([(x[0] + d[0] - courant.centre[0]) / courant.echelle, (x[1] + d[1] - courant.centre[1]) / courant.echelle]))); };
      }, function () { tire = false; montrer(); });
    });
    s.noeud.append(alerte);
    s.taille(function (k) { liste.forEach(function (n) { if (R[n].rond) R[n].rond.setAttribute('r', Math.max(20, 22.5 / k)); }); });
    const ecrit = function (r) { return r.d.texte(r.k).replace('.', ',') + (r.g.unite ? (r.g.unite === '°' ? '' : ' ') + r.g.unite : options.unite && r.nom !== 'angle' ? ' ' + options.unite : ''); };
    const montrer = function () {
      MEP.vider(dessin);
      ajuster();
      const v = valeurs(), p = patronDe(v), cotes = [];
      // Un point du patron ne bouge pas pendant que l'on tire : centre du rectangle, bord gauche du prisme, sommet du cône.
      let centre = milieu;
      if (genre === 'prisme') { const lat = p.pieces.slice(2).reduce(function (l, f) { return l.concat(f.contour); }, []), xs = lat.map(function (c) { return c[0]; }); centre = [75 - echelle * Math.min.apply(null, xs), milieu[1]]; }
      if (genre === 'cone') centre = [milieu[0], 36 + echelle * dessusCone];
      if (genre !== 'prisme') ['rayon', 'longueur', 'hauteur', 'generatrice'].forEach(function (n) { if (R[n]) cotes.push([n, ecrit(R[n])]); });
      else liste.forEach(function (n) { const f = p.pieces[2], i = o.base.indexOf(n[0]); if (n === 'hauteur') cotes.push([f.points[0].cles[0], f.points[f.points.length - 1].cles[0], ecrit(R[n])]); else { const k = p.pieces[2 + (n === 'cote' ? 0 : i)]; cotes.push([k.id + ':' + k.noms[0], k.id + ':' + k.noms[1], ecrit(R[n])]); } });
      courant = { patron: p };
      const pris = liste.filter(function (n) { return R[n].prise; }).map(function (n) { // la place des poignées, flèche comprise
        const but = poignee(n), x = centre[0] + echelle * but.p[0], y = centre[1] + echelle * but.p[1], l = but.sens === 'v' ? 13 : but.sens === 'h' ? 21 : 18, k = but.sens === 'h' ? 13 : but.sens === 'v' ? 21 : 18;
        return [x - l, x + l, y - k, y + k];
      });
      courant = MEP.dessinerPatron(dessin, p.solide, { eviter: pris, patron: p, cadre: [0, 0, s.largeur, s.hauteur], echelle: echelle, centre: centre, cotes: options.cotes === false ? [] : cotes, noms: genre === 'prisme' ? options.noms !== false : false, marqueAngle: R.angle ? ecrit(R.angle) : false });
      liste.forEach(function (n) {
        const r = R[n];
        r.vu.textContent = ecrit(r);
        r.noeud.setAttribute('data-valeur', touche ? r.d.texte(r.k) : '');
        if (!r.prise) return;
        const but = poignee(n), c = courant.place(but.p), a = but.sens === 'v' ? 90 : but.sens === 'h' ? 0 : Math.atan2(but.p[1], but.p[0]) * 180 / Math.PI + (but.sens === 'a' ? 90 : 0);
        r.prise.setAttribute('transform', 'translate(' + O().arrondir(c[0]) + ' ' + O().arrondir(c[1]) + ')');
        r.fleche.setAttribute('transform', 'rotate(' + a.toFixed(1) + ')');
      });
    };
    // Pour les tests : milieu d'une poignée, et point où la tirer pour obtenir une valeur.
    s.noeud.prise = function (n) { const c = courant.place(poignee(n).p); return s.ecran(c[0], c[1]); };
    montrer();
    elements[options.nom || 'patron'] = s.noeud;
    s.noeud.removeAttribute('data-manipuler');
    const lire = function () { const r = {}; liste.forEach(function (n) { r[n] = touche ? R[n].d.texte(R[n].k) : ''; }); return r; };
    return {
      elements: elements, ou: 'consigne',
      lire: lire,
      clavier: function () { return false; }, // les boutons − et + reçoivent le focus : Espace les actionne
      marquer: function (fautes) { liste.forEach(function (n) { if (fautes.indexOf(n) >= 0) R[n].noeud.classList.add('faute'); }); },
      remplir: function (v) { liste.forEach(function (n) { if (v[n]) { R[n].k = R[n].d.rang(v[n]); touche = true; } }); montrer(); },
      corriger: function (bonne) {
        liste.forEach(function (n) {
          if (bonne[n] === undefined || bonne[n] === '') return;
          const r = R[n], avant = ecrit(r), k = r.d.rang(bonne[n]), change = r.k !== k;
          r.k = k;
          r.noeud.classList.remove('faute');
          r.noeud.classList.add(change ? 'corrige' : 'bon');
          if (change) r.noeud.append(h('span', { 'class': 'pat-avant' }, 'au lieu de ' + avant));
        });
        touche = true;
        alerte.textContent = '';
        montrer();
        s.svg.classList.add('pat-corrige');
      },
      bloquer: function () { s.bloquee = true; s.noeud.classList.add('bloquee'); prises.setAttribute('display', 'none'); [].forEach.call(s.bas.querySelectorAll('button'), function (b) { b.hidden = true; }); }
    };
  };
  MEP.saisies['solides:patron'].gestes = true;

  // Patron réglé : attendus { rayon: '3', longueur: '18.8' }. options.permutables : [['AB', 'BC', 'CA']] (la base peut se lire dans un autre ordre) ;
  // options.tolerance : { longueur: '0.1' }. -> { code: vide | incomplet | juste | faux, justes: [noms], fautes: [noms] }
  MEP.comparerReglages = function (r, attendus, options) {
    const o = options || {}, noms = Object.keys(attendus), lire = function (t) { return t || t === 0 ? MEP.nb(String(t).replace('.', ',').replace('-', '−')) : null; };
    const vus = noms.filter(function (n) { return r[n]; });
    if (!vus.length) return { code: 'vide', justes: [], fautes: [] };
    const proche = function (n, m) { // valeur réglée en n, attendue en m
      const a = lire(r[n]), b = lire(attendus[m]), t = (o.tolerance || {})[m];
      if (!a) return false;
      const e = a.compare(b) < 0 ? b.moins(a) : a.moins(b);
      return e.compare(lire(t || '0')) <= 0;
    };
    let justes = noms.filter(function (n) { return proche(n, n); });
    (o.permutables || []).forEach(function (l) {
      const permuter = function (reste) { return reste.length < 2 ? [reste] : reste.reduce(function (s, x, i) { return s.concat(permuter(reste.slice(0, i).concat(reste.slice(i + 1))).map(function (p) { return [x].concat(p); })); }, []); };
      const mieux = permuter(l).map(function (p) { return l.filter(function (n, i) { return proche(n, p[i]); }); }).sort(function (a, b) { return b.length - a.length; })[0];
      if (mieux.length > l.filter(function (n) { return justes.indexOf(n) >= 0; }).length) justes = justes.filter(function (n) { return l.indexOf(n) < 0; }).concat(mieux);
    });
    justes = noms.filter(function (n) { return justes.indexOf(n) >= 0; });
    const fautes = noms.filter(function (n) { return justes.indexOf(n) < 0; });
    return { code: vus.length < noms.length ? 'incomplet' : fautes.length ? 'faux' : 'juste', justes: justes, fautes: fautes };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
