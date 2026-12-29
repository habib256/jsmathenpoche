/*
 * 5G5angles.js — angles de 5e : triangles, demi-droites, deux droites et une sécante, mesures en degrés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Toutes les figures sont dessinées avec leurs vraies mesures. Directions en degrés, dans le sens des aiguilles d'une montre.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const A = MEP.angles5 = {};
  const polaire = function (p, r, d) { return [p[0] + r * Math.cos(d * Math.PI / 180), p[1] + r * Math.sin(d * Math.PI / 180)]; };
  const cap = A.cap = function (a, b) { return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
  const ecart = function (u, v) { return ((v - u + 540) % 360 + 360) % 360 - 180; };
  A.polaire = polaire;
  A.croiser = function (P, d, Q, e) { // point commun à deux droites données par un point et une direction
    const u = polaire([0, 0], 1, d), v = polaire([0, 0], 1, e), t = ((Q[0] - P[0]) * v[1] - (Q[1] - P[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]);
    return [P[0] + t * u[0], P[1] + t * u[1]];
  };
  // Deux teintes ; quand il faut distinguer des angles, ils portent aussi un numéro ou une mesure.
  A.TEINTES = ['#f0a830', '#6fb1ea', '#7fcf86'];

  /* ---------- Réponse écrite avec l'unité : 45° ---------- */

  A.verifierDegres = function (r, n) {
    if (!r) return 'vide';
    if (/^\d+°$/.test(r)) return Number(r.slice(0, -1)) === n ? 'juste' : 'faux';
    if (/^\d+$/.test(r)) return Number(r) === n ? 'unite' : 'fauxUnite';
    return 'ecriture';
  };
  // Met un chapeau sur les noms d'angles d'un texte, ou d'une liste de textes et de nœuds.
  A.chapeaux = function (contenu, noms) {
    return [].concat(contenu).reduce(function (l, t) {
      return l.concat(typeof t !== 'string' ? [t] : t.split(/([A-Za-zÀ-ÿ’]+)/).filter(Boolean).map(function (m) { return noms.indexOf(m) >= 0 ? MEP.chapeau(m) : m; }));
    }, []);
  };
  A.exemplesDegres = function (n) { return [[String(n), 'unite'], [String(n + 1), 'fauxUnite'], [n + 1 + '°', 'faux'], ['°', 'ecriture'], ['0' + n + '°', 'juste']]; };
  // Un tirage qui n'est pas encore sorti dans la partie.
  A.neuf = function (alea, partie, liste, nom) {
    const vus = (partie && partie.precedentes || []).map(function (q) { return q[nom]; }), reste = liste.filter(function (x) { return vus.indexOf(x) < 0; });
    return alea.un(reste.length ? reste : liste);
  };

  /* ---------- Dessin ---------- */

  A.feuille = function (zone, L, H, etiquette, classe) {
    const a = { viewBox: '0 0 ' + L + ' ' + H, role: 'img', 'aria-label': etiquette };
    if (classe) a['class'] = classe;
    return MEP.svg('svg', a, zone);
  };
  A.texte = function (svg, p, texte, taille, couleur) {
    return MEP.svg('text', { 'class': 'halo-blanc', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', style: 'font-size:' + (taille || 19) + 'px;font-weight:bold' + (couleur ? ';fill:' + couleur : '') }, svg, texte);
  };
  // Nom d'une droite : d1 s'écrit avec un indice.
  A.nomDroite = function (svg, p, nom) {
    const e = A.texte(svg, p, '', 19), m = /^d(\d)$/.exec(nom);
    e.removeAttribute('class'); // le contour blanc de la parenthèse cacherait l'indice
    e.append('(' + (m ? 'd' : nom));
    if (m) MEP.svg('tspan', { 'font-size': '70%', dy: '.3em' }, e, m[1]);
    MEP.svg('tspan', m ? { dy: '-.21em' } : {}, e, ')');
    return e;
  };
  A.htmlDroite = function (nom) { const m = /^d(\d)$/.exec(nom); return MEP.html('span', { style: 'white-space:nowrap' }, m ? ['(d', MEP.html('sub', {}, m[1]), ')'] : '(' + nom + ')'); };
  A.demiDroite = function (svg, S, d, long) { return MEP.trait(S, polaire(S, long, d), svg); };
  A.droite = function (svg, P, d, avant, apres) { return MEP.trait(polaire(P, -avant, d), polaire(P, apres, d), svg); };
  // Angle de sommet S entre les directions d1 et d2 (le plus petit des deux). o : { r, couleur, texte, taille, droit, loin, nu }
  A.angle = function (svg, S, d1, d2, o) {
    const e = ecart(d1, d2), a = Math.abs(e), m = d1 + e / 2;
    const r = o.r || (a > 100 ? 26 : a < 25 ? 46 : 34);
    if (o.droit) {
      const k = o.r || 17, p = polaire(S, k, d1), q = polaire(S, k, d2);
      MEP.svg('path', { d: 'M' + p.join(' ') + 'L' + [p[0] + q[0] - S[0], p[1] + q[1] - S[1]].join(' ') + 'L' + q.join(' '), style: 'fill:none;stroke:#a81414;stroke-width:2.4' }, svg);
    } else {
      const g = MEP.svg('g', {}, svg);
      MEP.secteur(S[0], S[1], r, d1, e, g);
      g.firstChild.setAttribute('style', 'fill:' + (o.couleur || A.TEINTES[0]) + ';fill-opacity:.7');
    }
    if (o.texte === undefined) return;
    const taille = o.taille || 19, demi = taille * .31 * String(o.texte).length + 2, haut = taille * .42;
    // Le texte s'écarte du sommet jusqu'à tenir entre les deux côtés.
    let d = (o.droit ? 22 : r) + (demi * Math.abs(Math.cos(m * Math.PI / 180)) + haut * Math.abs(Math.sin(m * Math.PI / 180))) + 3;
    if (!o.loin) {
      const tient = function (t) {
        const c = polaire(S, t, m);
        return [[-1, -1], [-1, 1], [1, -1], [1, 1]].every(function (s) {
          const p = [c[0] + s[0] * demi, c[1] + s[1] * haut];
          return Math.abs(ecart(m, cap(S, p))) < a / 2;
        });
      };
      for (let k = 0; k < 60 && !tient(d) && d < 190; k++) d += 3;
    } else d = o.loin;
    A.texte(svg, polaire(S, d, m), o.texte, taille);
  };
  A.lettre = function (svg, S, d, nom, r) { const p = polaire(S, r || 20, d); MEP.lettre(p[0], p[1], nom, svg); };

  // Sommets d'un triangle d'angles donnés, le plus grand côté presque horizontal. pose : [miroir, retourne, inclinaison]
  A.sommets = function (angles, L, H, marge, pose) {
    const m = marge === undefined ? 48 : marge, grand = angles.indexOf(Math.max.apply(null, angles)), i = (grand + 1) % 3, j = (grand + 2) % 3, rad = Math.PI / 180;
    const b = Math.sin(angles[j] * rad) / Math.sin(angles[grand] * rad), P = [];
    P[i] = [0, 0]; P[j] = [1, 0]; P[grand] = [b * Math.cos(angles[i] * rad), -b * Math.sin(angles[i] * rad)];
    const t = P.map(function (p) {
      const x = pose[0] ? -p[0] : p[0], y = pose[1] ? -p[1] : p[1], a = pose[2] * rad;
      return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    });
    const xs = t.map(function (p) { return p[0]; }), ys = t.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    const k = Math.min((L - 2 * m) / (x1 - x0), (H - 2 * m) / (y1 - y0));
    return t.map(function (p) { return [L / 2 + k * (p[0] - (x0 + x1) / 2), H / 2 + k * (p[1] - (y0 + y1) / 2)]; });
  };
  A.pose = function (alea) { return [alea.entier(0, 1), alea.entier(0, 1), alea.entier(-7, 7)]; };
  A.egal = function (svg, a, b, traits) { // codage de longueurs égales au milieu de [ab]
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = cap(a, b);
    for (let i = 0; i < (traits || 2); i++) {
      const c = polaire(m, 6 * (i - ((traits || 2) - 1) / 2), d);
      MEP.svg('line', { x1: polaire(c, 9, d + 70)[0], y1: polaire(c, 9, d + 70)[1], x2: polaire(c, -9, d + 70)[0], y2: polaire(c, -9, d + 70)[1], style: 'stroke:#a81414;stroke-width:2.4' }, svg);
    }
  };
  // o : { noms, textes: [par sommet, '' pour rien], droit: rang, egaux: [[i, j], …], teintes, taille }
  A.triangle = function (svg, P, o) {
    P.forEach(function (S, i) {
      const u = P[(i + 1) % 3], v = P[(i + 2) % 3], t = o.textes && o.textes[i];
      if (o.droit === i) A.angle(svg, S, cap(S, u), cap(S, v), { droit: true, texte: t || undefined, taille: o.taille });
      else if (t) A.angle(svg, S, cap(S, u), cap(S, v), { texte: t, couleur: o.teintes && o.teintes[i], taille: o.taille });
    });
    [0, 1, 2].forEach(function (i) { MEP.trait(P[i], P[(i + 1) % 3], svg); });
    (o.egaux || []).forEach(function (c) { A.egal(svg, P[c[0]], P[c[1]]); });
    if (o.noms) P.forEach(function (S, i) {
      const u = cap(S, P[(i + 1) % 3]), v = cap(S, P[(i + 2) % 3]);
      A.lettre(svg, S, u + ecart(u, v) / 2 + 180, o.noms[i]);
    });
  };

  /* ---------- Deux droites (AB), (CD) coupées par (EF) en G et H ---------- */

  // Angles : 1 AGE, 2 EGB, 3 BGF, 4 FGA, 5 CHE, 6 EHD, 7 DHF, 8 FHC.
  const COTES = { 1: 'GAE', 2: 'GEB', 3: 'GBF', 4: 'GFA', 5: 'HCE', 6: 'HED', 7: 'HDF', 8: 'HFC' };
  A.NOMS = { 1: 'AGE', 2: 'EGB', 3: 'BGF', 4: 'FGA', 5: 'CHE', 6: 'EHD', 7: 'DHF', 8: 'FHC' };
  A.secante = function (o) { // { G, H, ab, cd } : directions de A vers B et de C vers D
    const s = cap(o.G, o.H), c = { A: o.ab + 180, B: o.ab, C: o.cd + 180, D: o.cd, E: s + 180, F: s };
    return { G: o.G, H: o.H, ab: o.ab, cd: o.cd, ef: s,
      cotes: function (k) { return [c[COTES[k][1]], c[COTES[k][2]]]; },
      mesure: function (k) { return Math.abs(ecart(c[COTES[k][1]], c[COTES[k][2]])); },
      marquer: function (svg, k, m) { const t = this.cotes(k); A.angle(svg, COTES[k][0] === 'G' ? o.G : o.H, t[0], t[1], m); } };
  };
  // Genre d'une paire d'angles : le couple [i, j] de rangs entre 1 et 8.
  A.genre = function (i, j) {
    const a = Math.min(i, j), b = Math.max(i, j);
    if (b - a === 4) return 'correspondants';
    if (a === 4 && b === 6 || a === 3 && b === 5) return 'alternes-internes';
    if (a === 1 && b === 7 || a === 2 && b === 8) return 'alternes-externes';
    if (b - a === 2 && (b < 5 || a > 4)) return 'opposes';
    return (b < 5 || a > 4) ? 'supplementaires' : 'meme-cote';
  };

  /* ---------- Propriétés à cocher : 5G5s4ex1 et 5G5s4ex2 ---------- */

  // ensembles : listes de propriétés acceptées, la première est la solution. Renvoie juste, vide, partiel ou faux.
  A.jugerProprietes = function (r, ensembles) {
    if (!r.length) return 'vide';
    const cle = function (l) { return l.slice().sort().join(); };
    if (ensembles.some(function (e) { return cle(e) === cle(r); })) return 'juste';
    return r.length < ensembles[0].length && r.every(function (p) { return ensembles[0].indexOf(p) >= 0; }) ? 'partiel' : 'faux';
  };
  A.exemplesProprietes = function (ensembles, toutes) {
    const s = ensembles[0], autre = toutes.filter(function (p) { return s.indexOf(p) < 0; }), l = [];
    if (s.length > 1) l.push([[s[0]], 'partiel'], [[s[1]], 'partiel']);
    return l.concat(toutes.length ? [[toutes, 'faux'], [[], 'vide']] : [], autre.filter(function (p) { return !ensembles.some(function (e) { return e.join() === p; }); }).map(function (p) { return [[p], 'faux']; }));
  };
  A.propriete = function (titre, texte) { return MEP.html('span', { style: 'display:block;font-size:16px;line-height:1.25;text-align:left' }, [MEP.html('strong', { style: 'margin:0;color:inherit' }, titre), ' : ' + texte]); };

  // Les cases vont sous la figure, sur deux colonnes : la figure reste visible pendant que l'on choisit.
  A.casesSousFigure = function (zone, champ) {
    zone.querySelector('svg').style.maxHeight = '340px';
    zone.append(MEP.html('div', { style: 'padding:4px 8px 8px' }, champ('reponse')));
  };

  // Une petite figure d'aide : deux droites, une sécante, deux angles marqués.
  A.vignette = function (i, j, texte, o) {
    const p = o || {}, svg = A.feuille(null, 200, 130, texte), ef = p.ef || 62, incline = p.incline === undefined ? 0 : p.incline;
    const G = [110 - 55 * Math.cos(ef * Math.PI / 180) / Math.sin(ef * Math.PI / 180) * .5, 40], H = A.croiser(G, ef, [100, 92], incline), f = A.secante({ G: G, H: H, ab: 0, cd: incline });
    svg.setAttribute('style', 'width:170px;height:auto;flex:none;margin-right:12px');
    f.marquer(svg, i, { r: 20 }); f.marquer(svg, j, { r: 20 });
    MEP.trait([15, 40], [185, 40], svg);
    A.droite(svg, H, incline, 85, 85);
    A.droite(svg, G, f.ef, 38, Math.hypot(H[0] - G[0], H[1] - G[1]) + 38);
    return svg;
  };
  A.ligneAide = function (dessin, contenu) {
    return MEP.html('div', { style: 'display:flex;align-items:center;margin:8px 0;border-top:1px solid #c9d3dc;padding-top:6px' }, [dessin, MEP.html('p', { style: 'margin:0' }, contenu)]);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
