/*
 * exercices/communs/6G3figures.js — triangles et quadrilatères : dessins codés, noms, phrases à étiquettes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {};
  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'];

  /* ---------- Noms ---------- */

  G.erreurs = function (n) { return NOMBRES[n] + (n > 1 ? ' erreurs !' : ' erreur !'); };
  G.retourne = function (s) { return s.split('').reverse().join(''); };
  // Deux noms du même polygone : on part de n'importe quel sommet, dans un sens ou dans l'autre.
  G.memePolygone = function (a, b) {
    if (a.length !== b.length) return false;
    return (b + b).indexOf(a) >= 0 || (b + b).indexOf(G.retourne(a)) >= 0;
  };
  G.memesLettres = function (a, b) { return a.split('').sort().join('') === b.split('').sort().join(''); };

  // Lettres tirées au hasard, sans former un mot déplacé dans le nom d'un polygone (NUL, par exemple).
  const EVITES = ['NUL', 'CON', 'CUL', 'SEX', 'PET', 'PUTE', 'ANUS'];
  G.lettres = function (alea, n, groupe) {
    for (;;) {
      const l = alea.lettres(n), noms = [];
      for (let i = 0; i < n; i += groupe) noms.push(l.slice(i, i + groupe).join(''));
      if (!noms.some(function (m) { return EVITES.some(function (e) { return e.split('').every(function (c) { return m.indexOf(c) >= 0; }); }); })) return l;
    }
  };

  /* ---------- Calculs ---------- */

  G.distance = function (a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); };
  G.milieu = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  G.centre = function (liste) { return [0, 1].map(function (k) { return liste.reduce(function (s, p) { return s + p[k]; }, 0) / liste.length; }); };
  // Cosinus de l'angle de sommet s : comparé à des valeurs fixes, sans fonction trigonométrique.
  G.cosinus = function (a, s, b) { return ((a[0] - s[0]) * (b[0] - s[0]) + (a[1] - s[1]) * (b[1] - s[1])) / G.distance(a, s) / G.distance(b, s); };
  // Aucun angle du polygone n'est trop aigu ni trop plat.
  G.lisible = function (pts, mini, maxi) {
    return pts.every(function (p, i) { const c = G.cosinus(pts[(i + pts.length - 1) % pts.length], p, pts[(i + 1) % pts.length]); return c < mini && c > maxi; });
  };
  G.convexe = function (pts) {
    const s = pts.map(function (p, i) { const a = pts[(i + 1) % pts.length], b = pts[(i + 2) % pts.length]; return (a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0]); });
    return s.every(function (v) { return v > 0; }) || s.every(function (v) { return v < 0; });
  };
  G.croisement = function (a, b, c, d) { // des droites (ab) et (cd)
    const n = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / n;
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  };
  // Place d'un texte ou d'un champ à côté d'un côté, vers l'extérieur ; largeur et hauteur de ce qu'on place.
  G.aCote = function (a, b, centre, large, haut, marge) {
    const m = G.milieu(a, b), d = G.distance(a, b);
    let n = [(b[1] - a[1]) / d, (a[0] - b[0]) / d];
    if ((m[0] - centre[0]) * n[0] + (m[1] - centre[1]) * n[1] < 0) n = [-n[0], -n[1]];
    const e = (marge || 6) + Math.abs(n[0]) * large / 2 + Math.abs(n[1]) * haut / 2;
    return [m[0] + n[0] * e, m[1] + n[1] * e];
  };
  G.versExterieur = function (p, centre, ecart) { const d = G.distance(p, centre) || 1; return [p[0] + (p[0] - centre[0]) / d * ecart, p[1] + (p[1] - centre[1]) / d * ecart]; };

  // Agrandit une figure pour qu'elle tienne dans un cadre, centrée ; coordonnées entières.
  G.cadrer = function (pts, cadre) {
    const xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), l = Math.max.apply(null, xs) - x0, h = Math.max.apply(null, ys) - y0;
    const k = Math.min(cadre[2] / l, cadre[3] / h);
    return pts.map(function (p) { return [Math.round(cadre[0] + (cadre[2] - k * l) / 2 + k * (p[0] - x0)), Math.round(cadre[1] + (cadre[3] - k * h) / 2 + k * (p[1] - y0))]; });
  };
  const troisieme = function (a, b, da, db, cote) { // point à da de a et à db de b, du côté choisi de (ab)
    const c = G.distance(a, b), x = (da * da + c * c - db * db) / (2 * c), h2 = da * da - x * x;
    if (h2 <= 0) return null;
    const y = Math.sqrt(h2) * cote, u = [(b[0] - a[0]) / c, (b[1] - a[1]) / c];
    return [a[0] + u[0] * x - u[1] * y, a[1] + u[1] * x + u[0] * y];
  };
  // Les étiquettes de longueur (120 sur 52) ne se gênent pas et ne cachent pas les lettres.
  G.placesLibres = function (pts) {
    const c = G.centre(pts), n = pts.length;
    const places = pts.map(function (p, i) { return G.aCote(p, pts[(i + 1) % n], c, 110, 48, 8); });
    const lettres = pts.map(function (p) { return G.versExterieur(p, c, 20); });
    return places.every(function (p, i) {
      return places.every(function (r, j) { return i === j || Math.abs(p[0] - r[0]) > 122 || Math.abs(p[1] - r[1]) > 54; }) &&
        lettres.every(function (l) { return Math.abs(p[0] - l[0]) > 68 || Math.abs(p[1] - l[1]) > 38; });
    });
  };
  // Polygone ABC ou ABCD dont les côtés ont les longueurs tirées (en dixièmes), dessiné à l'échelle.
  G.polygoneMesure = function (alea, n, maxi) {
    for (;;) {
      const l = [];
      while (l.length < n) { const v = alea.entier(10, maxi); if (l.indexOf(v) < 0) l.push(v); }
      const plus = Math.max.apply(null, l), total = l.reduce(function (s, v) { return s + v; }, 0);
      if (2 * plus >= total) continue; // inégalité triangulaire (et son équivalent pour quatre côtés)
      const A = [0, 0], B = [l[0], 0];
      let pts;
      if (n === 3) { const C = troisieme(A, B, l[2], l[1], -1); if (!C) continue; pts = [A, B, C]; }
      else {
        const diagonale = alea.entier(15, 150), C = troisieme(A, B, diagonale, l[1], -1);
        if (!C) continue;
        const D = troisieme(A, C, l[3], l[2], -1);
        if (!D) continue;
        pts = [A, B, C, D];
        if (!G.convexe(pts)) continue;
      }
      if (!G.lisible(pts, n === 3 ? 0.82 : 0.6, -0.7)) continue;
      const f = G.cadrer(pts, [145, 75, 430, 255]);
      if (G.placesLibres(f)) return { longueurs: l, points: f };
    }
  };

  /* ---------- Dessin codé ---------- */

  G.feuille = function (zone, cadre, nom, classe) {
    const a = { viewBox: cadre.join(' '), role: 'img', 'aria-label': nom };
    if (classe) a['class'] = classe;
    return MEP.svg('svg', a, zone);
  };
  const ecrire = G.ecrire = function (p, texte, svg, classe) { // avec un liseré blanc, pour rester lisible sur un trait
    return MEP.svg('text', { 'class': classe || 'legende', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, svg, texte);
  };
  // f : points { A: [x, y] } ; polygones ['ABCD'] ; segments ['AC'] ; tirets ['AO'] ;
  //   marques { AB: 1 } (1, 2 ou 3 traits : côtés de même longueur) ; droits ['BAC'] (angle droit en A) ;
  //   angles { BAC: { traits: 1, texte: '50°' } } ; mesures { AB: '3,5 cm' } ; dedans { AB: '4' } (mesure du côté du centre) ; cotes { AB: '4' } (avec une flèche) ;
  //   lettres false ou { O: [dx, dy] } ; croquis true : tracé à main levée.
  G.dessiner = function (svg, f) {
    // Les points d'un nom : 'BA’C' -> B, A’, C.
    const L = function (nom) { return Array.isArray(nom) ? nom : nom.match(/.[’'′]*/g) || []; };
    const P = f.points, noms = Object.keys(P), c = f.centre || G.centre((f.polygones && f.polygones[0] ? L(f.polygones[0]) : noms).map(function (n) { return P[n]; }));
    const ligne = function (a, b, i, extra) {
      const d = G.distance(a, b), e = f.croquis ? (i % 2 ? 4 : -4) : 0, m = G.milieu(a, b);
      const k = [m[0] - (b[1] - a[1]) / d * e, m[1] + (b[0] - a[0]) / d * e];
      MEP.svg('path', Object.assign({ 'class': 'trait', d: 'M' + a.join(' ') + 'Q' + k[0].toFixed(1) + ' ' + k[1].toFixed(1) + ' ' + b.join(' ') }, extra), svg);
    };
    let rang = 0;
    (f.polygones || []).forEach(function (nom) { L(nom).forEach(function (n, i, l) { ligne(P[n], P[l[(i + 1) % l.length]], rang++); }); });
    (f.segments || []).map(L).forEach(function (s) { ligne(P[s[0]], P[s[1]], rang++); });
    (f.tirets || []).map(L).forEach(function (s) { ligne(P[s[0]], P[s[1]], 0, { 'stroke-dasharray': '6 5' }); });
    Object.keys(f.marques || {}).forEach(function (s) {
      const a = P[L(s)[0]], b = P[L(s)[1]], d = G.distance(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], m = G.milieu(a, b), n = f.marques[s];
      if (n === 'o') MEP.svg('circle', { 'class': 'trait codage', cx: m[0].toFixed(1), cy: m[1].toFixed(1), r: 6, fill: 'none' }, svg); // petit rond
      for (let i = 0; i < n; i++) {
        const x = m[0] + u[0] * 6 * (i - (n - 1) / 2), y = m[1] + u[1] * 6 * (i - (n - 1) / 2), v = [-u[1] * 8 + u[0] * 3, u[0] * 8 + u[1] * 3];
        MEP.svg('path', { 'class': 'trait codage', d: 'M' + (x - v[0]).toFixed(1) + ' ' + (y - v[1]).toFixed(1) + 'L' + (x + v[0]).toFixed(1) + ' ' + (y + v[1]).toFixed(1) }, svg);
      }
    });
    (f.droits || []).map(L).forEach(function (nom) {
      const s = P[nom[1]], u = [nom[0], nom[2]].map(function (n) { const d = G.distance(P[n], s); return [(P[n][0] - s[0]) / d * 14, (P[n][1] - s[1]) / d * 14]; });
      MEP.svg('path', { 'class': 'trait codage', d: 'M' + [[s[0] + u[0][0], s[1] + u[0][1]], [s[0] + u[0][0] + u[1][0], s[1] + u[0][1] + u[1][1]], [s[0] + u[1][0], s[1] + u[1][1]]].map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') }, svg);
    });
    Object.keys(f.angles || {}).forEach(function (nom) {
      const o = f.angles[nom], l = L(nom), s = P[l[1]], d1 = MEP.direction(s, P[l[0]]), e = ((MEP.direction(s, P[l[2]]) - d1 + 540) % 360 + 360) % 360 - 180, r = o.rayon || 24;
      const p = MEP.polaire(s[0], s[1], r, d1), q = MEP.polaire(s[0], s[1], r, d1 + e), t = function (v) { return v[0].toFixed(1) + ' ' + v[1].toFixed(1); };
      MEP.svg('path', { 'class': 'arc', d: 'M' + t(p) + 'A' + r + ' ' + r + ' 0 0 ' + (e > 0 ? 1 : 0) + ' ' + t(q) }, svg);
      for (let i = 0; i < (o.traits || 0); i++) {
        const g = d1 + e / 2 + (i - (o.traits - 1) / 2) * 12;
        MEP.svg('path', { 'class': 'trait codage', d: 'M' + t(MEP.polaire(s[0], s[1], r - 6, g)) + 'L' + t(MEP.polaire(s[0], s[1], r + 6, g)) }, svg);
      }
      if (o.texte) ecrire(MEP.polaire(s[0], s[1], r + 19, d1 + e / 2), o.texte, svg);
    });
    [['mesures', 1], ['dedans', -1]].forEach(function (g) {
      Object.keys(f[g[0]] || {}).forEach(function (s) {
        const a = P[L(s)[0]], b = P[L(s)[1]], m = G.milieu(a, b), vers = g[1] > 0 ? c : [2 * m[0] - c[0], 2 * m[1] - c[1]];
        ecrire(G.aCote(a, b, vers, 9.6 * f[g[0]][s].length, 18, f.marques && (f.marques[s] || f.marques[L(s)[1] + L(s)[0]]) ? 13 : 7), f[g[0]][s], svg);
      });
    });
    Object.keys(f.cotes || {}).forEach(function (s) { // longueur totale, avec une double flèche
      const a = P[L(s)[0]], b = P[L(s)[1]], m = G.aCote(a, b, c, 0, 0, 14), k = G.milieu(a, b), e = [m[0] - k[0], m[1] - k[1]], d = G.distance(a, b), u = [(b[0] - a[0]) / d * 7, (b[1] - a[1]) / d * 7], v = [-u[1] * 0.6, u[0] * 0.6];
      const bout = function (p, w) { return 'M' + (p[0] + e[0] + w * u[0] + v[0]) + ' ' + (p[1] + e[1] + w * u[1] + v[1]) + 'L' + (p[0] + e[0]) + ' ' + (p[1] + e[1]) + 'L' + (p[0] + e[0] + w * u[0] - v[0]) + ' ' + (p[1] + e[1] + w * u[1] - v[1]); };
      MEP.svg('path', { 'class': 'fleche', 'stroke-width': 1.5, d: 'M' + (a[0] + e[0]) + ' ' + (a[1] + e[1]) + 'L' + (b[0] + e[0]) + ' ' + (b[1] + e[1]) + bout(a, 1) + bout(b, -1) }, svg);
      ecrire([m[0] + e[0] * (0.3 + Math.abs(e[0]) / 14 * 0.35 + 0.35), m[1] + e[1] * 0.8], f.cotes[s], svg);
    });
    if (f.lettres !== false) noms.forEach(function (n) {
      if (f.lettres && f.lettres[n] === null) return;
      const d = f.lettres && f.lettres[n], p = d ? [P[n][0] + d[0], P[n][1] + d[1]] : G.versExterieur(P[n], c, 19);
      MEP.lettre(p[0].toFixed(1), p[1].toFixed(1), n, svg);
    });
  };
  // Quatre croquis à toucher : le champ « reponse » (composant choix) devient la figure.
  G.croquis = function (zone, element, cadre, figures) {
    zone.append(element);
    [].forEach.call(element.querySelectorAll('label'), function (e, i) {
      const boite = e.querySelector('span');
      boite.style.flex = '1';
      boite.style.minWidth = '0';
      const svg = G.feuille(boite, cadre, 'Croquis ' + (i + 1), 'schema');
      G.dessiner(svg, Object.assign({ croquis: true }, figures[i]));
    });
  };
  G.numeros = [1, 2, 3, 4].map(function (n) { return [String(n), 'Figure ' + n]; });
  G.avertissement = function (zone, texte) { zone.append(MEP.html('p', { 'class': 'mode' }, texte)); };

  /* ---------- Phrases à compléter par des étiquettes ---------- */
  // q : texte (« Les trois {a} de ^ABC^… » : {a} place, ^ABC^ angle avec son chapeau), attendu { a: 'cote' },
  //   echange [['a', 'b']] places que l'on peut échanger, vague { a: ['segment'] } réponses vraies mais imprécises,
  //   pluriel 'ab' places au pluriel, ordre : étiquettes de la réserve.

  G.phrase = function (texte, champ) {
    const morceaux = [];
    texte.split(/(\{\w+\}|\^[A-Z]+\^)/).forEach(function (t) {
      if (t[0] === '{') morceaux.push(champ(t.slice(1, -1)));
      else if (t[0] === '^') morceaux.push(MEP.chapeau(t.slice(1, -1)));
      else if (t) morceaux.push(t);
    });
    return MEP.html('p', { 'class': 'phrase' }, morceaux);
  };
  const variantes = function (q) {
    return (q.echange || []).reduce(function (l, e) {
      return l.concat(l.map(function (v) { const w = Object.assign({}, v); w[e[0]] = v[e[1]]; w[e[1]] = v[e[0]]; return w; }));
    }, [q.attendu]);
  };
  const fausses = function (q, r) { // places fausses, comparées à la solution la plus proche
    return variantes(q).map(function (v) { return Object.keys(v).filter(function (p) { return r[p] !== v[p]; }); })
      .sort(function (a, b) { return a.length - b.length; })[0];
  };
  G.compter = function (q, r) { return fausses(q, r).length; };
  G.juger = function (q, r) {
    const places = Object.keys(q.attendu), vides = places.filter(function (p) { return !r[p]; }).length;
    if (vides) return vides === places.length ? 'vide' : 'incomplet';
    const f = fausses(q, r);
    if (!f.length) return 'juste';
    return f.every(function (p) { return ((q.vague || {})[p] || []).indexOf(r[p]) >= 0; }) ? 'precis' : 'faux';
  };
  G.direErreurs = function (q, r) { return Object.keys(q.attendu).length > 1 ? G.erreurs(G.compter(q, r)) : 'Faux !'; };
  G.autresJustes = function (q) { return variantes(q).slice(1); };
  G.remarques = { vide: 'Il faut placer les étiquettes !', incomplet: 'Ta réponse est incomplète !', precis: 'C’est vrai, mais tu peux être plus précis !' };
  // noms : { id: [singulier, pluriel, texte dans la réserve] }
  G.saisieEtiquettes = function (q, noms, options) {
    return Object.assign({
      type: 'etiquettes', cibles: Object.keys(q.attendu),
      etiquettes: q.ordre.map(function (n) { return [n, noms[n][2] || noms[n][0]]; }),
      libelle: function (id, place) { return noms[id][(q.pluriel || '').indexOf(place) >= 0 ? 1 : 0]; }
    }, options);
  };
  G.exemplesEtiquettes = function (q) {
    const premiere = Object.keys(q.attendu)[0], autre = {}, manque = {};
    autre[premiere] = q.ordre.filter(function (n) { return n !== q.attendu[premiere] && ((q.vague || {})[premiere] || []).indexOf(n) < 0 && Object.keys(q.attendu).every(function (p) { return q.attendu[p] !== n; }); })[0];
    manque[premiere] = '';
    const l = autre[premiere] ? [[Object.assign({}, q.attendu, autre), 'faux']] : [];
    if (Object.keys(q.attendu).length > 1) l.push([Object.assign({}, q.attendu, manque), 'incomplet']);
    Object.keys(q.vague || {}).forEach(function (p) { q.vague[p].forEach(function (n) { const v = {}; v[p] = n; l.push([Object.assign({}, q.attendu, v), 'precis']); }); });
    return l;
  };

  /* ---------- Nommer un point ou un segment ---------- */

  // attendus : liste de points ('A') ou de segments ('AB', dans n'importe quel ordre).
  G.jugerNom = function (attendus, r) {
    if (!r) return 'vide';
    const segment = attendus[0].length === 2, point = /^[A-Z]$/.test(r), m = /^\[([A-Z])([A-Z])\]$/.exec(r);
    if (m && m[1] === m[2]) return 'double';
    if (segment ? !m : !point && !m) return 'ecriture';
    if (!segment && m) return 'genre';
    return attendus.some(function (a) { return segment ? G.memesLettres(a, m[1] + m[2]) : a === r; }) ? 'juste' : 'faux';
  };
  G.remarquesNom = { vide: 'Inscris ta réponse !', ecriture: 'Ta réponse est mal écrite ! Un point se note avec une lettre, un segment avec des crochets.', double: 'Tu as inscrit plusieurs fois le même point !' };
  G.ecrireNom = function (a) { return a.length === 2 ? '[' + a + ']' : a; };
  G.autresNoms = function (attendus) {
    return attendus.reduce(function (l, a) { return l.concat(a.length === 2 ? ['[' + a + ']', '[' + G.retourne(a) + ']'] : [a]); }, []);
  };
  G.touchesNom = function (lettres) { return lettres.slice().sort().concat('[', ']', '(', ')'); };

  /* ---------- Longueurs à écrire ---------- */

  // attendus : { AB: nombre exact }.
  G.jugerLongueurs = function (attendus, r) {
    const noms = Object.keys(attendus), lus = noms.map(function (n) { return MEP.lireNombre(r[n]); });
    const vides = lus.filter(function (l) { return l.code === 'vide'; }).length;
    if (vides) return vides === noms.length ? 'vide' : 'incomplet';
    if (lus.some(function (l) { return !l.valeur; })) return 'ecriture';
    if (lus.some(function (l) { return l.code === 'zeros'; })) return 'zeros';
    return lus.every(function (l, i) { return l.valeur.egale(attendus[noms[i]]); }) ? 'juste' : 'faux';
  };
  G.compterLongueurs = function (attendus, r) { return Object.keys(attendus).filter(function (n) { return !MEP.lireNombre(r[n]).valeur.egale(attendus[n]); }).length; };
  G.remarquesLongueurs = { vide: 'Il faut écrire les longueurs !', incomplet: 'La réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' };
  G.cm = function (n, decimales) { return MEP.decimal(n, decimales).texte() + String.fromCharCode(160) + 'cm'; }; // espace insécable
  G.touchesNombre = '1234567890'.split('').concat(',');

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
