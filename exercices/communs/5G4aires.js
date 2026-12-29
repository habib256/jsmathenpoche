/*
 * 5G4aires.js — aires en 5e : ce que partagent les exercices du chapitre 5G4
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « figures », « exercices/communs/numeration », « 6N1decimaux » et « 6G8aires ».
// Les longueurs mesurées sont des entiers de millimètres ; les dessins sont en centimètres, y vers le bas.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, A = MEP.aires, D = MEP.decimaux;
  const BLEU = 'stroke:#0b4f9e;stroke-width:2.4', VERT = 'stroke:#1d6b32;stroke-width:3';
  const dist = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const projete = function (s, u, v) { const x = v[0] - u[0], y = v[1] - u[1], t = ((s[0] - u[0]) * x + (s[1] - u[1]) * y) / (x * x + y * y); return [u[0] + t * x, u[1] + t * y]; };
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
  const dedans = function (p, c) { // point à l'intérieur d'un polygone
    return c.reduce(function (d, a, i) { const b = c[(i + 1) % c.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) / (b[1] - a[1]) * (b[0] - a[0]) ? !d : d; }, false);
  };
  const ecart = function (p, a, b) { // distance d'un point à un segment
    const l = dist(a, b), t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l || 1)));
    return dist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
  };

  const P = MEP.aires5 = {
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    dist: dist, projete: projete,
    mm: function (n) { return MEP.decimal(n, 1); }, // des millimètres aux centimètres
    texte: function (n) { return MEP.nb(n).texte(); },
    cm: function (mm) { return A.cm(P.mm(mm)); },

    /* ---------- Réponses ---------- */

    // Quotient de deux entiers positifs, arrondi à l'entier le plus proche.
    arrondir: function (a, b) { return Math.floor((2 * a + b) / (2 * b)); },
    ecrit: function (r) { return !r ? '' : typeof r === 'string' ? r : r.texte || ''; },
    // Lecture qui accepte « 4,0 » : le zéro indique la précision d'une mesure ou d'un arrondi.
    lire: function (t) {
      const lu = D.lire(t);
      return lu.code === 'zeros' && /^(0|[1-9]\d{0,2}( \d{3})*),0$/.test(t.trim()) ? { code: '', valeur: lu.valeur } : lu;
    },
    piege: function (v, pieges) { const p = (pieges || []).filter(function (x) { return v.egale(x[0]); })[0]; return p ? p[1] : 'faux'; },
    // Réponse arrondie au dixième ; attendu en dixièmes (entier). Remarque « dixieme » s'il y a trop de chiffres.
    verifierDixieme: function (t, attendu, pieges) {
      const lu = P.lire(t);
      if (lu.code) return lu.code;
      if (lu.valeur.decimales > 1) return 'dixieme';
      const e = lu.valeur.moins(P.mm(attendu)), c = e.egale(0) ? 'juste' : P.piege(lu.valeur, pieges);
      return c === 'faux' && e.compare('0,1') <= 0 && e.compare('-0,1') >= 0 ? 'arrondi' : c;
    },
    exemplesDixieme: function (attendu, pieges) {
      const v = P.mm(attendu), autres = pieges || [], l = [[v.texte(2, false), 'zeros'], [v.texte(0, false) + (v.decimales ? '' : ',') + ',', 'ecriture'], [v.plus('0,04').texte(0, false), 'dixieme']];
      if (P.piege(v.plus('0,1'), autres) === 'faux') l.push([MEP.saisi(v.plus('0,1')), 'arrondi']);
      autres.forEach(function (p) { const n = MEP.nb(p[0]); if (n.decimales < 2 && !n.egale(v)) l.push([MEP.saisi(n), P.piege(n, autres)]); });
      if (!v.decimales) l.push([MEP.saisi(v) + ',0', 'juste']);
      return l.concat([[MEP.saisi(v.plus(1000)), 'faux']]);
    },
    // Aire de figures mesurées : paires [base, hauteur] en mm, chacune lue à 1 mm près ; moitie : aire = produit ÷ 2.
    // Une même aire peut se calculer avec plusieurs paires : toutes sont admises.
    intervalle: function (paires, moitie) {
      const f = function (s) { return paires.map(function (p) { return (p[0] + s * (p[2] || 1)) * (p[1] + s); }); }, k = moitie ? 5 : 10;
      return { min: MEP.decimal(Math.min.apply(null, f(-1)) * k, 3), max: MEP.decimal(Math.max.apply(null, f(1)) * k, 3) };
    },
    verifierApproche: function (t, i, pieges) {
      const lu = P.lire(t);
      if (lu.code) return lu.code;
      return lu.valeur.compare(i.min) >= 0 && lu.valeur.compare(i.max) <= 0 ? 'juste' : P.piege(lu.valeur, pieges);
    },
    textesApproche: function (i, pieges) {
      const l = [[MEP.saisi(i.min), 'juste'], [MEP.saisi(i.max), 'juste'], ['5,', 'ecriture'], ['05', 'zeros'], ['', 'vide']];
      [i.max.plus('0,5'), i.max.plus('0,001'), i.min.moins('0,001')].concat((pieges || []).map(function (p) { return MEP.nb(p[0]); })).forEach(function (v) {
        l.push([MEP.saisi(v), P.verifierApproche(MEP.saisi(v), i, pieges)]);
      });
      return l;
    },

    /* ---------- Figure cotée ---------- */

    // boite : [x, y, largeur, hauteur] dans « g ». o : contour (points) ; hauteurs : { s, u, v, texte } (sommet s, base [uv]) ;
    // cotes : { a, b, texte } ; traits : { a, b, texte } ; fleches : { a, b, sens, texte } (cote extérieure) ;
    // egaux : [[a, b], …] ; droits : [[sommet, a, b], …] ; noms : [[lettre, point], …] ; echelle : imposée, sinon la figure remplit la boîte.
    coter: function (g, boite, o) {
      const h = o.hauteurs || [], pieds = h.map(function (k) { return k.p || projete(k.s, k.u, k.v); }), tous = o.contour.concat(pieds);
      const bord = function (f, i) { return f.apply(null, tous.map(function (p) { return p[i]; })); };
      const x0 = bord(Math.min, 0), x1 = bord(Math.max, 0), y0 = bord(Math.min, 1), y1 = bord(Math.max, 1);
      const k = o.echelle || Math.min(boite[2] / (x1 - x0), boite[3] / (y1 - y0));
      const T = function (p) { return [boite[0] + boite[2] / 2 + (p[0] - (x0 + x1) / 2) * k, boite[1] + boite[3] / 2 + (p[1] - (y0 + y1) / 2) * k]; };
      const c = o.contour.map(T), lignes = c.map(function (p, i) { return [p, c[(i + 1) % c.length]]; }), textes = [], boites = [];
      const trait = function (a, b, style) { lignes.push([a, b]); return MEP.svg('path', { 'class': 'trait', style: style || '', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, g); };
      A.polygone(g, c);
      h.forEach(function (n, i) {
        const s = T(n.s), p = T(pieds[i]), u = T(n.u), v = T(n.v), l = dist(u, v), pres = dist(p, u) < dist(p, v) ? u : v;
        if (Math.max(dist(p, u), dist(p, v)) > l + 1) trait(pres, p, 'stroke-dasharray:6 5');
        trait(s, p, BLEU);
        const vers = dist(p, u) > 20 ? u : v;
        A.droit(g, p, s, vers, 12);
        if (n.texte) textes.push([s, p, n.texte]);
      });
      (o.traits || []).forEach(function (t) { const a = T(t.a), b = T(t.b); trait(a, b, BLEU); if (t.texte) textes.push([a, b, t.texte]); });
      (o.fleches || []).forEach(function (t) {
        const a = T(t.a), b = T(t.b), l = dist(a, b), n = [-(b[1] - a[1]) / l * t.sens, (b[0] - a[0]) / l * t.sens], e = t.ecart || 30, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        const m = function (p, d) { return [p[0] + n[0] * d, p[1] + n[1] * d]; }, a2 = m(a, e), b2 = m(b, e);
        [[t.de ? T(t.de[0]) : a, a2], [t.de ? T(t.de[1]) : b, b2]].forEach(function (s) { trait(s[0], s[1], 'stroke-dasharray:4 5;stroke-width:1.2'); });
        trait(a2, b2, BLEU);
        [[a2, 1], [b2, -1]].forEach(function (q) { [4, -4].forEach(function (z) { MEP.svg('path', { 'class': 'trait', style: BLEU, d: 'M' + q[0].join(' ') + 'L' + [q[0][0] + u[0] * 10 * q[1] + n[0] * z, q[0][1] + u[1] * 10 * q[1] + n[1] * z].join(' ') }, g); }); });
        textes.push([a2, b2, t.texte]);
      });
      (o.pointilles || []).forEach(function (s) { trait(T(s[0]), T(s[1]), 'stroke-dasharray:6 5'); });
      (o.egaux || []).forEach(function (s) { A.egal(g, T(s[0]), T(s[1])); });
      (o.droits || []).forEach(function (s) { A.droit(g, T(s[0]), T(s[1]), T(s[2])); });
      if (o.noms) P.nommer(g, c, o.noms).forEach(function (p) { boites.push([p, 12, 12]); });
      (o.cotes || []).forEach(function (t) { textes.push([T(t.a), T(t.b), t.texte, true]); });
      textes.forEach(function (t) {
        const a = t[0], b = t[1], l = dist(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], w = t[2].length * 4.5 + 7;
        let mieux = null, moins = 1e9;
        [.5, .4, .6, .3, .7, .2, .8].forEach(function (r) { [1, -1].forEach(function (s) { [0, 9, 20, 34].forEach(function (e) {
          const n = [-u[1] * s, u[0] * s], d = w * Math.abs(n[0]) + 13 * Math.abs(n[1]) + 5 + e, q = [a[0] + u[0] * l * r + n[0] * d, a[1] + u[1] * l * r + n[1] * d];
          let prix = Math.abs(r - .5) * 30 + e * .8;
          lignes.forEach(function (m) {
            const z = dansBoite(m[0], m[1], q, w + 2, 15);
            if (z) prix += 25 + 2 * z;
            else if (!(dist(m[0], a) < 1 && dist(m[1], b) < 1 || dist(m[0], b) < 1 && dist(m[1], a) < 1) && ecart(q, m[0], m[1]) < ecart(q, a, b)) prix += 18;
          });
          // Un texte bien plus près de son segment que des autres ; la longueur d'un côté, de préférence hors de la figure.
          if (lignes.some(function (m) { return !(dist(m[0], a) < 1 && dist(m[1], b) < 1 || dist(m[0], b) < 1 && dist(m[1], a) < 1) && ecart(q, m[0], m[1]) < 1.7 * ecart(q, a, b); })) prix += 8;
          if (t[3] && dedans(q, c)) prix += 14;
          boites.forEach(function (m) { if (Math.abs(m[0][0] - q[0]) < m[1] + w + 3 && Math.abs(m[0][1] - q[1]) < m[2] + 16) prix += 400; });
          if (o.limites && (q[0] - w < o.limites[0] || q[1] - 14 < o.limites[1] || q[0] + w > o.limites[2] || q[1] + 14 > o.limites[3])) prix += 500;
          if (prix < moins) { moins = prix; mieux = q; }
        }); }); });
        boites.push([mieux, w, 13]);
        A.cartouche(g, mieux[0], mieux[1], t[2]);
      });
      return T;
    },
    // Noms des sommets, à l'extérieur du contour. Renvoie leurs places.
    nommer: function (g, points, noms) {
      const n = points.length;
      return noms.map(function (nom, i) {
        const p = points[i], v = [points[(i + n - 1) % n], points[(i + 1) % n]].reduce(function (s, q) { const d = dist(p, q); return [s[0] + (p[0] - q[0]) / d, s[1] + (p[1] - q[1]) / d]; }, [0, 0]), l = Math.hypot(v[0], v[1]) || 1;
        const q = [p[0] + v[0] / l * 19, p[1] + v[1] / l * 19];
        MEP.svg('text', { 'class': 'lettre halo-blanc', x: q[0], y: q[1], dy: '.35em', 'data-ancre': p.join(' ') }, g, nom);
        return q;
      });
    },
    // Feuille d'une figure cotée, sans instrument.
    feuille: function (zone, titre, o) {
      const svg = A.feuille(zone, 700, 330, titre);
      P.coter(svg, o.boite || [120, 48, 460, 234], Object.assign({ limites: [4, 4, 696, 326] }, o));
      return svg;
    },
    schema: function (zone, titre, o) { // petite figure d'aide
      const svg = A.feuille(zone, 420, 190, titre, 'schema');
      P.coter(svg, [85, 36, 250, 112], Object.assign({ limites: [2, 2, 418, 188] }, o));
      return svg;
    },
    hauteur: function (g, s, p, u, v, style) { // hauteur [sp] relative à la base [uv], dessinée à la correction
      const pres = dist(p, u) < dist(p, v) ? u : v;
      if (Math.max(dist(p, u), dist(p, v)) > dist(u, v) + 1) MEP.svg('path', { 'class': 'trait', style: 'stroke-dasharray:6 5', d: 'M' + pres.join(' ') + 'L' + p.join(' ') }, g);
      MEP.svg('path', { style: 'fill:none;' + (style || VERT), d: 'M' + s.join(' ') + 'L' + p.join(' ') }, g);
      A.droit(g, p, s, dist(p, u) > 20 ? u : v, 12);
    },

    /* ---------- Quadrillage de 1 cm ---------- */

    quadriller: function (zone, points, titre) {
      return A.quadriller(zone, { colonnes: 24, lignes: 9, pasX: 31, pasY: 31, formes: [points], titre: titre, unites: function (g, place) { A.uniteLongueur(g, place, 1, 7, 1, '1 cm'); } });
    },

    // Triangle de 5G4s3ex2 et 5G4s3ex5 : base sur une ligne du quadrillage ; pied : place du pied de la hauteur, depuis le premier sommet.
    tirerTriangle: function (numero, alea) {
      const e = alea.entier, q = { lettres: alea.lettres(3), debout: numero > 5 };
      if (!q.debout) {
        q.h = e(2, 5); q.base = 2 * e(2, 6); q.inverse = numero > 2;
        if (numero < 4) q.pied = e(1, q.base - 1);
        else do q.pied = e(2, 19) - 11 + q.base / 2; while (q.pied > 0 && q.pied < q.base);
      } else {
        q.h = 2 * e(2, 4); q.inverse = numero > 7;
        if (numero < 9) { q.base = 2 * e(1, 3); q.pied = e(1, q.base - 1); }
        else { q.base = 2; do q.pied = e(2, 6) - e(1, 3); while (q.pied === 1); }
      }
      return q;
    },
    // Sommets A et B de la base, C, et pied de la hauteur issue de C.
    triangle: function (q) {
      const b = q.inverse ? 0 : q.h, s = q.inverse ? q.h : 0, f = function (l, t) { return q.debout ? [t, l] : [l, t]; };
      return [f(0, b), f(q.base, b), f(q.pied, s), f(q.pied, b)];
    },
    dessinerTriangle: function (zone, q, codee) {
      const t = P.triangle(q), l = q.lettres, d = P.quadriller(zone, t.slice(0, 3), 'Triangle ' + l.join('') + ' sur un quadrillage de 1 cm'), p = t.map(function (x) { return d.place(x[0], x[1]); });
      const coder = function (style) { P.hauteur(d.groupe, p[2], p[3], p[0], p[1], style); };
      if (codee) coder(BLEU);
      P.nommer(d.groupe, p.slice(0, 3), l);
      return { corriger: function () { coder(); } };
    },

    /* ---------- Trapèze, parallélogramme, losange (série 4) ---------- */

    NOMS: { trapeze: 'trapèze', parallelogramme: 'parallélogramme', losange: 'losange' },
    // Genres : 1 trapèze, 2 parallélogramme, 3 losange ; 4, 5 et 6 : les mêmes, bases verticales.
    genre: function (numero, alea) { return numero < 7 ? [1, 2, 4, 5, 3, 6][numero - 1] : alea.entier(1, 2) + (numero > 8 ? 3 : 0); },
    // Longueurs entières. a, b : début de chaque base. debout : bases verticales.
    tirerQuadrilatere: function (genre, alea) {
      const e = alea.entier, debout = genre > 3, q = { forme: genre % 3 === 1 ? 'trapeze' : 'parallelogramme', debout: debout };
      const l = debout ? function () { return e(2, 5); } : function () { return 2 * e(2, 6); }, place = debout ? function (n) { return e(0, 6 - n); } : function (n) { return e(0, 19 - n); };
      q.h = debout ? 2 * e(1, 6) : e(2, 5);
      do { q.p = l(); q.g = l(); } while (q.p >= q.g);
      if (q.forme === 'parallelogramme') q.p = q.g;
      do { q.a = place(q.g); q.b = place(q.p); } while (q.forme === 'parallelogramme' && q.a === q.b || Math.abs(q.a + q.g / 2 - q.b - q.p / 2) > 7);
      return q;
    },
    // Sommets : [0][1] grande base, [2][3] petite base ; ou losange donné par ses diagonales x (horizontale) et y.
    contour: function (q) {
      if (q.x) return [[0, q.y / 2], [q.x / 2, q.y], [q.x, q.y / 2], [q.x / 2, 0]];
      const f = function (l, t) { return q.debout ? [t, l] : [l, t]; };
      return [f(q.a, q.h), f(q.a + q.g, q.h), f(q.b + q.p, 0), f(q.b, 0)];
    },
    // Une hauteur { s, p, u, v }, si possible avec un pied sur la base.
    uneHauteur: function (c) {
      const l = [[3, 0, 1], [2, 0, 1], [0, 3, 2], [1, 3, 2]].map(function (t) {
        const s = c[t[0]], u = c[t[1]], v = c[t[2]], p = projete(s, u, v);
        return { s: s, u: u, v: v, p: p, hors: dist(p, u) + dist(p, v) - dist(u, v) };
      });
      return l.reduce(function (m, k) { return k.hors < m.hors - 1e-6 ? k : m; });
    },
    // Double de l'aire, entier ; formule écrite avec les longueurs t(n).
    double: function (q) { return q.x ? q.x * q.y : q.forme === 'trapeze' ? (q.g + q.p) * q.h : 2 * q.g * q.h; },
    calcul: function (q, t) {
      const n = t || String, grand = q.x ? Math.max(q.x, q.y) : 0, petit = q.x ? Math.min(q.x, q.y) : 0;
      return q.x ? 'Aire du losange = D × d ÷ 2 = ' + n(grand) + ' × ' + n(petit) + ' ÷ 2'
        : q.forme === 'trapeze' ? 'Aire du trapèze = (B + b) × h ÷ 2 = (' + n(q.g) + ' + ' + n(q.p) + ') × ' + n(q.h) + ' ÷ 2'
          : 'Aire du parallélogramme = b × h = ' + n(q.g) + ' × ' + n(q.h);
    },
    dessinerQuadrilatere: function (zone, q) { // sur le quadrillage ; la correction montre une hauteur, ou les deux diagonales
      const c = P.contour(q), d = P.quadriller(zone, c, P.NOMS[q.forme] + ' sur un quadrillage de 1 cm'), T = function (p) { return d.place(p[0], p[1]); };
      return { corriger: function () {
        if (q.x) {
          [[0, 2], [1, 3]].forEach(function (k) { MEP.svg('path', { style: 'fill:none;' + VERT, d: 'M' + T(c[k[0]]).join(' ') + 'L' + T(c[k[1]]).join(' ') }, d.groupe); });
          A.droit(d.groupe, T([q.x / 2, q.y / 2]), T(c[1]), T(c[2]));
        } else { const h = P.uneHauteur(c); P.hauteur(d.groupe, T(h.s), T(h.p), T(h.u), T(h.v)); }
      } };
    },
    // Dessin coté d'un losange donné par ses diagonales, dont les longueurs sont écrites hors de la figure : textes des diagonales horizontale et verticale.
    losange: function (q, horizontale, verticale) {
      const c = P.contour(q), o = [q.x / 2, q.y / 2];
      return { contour: c, boite: [170, 34, 330, 210], traits: [{ a: c[0], b: c[2] }, { a: c[1], b: c[3] }],
        fleches: [{ a: [0, q.y], b: [q.x, q.y], sens: 1, texte: horizontale, de: [c[0], c[2]] }, { a: [q.x, 0], b: [q.x, q.y], sens: -1, texte: verticale, de: [c[3], c[1]] }], droits: [[o, c[1], c[2]]], egaux: c.map(function (p, i) { return [p, c[(i + 1) % 4]]; }) };
    },
    placer: function (points, k) { // points centrés sur la feuille des instruments ; k : unités par unité du dessin
      const m = [0, 1].map(function (i) { const l = points.map(function (p) { return p[i]; }); return (Math.min.apply(null, l) + Math.max.apply(null, l)) / 2; });
      return points.map(function (p) { return [360 + (p[0] - m[0]) * k, 172 + (p[1] - m[1]) * k]; });
    },

    /* ---------- Quadrillage, puis longueurs écrites, puis longueurs à mesurer (5G4s3ex1 et 5G4s4ex1) ---------- */

    // q : { forme: 'triangle' | 'carre' | 'rectangle', mode: 'quadrillage' | 'cotes' | 'mesure', long, larg, angle }
    mixte: {
      aire: function (q) { const a = A.aire(q); return q.forme === 'triangle' ? a.fois('0,5') : a; },
      pieges: function (q) { return q.forme === 'triangle' ? [[A.aire(q), 'moitie']] : [[A.tour(q), 'perimetre']]; },
      intervalle: function (q) {
        const m = [q.long, q.larg].map(function (t) { return Number(MEP.nb(t).fois(10).texte(0, false)); }), l = [m];
        if (q.forme === 'triangle') { const h = Math.hypot(m[0], m[1]); l.push([Math.round(h), Math.round(m[0] * m[1] / h)]); }
        return P.intervalle(l, q.forme === 'triangle');
      },
      verifier: function (q, r) {
        const M = P.mixte;
        if (!r || !r.texte) return 'vide';
        return q.mode === 'mesure' ? P.verifierApproche(r.texte, M.intervalle(q), M.pieges(q)) : A.verifier(r.texte, M.aire(q), M.pieges(q));
      },
      textes: function (q) {
        const M = P.mixte;
        return q.mode === 'mesure' ? P.textesApproche(M.intervalle(q), M.pieges(q)) : A.exemples(M.aire(q), M.pieges(q)).concat([['', 'vide']]);
      },
      etapes: function (q) { return q.mode === 'mesure' ? A.etapesCotes(q) : [{ texte: q.forme === 'triangle' ? 'Le triangle rectangle est la moitié d’un rectangle.' : q.forme === 'carre' ? 'Les quatre côtés du carré ont la même longueur.' : 'Il faut une longueur et une largeur.' }]; },
      explication: function (q) {
        const t = A.texte, n = q.forme === 'triangle' ? 'Aire du triangle = b × h ÷ 2 = ' : q.forme === 'carre' ? 'Aire du carré = côté × côté = ' : 'Aire du rectangle = Longueur × largeur = ';
        return n + t(q.long) + ' × ' + t(q.larg) + (q.forme === 'triangle' ? ' ÷ 2' : '') + ' = ' + t(P.mixte.aire(q)) + ', donc ' + A.cm2(P.mixte.aire(q)) + '.' +
          (q.mode === 'mesure' ? ' On mesure au millimètre près : une valeur proche est aussi une bonne réponse.' : '');
      },
      figure: function (q, zone) {
        const M = P.mixte, tri = q.forme === 'triangle', L = Number(MEP.nb(q.long).fois(10).texte(0, false)) / 10, l = Number(MEP.nb(q.larg).fois(10).texte(0, false)) / 10; // pour le dessin seulement
        const c = tri ? [[0, 0], [L, l], [0, l]] : [[0, 0], [L, 0], [L, l], [0, l]];
        return P.planMesure(zone, { sansRegle: q.mode !== 'mesure', etapes: M.etapes(q), points: q.mode === 'mesure' ? A.sommets(q) : [], dessiner: function (g) {
          if (q.mode === 'mesure') { A.dessinerMesure(g, q); return; }
          if (q.mode === 'quadrillage') {
            P.grille(g);
            const x = 60 + 30 * Math.floor((20 - L) / 2), y = 60 + 30 * Math.floor((9 - l) / 2), p = c.map(function (s) { return [x + 30 * s[0], y + 30 * s[1]]; });
            A.polygone(g, p, 'fill-opacity:.6');
            if (tri) A.droit(g, p[2], p[0], p[1]); else A.droits(g, p);
            return;
          }
          const k = c.length, cotes = [{ a: c[k - 1], b: c[k - 2], texte: A.cm(q.long) }];
          if (q.forme !== 'carre') cotes.push({ a: c[0], b: c[k - 1], texte: A.cm(q.larg) });
          P.coter(g, [140, 60, 440, 220], { contour: c, cotes: cotes, droits: tri ? [[c[2], c[0], c[1]]] : c.map(function (s, i) { return [s, c[(i + 1) % 4], c[(i + 3) % 4]]; }), egaux: q.forme === 'carre' ? c.map(function (s, i) { return [s, c[(i + 1) % 4]]; }) : [], limites: [4, 4, 716, 330] });
        } });
      },
      note: function (q) { return A.p({ quadrillage: 'Le côté d’un carreau mesure 1 cm.', cotes: 'La figure n’est pas en vraie grandeur.', mesure: 'Mesure avec la règle, au millimètre près.' }[q.mode], 'mode'); }
    },
    aideQuadrilateres: function (zone) {
      zone.append(A.p('B et b sont les deux bases du trapèze : ses côtés parallèles. La hauteur h leur est perpendiculaire.'));
      P.schema(zone, 'Trapèze de bases B et b et de hauteur h', { contour: [[0, 4], [10, 4], [7, 0], [2, 0]], hauteurs: [{ s: [2, 0], u: [0, 4], v: [10, 4], texte: 'h' }], cotes: [{ a: [0, 4], b: [10, 4], texte: 'B' }, { a: [2, 0], b: [7, 0], texte: 'b' }] });
      zone.append(A.liste(['Aire du trapèze = (B + b) × h ÷ 2. Exemple : B = 9 cm, b = 5 cm et h = 3 cm. (9 + 5) × 3 ÷ 2 = 42 ÷ 2 = 21, donc 21 cm².',
        'Aire du parallélogramme = base × hauteur relative à cette base. Exemple : 11 × 3 = 33, donc 33 cm². Le côté penché n’est pas une hauteur.',
        'Aire du losange = D × d ÷ 2, où D et d sont ses diagonales. Exemple : 9 × 5 ÷ 2 = 22,5, donc 22,5 cm².']));
    },
    aideTriangle: function (zone) {
      zone.append(A.p('Un triangle de base b et de hauteur h est la moitié d’un rectangle de côtés b et h.'));
      P.schema(zone, 'Triangle de base b et de hauteur h', { contour: [[0, 4], [9, 4], [3, 0]], hauteurs: [{ s: [3, 0], u: [0, 4], v: [9, 4], texte: 'h' }], cotes: [{ a: [0, 4], b: [9, 4], texte: 'b' }] });
      zone.append(A.liste(['Aire du triangle = b × h ÷ 2.', 'La hauteur h doit être relative à la base b : elle part du sommet opposé et elle est perpendiculaire à cette base.', 'Exemple : b = 11 cm et h = 3 cm. 11 × 3 ÷ 2 = 33 ÷ 2 = 16,5, donc 16,5 cm².']));
    },
    aideHauteurs: function (zone) {
      zone.append(A.p('Une hauteur d’un triangle passe par un sommet et est perpendiculaire au côté opposé, ou à son prolongement.'));
      P.schema(zone, 'Triangle EFG et sa hauteur issue de G, à l’extérieur du triangle', { contour: [[0, 4], [5, 4], [8, 0]], noms: ['E', 'F', 'G'], hauteurs: [{ s: [8, 0], u: [0, 4], v: [5, 4], texte: 'h' }] });
      zone.append(A.liste(['h est la hauteur issue de G. On dit aussi : la hauteur relative au côté [EF].', 'Le côté [EF] est la base relative à cette hauteur.', 'La hauteur peut être à l’extérieur du triangle : on prolonge alors la base, en pointillés.']));
    },

    /* ---------- Triangle à trois hauteurs (5G4s3ex4 et 5G4s3ex6) ---------- */

    // c : base en unités (30 pour 1 cm) ; a et b : angles en degrés, comme dans l'original.
    tirerObtus: function (alea) { return { c: alea.entier(250, 349), a: alea.entier(20, 29), b: alea.entier(20, 29) }; },
    // Sommets A, B, C et longueurs en mm : cotes [AB, AC, BC], hauteurs relatives [hAB, hAC, hBC].
    obtus: function (q) {
      const r = Math.PI / 180, S = function (d) { return Math.sin(d * r); }, m = function (x) { return Math.round(x / 3); }, k = q.c / S(q.a + q.b), ac = k * S(q.b), bc = k * S(q.a);
      const c = [ac * Math.cos(q.a * r) / 30, -ac * S(q.a) / 30];
      return { points: [[0, 0], [q.c / 30, 0], c], cotes: [m(q.c), m(ac), m(bc)], hauteurs: [m(bc * S(q.b)), m(q.c * S(q.a)), m(q.c * S(q.b))] };
    },
    // montrer : { cotes: [textes], hauteurs: [textes] } ; une hauteur absente (null) n'est pas dessinée.
    dessinerObtus: function (zone, q, montrer, titre) {
      const t = P.obtus(q).points, S = [[0, 1, 2], [0, 2, 1], [1, 2, 0]];
      return P.feuille(zone, titre, { contour: t,
        hauteurs: S.map(function (s, i) { return { s: t[s[2]], u: t[s[0]], v: t[s[1]], texte: montrer.hauteurs[i], i: i }; }).filter(function (h) { return h.texte !== null; }),
        cotes: S.map(function (s, i) { return { a: t[s[0]], b: t[s[1]], texte: montrer.cotes[i] }; }).filter(function (c) { return c.texte; }) });
    },

    /* ---------- Figures à mesurer (30 unités = 1 cm) ---------- */

    // o : { points (contour, en unités), outils, etapes, dessiner(g), montrer(g), sansRegle }. Les sommets attirent les instruments. Seul le texte est noté.
    planMesure: function (zone, o) {
      const c = o.points || [], plan = MEP.creerPlan(zone, { outils: o.outils || ['regle'], modes: (o.outils || []).indexOf('crayon') < 0 ? [] : ['segment'], instruments: o.sansRegle ? {} : { regle: A.DEPART },
        objets: c.map(function (p, i) { return { type: 'segment', a: p, b: c[(i + 1) % c.length] }; }) });
      const g = MEP.svg('g', {}, zone.querySelector('.calque-donnees'));
      if (o.dessiner) o.dessiner(g);
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { if (o.montrer) o.montrer(g); plan.animer(o.etapes); }, bloquer: plan.bloquer };
    },
    TRACER: ['crayon', 'gomme', 'regle', 'equerre'],
    // Étapes de correction : équerre posée sur la base, hauteur tracée, puis mesurée.
    etapesHauteur: function (s, p, texte, mm) {
      return [{ texte: texte, cacher: ['regle'], instruments: { equerre: { x: p[0], y: p[1], rotation: MEP.geo.cap(p, s) + 90 } }, objets: [{ type: 'segment', a: p, b: s, bord: 'equerre' }] },
        { texte: 'On mesure cette hauteur : ' + P.cm(mm) + '.', cacher: ['crayon'], instruments: { regle: { x: s[0], y: s[1], rotation: MEP.geo.cap(s, p) } } }];
    },
    grille: function (g) { // carreaux de 1 cm sur toute la feuille
      let d = '';
      for (let x = 30; x <= 690; x += 30) d += 'M' + x + ' 30v330';
      for (let y = 30; y <= 360; y += 30) d += 'M30 ' + y + 'h660';
      MEP.svg('path', { 'class': 'carreaux', d: d }, g);
      A.uniteLongueur(g, function (x, y) { return [30 * x, 30 * y]; }, 2, 11, 1, '1 cm');
    },

    /* ---------- Disques ---------- */

    disque: function (zone, texte, diametre) {
      const svg = A.feuille(zone, 400, 260, 'Disque ; ' + (diametre ? 'diamètre' : 'rayon') + ' marqué « ' + texte + ' »'), O = [200, 130];
      MEP.svg('circle', { 'class': 'forme', cx: O[0], cy: O[1], r: 105 }, svg);
      A.trait(svg, [diametre ? 95 : 200, 130], [305, 130]);
      MEP.croix(O[0], O[1], svg);
      A.cartouche(svg, diametre ? 200 : 252, 106, texte);
      return svg;
    },
    PI: ' × π'
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
