/*
 * exercices/communs/5G5coder.js — coder deux données puis une conclusion : parallèles, sécante, angles de même mesure
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// f : { points: { A: [x, y] }, droites: [[bout, bout, nom, points…]], angles: ['ABC', …] (sommet au milieu), mesures: { ABC: '35°' } }
// Un point en minuscule est le bout d'une droite : pas de croix. Codes : par:0-1, sec:2, ang:0-3 (rangs dans les listes).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const C = MEP.coder5 = {};
  const NOIR = '#1c2733', NOMS = ['Donnée 1', 'Donnée 2', 'Conclusion'];
  const dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const loin = C.loin = function (p, a, b) {
    const u = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])));
    return dist(p, [a[0] + t * u[0], a[1] + t * u[1]]);
  };
  // « x’Az’ » -> [x’, A, z’]
  C.lettres = function (nom) { return nom.match(/[A-Za-z]’?/g); };
  const cote = function (f, k) { // sommet et directions de l'angle k
    const l = C.lettres(f.angles[k]), S = f.points[l[1]], d = MEP.angles5.cap(S, f.points[l[0]]), e = MEP.angles5.cap(S, f.points[l[2]]), a = ((e - d + 540) % 360 + 360) % 360 - 180;
    return { S: S, d: d, e: e, milieu: d + a / 2, mesure: Math.abs(a) };
  };
  C.mesure = function (f, k) { return cote(f, k).mesure; };
  C.rayon = 46;
  C.centre = function (f, k) { const c = cote(f, k); return MEP.angles5.polaire(c.S, c.mesure < 60 ? 38 : 30, c.milieu); };
  C.bouts = function (f, i) { // la droite dépasse un peu ses deux bouts
    const d = f.droites[i], a = f.points[d[0]], b = f.points[d[1]], l = dist(a, b), k = 22 / l;
    return [[a[0] - k * (b[0] - a[0]), a[1] - k * (b[1] - a[1])], [b[0] + k * (b[0] - a[0]), b[1] + k * (b[1] - a[1])]];
  };
  C.libre = function (f, i) { // l'endroit de la droite le plus loin des autres
    const b = f.droites.map(function (d, k) { return C.bouts(f, k); }), m = b[i], noms = C.noms(f);
    let mieux = null, n = -1;
    for (let t = .06; t < .95; t += .02) {
      const p = [m[0][0] + t * (m[1][0] - m[0][0]), m[0][1] + t * (m[1][1] - m[0][1])], e = Math.min.apply(null, b.map(function (x, k) { return k === i ? 60 : loin(p, x[0], x[1]); }).concat(f.angles.map(function (a, k) { return dist(p, C.centre(f, k)); }), noms.map(function (x) { return 1.6 * dist(p, x.p) - 10; })));
      if (e > n) { n = e; mieux = p; }
    }
    return { p: mieux, ecart: n };
  };
  C.cle = function (genre, l) { return genre + ':' + l.slice().sort(function (a, b) { return a - b; }).join('-'); };
  C.lire = function (code) { const m = code.split(':'); return { genre: m[0], rangs: m[1].split('-').map(Number) }; };
  C.nomDroite = function (f, i) { return '(' + f.droites[i][2] + ')'; };
  C.phrase = function (f, code) {
    const c = C.lire(code), n = c.rangs.map(function (i) { return c.genre === 'ang' ? f.angles[i] : C.nomDroite(f, i); });
    return c.genre === 'par' ? 'les droites ' + n.join(' et ') + ' sont parallèles' : c.genre === 'sec' ? n[0] + ' est une sécante' : 'les angles ' + n.join(' et ') + ' ont la même mesure';
  };
  C.court = function (f, code) {
    const c = C.lire(code), n = c.rangs.map(function (i) { return c.genre === 'ang' ? f.angles[i] : C.nomDroite(f, i); });
    return c.genre === 'par' ? n.join(' // ') : c.genre === 'sec' ? n[0] + ' sécante' : n.join(' = ');
  };

  /* ---------- Réponses : { donnees: 'par:0-1 sec:2', conclusion: 'ang:0-1' } ; raisons : [[donnée, donnée, conclusion], …] ---------- */

  C.solution = function (raison) { return { donnees: raison.slice(0, 2).sort().join(' '), conclusion: raison[2] }; };
  C.verifier = function (raisons, r) {
    const d = r.donnees ? r.donnees.split(' ') : [];
    if (!d.length && !r.conclusion) return 'vide';
    if (d.length < 2 || !r.conclusion) return 'incomplet';
    const bonnes = raisons.filter(function (x) { return C.solution(x).donnees === r.donnees; });
    if (bonnes.length) return bonnes.some(function (x) { return x[2] === r.conclusion; }) ? 'juste' : 'conclusion';
    return d.some(function (x) { return raisons.some(function (y) { return y[2] === x; }); }) ? 'echange' : 'faux';
  };

  /* ---------- Dessin ---------- */

  C.dessiner = function (g, f, codes, choisi) {
    const A = MEP.angles5, faits = codes.filter(Boolean).map(C.lire), a = {}, d = {};
    faits.forEach(function (c) { c.rangs.forEach(function (i) { (c.genre === 'ang' ? a : d)[i] = c.genre; }); });
    f.angles.forEach(function (n, k) {
      const c = cote(f, k), prise = choisi && choisi[0] === 'ang' && choisi[1] === k;
      A.angle(g, c.S, c.d, c.e, { r: C.rayon, couleur: prise ? '#f3b84b' : a[k] ? '#5fbf6b' : '#f4f1e6' });
      if (a[k]) [30, 36].forEach(function (r) { // deux petits arcs : le codage ne tient pas à la couleur
        const p = A.polaire(c.S, r, c.d), q = A.polaire(c.S, r, c.e), sens = ((c.e - c.d + 540) % 360 + 360) % 360 > 180 ? 1 : 0;
        MEP.svg('path', { d: 'M' + p.join(' ') + 'A' + r + ' ' + r + ' 0 0 ' + sens + ' ' + q.join(' '), style: 'fill:none;stroke:' + NOIR + ';stroke-width:2' }, g);
      });
    });
    f.droites.forEach(function (x, i) {
      const b = C.bouts(f, i), prise = choisi && choisi[0] !== 'ang' && choisi[1] === i;
      if (prise) MEP.trait(b[0], b[1], g).setAttribute('style', 'stroke:#f3b84b;stroke-width:13');
      MEP.trait(b[0], b[1], g).setAttribute('style', d[i] === 'par' ? 'stroke:#0b4f9e;stroke-width:4' : d[i] === 'sec' ? 'stroke:#a81414;stroke-width:4;stroke-dasharray:14 5' : 'stroke:#5d6b78;stroke-width:1.8');
      if (d[i]) { const p = C.libre(f, i).p; MEP.svg('circle', { cx: p[0], cy: p[1], r: 13, style: 'fill:#fff;stroke-width:3;stroke:' + (d[i] === 'par' ? '#0b4f9e' : '#a81414') }, g); A.texte(g, p, d[i] === 'par' ? '//' : 'S', 16); }
    });
    C.noms(f).forEach(function (n) { if (/^[A-Z]/.test(n.nom)) MEP.croix(f.points[n.nom][0], f.points[n.nom][1], g); A.texte(g, n.p, n.nom, /^[A-Z]/.test(n.nom) ? 20 : 22); });
    Object.keys(f.mesures || {}).forEach(function (n) { const c = cote(f, f.angles.indexOf(n)); A.texte(g, A.polaire(c.S, 70, c.milieu), f.mesures[n], 17); });
  };
  C.noms = function (f) { // place de chaque nom, loin des droites, des mesures et des autres noms
    const b = f.droites.map(function (d, i) { return C.bouts(f, i); }), pris = Object.keys(f.mesures || {}).map(function (n) { const c = cote(f, f.angles.indexOf(n)); return MEP.angles5.polaire(c.S, 70, c.milieu); });
    return Object.keys(f.points).map(function (n) {
      const p = f.points[n];
      let mieux = -99, choix = p;
      [20, 25].forEach(function (r) { for (let a = 0; a < 360; a += 15) {
        const c = MEP.angles5.polaire(p, r, a), note = Math.min.apply(null, b.map(function (x) { return loin(c, x[0], x[1]); }).concat([17], pris.map(function (q) { return dist(c, q) - 12; }))) - (c[0] < 14 || c[0] > 706 || c[1] < 14 || c[1] > 406 ? 40 : 0);
        if (note > mieux + .01) { mieux = note; choix = c; }
      } });
      pris.push(choix);
      return { nom: n, p: choix, note: mieux };
    });
  };

  /* ---------- Manipulation ---------- */

  C.creer = function (zone, f, raison) {
    const h = MEP.html, places = ['', '', ''];
    let outil = 'par', premier = -1, bloque = false;
    const touche = function (contenu, clic, attributs) { return h('button', Object.assign({ type: 'button', 'class': 'touche', style: 'display:flex;align-items:center;justify-content:center;min-height:46px;padding:4px 6px;font-size:16px;line-height:1.25', clic: clic }, attributs), contenu); };
    const outils = [['par', '// droites parallèles'], ['sec', 'S  sécante'], ['ang', 'angles de même mesure']].map(function (o) { return touche(o[1], function () { if (!bloque) { outil = o[0]; premier = -1; afficher(''); } }, { 'data-outil': o[0], 'aria-pressed': 'false' }); });
    const cases = places.map(function (x, i) { return touche('', function () { if (!bloque && places[i]) { places[i] = ''; premier = -1; afficher(''); } }, { 'data-place': i }); });
    const grille = function (l) { return h('div', { role: 'group', style: 'display:grid;grid-template-columns:repeat(3,1fr);grid-gap:6px;padding:4px' }, l); };
    const etat = h('p', { 'class': 'mode', role: 'status', style: 'margin:4px 8px;min-height:1.35em' }, '');
    zone.append(grille(outils), etat);
    const svg = MEP.angles5.feuille(zone, 720, 420, 'Figure à coder : ' + f.droites.length + ' droites et ' + f.angles.length + ' angles'), dessin = MEP.svg('g', {}, svg), calque = MEP.svg('g', {}, svg);
    svg.setAttribute('role', 'group');
    svg.style.cursor = 'pointer';
    zone.append(grille(cases));
    const reponse = function () { return { donnees: places.slice(0, 2).filter(Boolean).sort().join(' '), conclusion: places[2] }; };
    const poser = function (code) {
      const n = places.indexOf('');
      if (places.indexOf(code) >= 0) return 'Ce codage est déjà fait.';
      if (n < 0) return 'Pour changer un codage, touche-le d’abord sous la figure : il s’efface.';
      places[n] = code;
      return '';
    };
    const choisir = function (genre, i) { // genre : 'droite' ou 'ang'
      if (bloque) return;
      if ((genre === 'ang') !== (outil === 'ang')) return afficher(genre === 'ang' ? 'Pour coder des angles, choisis « angles de même mesure ».' : 'Pour coder une droite, choisis « droites parallèles » ou « sécante ».');
      let texte = '';
      if (outil === 'sec') texte = poser(C.cle('sec', [i]));
      else if (premier < 0) premier = i;
      else { if (premier !== i) texte = poser(C.cle(outil, [premier, i])); premier = -1; }
      afficher(texte);
    };
    const element = function (genre, i, nom, forme, ici) {
      const g = MEP.svg('g', { role: 'button', tabindex: 0, 'data-element': genre + i, 'data-ici': ici.join(','), 'aria-label': nom }, calque);
      forme(g);
      g.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); choisir(genre, i); } });
    };
    f.droites.forEach(function (d, i) { const b = C.bouts(f, i); element('droite', i, 'Droite ' + C.nomDroite(f, i), function (g) { MEP.svg('line', { x1: b[0][0], y1: b[0][1], x2: b[1][0], y2: b[1][1], stroke: 'transparent', 'stroke-width': 40, 'pointer-events': 'stroke' }, g); }, C.libre(f, i).p); });
    f.angles.forEach(function (n, k) { const p = C.centre(f, k); element('ang', k, 'Angle ' + n, function (g) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 25, fill: 'transparent' }, g); }, p); });
    svg.addEventListener('click', function (e) { // le doigt choisit ce qui est le plus proche, selon l'outil
      const m = svg.getScreenCTM(), p = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
      let i = -1, d = outil === 'ang' ? 34 : 26;
      (outil === 'ang' ? f.angles : f.droites).forEach(function (x, k) { const b = C.bouts(f, outil === 'ang' ? 0 : k), n = outil === 'ang' ? dist(p, C.centre(f, k)) : loin(p, b[0], b[1]); if (n < d) { d = n; i = k; } });
      if (i >= 0) choisir(outil === 'ang' ? 'ang' : 'droite', i);
    });
    const afficher = function (texte) {
      outils.forEach(function (b) { b.setAttribute('aria-pressed', String(!bloque && b.getAttribute('data-outil') === outil)); });
      MEP.vider(dessin);
      C.dessiner(dessin, f, places, premier < 0 ? null : [outil, premier]);
      cases.forEach(function (b, i) {
        MEP.vider(b);
        b.append(h('span', {}, [h('strong', {}, NOMS[i]), h('br', {})].concat(MEP.angles5.chapeaux(places[i] ? C.court(f, places[i]) : '…', f.angles))));
        b.setAttribute('aria-label', NOMS[i] + ' : ' + (places[i] ? C.phrase(f, places[i]) + '. Toucher pour effacer.' : 'à coder'));
      });
      const n = places.indexOf(''), quoi = { par: 'touche les deux droites', sec: 'touche la sécante', ang: 'touche les deux angles' }[outil];
      etat.textContent = texte || (bloque ? '' : premier >= 0 ? (outil === 'ang' ? 'Angle ' + f.angles[premier] + ' choisi. Touche le second.' : 'Droite ' + C.nomDroite(f, premier) + ' choisie. Touche la seconde.') : n < 0 ? 'Tu peux valider.' : NOMS[n] + ' : choisis un codage, puis ' + quoi + '.');
      svg.setAttribute('data-codes', JSON.stringify(reponse()));
    };
    afficher('');
    return {
      lire: reponse,
      corriger: function () { raison.forEach(function (c, i) { places[i] = c; }); premier = -1; afficher(''); },
      bloquer: function () { bloque = true; premier = -1; afficher(''); }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
