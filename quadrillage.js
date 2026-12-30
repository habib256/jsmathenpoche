/*
 * quadrillage.js — quadrillage et papier pointé : points, segments, axes, cases
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// saisie : { type: 'quadrillage', colonnes: 10, lignes: 8, papier: 'carreaux' (ou 'points'), champs: { … }, … }
//   champs   { nom: { genre, etiquette } } ; genres et valeurs :
//     point      un point nommé : 'x;y'                    points     plusieurs : '1;2 3;4' (parColonne: true : un seul par colonne)
//     segments   tracés de nœud à nœud, alignés réunis     droite     une droite passant par deux nœuds     droites   plusieurs
//     demis      comme cases, mais une case partagée par une diagonale se colorie moitié par moitié : 'x;y', ou 'x;y;hg' (coin gardé : hg hd bg bd)
//                diagonales: { '2;3': '/', '4;1': '\\' }, ou '/' pour toutes les cases ; MEP.aireDemis(texte) compte les demi-carreaux
//     cases      cases coloriées (coin en haut à gauche)   choix      droites proposées à toucher : droites: { d1: [[2, 0], [2, 8]] } -> 'd1 d3'
//   fond     fonction(groupe, place) : ce qui est imprimé ; place(x, y) -> [X, Y] ; MEP.formes l'écrit plus vite
//   repere   { x: ['0', '1', …], y: [...], titreX, titreY } : axes gradués, y vers le haut (étiquettes : liste, ou { rang: texte })
//   pasX, pasY   taille d'un carreau, en unités du dessin (40)      demi   true : les demi-carreaux sont aussi des nœuds
//   precis   true : curseur à déplacer avec des boutons, pour un quadrillage serré
// Une réponse s'écrit avec MEP.ecrirePoints, ecrireSegments, ecrireDroite, ecrireDroites, ecrireCases : deux dessins
// identiques donnent toujours le même texte. MEP.symetrique(point, droite) ; MEP.dessinerQuadrillage(zone, options) : dessin seul.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};

  /* ---------- Écriture des réponses (sans affichage) ---------- */

  const pgcd = function (a, b) { return b ? pgcd(b, a % b) : Math.abs(a); };
  const trier = function (liste) { // sans doublon, dans un ordre fixe
    return liste.filter(function (v, i) { return liste.indexOf(v) === i; }).sort();
  };
  MEP.ecrirePoints = MEP.ecrireCases = function (points) { return trier(points.map(function (p) { return p[0] + ';' + p[1]; })).join(' '); };
  // Demi-cases : [x, y, coin] ; deux moitiés d'une même case font une case entière.
  const CONTRAIRE = { hg: 'bd', bd: 'hg', hd: 'bg', bg: 'hd' };
  MEP.ecrireDemis = function (demis) {
    const l = trier(demis.map(function (d) { return d.slice(0, d[2] ? 3 : 2).join(';'); })), r = [];
    l.forEach(function (t) {
      const d = t.split(';'), base = d[0] + ';' + d[1];
      if (d[2] && l.indexOf(base) >= 0) return;
      r.push(d[2] && l.indexOf(base + ';' + CONTRAIRE[d[2]]) >= 0 ? base : t);
    });
    return trier(r.filter(function (t) { const d = t.split(';'); return !d[2] || r.indexOf(d[0] + ';' + d[1]) < 0; })).join(' ');
  };
  MEP.lireDemis = function (texte) { return texte ? texte.split(' ').map(function (t) { const d = t.split(';'); return d[2] ? [Number(d[0]), Number(d[1]), d[2]] : [Number(d[0]), Number(d[1])]; }) : []; };
  // Aires en demi-carreaux, toujours exactes : 7 veut dire 3 carreaux et demi.
  MEP.aireDemis = function (texte) { return MEP.lireDemis(texte).reduce(function (s, d) { return s + (d[2] ? 1 : 2); }, 0); };
  MEP.airePolygone = function (points) { // sommets sur les nœuds, dans l'ordre du contour
    return Math.abs(points.reduce(function (s, p, i) { const q = points[(i + 1) % points.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0));
  };
  MEP.lirePoints = function (texte) { return texte ? texte.split(' ').map(function (t) { return t.split(';').map(Number); }) : []; };
  // Droite ax + by = c, en demi-carreaux : 'a:b:c', avec a, b, c entiers sans diviseur commun.
  MEP.ecrireDroite = function (p, q) {
    let a = 2 * (q[1] - p[1]), b = 2 * (p[0] - q[0]);
    const g = pgcd(a, b);
    if (!g) return '';
    a /= g; b /= g;
    if (a < 0 || !a && b < 0) { a = -a; b = -b; }
    return [a, b, Math.round(2 * (a * p[0] + b * p[1]))].map(function (v) { return v || 0; }).join(':');
  };
  MEP.ecrireDroites = function (droites) { return trier(droites.map(function (d) { return MEP.ecrireDroite(d[0], d[1]); })).join(' '); };
  // Segments alignés qui se touchent ou se recouvrent : réunis en un seul.
  MEP.ecrireSegments = function (segments) {
    const lignes = {};
    segments.forEach(function (s) {
      const d = MEP.ecrireDroite(s[0], s[1]);
      if (!d) return;
      const i = s[0][0] === s[1][0] ? 1 : 0;
      (lignes[d] = lignes[d] || []).push(s[0][i] <= s[1][i] ? [s[0], s[1], i] : [s[1], s[0], i]);
    });
    const r = [];
    Object.keys(lignes).forEach(function (d) {
      const l = lignes[d].sort(function (a, b) { return a[0][a[2]] - b[0][b[2]]; });
      let courant = l[0].slice();
      l.slice(1).forEach(function (s) {
        const i = s[2];
        if (s[0][i] <= courant[1][i]) { if (s[1][i] > courant[1][i]) courant[1] = s[1]; } else { r.push(courant); courant = s.slice(); }
      });
      r.push(courant);
    });
    return trier(r.map(function (s) { return s[0].join(';') + '_' + s[1].join(';'); })).join(' ');
  };
  MEP.lireSegments = function (texte) { return texte ? texte.split(' ').map(function (t) { return t.split('_').map(function (p) { return p.split(';').map(Number); }); }) : []; };
  // Symétrique d'un point par rapport à une droite écrite 'a:b:c'. Exact pour les axes verticaux, horizontaux et à 45°.
  MEP.symetrique = function (p, droite) {
    const d = droite.split(':').map(Number), k = 2 * (d[0] * p[0] + d[1] * p[1] - d[2] / 2) / (d[0] * d[0] + d[1] * d[1]);
    return [p[0] - k * d[0], p[1] - k * d[1]];
  };

  /* ---------- Dessin ---------- */

  const MARGE = 24;
  const preparer = function (o) {
    const px = o.pasX || 40, py = o.pasY || 40, rep = o.repere;
    const gauche = rep ? 66 : MARGE, haut = rep ? 40 : MARGE, bas = rep ? 62 : MARGE;
    const g = { px: px, py: py, large: gauche + o.colonnes * px + (rep ? 40 : MARGE), haute: haut + o.lignes * py + bas, noeuds: o.demi ? .5 : 1 };
    g.place = function (x, y) { return [gauche + x * px, haut + (rep ? o.lignes - y : y) * py]; };
    g.inverse = function (p) { const y = (p[1] - haut) / py; return [(p[0] - gauche) / px, rep ? o.lignes - y : y]; };
    g.borner = function (x, y) { return [Math.max(0, Math.min(o.colonnes, x)), Math.max(0, Math.min(o.lignes, y))]; };
    return g;
  };
  const etiquettes = function (e, f) { if (e) Object.keys(e).forEach(function (i) { if (e[i] !== '') f(Number(i), e[i]); }); };
  const dessinerFond = function (svg, o, g) {
    const p = g.place;
    let i, j, t = '';
    if (o.papier === 'points') {
      for (i = 0; i <= o.colonnes; i++) for (j = 0; j <= o.lignes; j++) MEP.svg('circle', { 'class': 'noeud', cx: p(i, j)[0], cy: p(i, j)[1], r: 2.6 }, svg);
    } else {
      for (i = 0; i <= o.colonnes; i++) t += 'M' + p(i, 0).join(' ') + 'L' + p(i, o.lignes).join(' ');
      for (j = 0; j <= o.lignes; j++) t += 'M' + p(0, j).join(' ') + 'L' + p(o.colonnes, j).join(' ');
      MEP.svg('path', { 'class': 'carreaux', d: t }, svg);
    }
    if (o.repere) {
      const z = p(0, 0), x = p(o.colonnes, 0), y = p(0, o.lignes);
      MEP.svg('path', { 'class': 'trait', d: 'M' + z.join(' ') + 'H' + (x[0] + 16) + 'm-8 -5l8 5l-8 5M' + z.join(' ') + 'V' + (y[1] - 16) + 'm-5 8l5 -8l5 8' }, svg);
      // Étiquettes voisines trop longues pour le pas : toutes en caractères plus petits.
      const vus = [], demi = function (v) { return Array.isArray(v) ? 0 : String(v).length * 4.9; };
      let serre = 1;
      etiquettes(o.repere.x, function (r, v) { vus.push([p(r, 0)[0], demi(v)]); });
      vus.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (e, i) { if (i) serre = Math.min(serre, (e[0] - vus[i - 1][0] - 7) / Math.max(1, e[1] + vus[i - 1][1])); });
      const taille = serre >= 1 ? undefined : serre >= .86 ? 'legende petite' : 'legende petite mini';
      etiquettes(o.repere.x, function (r, v) { MEP.texteSvg(svg, p(r, 0)[0], z[1] + 18, v, taille); });
      etiquettes(o.repere.y, function (r, v) { MEP.texteSvg(svg, z[0] - 8, p(0, r)[1], v, 'legende a-droite'); });
      if (o.repere.titreX) MEP.texteSvg(svg, x[0] + 16, z[1] + 44, o.repere.titreX, 'legende a-droite');
      if (o.repere.titreY) MEP.texteSvg(svg, 6, 14, o.repere.titreY, 'legende a-gauche');
    }
    if (o.fond) o.fond(MEP.svg('g', { 'class': 'imprime-svg' }, svg), p);
  };
  // Contour d'une case, ou de sa moitié, en unités du dessin ; bord : espace laissé tout autour.
  const contourDemi = function (place, d, bord) {
    const a = place(d[0], d[1]), b = place(d[0] + 1, d[1] + 1), k = bord || 0;
    const x = [Math.min(a[0], b[0]) + k, Math.max(a[0], b[0]) - k], y = [Math.min(a[1], b[1]) + k, Math.max(a[1], b[1]) - k];
    const coins = { hg: [x[0], y[0]], hd: [x[1], y[0]], bd: [x[1], y[1]], bg: [x[0], y[1]] }, ordre = ['hg', 'hd', 'bd', 'bg'];
    return 'M' + ordre.filter(function (c) { return !d[2] || c !== CONTRAIRE[d[2]]; }).map(function (c) { return coins[c].join(' '); }).join('L') + 'Z';
  };
  // Droite prolongée jusqu'aux bords du quadrillage : ses deux extrémités.
  const prolonger = function (texte, o) {
    const d = texte.split(':').map(Number), a = d[0], b = d[1], c = d[2] / 2, r = [];
    const garder = function (x, y) {
      if (x < -1e-9 || y < -1e-9 || x > o.colonnes + 1e-9 || y > o.lignes + 1e-9) return;
      if (!r.some(function (q) { return Math.abs(q[0] - x) + Math.abs(q[1] - y) < 1e-6; })) r.push([x, y]);
    };
    if (b) { garder(0, c / b); garder(o.colonnes, (c - a * o.colonnes) / b); }
    if (a) { garder(c / a, 0); garder((c - b * o.lignes) / a, o.lignes); }
    return r.slice(0, 2);
  };
  // Formes imprimées : fond: MEP.formes([['polygone', [[1, 1], [3, 1], [2, 4]]], ['segment', a, b], ['ligne', points],
  //   ['axe', a, b, '(d)'], ['point', p, 'A'], ['cases', [[0, 0], [1, 0]]], ['demis', [[2, 0, 'bg']]], ['texte', p, 'M']])
  MEP.formes = function (liste) {
    return function (parent, place) {
      const chemin = function (points) { return points.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L'); };
      liste.forEach(function (f) {
        if (f[0] === 'polygone') MEP.svg('path', { 'class': 'forme', d: 'M' + chemin(f[1]) + 'Z' }, parent);
        if (f[0] === 'segment') MEP.svg('path', { 'class': 'trait epais', d: 'M' + chemin([f[1], f[2]]) }, parent);
        if (f[0] === 'ligne') MEP.svg('path', { 'class': 'trait epais', d: 'M' + chemin(f[1]) }, parent);
        if (f[0] === 'cases') f[1].forEach(function (c) { MEP.svg('path', { 'class': 'coloriee', d: 'M' + chemin([c, [c[0] + 1, c[1]], [c[0] + 1, c[1] + 1], [c[0], c[1] + 1]]) + 'Z' }, parent); });
        if (f[0] === 'demis') f[1].forEach(function (d) { MEP.svg('path', { 'class': 'coloriee', d: contourDemi(place, d) }, parent); });
        if (f[0] === 'axe') {
          MEP.svg('path', { 'class': 'axe', d: 'M' + chemin([f[1], f[2]]) }, parent);
          if (f[3]) { const p = place(f[1][0], f[1][1]); MEP.texteSvg(parent, p[0] + 18, p[1] + 12, f[3], 'lettre'); }
        }
        if (f[0] === 'point') { const p = place(f[1][0], f[1][1]); MEP.croix(p[0], p[1], parent); if (f[2]) MEP.texteSvg(parent, p[0] + 14, p[1] - 14, f[2], 'lettre').setAttribute('data-ancre', p.join(' ')); }
        if (f[0] === 'texte') {
          const p = place(f[1][0], f[1][1]), t = MEP.texteSvg(parent, p[0], p[1], f[2], 'lettre');
          // Un texte écrit tout près d'un point est son nom : il pourra s'écarter de la correction (MEP.placerNoms).
          const pres = liste.filter(function (g) { return g[0] === 'point' && !g[2]; }).map(function (g) { return place(g[1][0], g[1][1]); })
            .sort(function (a, b) { return Math.hypot(a[0] - p[0], a[1] - p[1]) - Math.hypot(b[0] - p[0], b[1] - p[1]); })[0];
          if (pres && !/^\(/.test(f[2]) && Math.hypot(pres[0] - p[0], pres[1] - p[1]) < 45) t.setAttribute('data-ancre', pres.join(' '));
        }
      });
    };
  };
  MEP.dessinerQuadrillage = function (zone, options) {
    const g = preparer(options), svg = MEP.svg('svg', { viewBox: '0 0 ' + g.large + ' ' + g.haute, role: 'img', 'aria-label': options.titre || 'Quadrillage' }, zone);
    dessinerFond(svg, options, g);
    return { svg: svg, place: g.place };
  };

  /* ---------- Réponse au doigt ---------- */

  const AIDES = {
    point: 'Touche le quadrillage, ou fais glisser le point.', points: 'Touche un nœud pour marquer un point ; touche-le encore pour l’enlever.',
    segments: 'Fais glisser le doigt d’un nœud à l’autre, ou touche les deux extrémités.', droite: 'Fais glisser le doigt entre deux nœuds de la droite, ou touche ces deux nœuds.',
    droites: 'Fais glisser le doigt entre deux nœuds de la droite, ou touche ces deux nœuds.', cases: 'Touche une case pour la colorier ou l’effacer.', demis: 'Touche une case, ou une moitié de case, pour la colorier ou l’effacer.', choix: 'Touche une droite pour la choisir ou non.'
  };
  MEP.saisies.quadrillage = function (options, question, changer) {
    const valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
    const champs = valeur(options.champs), noms = Object.keys(champs), g = preparer(options), h = MEP.html;
    const s = MEP.surface('quadrillage', 'quadrillage', g.large, g.haute, 'Quadrillage. Flèches du clavier : déplacer le curseur. Espace : placer.');
    dessinerFond(s.svg, options, g);
    const etat = {}, groupes = {}, onglets = {}, passe = [];
    let actif = noms[0], attente = null, curseur = null, gomme = false;
    const aide = h('p', { 'class': 'mode' });
    const genre = function () { return champs[actif].genre; };

    const ecrire = function (nom) {
      const e = etat[nom];
      return { point: MEP.ecrirePoints, points: MEP.ecrirePoints, cases: MEP.ecrireCases, demis: MEP.ecrireDemis, segments: MEP.ecrireSegments, droite: MEP.ecrireDroites, droites: MEP.ecrireDroites,
        choix: function (l) { return trier(l).join(' '); } }[champs[nom].genre](e);
    };
    const chemin = function (a, b) { return 'M' + g.place(a[0], a[1]).join(' ') + 'L' + g.place(b[0], b[1]).join(' '); };
    const dessiner = function (parent, nom, texte) { // toujours d'après le texte : ce que l'on voit est ce qui sera lu
      const c = champs[nom], lettre = c.etiquette || nom;
      if (/^points?$/.test(c.genre)) MEP.lirePoints(texte).forEach(function (p) {
        const q = g.place(p[0], p[1]);
        MEP.svg('circle', { 'class': 'halo', cx: q[0], cy: q[1], r: 11 }, parent);
        MEP.svg('path', { 'class': 'marque', d: 'M' + (q[0] - 7) + ' ' + (q[1] - 7) + 'l14 14m0 -14l-14 14' }, parent);
        if (c.genre === 'point') MEP.texteSvg(parent, q[0] + 18, q[1] - 16, lettre, 'lettre').setAttribute('data-ancre', q.join(' '));
      });
      if (c.genre === 'cases') MEP.lirePoints(texte).forEach(function (p) {
        const a = g.place(p[0], p[1]), b = g.place(p[0] + 1, p[1] + 1), x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]);
        MEP.svg('rect', { 'class': 'marque pleine', x: x + 2, y: y + 2, width: g.px - 4, height: g.py - 4 }, parent);
        MEP.svg('path', { 'class': 'hachure', d: 'M' + (x + 4) + ' ' + (y + g.py - 4) + 'L' + (x + g.px - 4) + ' ' + (y + 4) }, parent);
      });
      if (c.genre === 'demis') MEP.lireDemis(texte).forEach(function (d) {
        MEP.svg('path', { 'class': 'marque pleine', d: contourDemi(g.place, d, 2) }, parent);
        const a = g.place(d[0] + .5, d[1] + .5), k = { hg: [-1, -1], hd: [1, -1], bg: [-1, 1], bd: [1, 1] }[d[2]] || [0, 0], x = a[0] + k[0] * g.px / 6, y = a[1] + k[1] * g.py / 6, t = d[2] ? 5 : 14;
        MEP.svg('path', { 'class': 'hachure', d: 'M' + (x - t) + ' ' + (y + t) + 'L' + (x + t) + ' ' + (y - t) }, parent);
      });
      if (c.genre === 'segments') MEP.lireSegments(texte).forEach(function (t) {
        MEP.svg('path', { 'class': 'marque', d: chemin(t[0], t[1]) }, parent);
        t.forEach(function (p) { const q = g.place(p[0], p[1]); MEP.svg('circle', { 'class': 'bout', cx: q[0], cy: q[1], r: 4 }, parent); });
      });
      if (/^droites?$/.test(c.genre)) (texte ? texte.split(' ') : []).forEach(function (d) { const e = prolonger(d, options); if (e.length > 1) MEP.svg('path', { 'class': 'marque', d: chemin(e[0], e[1]) }, parent); });
      if (c.genre === 'choix') (texte ? texte.split(' ') : []).forEach(function (id) { const d = c.droites[id]; MEP.svg('path', { 'class': 'marque large', d: chemin(d[0], d[1]) }, parent); });
    };
    const apercu = MEP.svg('g', { 'class': 'apercu' });
    const montrer = function () {
      noms.forEach(function (nom) {
        MEP.vider(groupes[nom]);
        const t = ecrire(nom);
        dessiner(groupes[nom], nom, t);
        groupes[nom].setAttribute('data-valeur', t);
        if (onglets[nom]) onglets[nom].setAttribute('aria-pressed', String(nom === actif && !gomme));
      });
      MEP.vider(apercu);
      const lieu = curseur && g.place(curseur[0], curseur[1]);
      if (attente) { const p = g.place(attente[0], attente[1]); MEP.svg('circle', { 'class': 'attente', cx: p[0], cy: p[1], r: 9 }, apercu); }
      if (lieu) MEP.svg('path', { 'class': 'curseur-svg', d: 'M' + (lieu[0] - 16) + ' ' + lieu[1] + 'h32M' + lieu[0] + ' ' + (lieu[1] - 16) + 'v32' }, apercu);
      if (boutonGomme) boutonGomme.setAttribute('aria-pressed', String(gomme));
      const texte = gomme ? 'Touche ce que tu veux effacer.' : attente ? 'Touche maintenant le deuxième nœud.' : AIDES[genre()];
      if (aide.textContent !== texte) aide.textContent = texte;
    };
    const modifier = function (nom, liste) {
      passe.push([nom, etat[nom]]);
      etat[nom] = liste;
      s.noeud.classList.remove('faute');
      groupes[nom].classList.remove('faute');
      montrer();
      changer();
    };
    const noeud = function (p) { // nœud le plus proche ; null si l'on est nettement en dehors
      const q = g.inverse(p), n = g.noeuds, b = g.borner(Math.round(q[0] / n) * n, Math.round(q[1] / n) * n);
      return Math.abs(b[0] - q[0]) > .9 || Math.abs(b[1] - q[1]) > .9 ? null : b;
    };
    const laCase = function (p) {
      const q = g.inverse(p).map(Math.floor);
      return q[0] >= 0 && q[1] >= 0 && q[0] < options.colonnes && q[1] < options.lignes ? q : null;
    };
    const diagonale = function (c) { const d = champs[actif].diagonales; return typeof d === 'string' ? d : (d || {})[c[0] + ';' + c[1]]; };
    const moitie = function (p) { // la case touchée, ou la moitié touchée si une diagonale la partage
      const c = laCase(p), d = c && diagonale(c);
      if (!d) return c;
      const a = g.place(c[0], c[1]), b = g.place(c[0] + 1, c[1] + 1), x = (p[0] - Math.min(a[0], b[0])) / g.px, y = (p[1] - Math.min(a[1], b[1])) / g.py;
      return c.concat(d === '/' ? x + y < 1 ? 'hg' : 'bd' : x > y ? 'hd' : 'bg');
    };
    const colorier = /^(cases|demis)$/;
    const pareil = function (a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; };
    const basculer = function (liste, v) {
      const reste = liste.filter(function (p) { return !pareil(p, v); });
      return reste.length < liste.length ? reste : liste.concat([v]);
    };
    const distance = function (p, a, b) { // distance d'un point à un segment, en unités du dessin
      const A = g.place(a[0], a[1]), B = g.place(b[0], b[1]), dx = B[0] - A[0], dy = B[1] - A[1];
      const t = Math.max(0, Math.min(1, ((p[0] - A[0]) * dx + (p[1] - A[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(p[0] - A[0] - t * dx, p[1] - A[1] - t * dy);
    };
    const proche = function (p, liste, extremites) { // élément le plus proche du doigt, à 26 unités au plus
      let mieux = 26, trouve = -1;
      liste.forEach(function (e, i) { const x = extremites(e); if (x.length < 2) return; const d = distance(p, x[0], x[1]); if (d < mieux) { mieux = d; trouve = i; } });
      return trouve;
    };
    const placerPoint = function (n) {
      const c = champs[actif];
      if (c.genre === 'point') {
        modifier(actif, [n]);
        const libre = noms.filter(function (x) { return champs[x].genre === 'point' && !etat[x].length; })[0]; // point suivant à placer
        if (libre) { actif = libre; montrer(); }
      } else {
        const deja = etat[actif].some(function (p) { return pareil(p, n); });
        const base = c.parColonne && !deja ? etat[actif].filter(function (p) { return p[0] !== n[0]; }) : etat[actif];
        modifier(actif, basculer(base, n));
      }
    };
    const relier = function (a, b) {
      attente = null;
      if (!pareil(a, b)) modifier(actif, genre() === 'droite' ? [[a, b]] : etat[actif].concat([[a, b]])); else montrer();
    };
    const effacer = function (p) {
      const nom = noms.filter(function (n) { return /^(segments|droites?)$/.test(champs[n].genre); }).filter(function (n) {
        const lignes = champs[n].genre === 'segments' ? MEP.lireSegments(ecrire(n)) : etat[n];
        const i = proche(p, lignes, champs[n].genre === 'segments' ? function (t) { return t; } : function (d) { return prolonger(MEP.ecrireDroite(d[0], d[1]), options); });
        if (i >= 0) modifier(n, lignes.filter(function (l, j) { return j !== i; }));
        return i >= 0;
      })[0];
      return nom;
    };

    const fond = MEP.svg('rect', { 'class': 'toucher', width: g.large, height: g.haute }, s.svg);
    noms.forEach(function (nom) {
      etat[nom] = [];
      if (champs[nom].genre === 'choix') Object.keys(champs[nom].droites).forEach(function (id) {
        const d = champs[nom].droites[id], p = g.place(d[0][0], d[0][1]);
        MEP.svg('path', { 'class': 'axe', d: chemin(d[0], d[1]) }, s.svg);
        const a = g.place(d[1][0], d[1][1]), l = Math.hypot(a[0] - p[0], a[1] - p[1]);
        MEP.texteSvg(s.svg, p[0] + 26 * (a[0] - p[0]) / l + 14 * (a[1] - p[1]) / l, p[1] + 26 * (a[1] - p[1]) / l - 14 * (a[0] - p[0]) / l, id, 'legende');
      });
      if (champs[nom].genre === 'demis' && champs[nom].diagonales) for (let x = 0; x < options.colonnes; x++) for (let y = 0; y < options.lignes; y++) {
        const d = typeof champs[nom].diagonales === 'string' ? champs[nom].diagonales : champs[nom].diagonales[x + ';' + y];
        if (!d) continue;
        const a = g.place(x, y), b = g.place(x + 1, y + 1), x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]);
        MEP.svg('path', { 'class': 'carreaux fort', d: d === '/' ? 'M' + x0 + ' ' + (y0 + g.py) + 'L' + (x0 + g.px) + ' ' + y0 : 'M' + x0 + ' ' + y0 + 'L' + (x0 + g.px) + ' ' + (y0 + g.py) }, s.svg);
      }
      groupes[nom] = MEP.svg('g', { 'class': 'reponse-svg', 'data-champ': nom }, s.svg);
    });
    s.svg.append(apercu);
    s.svg.append(fond);

    let peinture = null, premier = null, vise = null;
    s.glisser(fond, function (p) {
      const type = genre();
      premier = noeud(p);
      vise = premier;
      if (gomme || type === 'choix') return null;
      if (colorier.test(type)) { // un glissé colorie, ou efface, toutes les cases traversées
        const viser = type === 'demis' ? moitie : laCase, c = viser(p);
        if (!c) { peinture = null; return null; }
        const efface = etat.hasOwnProperty(actif) && etat[actif].some(function (x) { return pareil(x, c); });
        const peindre = peinture = function (q) {
          const v = viser(q);
          if (v && etat[actif].some(function (x) { return pareil(x, v); }) === efface) modifier(actif, basculer(etat[actif], v));
        };
        let avant = null;
        return function (q) { // depuis la case de départ, sans sauter de case quand le doigt va vite
          const a = avant || p, n = Math.max(1, Math.ceil(Math.hypot(q[0] - a[0], q[1] - a[1]) / 8));
          if (!avant) peindre(p);
          for (let i = 1; i <= n; i++) peindre([a[0] + (q[0] - a[0]) * i / n, a[1] + (q[1] - a[1]) * i / n]);
          avant = q;
        };
      }
      if (/^points?$/.test(type)) { // un point nommé déjà placé se reprend au doigt
        const pris = premier && noms.filter(function (n) { return champs[n].genre === 'point' && etat[n].length && pareil(etat[n][0], premier); })[0];
        if (pris) actif = pris;
      }
      return function (q) {
        vise = noeud(q);
        MEP.vider(apercu);
        if (!vise) return;
        const a = attente || premier, v = g.place(vise[0], vise[1]);
        if (/^points?$/.test(type)) MEP.svg('path', { 'class': 'guide', d: 'M' + v[0] + ' 0V' + g.haute + 'M0 ' + v[1] + 'H' + g.large }, apercu);
        else if (a && type === 'segments') MEP.svg('path', { 'class': 'marque', d: chemin(a, vise) }, apercu);
        else if (a && !pareil(a, vise)) { const e = prolonger(MEP.ecrireDroite(a, vise), options); if (e.length > 1) MEP.svg('path', { 'class': 'marque', d: chemin(e[0], e[1]) }, apercu); }
        MEP.svg('circle', { 'class': 'halo', cx: v[0], cy: v[1], r: 13 }, apercu);
      };
    }, function (p, appui, annule) {
      const type = genre();
      if (annule) { attente = null; montrer(); return; }
      if (gomme) { effacer(p); return; }
      if (type === 'choix') {
        const ids = Object.keys(champs[actif].droites), i = proche(p, ids.map(function (id) { return champs[actif].droites[id]; }), function (d) { return d; });
        if (i >= 0) modifier(actif, etat[actif].indexOf(ids[i]) >= 0 ? etat[actif].filter(function (x) { return x !== ids[i]; }) : etat[actif].concat(ids[i]));
        return;
      }
      if (colorier.test(type)) { if (appui && peinture) peinture(p); return; }
      if (/^points?$/.test(type)) { if (vise) placerPoint(vise); else montrer(); return; }
      if (!vise || !premier) { montrer(); return; }
      if (attente) relier(attente, vise);
      else if (appui) { attente = premier; montrer(); }
      else relier(premier, vise);
    });

    // Curseur : pour le clavier, et pour les boutons d'un quadrillage serré.
    const bougerCurseur = function (dx, dy) {
      const n = colorier.test(genre()) ? 1 : g.noeuds, sens = options.repere ? -1 : 1;
      if (!curseur) curseur = g.borner(Math.floor(options.colonnes / 2), Math.floor(options.lignes / 2));
      else curseur = g.borner(curseur[0] + dx * n, curseur[1] + dy * n * sens);
      montrer();
    };
    const agirCurseur = function () {
      const type = genre();
      if (!curseur) { bougerCurseur(0, 0); return; }
      if (type === 'choix') return;
      if (type === 'cases') { if (curseur[0] < options.colonnes && curseur[1] < options.lignes) modifier(actif, basculer(etat[actif], curseur.slice())); }
      else if (type === 'demis') { // rien, une moitié, l'autre, la case entière
        if (curseur[0] >= options.colonnes || curseur[1] >= options.lignes) return;
        const d = diagonale(curseur), m = (d ? [null, d === '/' ? 'hg' : 'hd', d === '/' ? 'bd' : 'bg'] : [null]), ici = function (e) { return e[0] === curseur[0] && e[1] === curseur[1]; };
        const la = etat[actif].filter(ici), autres = etat[actif].filter(function (e) { return !ici(e); }), c = curseur.slice(0, 2);
        const suite = !d ? la.length ? [] : [c] : !la.length ? [c.concat(m[1])] : la.length > 1 ? [] : la[0][2] === m[1] ? [c.concat(m[2])] : [c.concat(m[1]), c.concat(m[2])];
        modifier(actif, autres.concat(suite));
      }
      else if (/^points?$/.test(type)) placerPoint(curseur.slice());
      else if (attente) relier(attente, curseur.slice());
      else { attente = curseur.slice(); montrer(); }
    };

    s.noeud.insertBefore(aide, s.bas);
    if (noms.length > 1) noms.forEach(function (nom) {
      onglets[nom] = s.bouton(champs[nom].bouton || champs[nom].etiquette || nom, 'Choisir ' + (champs[nom].bouton || champs[nom].etiquette || nom), function () { actif = nom; gomme = false; attente = null; montrer(); });
    });
    const lignes = noms.some(function (n) { return /^(segments|droites?)$/.test(champs[n].genre); });
    const boutonGomme = lignes ? s.bouton('Gomme', '', function () { gomme = !gomme; attente = null; montrer(); }) : null;
    if (options.precis) {
      [['◄', -1, 0, 'gauche'], ['►', 1, 0, 'droite'], ['▲', 0, -1, 'haut'], ['▼', 0, 1, 'bas']].forEach(function (b) { s.bouton(b[0], 'Curseur : ' + b[3], function () { bougerCurseur(b[1], b[2]); }); });
      s.bouton('Placer', 'Placer au curseur', agirCurseur);
    }
    s.bouton('Annuler', 'Annuler la dernière action', function () {
      if (attente) { attente = null; montrer(); return; }
      const p = passe.pop();
      if (p) { etat[p[0]] = p[1]; actif = p[0]; montrer(); changer(); }
    });
    s.bouton('Tout effacer', '', function () { noms.forEach(function (n) { if (etat[n].length) modifier(n, []); }); actif = noms[0]; attente = null; gomme = false; montrer(); });
    s.noeud.position = function (x, y) { const p = g.place(x, y); return s.ecran(p[0], p[1]); };
    montrer();
    return {
      elements: { quadrillage: s.noeud }, ou: 'consigne',
      lire: function () { const r = {}; noms.forEach(function (n) { r[n] = ecrire(n); }); return r; },
      clavier: function (e) {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (s.bloquee || !d && e.key !== ' ' || e.target.tagName === 'BUTTON') return false;
        if (d) bougerCurseur(d[0], d[1]); else agirCurseur();
        return true;
      },
      marquer: function (fautes) { fautes.forEach(function (n) { if (groupes[n]) groupes[n].classList.add('faute'); }); },
      corriger: function (bonnes) { // le dessin de l'élève reste visible, en pointillés
        attente = curseur = null;
        montrer();
        noms.forEach(function (n) {
          const avant = ecrire(n), bonne = bonnes[n], groupe = groupes[n];
          groupe.classList.remove('faute');
          if (avant === bonne) { groupe.classList.add('bon'); return; }
          const vieux = MEP.svg('g', { 'class': 'reponse-svg refuse' });
          s.svg.insertBefore(vieux, groupe);
          dessiner(vieux, n, avant);
          MEP.vider(groupe);
          groupe.classList.add('corrige');
          dessiner(groupe, n, bonne);
          groupe.setAttribute('data-valeur', bonne);
        });
        MEP.placerNoms(s.svg, { exclure: '.carreaux,.apercu', dessus: MEP.svg('g', { 'class': 'noms' }, s.svg) });
        aide.textContent = 'En trait plein : la correction. En pointillés : ce que tu avais fait de différent.';
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies.quadrillage.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
