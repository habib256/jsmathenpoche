/*
 * exercices/communs/6G2codages.js — lire et écrire les codages de droites parallèles et perpendiculaires
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g2 = MEP.g2;

  // Tirage commun aux exercices 5 à 10. s : { semis: [groupes, classes, long, points, haut], ou figures: [noms], plus, par, perp (nombres de paires) }
  // Renvoie { figure, noms ou lettres, haut, par: [[i, j], …], perp: [[i, j], …] }.
  g2.tirerCodage = function (alea, s) {
    const q = { haut: s.haut || 430 };
    if (s.semis) {
      const angles = g2.directions(alea, s.classes, 90).map(function (a) { return a + 90 * alea.entier(0, 1); });
      q.figure = g2.semis(alea, s.semis, angles, s.long, s.points || 0, q.haut);
    } else q.figure = g2.placer(Object.assign(g2.pose(alea, alea.un(s.figures)), { haut: q.haut }), s.plus);
    if (s.semis && !s.points) q.noms = alea.melange(q.figure.droites.map(function (d, i) { return 'd' + (i + 1); }));
    else q.lettres = g2.lettrer(alea, q.figure);
    q.par = g2.pairesParalleles(alea, q.figure.droites, s.par || 0);
    q.perp = g2.pairesPerpendiculaires(alea, q.figure.droites, s.perp || 0);
    return q;
  };
  const nomSimple = g2.nomSimple = function (q, i) { // toujours le même nom, pour la correction
    if (q.noms) return '(' + q.noms[i] + ')';
    const p = q.figure.droites[i].points;
    return '(' + q.lettres[p[0]] + q.lettres[p[p.length - 1]] + ')';
  };
  g2.touchesNoms = function (q, plus) {
    const l = q.noms ? q.noms.slice().sort() : Object.keys(q.lettres).map(function (k) { return q.lettres[k]; }).sort();
    return ['(', ')'].concat(plus || [], l);
  };
  g2.dessinerCodage = function (zone, q, paires) { // paires : { par, perp } à coder
    // Des parallèles qui ont une droite commune ont le même codage.
    const f = [];
    paires.par.forEach(function (p) {
      const t = f.filter(function (x) { return x.some(function (i) { return g2.paralleles(q.figure.droites[i], q.figure.droites[p[0]]); }); })[0];
      if (!t) f.push(p.slice());
      else p.forEach(function (i) { if (t.indexOf(i) < 0) t.push(i); });
    });
    return g2.dessiner(zone, q.figure.droites, { points: q.figure.points, lettres: q.lettres, noms: q.noms, H: q.haut, familles: f, droits: paires.perp, etiquette: q.figure.droites.length + ' droites, avec leurs codages' });
  };
  // Compare une liste de paires écrites [[texte, texte], …] à celles attendues.
  // Renvoie { illisible, bonnes, fausses }, chaque paire comptée une seule fois.
  g2.compterPaires = function (q, ecrites, attendues) {
    const noms = g2.nomsDe(q), voulu = attendues.map(function (p) { return g2.cle(p[0], p[1]); }), vues = [], r = { illisible: false, bonnes: 0, fausses: 0 };
    ecrites.forEach(function (e) {
      const i = g2.lireDroite(e[0], noms), j = g2.lireDroite(e[1], noms);
      if (i === null || j === null) { r.illisible = true; return; }
      const c = g2.cle(i, j);
      if (i >= 0 && j >= 0 && vues.indexOf(c) >= 0) return;
      vues.push(c);
      if (i !== j && voulu.indexOf(c) >= 0) r.bonnes++; else r.fausses++;
    });
    return r;
  };
  // « (AB)//(CD);(EF)//(GH) » -> [['(AB)', '(CD)'], …], ou null si l'écriture ne convient pas.
  g2.lireListe = function (texte) {
    const l = texte.replace(/\s/g, '').split(';').filter(Boolean), r = l.map(function (t) { return t.split('//'); });
    return r.length && r.every(function (p) { return p.length === 2 && /^\([A-Z][A-Z]\)$/.test(p[0]) && /^\([A-Z][A-Z]\)$/.test(p[1]); }) ? r : null;
  };
  g2.schemaCodage = function (zone, lesquels) {
    const P = { 1: [60, 40], 2: [200, 40], 3: [230, 130], 4: [60, 130] }, tr = function (a, b) { return { a: g2.sur({ a: P[a], b: P[b] }, -0.25), b: g2.sur({ a: P[a], b: P[b] }, 1.25), points: [a, b] }; };
    const svg = MEP.svg('svg', { viewBox: '0 0 300 175', 'class': 'schema', role: 'img', 'aria-label': 'Quadrilatère EFGH : (EF) et (HG) sont parallèles, (EF) et (EH) sont perpendiculaires' }, zone);
    g2.dessiner(null, [tr(1, 2), tr(4, 3), tr(1, 4), tr(2, 3)], { svg: svg, L: 300, H: 175, points: P, lettres: { 1: 'E', 2: 'F', 3: 'G', 4: 'H' }, familles: lesquels.par ? [[0, 1]] : [], droits: lesquels.perp ? [[0, 2]] : [] });
  };

  /* ---------- Exercices 8, 9 et 10 : coder la figure à partir du texte ---------- */

  g2.exerciceCoder = function (outils, questions, exo) {
    const sont = { par: ' sont parallèles', perp: ' sont perpendiculaires' }, est = { par: ' est parallèle à la droite ', perp: ' est perpendiculaire à la droite ' };
    const cles = function (paires) { return g2.trier(paires.map(function (p) { return g2.cle(p[0], p[1]); })); };
    const nombre = function (t) { return t ? t.split(' ').length : 0; };
    return Object.assign({
      essais: 2,
      remarques: { vide: 'Code la figure avant de valider !', incomplet: 'Ta réponse est incomplète ! Il manque un codage.' },
      messages: { faux: 'Faux ! Tu n’as pas sélectionné les bonnes droites !' },
      tirer: function (numero, alea) {
        const q = g2.tirerCodage(alea, questions[numero - 1]);
        // La demande : paires et noms, dans un ordre quelconque.
        q.demandes = [];
        ['perp', 'par'].forEach(function (n) {
          q[n].forEach(function (p) { const deux = alea.melange(p); q.demandes.push([n, g2.nomDe(alea, q, deux[0]), g2.nomDe(alea, q, deux[1])]); });
        });
        return q;
      },
      solution: function (q) { return outils.reduce(function (r, n) { r[n] = cles(q[n]); return r; }, {}); },
      verifier: function (q, r) {
        const s = exo.solution(q);
        if (outils.every(function (n) { return !r[n]; })) return 'vide';
        if (outils.every(function (n) { return r[n] === s[n]; })) return 'juste';
        return outils.some(function (n) { return nombre(r[n]) < nombre(s[n]); }) ? 'incomplet' : 'faux';
      },
      exemples: function (q) {
        const s = exo.solution(q), l = [], n = outils.filter(function (o) { return s[o]; })[0], voulu = s[n].split(' '), d = q.figure.droites;
        // Une autre paire, que l'on peut vraiment coder sur la figure.
        let autre = null;
        d.forEach(function (a, i) { d.forEach(function (b, j) {
          const p = j > i && g2.croisement(a, b);
          if (!autre && j > i && (n === 'par' || p && g2.loin(p, a) < 1 && g2.loin(p, b) < 1) && voulu.indexOf(i + '-' + j) < 0) autre = i + '-' + j;
        }); });
        l.push([Object.assign({}, s, { [n]: voulu.slice(1).concat(autre).sort().join(' ') }), 'faux']);
        if (voulu.length > 1) l.push([Object.assign({}, s, { [n]: voulu[0] }), 'incomplet']);
        return l;
      },
      consigne: function (q) {
        const h = MEP.html, phrases = q.demandes.map(function (d, i) { return g2.riche(i % 2 ? 'La droite ' + d[1] + est[d[0]] + d[2] + '.' : 'Les droites ' + d[1] + ' et ' + d[2] + sont[d[0]] + '.'); });
        return [phrases.length > 1 ? h('ul', { style: 'margin:4px 0;padding-left:22px' }, phrases.map(function (p) { return h('li', {}, p); })) : h('p', {}, phrases[0]),
          h('p', {}, phrases.length > 1 ? 'Code la figure avec ces données : touche les deux droites de chaque paire.' : 'Touche ces deux droites pour faire apparaître leur codage.')];
      },
      explication: function (q) {
        return outils.filter(function (n) { return q[n].length; }).map(function (n) { return n === 'par' ? 'Les parallèles d’une même paire ont la même couleur et le même numéro.' : 'Le petit carré marque l’angle droit entre deux perpendiculaires.'; }).join(' ');
      },
      saisie: [],
      figure: function (q, zone) {
        return g2.coder(zone, { droites: q.figure.droites, points: q.figure.points, lettres: q.lettres, noms: q.noms, H: q.haut, outils: outils, solution: exo.solution(q), etiquette: 'Figure à coder : ' + q.figure.droites.length + ' droites' });
      },
      regles: function (zone) {
        zone.append(MEP.html('p', {}, (outils.length > 1 ? 'Choisis un codage, puis touche' : 'Touche') + ' les deux droites, l’une après l’autre : le codage apparaît.'),
          MEP.html('p', {}, 'Pour enlever un codage, touche encore les deux mêmes droites. « Tout effacer » enlève tous les codages.'));
      },
      aide: function (zone) {
        const h = MEP.html, par = outils.indexOf('par') >= 0, perp = outils.indexOf('perp') >= 0;
        g2.schemaCodage(zone, { par: par, perp: perp });
        zone.append(h('p', {}, 'La droite (EF) est la droite qui passe par les points E et F. Repère les deux points, puis suis la droite du doigt.'));
        if (par) zone.append(h('p', {}, 'Ici, (EF) et (HG) sont parallèles : elles ont la même couleur et le même numéro.'));
        if (perp) zone.append(h('p', {}, 'Ici, (EF) et (EH) sont perpendiculaires : un petit carré marque l’angle droit, là où elles se coupent.'));
        exo.regles(zone);
      }
    }, exo);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
