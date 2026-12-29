/*
 * exercices/communs/5G3rediger.js — démonstrations à compléter sur les quadrilatères
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // Une fiche décrit une question : { nom, lettres, enonce: [textes], blocs: [{ titre, partie, lignes }] ou { etape }, juste, variantes, egaux, livre, fig, titreFigure }.
  // Places : m… mot, g… segment ou droite (deux lettres), a… angle (trois lettres), v… nombre, p… propriété. ^ABC^ : un angle.
  const R = MEP.rediger5 = {};
  const envers = function (s) { return s.split('').reverse().join(''); };
  const MOTS = ['quadrilatère', 'parallélogramme', 'rectangle', 'losange', 'carré', 'trapèze', 'parallèles', 'perpendiculaires', 'sécantes', 'milieu', 'longueur', 'mesure'];

  const places = function (f) { return Object.keys(f.juste); };
  const blocDe = function (f, p) { return f.blocs.filter(function (b) { return b.lignes && b.lignes.join(' ').indexOf('{' + p + '}') >= 0; })[0]; };
  const juger = R.juger = function (f, r) {
    const comparer = {}, nombres = {}, douteux = [];
    places(f).forEach(function (p) {
      if (p[0] === 'm') comparer[p] = function (v, attendu) { return MEP.regler5.mot(v, [attendu], MOTS) === 'juste'; };
      if (p[0] === 'g' || p[0] === 'a') comparer[p] = function (v, attendu) { return v === attendu || v === envers(attendu); };
      if (p[0] === 'v') nombres[p] = true;
    });
    const c = MEP.fautesRedaction(r, f.solutions || f.juste, { comparer: comparer, nombres: nombres, variantes: f.variantes, echangeables: f.egaux });
    if (c.code === 'faux') c.fautes.forEach(function (p) { if (p[0] === 'm' && MEP.regler5.mot(r[p], [c.solution[p]], MOTS) === 'orthographe') douteux.push(p); });
    if (douteux.length && douteux.length === c.fautes.length) { c.code = 'orthographe'; }
    return c;
  };
  const DIRE = { d: ['Les données sont incorrectes', 'les données'], p: ['La propriété est incorrecte', 'la propriété'], c: ['La conclusion est incorrecte', 'la conclusion'] };
  R.message = function (f, r) {
    const l = [];
    juger(f, r).fautes.forEach(function (p) { const b = blocDe(f, p); if (l.indexOf(b) < 0) l.push(b); });
    l.sort(function (a, b) { return f.blocs.indexOf(a) - f.blocs.indexOf(b); });
    if (f.blocs.some(function (b) { return b.etape; })) return 'À corriger : ' + l.map(function (b) { return b.titre; }).join(', ') + ' !';
    if (l.length === 3) return 'Les données, la propriété et la conclusion sont fausses !';
    if (l.length === 1) return DIRE[l[0].partie][0] + ' !';
    const s = l.map(function (b) { return DIRE[b.partie][1]; }).join(' et ');
    return s[0].toUpperCase() + s.slice(1) + ' sont incorrectes !';
  };
  R.autres = function (f) {
    const l = [], avec = function (o) { l.push(Object.assign({}, f.juste, o)); };
    places(f).forEach(function (p) {
      const o = {};
      if (p[0] === 'g' || p[0] === 'a') { o[p] = envers(f.juste[p]); avec(o); }
      [].concat((f.variantes || {})[p] || []).forEach(function (v) { const x = {}; x[p] = v; avec(x); });
    });
    (f.solutions || []).slice(1).forEach(function (s) { l.push(Object.assign({}, s)); });
    (f.egaux || []).forEach(function (g) {
      const o = {}, a = [].concat(g[0]), b = [].concat(g[1]);
      a.forEach(function (n, i) { o[n] = f.juste[b[i]]; o[b[i]] = f.juste[n]; });
      avec(o);
    });
    return l;
  };
  R.exemples = function (f) {
    const l = [], avec = function (p, v, code) { const o = {}; o[p] = v; l.push([Object.assign({}, f.juste, o), code]); };
    places(f).forEach(function (p) {
      const j = f.juste[p];
      if (p[0] === 'm') { avec(p, j === 'trapèze' ? 'carré' : 'trapèze', 'faux'); avec(p, j.replace(/[èé]/, 'e').replace('angle', 'engle').replace('osange', 'ozange').replace('ueur', 'eur').replace('mesure', 'mezure').replace('perpendi', 'perpandi').replace('lieu', 'lieux'), 'orthographe'); }
      if (p[0] === 'v') avec(p, String(Number(j) + 1), 'faux');
      if (p[0] === 'p') avec(p, f.livre.filter(function (i) { return i !== j && [].concat((f.variantes || {})[p] || []).indexOf(i) < 0; })[0], 'faux');
      if (p[0] === 'g' || p[0] === 'a') avec(p, j.slice(0, -1) + j[0], 'faux');
    });
    if (l.length) { const v = {}; v[places(f)[0]] = ''; l.push([Object.assign({}, f.juste, v), places(f).length > 1 ? 'incomplet' : 'vide']); }
    return l;
  };
  R.saisie = function (f) {
    const s = [], groupe = function (type, lettres, o, etiquette) {
      const c = {};
      places(f).filter(function (p) { return lettres.indexOf(p[0]) >= 0; }).forEach(function (p) { c[p] = { max: p[0] === 'a' ? 3 : p[0] === 'g' ? 2 : p[0] === 'v' ? 4 : 17, etiquette: etiquette[p[0]] }; });
      if (Object.keys(c).length) s.push(Object.assign({ type: type, champs: c }, o));
    };
    groupe('deroulement:mot', 'm', {}, { m: 'Mot à écrire' });
    groupe('champs', 'ga', { majuscules: true, touches: f.lettres.split('') }, { g: 'Deux lettres', a: 'Trois lettres' });
    groupe('champs', 'v', {}, { v: 'Nombre' });
    places(f).forEach(function (p) { if (p[0] === 'p') s.push({ type: 'demonstration:propriete', nom: p, proprietes: f.livre }); });
    return s;
  };
  R.consigne = function (f, consigne) {
    const h = MEP.html, dessin = h('div', {});
    if (f.fig) R.dessiner(f, dessin);
    return [h('p', {}, h('strong', {}, consigne))].concat(f.enonce.map(function (t) { return MEP.g3.phrase(t); }), f.fig ? [dessin] : []);
  };
  R.figure = function (f, zone, champ) {
    zone.append(MEP.redaction(f.blocs.map(function (b) { return b.etape ? b : [b.titre, b.lignes.map(function (t) { return [MEP.g3.phrase(t, champ)]; })]; }), champ));
  };
  // Longueur d'une demi-diagonale : écrite près d'elle, à la place la plus éloignée des autres traits (sur un côté, elle semblerait le mesurer).
  R.placerMesure = function (fig, s, large) {
    const P = fig.points, a = P[s[0]], b = P[s[1]], c = fig.centre, bout = MEP.g3.distance(a, c) > MEP.g3.distance(b, c) ? a : b, l = MEP.g3.distance(c, bout), u = [(bout[0] - c[0]) / l, (bout[1] - c[1]) / l];
    const traits = (fig.polygones || []).reduce(function (t, n) { return t.concat(n.split('').map(function (k, i) { return [P[k], P[n[(i + 1) % n.length]]]; })); }, []).concat((fig.segments || []).map(function (n) { return [P[n[0]], P[n[1]]]; }));
    const nom = fig.lettres && Object.keys(fig.lettres).filter(function (n) { return P[n] === c; })[0], libre = function (m) { // plus petite distance du cadre du texte aux traits et à la lettre du centre
      let d = 1000;
      const ecart = function (p) { d = Math.min(d, Math.sqrt(Math.pow(Math.max(0, Math.abs(p[0] - m[0]) - large / 2), 2) + Math.pow(Math.max(0, Math.abs(p[1] - m[1]) - 8), 2))); };
      traits.forEach(function (t) { for (let i = 0; i <= 60; i += 1) ecart([t[0][0] + (t[1][0] - t[0][0]) * i / 60, t[0][1] + (t[1][1] - t[0][1]) * i / 60]); });
      if (nom) { const e = [c[0] + fig.lettres[nom][0], c[1] + fig.lettres[nom][1]]; [-6, 0, 6].forEach(function (x) { [-7, 0, 7].forEach(function (y) { ecart([e[0] + x, e[1] + y]); }); }); }
      return d;
    };
    let mieux = null;
    [.5, .45, .55, .4, .6, .35, .65, .3, .7, .25, .75, .2, .8].forEach(function (k) {
      [1, -1].forEach(function (cote) {
        for (let r = 10; r <= 34; r += 1) {
          const m = [c[0] + u[0] * l * k - u[1] * cote * r, c[1] + u[1] * l * k + u[0] * cote * r], d = Math.min(libre(m), 5) - r / 100 - Math.abs(k - .5) / 10;
          if (!mieux || d > mieux.d) mieux = { d: d, m: m };
        }
      });
    });
    return mieux.m;
  };
  R.dessiner = function (f, zone) {
    const svg = MEP.g3.feuille(zone, [0, 0, 360, 260], f.titreFigure || 'Quadrilatère ' + f.nom), g = Object.assign({}, f.fig), mesures = g.mesures || {}, demis = Object.keys(mesures).filter(function (s) { return g.points[s[0]] === g.centre || g.points[s[1]] === g.centre; });
    g.mesures = {};
    Object.keys(mesures).forEach(function (s) { if (demis.indexOf(s) < 0) g.mesures[s] = mesures[s]; });
    MEP.g3.dessiner(svg, g);
    demis.forEach(function (s) { MEP.g3.ecrire(R.placerMesure(g, s, 9.6 * mesures[s].length), mesures[s], svg); });
  };

  /* ---------- Figures ---------- */

  // Points relatifs { A: [x, y] } mis à l'échelle et centrés dans la feuille de 360 sur 260.
  R.cadrer = function (P) {
    const n = Object.keys(P), xs = n.map(function (k) { return P[k][0]; }), ys = n.map(function (k) { return P[k][1]; });
    const a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), c = Math.min.apply(null, ys), d = Math.max.apply(null, ys), e = Math.min(260 / (b - a), 175 / (d - c)), o = {};
    n.forEach(function (k) { o[k] = [180 + e * (P[k][0] - (a + b) / 2), 130 + e * (P[k][1] - (c + d) / 2)]; });
    return o;
  };
  const vers = function (r, cap) { return MEP.regler5.vers([0, 0], r, cap); };
  // Côtés a et b, angle au premier sommet (degrés), inclinaison t.
  R.parCotes = function (n, a, b, angle, t) {
    const B = vers(a, t), D = vers(b, t + angle), P = {};
    P[n[0]] = [0, 0]; P[n[1]] = B; P[n[2]] = [B[0] + D[0], B[1] + D[1]]; P[n[3]] = D; P[n[4]] = [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2];
    return R.cadrer(P);
  };
  // Demi-diagonales p et q, angle entre elles.
  R.parDiagonales = function (n, p, q, angle, t) {
    const P = {};
    P[n[0]] = vers(p, t + 180); P[n[1]] = vers(q, t + 180 + angle); P[n[2]] = vers(p, t); P[n[3]] = vers(q, t + angle); P[n[4]] = [0, 0];
    return R.cadrer(P);
  };
  // Figure d'un parallélogramme : objets pour MEP.g3.dessiner.
  R.trace = function (n, P, diagonales, plus) {
    const Q = {}, c = P[n[4]];
    n.slice(0, diagonales ? 5 : 4).forEach(function (k) { Q[k] = P[k]; });
    const d = Object.assign({ points: Q, polygones: [n.slice(0, 4).join('')], centre: c }, plus);
    if (diagonales) {
      d.segments = [n[0] + n[2], n[1] + n[3]];
      d.lettres = {};
      const a = Math.atan2(P[n[2]][1] - c[1], P[n[2]][0] - c[0]), b = Math.atan2(P[n[3]][1] - c[1], P[n[3]][0] - c[0]);
      let m = (a + b) / 2;
      if (Math.abs(b - a) > Math.PI) m += Math.PI;
      const e = Math.abs(Math.sin((a - b) / 2)) < .7 ? m + Math.PI / 2 : m; // dans le plus grand secteur
      d.lettres[n[4]] = [24 * Math.cos(e), 24 * Math.sin(e)];
    }
    return d;
  };
  R.lettres = function (alea) { const d = alea.entier(65, 84); return [0, 1, 2, 3, 4].map(function (i) { return String.fromCharCode(d + i); }); };

  /* ---------- Parallélogramme : utiliser (ou prouver) ---------- */

  R.LIVRE = function () { return MEP.famillesProprietes['Parallélogramme : ses propriétés'].concat(MEP.famillesProprietes['Prouver un parallélogramme']); };
  // Genres : 1 côtés opposés, 2 demi-diagonales, 3 angles opposés, 4 angles consécutifs. k : 0 à 3, l'élément donné.
  R.tirerMesures = function (alea, genre) {
    const o = { a: 0, b: 0 }, t = alea.entier(-12, 12);
    if (genre === 2) {
      do { o.a = alea.entier(3, 7); o.b = alea.entier(3, 7); } while (o.a === o.b || o.a > 2 * o.b || o.b > 1.25 * o.a); // pas trop haut : la longueur doit tenir à côté de la demi-diagonale
      return { diag: true, a: o.a, b: o.b, angle: alea.un([alea.entier(55, 75), alea.entier(105, 125)]), t: t };
    }
    do { o.a = alea.entier(6, 10); o.b = alea.entier(4, 8); } while (o.a === o.b);
    return { a: o.a, b: o.b, angle: alea.un([alea.entier(55, 80), alea.entier(100, 125)]), t: t };
  };
  R.points = function (n, m) { return m.diag ? R.parDiagonales(n, m.a, m.b, m.angle, m.t) : R.parCotes(n, m.a, m.b, m.angle, m.t); };
  // Élément donné et élément cherché : { place, donne, vd, cherche, vc, unite, p, autres }
  R.utiliser = function (n, m, genre, k) {
    const pair = k % 2 === 0;
    if (genre === 1) return { type: 'g', donne: n[k] + n[(k + 1) % 4], cherche: n[(k + 2) % 4] + n[(k + 3) % 4], vd: pair ? m.a : m.b, vc: pair ? m.a : m.b, p: 'para-cotes-egaux' };
    if (genre === 2) return { type: 'g', donne: n[4] + n[k], cherche: n[4] + n[(k + 2) % 4], vd: pair ? m.a : m.b, vc: pair ? m.a : m.b, p: 'para-diagonales', autre: 'para-centre' };
    const angle = function (i) { return n[(i + 3) % 4] + n[i % 4] + n[(i + 1) % 4]; }, v = function (i) { return i % 2 ? 180 - m.angle : m.angle; }, c = genre === 3 ? k + 2 : k + 1;
    return { type: 'a', donne: angle(k), cherche: angle(c), vd: v(k), vc: v(c), p: genre === 3 ? 'para-angles-opposes' : 'para-angles-consecutifs' };
  };
  // Texte d'une mesure : place ou valeur affichée.
  R.dire = function (u, nom, valeur) { // nom et valeur : textes, ou {place}
    if (u.type === 'g') return nom + ' = ' + valeur + ' cm';
    return nom[0] === '{' ? 'l’angle ' + nom + ' mesure ' + valeur + '°' : '^' + nom + '^ = ' + valeur + '°';
  };
  R.marquer = function (u) { // mesure donnée, sur la figure
    const o = {}, d = {};
    if (u.type === 'g') { o[u.donne] = u.vd + ' cm'; return { mesures: o }; }
    d[u.donne] = { traits: 1, texte: u.vd + '°' };
    return { angles: d };
  };
  R.expliquer = function (u, nom) {
    if (u.type === 'g') return u.cherche + ' = ' + u.donne + ' = ' + u.vc + ' cm.';
    return u.p === 'para-angles-opposes' ? 'Les deux angles sont opposés : ils mesurent tous les deux ' + u.vc + '°.' : 'Les deux angles sont consécutifs : 180° − ' + u.vd + '° = ' + u.vc + '°.';
  };
  // mode : 'tout' (toutes les places), 'valeurs' (données et conclusion, noms donnés), 'fin' (propriété et conclusion).
  R.ficheUtiliser = function (n, m, genre, k, mode) {
    const u = R.utiliser(n, m, genre, k), nom = n.slice(0, 4).join(''), t = u.type, j = {}, x = function (place, v) { j[place] = String(v); return '{' + place + '}'; };
    const donnees = mode === 'fin' ? nom + ' est un parallélogramme et ' + R.dire(u, u.donne, u.vd) + '.'
      : nom + ' est un ' + x('m1', 'parallélogramme') + ' et ' + R.dire(u, mode === 'tout' ? x(t + '1', u.donne) : u.donne, x('v1', u.vd)) + '.';
    j.p = u.p;
    const donc = 'Donc ' + R.dire(u, mode === 'valeurs' ? u.cherche : x(t + '2', u.cherche), x('v2', u.vc)) + '.';
    return {
      nom: nom, lettres: n.join(''), juste: j, variantes: u.autre ? { p: [u.autre] } : {}, livre: R.LIVRE(),
      enonce: [nom + ' est un parallélogramme' + (t === 'g' ? ' de centre ' + n[4] : '') + ' tel que ' + R.dire(u, u.donne, u.vd) + '.', (t === 'g' ? 'Calcule ' + u.cherche : 'Calcule la mesure de l’angle ^' + u.cherche + '^') + '.'],
      blocs: [{ titre: 'Données', partie: 'd', lignes: [donnees] }, { titre: 'Propriété', partie: 'p', lignes: ['{p}'] }, { titre: 'Conclusion', partie: 'c', lignes: [donc] }],
      fig: R.trace(n, R.points(n, m), t === 'g', R.marquer(u)), dire: R.expliquer(u, nom)
    };
  };
  // Genres : 1 côtés parallèles, 2 diagonales, 3 côtés de même longueur, 4 deux côtés, 5 angles.
  R.PREUVES = { 1: 'est-para-cotes-paralleles', 2: 'est-para-diagonales', 3: 'est-para-cotes-egaux', 4: 'est-para-deux-cotes', 5: 'est-para-angles' };
  R.paires = function (n, genre, k) {
    const c = function (i) { return n[i % 4] + n[(i + 1) % 4]; }, o = function (i) { return n[i % 4] + n[4]; }, a = function (i) { return n[(i + 3) % 4] + n[i % 4] + n[(i + 1) % 4]; };
    if (genre === 2) return [[o(0), o(2)], [o(1), o(3)]];
    if (genre === 5) return [[a(0), a(2)], [a(1), a(3)]];
    const x = [c(k), envers(c(k + 2))], y = genre === 4 ? x : [c(k + 1), envers(c(k + 3))];
    return [x, y];
  };
  R.relier = function (genre, i, a, b) { // i : 0 première paire, 1 deuxième
    if (genre === 1 || (genre === 4 && !i)) return '(' + a + ') // (' + b + ')';
    if (genre === 5) return a[0] === '{' ? 'l’angle ' + a + ' et l’angle ' + b + ' ont la même mesure' : '^' + a + '^ = ^' + b + '^';
    return a + ' = ' + b;
  };
  R.coderPreuve = function (n, genre, p) {
    const o = {};
    if (genre === 1) return {};
    if (genre === 5) { p.forEach(function (l, i) { l.forEach(function (a) { o[a] = { traits: i + 1 }; }); }); return { angles: o }; }
    p.forEach(function (l, i) { if (genre !== 4 || !i) l.forEach(function (s) { o[s] = i + 1; }); });
    return { marques: o };
  };
  R.fichePreuve = function (n, m, genre, k, mode) {
    const nom = n.slice(0, 4).join(''), p = R.paires(n, genre, k), j = {}, t = genre === 5 ? 'a' : 'g', x = function (place, v) { j[place] = v; return '{' + place + '}'; };
    const texte = R.relier(genre, 0, p[0][0], p[0][1]) + ' et ' + R.relier(genre, 1, p[1][0], p[1][1]);
    const debut = mode === 'fin' ? nom + ' est un quadrilatère.' : nom + ' est un ' + x('m1', 'quadrilatère') + '.';
    const un = mode === 'tout' ? R.relier(genre, 0, x(t + '1', p[0][0]), x(t + '2', p[0][1])) : R.relier(genre, 0, p[0][0], p[0][1]);
    const deux = mode === 'fin' ? R.relier(genre, 1, p[1][0], p[1][1]) : R.relier(genre, 1, x(t + '3', p[1][0]), x(t + '4', p[1][1]));
    j.p = R.PREUVES[genre];
    const e = mode === 'fin' ? [] : mode === 'tout' ? [[t + '1', t + '2'], [t + '3', t + '4']] : [[t + '3', t + '4']];
    if (mode === 'tout' && genre !== 4) e.push([[t + '1', t + '2'], [t + '3', t + '4']]);
    return {
      nom: nom, lettres: n.join(''), juste: Object.assign(j, { m2: 'parallélogramme' }), egaux: e, variantes: genre === 2 ? { p: ['est-para-centre'] } : {}, livre: R.LIVRE(),
      enonce: [nom + (genre === 2 ? ' est un quadrilatère. ' + n[4] + ' est un point de [' + n[0] + n[2] + '] et de [' + n[1] + n[3] + '] tel que ' : ' est un quadrilatère non croisé tel que ') + texte + '.', 'Démontre que c’est un parallélogramme.'],
      blocs: [{ titre: 'Données', partie: 'd', lignes: [debut, 'On sait que ' + un + ' et ' + deux + '.'] }, { titre: 'Propriété', partie: 'p', lignes: ['{p}'] }, { titre: 'Conclusion', partie: 'c', lignes: ['Donc ' + nom + ' est un {m2}.'] }],
      fig: R.trace(n, R.points(n, m), genre === 2, R.coderPreuve(n, genre, p)), dire: 'Les données sont exactement ce qui suit « Si » dans la bonne propriété.'
    };
  };
  // Démonstration en deux parties : genre de la preuve (1 à 5), puis genre de l'élément à calculer (1 à 4).
  // mode : 'cadre' (données 1 et conclusion 2), 'livre' (les deux propriétés), 'tout'.
  R.ficheDouble = function (n, m, g1, g2, k, mode) {
    const nom = n.slice(0, 4).join(''), p = R.paires(n, g1, 0), u = R.utiliser(n, m, g2, k), j = {}, t = u.type, tout = mode === 'tout', noms = mode !== 'livre';
    const x = function (oui, place, v) { if (!oui) return String(v); j[place] = String(v); return '{' + place + '}'; };
    const texte = R.relier(g1, 0, p[0][0], p[0][1]) + ' et ' + R.relier(g1, 1, p[1][0], p[1][1]);
    const propriete = function (id) { const q = MEP.proprietes[id]; return 'Si ' + q.hypothese + ', alors ' + q.conclusion + '.'; };
    const d1 = R.relier(g1, 0, x(noms, 'g1', p[0][0]), x(noms, 'g2', p[0][1])) + ' et ' + R.relier(g1, 1, x(noms, 'g3', p[1][0]), x(noms, 'g4', p[1][1]));
    const l1 = noms ? propriete(R.PREUVES[g1]) : '{p1}', c1 = 'Donc ' + nom + ' est un ' + x(tout, 'm1', 'parallélogramme') + '.';
    const d2 = nom + ' est un ' + x(tout, 'm2', 'parallélogramme') + ' et ' + R.dire(u, u.donne, x(tout, 'v1', u.vd)) + '.';
    const c2 = 'Donc ' + R.dire(u, x(noms, t + '5', u.cherche), x(noms, 'v2', u.vc)) + '.', l2 = noms ? propriete(u.p) : '{p2}';
    if (tout || mode === 'livre') { j.p1 = R.PREUVES[g1]; j.p2 = u.p; }
    const e = noms ? [['g1', 'g2'], ['g3', 'g4']].concat(g1 === 4 ? [] : [[['g1', 'g2'], ['g3', 'g4']]]) : [], v = {};
    if (j.p1 && g1 === 2) v.p1 = ['est-para-centre'];
    if (j.p2 && u.autre) v.p2 = [u.autre];
    const diagonales = g1 === 2 || g2 === 2, fig = R.trace(n, R.points(n, m), diagonales, R.marquer(u));
    Object.assign(fig, R.coderPreuve(n, g1, p));
    return {
      nom: nom, lettres: n.join(''), juste: j, egaux: e, variantes: v, livre: R.LIVRE(), fig: fig,
      enonce: [nom + ' est un quadrilatère non croisé.' + (diagonales ? ' ' + n[4] + ' est le point d’intersection de [' + n[0] + n[2] + '] et de [' + n[1] + n[3] + '].' : ''), 'On donne : ' + texte + ' ; ' + R.dire(u, u.donne, u.vd) + '.', (t === 'g' ? 'Calcule ' + u.cherche : 'Calcule la mesure de l’angle ^' + u.cherche + '^') + '.'],
      blocs: [{ etape: 'Première partie' }, { titre: 'Données 1', lignes: [d1 + '.'] }, { titre: 'Propriété 1', lignes: [tout ? '{p1}' : l1] }, { titre: 'Conclusion 1', lignes: [c1] },
        { etape: 'Deuxième partie' }, { titre: 'Données 2', lignes: [d2] }, { titre: 'Propriété 2', lignes: [tout ? '{p2}' : l2] }, { titre: 'Conclusion 2', lignes: [c2] }],
      dire: 'On prouve d’abord que ' + nom + ' est un parallélogramme, puis on utilise une propriété des parallélogrammes. ' + R.expliquer(u, nom)
    };
  };
  R.aide = function (zone, livre) {
    const h = MEP.html;
    ['Les données sont dans l’énoncé et sur la figure : c’est ce que l’on sait.', 'La propriété s’écrit « Si …, alors … ». Ce qui suit « Si » doit correspondre aux données ; ce qui suit « alors » doit donner ce que l’on cherche.', 'La conclusion applique la propriété à la figure : elle répond à la question.'].forEach(function (t) { zone.append(h('p', {}, t)); });
    MEP.livre(zone, livre, { ferme: true });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
