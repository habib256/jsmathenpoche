/*
 * 5G6prismes.js — prismes droits cotés, aires et volumes (5G6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « figures », « exercices/communs/numeration », « 6N1decimaux », « 6G8aires » et « 6G7solides ».
// Une longueur est un nombre entier de dixièmes ; l'unité est un rang : 1 dam, 2 m, 3 dm, 4 cm.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, A = MEP.aires, S = MEP.solides, D = MEP.decimaux;
  const NOIR = 'stroke:#1c2733', BLEU = 'stroke:#0b4f9e', RAD = Math.PI / 180;
  const dist = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const entre = function (a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); };
  const dedans = function (p, poly) {
    let c = false;
    poly.forEach(function (a, i) { const b = poly[(i + poly.length - 1) % poly.length]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; });
    return c;
  };
  // Longueur du segment [ab] comprise dans la boîte centrée en c, de demi-côtés w et h.
  const dansBoite = function (a, b, c, w, h) {
    let t0 = 0, t1 = 1;
    for (let i = 0; i < 2; i++) {
      const d = b[i] - a[i], m = i ? h : w, bas = c[i] - m - a[i], haut = c[i] + m - a[i];
      if (Math.abs(d) < 1e-9) { if (bas > 0 || haut < 0) return 0; continue; }
      t0 = Math.max(t0, Math.min(bas / d, haut / d)); t1 = Math.min(t1, Math.max(bas / d, haut / d));
    }
    return t0 >= t1 ? 0 : (t1 - t0) * dist(a, b);
  };
  let numeroHachures = 0;

  const P = MEP.prismes5 = {
    MODULES: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    UNITES: ['', 'dam', 'm', 'dm', 'cm'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    n: function (dixiemes) { return MEP.decimal(dixiemes, 1); },
    t: function (nombre) { return MEP.nb(nombre).texte(); },
    p: function (contenu, classe) { return MEP.html('p', classe ? { 'class': classe } : {}, contenu); },
    // Comme dans l'original, un entier écrit sans espace (1000) est accepté ; des espaces mal placés ne le sont pas.
    grouper: function (texte) { return String(texte).trim().replace(/^\d{4,}(?=,|$)/, function (n) { return MEP.numeration.espacer(n); }); },
    verifier: function (texte, attendu, pieges) { return A.verifier(P.grouper(texte), attendu, pieges); },
    produit: function (a, b) { return MEP.decimal(a * b, 2); }, // deux longueurs en dixièmes -> aire exacte
    // √n arrondie au dixième, en dixièmes, pour un entier n.
    racine: function (n) { let k = Math.floor(Math.sqrt(100 * n)); while ((k + 1) * (k + 1) <= 100 * n) k++; return (2 * k + 1) * (2 * k + 1) < 400 * n ? k + 1 : k; },
    // Longueur ou aire convertie : dim vaut 1 pour une longueur, 2 pour une aire.
    convertir: function (nombre, de, vers, dim) { return D.decaler(nombre, (dim || 1) * (vers - de)); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 13 },

    /* ---------- Contours de bases : listes de points [u, v], v vers le haut ---------- */

    // Triangle dont le côté [0, 1] mesure c, [1, 2] mesure a, [2, 0] mesure b.
    triangle: function (c, a, b) { const x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; },
    // Trapèze : côtés bas, droite, haut, gauche. Impossible (null) si les longueurs ne se ferment pas.
    trapeze: function (bas, droite, haut, gauche) {
      const e = bas - haut, x = (e * e + gauche * gauche - droite * droite) / (2 * e), y2 = gauche * gauche - x * x;
      return y2 < 1.4 ? null : [[0, 0], [bas, 0], [x + haut, Math.sqrt(y2)], [x, Math.sqrt(y2)]];
    },
    // Polygone convexe de côtés donnés, dans l'ordre, inscrit dans un cercle ; le premier côté est en bas, horizontal.
    inscrit: function (cotes) {
      let bas = Math.max.apply(null, cotes) / 2, haut = 1000;
      const tour = function (r) { return cotes.reduce(function (s, c) { return s + 2 * Math.asin(Math.min(1, c / 2 / r)); }, 0); };
      for (let i = 0; i < 80; i++) { const m = (bas + haut) / 2; if (tour(m) > 2 * Math.PI) bas = m; else haut = m; }
      const r = [[0, 0]];
      let cap = 0;
      cotes.forEach(function (c, i) {
        if (i) cap += Math.asin(cotes[i - 1] / 2 / bas) + Math.asin(c / 2 / bas);
        const d = r[r.length - 1];
        r.push([d[0] + c * Math.cos(cap), d[1] + c * Math.sin(cap)]);
      });
      return r.slice(0, -1);
    },
    parallelogramme: function (base, cote, angle) { const x = cote * Math.cos(angle * RAD), y = cote * Math.sin(angle * RAD); return [[0, 0], [base, 0], [base + x, y], [x, y]]; },
    equerre: function (l, h, e) { return [[0, 0], [l, 0], [l, e], [e, e], [e, h], [0, h]]; }, // hexagone en L
    te: function (a) { return [[a, 0], [2 * a, 0], [2 * a, 2 * a], [3 * a, 2 * a], [3 * a, 3 * a], [0, 3 * a], [0, 2 * a], [a, 2 * a]]; }, // octogone en T

    /* ---------- Prisme coté ---------- */

    // Angle des fuyantes : celui demandé, ou un voisin si une face latérale serait vue par la tranche (réduite à un trait),
    // ou si un sommet tombait à l'écran sur une arête qui ne le touche pas.
    inclinaison: function (o) {
      const voulu = o.angle || 45, n = o.base.length;
      const ecart = function (a) {
        const v = S.vue({ a: a }), p = function (q, h) { return S.projeter(o.debout ? [q[0], q[1], h] : [q[0], h, q[1]], v); }, z = p([0, 0], 0), h = p([0, 0], 1);
        return Math.min.apply(null, o.base.map(function (q, i) {
          const s = p(q, 0), t = p(o.base[(i + 1) % n], 0), x = t[0] - s[0], y = t[1] - s[1], X = h[0] - z[0], Y = h[1] - z[1];
          return Math.asin(Math.min(1, Math.abs(x * Y - y * X) / Math.hypot(x, y) / Math.hypot(X, Y))) / RAD;
        }));
      };
      // Plus petite distance, à l'écran, d'un sommet à une arête qui ne le touche pas (part de la taille du dessin).
      const solide = S.prisme(o.base, o.hauteur, o.debout), aretes = S.aretes(solide), proche = function (a) {
        const v = S.vue({ a: a }), p = solide.sommets.map(function (s) { return S.projeter(s, v); });
        const taille = Math.max.apply(null, [0, 1].map(function (i) { const l = p.map(function (q) { return q[i]; }); return Math.max.apply(null, l) - Math.min.apply(null, l); }));
        return Math.min.apply(null, aretes.map(function (e) { return Math.min.apply(null, p.map(function (q, i) { return i === e[0] || i === e[1] ? taille : MEP.distanceSegment(q, p[e[0]], p[e[1]]); })); })) / taille;
      };
      const l = [0, -8, 8, -15, 15, 22].map(function (d) { return voulu + d; }), bons = l.filter(function (a) { return ecart(a) >= 9; });
      return bons.filter(function (a) { return proche(a) >= .03; })[0] || bons.sort(function (a, b) { return proche(b) - proche(a); })[0] || l.sort(function (a, b) { return ecart(b) - ecart(a); })[0];
    },
    // o : { base, hauteur, debout, angle (fuyantes, 45 par défaut), haut: texte de la hauteur, titre,
    //   cotes: [[rang du côté, ou rangs de côtés égaux au choix, texte], …], codes: { rang: 1, 2 ou 3 } (côtés égaux), droits: [rangs des sommets],
    //   traits: [{ a, b, texte, droit: point }] (segments dans la base ; droit : direction de l'angle droit en b),
    //   hachures: true (la base visible) }
    dessiner: function (zone, o, taille) {
      const L = taille ? taille[0] : 640, H = taille ? taille[1] : 420, petit = !!taille, police = petit ? 17 : 21;
      const svg = S.feuille(zone, L, H, o.titre || 'Prisme droit en perspective cavalière', petit ? 'schema' : ''), n = o.base.length;
      const solide = S.prisme(o.base, o.hauteur, o.debout), angle = P.inclinaison(o), marge = petit ? [58, 42] : [104, 52];
      const vue = S.cadrer(solide, [marge[0], marge[1], L - 2 * marge[0], H - 2 * marge[1]], { a: angle });
      const pts = S.dessiner(svg, solide, vue), surBase = function (p) { return S.projeter(o.debout ? [p[0], p[1], o.hauteur] : [p[0], 0, p[1]], vue); };
      const faces = solide.faces.map(function (f) { return f.map(function (i) { return pts[i]; }); });
      const dansSolide = function (p) { return faces.some(function (f) { return dedans(p, f); }); };
      const lignes = [], boites = [];
      S.aretes(solide).forEach(function (e) { S.morceaux(solide, vue, solide.sommets[e[0]], solide.sommets[e[1]]).forEach(function (m) { lignes.push([m.a, m.b, m.cache]); }); });
      const trait = function (a, b, style) { return MEP.svg('path', { d: 'M' + a.map(S.arrondi).join(' ') + 'L' + b.map(S.arrondi).join(' '), style: 'fill:none;stroke-linecap:round;' + style }, svg); };
      if (o.hachures) {
        const id = 'hachures-5G6-' + (++numeroHachures), motif = MEP.svg('pattern', { id: id, width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-35)' }, svg);
        MEP.svg('path', { d: 'M0 0V9', style: 'stroke:#0b4f9e;stroke-width:2.2' }, motif);
        MEP.svg('path', { d: 'M' + faces[0].map(function (p) { return p.map(S.arrondi).join(' '); }).join('L') + 'Z', style: 'fill:url(#' + id + ');stroke:none' }, svg);
      }
      // Angle droit au sommet s, entre les directions de a et de b (points de la base).
      const angleDroit = function (s, a, b) {
        const m = function (q) { const d = dist(s, q), k = (petit ? 9 : 13) / vue.e / d; return [(q[0] - s[0]) * k, (q[1] - s[1]) * k]; }, u = m(a), v = m(b);
        const c = [[s[0] + u[0], s[1] + u[1]], [s[0] + u[0] + v[0], s[1] + u[1] + v[1]], [s[0] + v[0], s[1] + v[1]]].map(surBase);
        trait(c[0], c[1], NOIR + ';stroke-width:1.8'); trait(c[1], c[2], NOIR + ';stroke-width:1.8');
      };
      (o.droits || []).forEach(function (i) { angleDroit(o.base[i], o.base[(i + 1) % n], o.base[(i + n - 1) % n]); });
      Object.keys(o.codes || {}).forEach(function (i) {
        const a = pts[+i], b = pts[(+i + 1) % n], m = entre(a, b, .5), g = MEP.svg('g', { transform: 'translate(' + m.map(S.arrondi).join(' ') + ') rotate(' + S.arrondi(Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD) + ')' }, svg);
        MEP.svg('path', { d: ['', 'M-2 -8L2 8', 'M-5 -8L-1 8M1 -8L5 8', 'M-6 -6L6 6M6 -6L-6 6'][o.codes[i]], style: 'fill:none;stroke:#7f0a0d;stroke-width:2.2' }, g);
        boites.push([m, 9, 9]);
      });

      // Cotes. Chacune a plusieurs places possibles ; on garde celle qui gêne le moins.
      const poser = [], w = function (t) { return t.length * police * .27 + 5; }, hb = police * .62;
      const cout = function (c, texte, ligne) {
        let prix = c.prix || 0;
        // Une hauteur s'écrit dans la base, près de son trait ; sinon on croirait lire la longueur d'un côté.
        if (c.dedans) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d) { if (!dedans([c.q[0] + d[0] * (w(texte) - 3), c.q[1] + d[1] * hb * .7], faces[0])) prix += 45; });
        if (ligne) for (let t = .1; t < .95; t += .2) if (dansSolide(entre(ligne[0], ligne[1], t))) prix += 14;
        if (ligne) lignes.forEach(function (m) { if (m[2] !== 'rappel') for (let t = 0; t <= 1; t += .25) if (MEP.distanceSegment(entre(ligne[0], ligne[1], t), m[0], m[1]) < 7) prix += 12; });
        if (ligne) boites.forEach(function (b) { if (dansBoite(ligne[0], ligne[1], b[0], b[1] + 2, b[2] + 2)) prix += 120; });
        lignes.forEach(function (m) { const z = dansBoite(m[0], m[1], c.q, w(texte) + 1, hb); if (z) prix += (m[2] === true ? 14 : 30) + 2 * z; });
        boites.forEach(function (b) { if (Math.abs(b[0][0] - c.q[0]) < b[1] + w(texte) + 3 && Math.abs(b[0][1] - c.q[1]) < b[2] + hb + 1) prix += 500; });
        [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (dansSolide([c.q[0] + d[0] * w(texte), c.q[1] + d[1] * hb])) prix += c.dedans ? 0 : 9; });
        const l = w(texte) + 2;
        if (c.q[0] < l || c.q[0] > L - l || c.q[1] < hb + 1 || c.q[1] > H - hb - 1) prix += 2000;
        return prix;
      };
      const fleche = function (a, b, couleur) {
        const l = dist(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = Math.min(10, l * .35);
        trait(a, b, couleur + ';stroke-width:1.8');
        [[a, 1], [b, -1]].forEach(function (z) { [4, -4].forEach(function (e) { trait(z[0], [z[0][0] + z[1] * u[0] * k - u[1] * e, z[0][1] + z[1] * u[1] * k + u[0] * e], couleur + ';stroke-width:1.8'); }); });
      };
      // Cote parallèle à [ab], à la distance e, du côté s.
      const longer = function (a, b, prix) {
        const r = [], l = dist(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        [1, -1].forEach(function (s) {
          const v = [-u[1] * s, u[0] * s], a2 = [a[0] + v[0] * 13, a[1] + v[1] * 13], b2 = [b[0] + v[0] * 13, b[1] + v[1] * 13];
          [.5, .35, .65, .2, .8].forEach(function (t) { [0, 8, 20].forEach(function (z) { r.push({ ligne: [a2, b2], v: v, t: t, prix: prix + Math.abs(t - .5) * 24 + z * .8, z: z }); }); });
        });
        return r;
      };
      const placer = function (texte, choix) {
        let mieux = null, moins = Infinity;
        choix.forEach(function (c) {
          if (c.v) { const m = entre(c.ligne[0], c.ligne[1], c.t), d = w(texte) * Math.abs(c.v[0]) + hb * Math.abs(c.v[1]) + 5 + c.z; c.q = [m[0] + c.v[0] * d, m[1] + c.v[1] * d]; }
          const prix = cout(c, texte, c.dedans ? null : c.ligne);
          if (prix < moins) { moins = prix; mieux = c; }
        });
        if (!mieux.dedans) {
          (mieux.rappels || []).forEach(function (s) { trait(s[0], s[1], BLEU + ';stroke-width:1.3;stroke-dasharray:4 5'); lignes.push([s[0], s[1], 'rappel']); });
          fleche(mieux.ligne[0], mieux.ligne[1], BLEU);
          lignes.push([mieux.ligne[0], mieux.ligne[1], false]);
        }
        boites.push([mieux.q, w(texte), hb]);
        poser.push([mieux.q, texte]);
        return moins;
      };
      (o.traits || []).forEach(function (t) {
        const a = surBase(t.a), b = surBase(t.b);
        trait(a, b, BLEU + ';stroke-width:2.4' + (t.tirets ? ';stroke-dasharray:8 6' : ''));
        lignes.push([a, b, false]);
        if (t.droit) { // la cote ne doit pas cacher le petit carré
          const d = dist(t.b, t.droit), h = dist(t.b, t.a), k = (petit ? 9 : 13) / vue.e / 2;
          angleDroit(t.b, t.a, t.droit);
          boites.push([surBase([0, 1].map(function (i) { return t.b[i] + (t.droit[i] - t.b[i]) * k / d + (t.a[i] - t.b[i]) * k / h; })), petit ? 5 : 7, petit ? 5 : 7]);
        }
      });
      let pire = 0;
      (o.traits || []).forEach(function (t) {
        if (!t.texte) return;
        const a = surBase(t.a), b = surBase(t.b), l = dist(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], r = [];
        if (!t.dehors) longer(a, b, 0).forEach(function (c) { r.push(Object.assign(c, { ligne: [a, b], dedans: true, z: c.z ? c.z : 1 })); });
        // Dehors : la cote est reportée de l'autre côté de la figure, avec des traits de rappel.
        [1, -1].forEach(function (s) {
          const v = [-u[1] * s, u[0] * s], loin = Math.max.apply(null, pts.slice(0, n).map(function (p) { return (p[0] - a[0]) * v[0] + (p[1] - a[1]) * v[1]; })) + 15;
          const a2 = [a[0] + v[0] * loin, a[1] + v[1] * loin], b2 = [b[0] + v[0] * loin, b[1] + v[1] * loin];
          [.5, .3, .7].forEach(function (k) { [0, 8].forEach(function (z) { r.push({ ligne: [a2, b2], v: v, t: k, z: z, prix: 34 + Math.abs(k - .5) * 24 + z, rappels: [[a, a2], [b, b2]] }); }); });
        });
        pire = Math.max(pire, placer(t.texte, r));
      });
      (o.cotes || []).forEach(function (c) {
        pire = Math.max(pire, placer(c[1], [].concat(c[0]).reduce(function (r, i, k) { const j = (i + 1) % n; return r.concat(longer(pts[i], pts[j], 3 * k), longer(pts[n + i], pts[n + j], 3 * k + 6)); }, [])));
      });
      if (o.haut) {
        const r = [];
        o.base.forEach(function (p, i) {
          const cache = S.morceaux(solide, vue, solide.sommets[i], solide.sommets[n + i]).some(function (m) { return m.cache; });
          r.push.apply(r, longer(pts[i], pts[n + i], cache ? 40 : 0));
        });
        pire = Math.max(pire, placer(o.haut, r));
      }
      poser.forEach(function (t) { MEP.svg('text', { x: S.arrondi(t[0][0]), y: S.arrondi(t[0][1]), dy: '.35em', style: 'font-size:' + police + 'px;font-weight:600;text-anchor:middle;fill:#1c2733;stroke:#fff;stroke-width:5;paint-order:stroke;stroke-linejoin:round' }, svg, t[1]); });
      svg.gene = pire;
      return svg;
    },

    /* ---------- Bases sans mesures, pour illustrer un énoncé ---------- */

    POLYGONES: ['losange', 'triangle', 'parallélogramme', 'pentagone', 'trapèze', 'hexagone', 'triangle rectangle', 'trapèze', 'hexagone', 'hexagone'],
    contour: function (i) {
      return [P.parallelogramme(4, 4, 62), P.triangle(5, 4.2, 3.6), P.parallelogramme(5, 3.2, 60), P.inscrit([4, 3, 2.6, 2.8, 3]), [[0, 0], [6, 0], [4.4, 2.8], [1.2, 2.8]],
        P.inscrit([2.6, 2.6, 2.6, 2.6, 2.6, 2.6]), [[0, 0], [5, 0], [0, 3.4]], [[0, 0], [5.4, 0], [3, 3], [0, 3]], P.inscrit([3.6, 2, 2.4, 3.6, 2, 2.4]), P.equerre(5, 4.4, 1.8)][i];
    },
    tirerFigures: function (alea) { return alea.parmi(5, Array.apply(null, Array(20)).map(function (x, i) { return i; })); },
    illustrer: function (zone, rang) { // rang de 0 à 19 : dix polygones, deux positions
      const i = rang >> 1;
      P.dessiner(zone, { base: P.contour(i), hauteur: rang % 2 ? 5 : 6.5, debout: rang % 2 === 1, angle: rang % 2 ? 40 : 35, hachures: true, titre: 'Prisme droit ; sa base est un ' + P.POLYGONES[i] });
      zone.append(P.p('La face hachurée est une base. La figure n’est pas à l’échelle.', 'mode'));
    },

    /* ---------- Aides ---------- */

    puces: function (zone, l) { S.puces(zone, l); },
    // Prisme à base triangulaire et sa surface latérale dépliée : 3 + 4 + 5 = 12 sur 6.
    aideLaterale: function (zone) {
      P.dessiner(zone, { base: [[0, 0], [4, 0], [0, 3]], hauteur: 6, droits: [0], cotes: [[0, '4 cm'], [1, '5 cm'], [2, '3 cm']], haut: '6 cm', titre: 'Prisme droit de hauteur 6 cm dont la base a pour côtés 3 cm, 4 cm et 5 cm' }, [400, 260]);
      const svg = S.feuille(zone, 400, 215, 'La surface latérale dépliée : un rectangle de 12 cm sur 6 cm', 'schema'), e = 24, x = 60, y = 14;
      let u = x;
      const texte = function (a, b, t) { MEP.svg('text', { x: a, y: b, style: 'font-size:17px;text-anchor:middle;fill:#1c2733' }, svg, t); };
      [3, 4, 5].forEach(function (c) { MEP.svg('rect', { x: u, y: y, width: c * e, height: 6 * e, style: 'fill:#eaf2fa;stroke:#1c2733;stroke-width:2' }, svg); texte(u + c * e / 2, y + 6 * e + 20, c + ' cm'); u += c * e; });
      texte(28, y + 3 * e + 6, '6 cm');
      texte(x + 6 * e, y + 6 * e + 44, 'périmètre de la base : 12 cm');
      P.puces(zone, ['Les faces latérales d’un prisme droit sont des rectangles. Dépliées, elles forment un grand rectangle : un côté mesure le périmètre de la base, l’autre la hauteur du prisme.',
        'Aire latérale = périmètre de la base × hauteur.', 'Ici : 3 + 4 + 5 = 12, puis 12 × 6 = 72. L’aire latérale est 72 cm².', 'Les longueurs doivent être dans la même unité.']);
    },
    aideVolume: function (zone) {
      P.dessiner(zone, { base: [[0, 0], [6, 0], [4.5, 2.7], [1, 2.7]], hauteur: 3, debout: true, hachures: true, haut: '3 cm', titre: 'Prisme droit de hauteur 3 cm dont la base, hachurée, a une aire de 12 cm²' }, [400, 230]);
      P.puces(zone, ['Volume d’un prisme droit = aire de la base × hauteur.', 'Exemple : la base hachurée a une aire de 12 cm² et la hauteur du prisme est 3 cm. 12 × 3 = 36 : le volume est 36 cm³.']);
    },
    // Formules d'aires, chacune avec sa figure.
    aideAires: function (zone) {
      const svg = S.feuille(zone, 440, 330, 'Aires du triangle rectangle, du triangle, du parallélogramme, du trapèze, du losange et du rectangle', 'schema');
      const ligne = function (l, style) { l.forEach(function (s) { trait(s[0], s[1], style); }); }, trait = function (a, b, style) { MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), style: 'fill:none;' + style }, svg); };
      const texte = function (x, y, t, gros) { MEP.svg('text', { x: x, y: y, style: 'font-size:16px;text-anchor:middle;fill:#1c2733' + (gros ? ';font-weight:700' : '') }, svg, t); };
      [[[[20, 80], [110, 80], [20, 25]], [], [[10, 58, 'a'], [65, 98, 'b']], 'a × b ÷ 2'],
        [[[10, 80], [120, 80], [45, 22]], [[[45, 22], [45, 80]]], [[56, 62, 'h'], [65, 98, 'b']], 'b × h ÷ 2'],
        [[[5, 80], [95, 80], [125, 28], [35, 28]], [[[35, 28], [35, 80]]], [[47, 62, 'h'], [55, 98, 'b']], 'b × h'],
        [[[5, 80], [120, 80], [90, 28], [35, 28]], [[[35, 28], [35, 80]]], [[47, 62, 'h'], [62, 98, 'b'], [62, 21, 'a']], '(a + b) × h ÷ 2'],
        [[[10, 55], [65, 22], [120, 55], [65, 88]], [[[10, 55], [120, 55]], [[65, 22], [65, 88]]], [[75, 45, 'a'], [38, 68, 'b']], 'a × b ÷ 2'],
        [[[15, 80], [115, 80], [115, 28], [15, 28]], [], [[7, 58, 'a'], [65, 98, 'b']], 'a × b']].forEach(function (f, i) {
        const x = 10 + 145 * (i % 3), y = 165 * (i > 2 ? 1 : 0), m = function (p) { return [p[0] + x, p[1] + y]; }, c = f[0].map(m);
        MEP.svg('path', { d: 'M' + c.map(function (p) { return p.join(' '); }).join('L') + 'Z', style: 'fill:#eaf2fa;stroke:#1c2733;stroke-width:2.2' }, svg);
        ligne(f[1].map(function (s) { return s.map(m); }), BLEU + ';stroke-width:2');
        f[2].forEach(function (t) { texte(t[0] + x, t[1] + y, t[2]); });
        texte(65 + x, 122 + y, f[3], true);
      });
      zone.append(P.p('Dans un losange, a et b sont les longueurs des diagonales. Dans une formule, toutes les longueurs sont dans la même unité.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
