/*
 * 2G3s4sommes.js — sommes de vecteurs : points et flèches à placer, sur quadrillage ou au compas (2G3, séries 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Les points sont donnés en carreaux [x, y], y vers le bas (un carreau : 27 pixels dans l'original, 30 unités ici).
//   Feuille d'instruments : S.placer (un point à placer), S.tracer (une flèche à tracer) ; papier pointé si q.grille.
//   Quadrillage : S.surQuadrillage (point défini par une somme). S.jusque, S.loin, S.cote, S.chemin : tirages, noms, textes.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const S = MEP.sommes2G3 = MEP.sommes2G3 || {};
  S.COMMUNS = ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'];
  S.BASE = ['quadrillage', 'champs', 'choix', 'formules', 'formules-reponses', 'deroulement'].concat(S.COMMUNS);
  S.MODULES = ['figures', 'rapporteur', 'instruments'].concat(S.BASE);
  const PAS = 30, RAYON = 10.5; // écartement du compas : 10,5 cm au plus
  const COULEURS = S.COULEURS = ['#8a3700', '#5b2a86', '#1c2733'], NOMS = ['u', 'v', 'w'];
  const net = function (v) { return Math.round(v * 10) / 10 || 0; };
  const plus = S.plus = function (p, d, k) { k = k === undefined ? 1 : k; return [net(p[0] + k * d[0]), net(p[1] + k * d[1])]; };
  const vers = S.vers = function (a, b) { return [net(b[0] - a[0]), net(b[1] - a[1])]; };
  const dist = S.distance = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const meme = S.meme = function (a, b) { return dist(a, b) < 0.01; };
  const xy = S.xy = function (p) { return [15 + PAS * p[0], 30 + PAS * p[1]]; };

  /* ---------- Tirages ---------- */

  S.jusque = function (f) { for (let i = 0; i < 400000; i++) { const r = f(); if (r) return r; } throw new Error('tirage impossible'); };
  // Assez loin pour que les noms se lisent : la règle de l'original (4 carreaux en largeur, ou 2 en hauteur).
  S.loin = function (a, b, haut) { return Math.abs(a[0] - b[0]) >= 4 || Math.abs(a[1] - b[1]) >= (haut || 2); };
  S.dans = function (p, x0, x1, y0, y1) { return p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1; };
  // Distance d'un point à une droite : nulle si les trois points sont alignés.
  S.ecart = function (p, a, b) { return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / dist(a, b); };
  S.nuage = function (alea, n, x0, x1, y0, y1) { // n points assez loin les uns des autres
    const l = [];
    for (let essais = 0; l.length < n; essais++) {
      if (essais > 60) { l.length = 0; essais = 0; }
      const p = [alea.entier(x0, x1), alea.entier(y0, y1)];
      if (l.every(function (a) { return S.loin(a, p); })) l.push(p);
    }
    return l;
  };
  // Reporter le vecteur PQ à partir de D au compas : possible si le parallélogramme n'est ni plat ni trop grand.
  S.reportable = function (P, Q, D) { return meme(P, D) || S.ecart(D, P, Q) >= 1 && S.ecart(Q, P, D) >= 1 && dist(P, Q) <= RAYON && dist(P, D) <= RAYON; };
  const ORDRES = [null, [[0]], [[0, 1], [1, 0]], [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]];
  S.ordre = function (q) { // ordre dans lequel les vecteurs se reportent bien ; null si aucun
    return ORDRES[q.v.length].filter(function (o) {
      let ici = q.o;
      return o.every(function (i) { const w = q.v[i], bon = S.reportable(w.de, w.vers, ici); ici = plus(ici, vers(w.de, w.vers)); return bon; });
    })[0] || null;
  };
  // Rien ne se recouvre : chaque flèche passe loin des bouts des autres et de l'origine donnée.
  S.separes = function (q) {
    const bouts = q.v.reduce(function (l, w) { return l.concat([w.de, w.vers]); }, q.o ? [q.o] : []);
    return q.v.every(function (w) { return bouts.every(function (a) { return meme(a, w.de) || meme(a, w.vers) || auSegment(a, w.de, w.vers) >= 0.8; }); });
  };
  // Deux vecteurs et une origine, comme dans l'original (2G3s4ex2, 2G3s4ex4). o.genre : 'libre', 'colineaires' (o.k), 'origine' (celle de u), 'bout' (de u ou de v)
  S.tirerDeux = function (alea, o) {
    const dedans = function (p) { return S.dans(p, 1, 22, 2, 6); };
    return S.jusque(function () {
      const p = S.nuage(alea, 5, 2, 21, 1, 6), u = vers(p[0], p[1]);
      if (o.genre === 'colineaires') { p[3] = plus(p[2], u, o.k); if (!dedans(p[3]) || !S.loin(p[2], p[3]) && dist(p[2], p[3]) < 2) return null; }
      if (o.genre === 'origine') p[4] = p[0];
      if (o.genre === 'bout') p[4] = p[alea.un([1, 3])];
      const q = { o: p[4], v: [{ nom: 'u', de: p[0], vers: p[1] }, { nom: 'v', de: p[2], vers: p[3] }] }, s = S.somme(q), v = vers(p[2], p[3]);
      if (o.genre !== 'colineaires' && (Math.abs(s[0]) < 4 && Math.abs(s[1]) < 2 || S.ecart(p[1], p[0], plus(p[0], v)) < 0.5)) return null;
      if (dist(s, [0, 0]) < 1 || ![u, v, s].every(function (d) { return dedans(plus(q.o, d)); })) return null;
      if (!S.separes(q)) return null;
      return (!o.compas || S.ordre(q)) && q;
    });
  };
  S.decaler = function (q, d) { q.o = q.o && plus(q.o, d); q.v.forEach(function (w) { w.de = plus(w.de, d); w.vers = plus(w.vers, d); }); return q; };
  // Trois vecteurs (2G3s5ex2, 2G3s5ex3). o.meme : ils ont la même origine.
  S.tirerTrois = function (alea, o) {
    return S.decaler(S.jusque(function () {
      const p = S.nuage(alea, 7, 2, 21, 1, 6);
      if (o.meme) p[2] = p[4] = p[0];
      const q = { o: p[6], v: [0, 2, 4].map(function (i, k) { return { nom: NOMS[k], de: p[i], vers: p[i + 1] }; }) }, tous = p.slice();
      let ici = q.o;
      const bon = q.v.every(function (w) { ici = plus(ici, vers(w.de, w.vers)); const b = S.dans(ici, 1, 22, 1, 8) && tous.every(function (a) { return S.loin(a, ici); }); tous.push(ici); return b; });
      if (!bon) return null;
      if (!S.separes(q)) return null;
      return (!o.compas || S.ordre(q)) && q;
    }), [0, 2]);
  };
  S.somme = function (q) { return q.v.reduce(function (s, w) { return plus(s, vers(w.de, w.vers)); }, [0, 0]); };
  S.fin = function (q) { return plus(q.o, S.somme(q)); };

  /* ---------- Textes ---------- */

  S.chemin = function (d) { // « 3 carreaux vers la droite et 2 carreaux vers le haut »
    const n = function (v, t) { return String(Math.abs(v)).replace('.', ',') + ' carreau' + (Math.abs(v) >= 2 ? 'x' : '') + ' vers ' + t; }, l = [];
    if (d[0]) l.push(n(d[0], d[0] > 0 ? 'la droite' : 'la gauche'));
    if (d[1]) l.push(n(d[1], d[1] > 0 ? 'le bas' : 'le haut'));
    return l.join(' et ') || 'on reste sur place';
  };

  /* ---------- Noms écrits près des points ---------- */

  const auSegment = function (p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };
  // Décalage du nom d'un point p, loin des segments et des autres points (unités du dessin).
  S.cote = function (p, segments, autres, ecart) {
    let mieux = null, moins = Infinity;
    for (let k = 0; k < 16; k++) {
      const a = (k * 22.5 - 45) * Math.PI / 180, d = [Math.round((ecart || 19) * Math.cos(a)), Math.round((ecart || 19) * Math.sin(a))], c = [p[0] + d[0], p[1] + d[1]];
      let n = k ? 0.5 : 0;
      segments.forEach(function (s) { n += 40 * Math.max(0, 1 - auSegment(c, s[0], s[1]) / 18); });
      (autres || []).forEach(function (b) { if (b[0] !== p[0] || b[1] !== p[1]) n += 40 * Math.max(0, 1 - Math.hypot(c[0] - b[0], c[1] - b[1]) / 26); });
      if (n < moins - 0.01) { moins = n; mieux = d; }
    }
    return mieux;
  };
  // Côté du nom d'une flèche : 1 au-dessus, −1 au-dessous.
  S.coteFleche = function (a, b, segments, points) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
    if (n[1] > 0 || !n[1] && n[0] < 0) n = [-n[0], -n[1]];
    const gene = function (s) {
      const c = [(a[0] + b[0]) / 2 + s * 22 * n[0], (a[1] + b[1]) / 2 + s * 22 * n[1]];
      return segments.reduce(function (t, g) { return t + Math.max(0, 1 - auSegment(c, g[0], g[1]) / 18); }, 0) + points.reduce(function (t, p) { return t + Math.max(0, 1 - Math.hypot(c[0] - p[0], c[1] - p[1]) / 34); }, 0);
    };
    return gene(-1) < gene(1) - 0.01 ? -1 : 1;
  };

  // Où écrire le nom d'une flèche ab, de largeur et hauteur données : la place, près de son milieu, qui touche le moins de traits, de points et d'autres noms.
  // o : { segments: [[a, b]], points, boites: [[x, y, largeur, hauteur]] (centres), cadre: [x0, y0, x1, y1] } ; rend [x, y, gêne], gêne nulle si rien ne touche
  const ecartBoite = function (s, c, larg, haut) { // du segment s à la boîte de centre c
    const n = Math.max(1, Math.ceil(Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) / 3));
    let d = Infinity;
    for (let i = 0; i <= n; i++) d = Math.min(d, Math.hypot(Math.max(0, Math.abs(s[0][0] + (s[1][0] - s[0][0]) * i / n - c[0]) - larg / 2), Math.max(0, Math.abs(s[0][1] + (s[1][1] - s[0][1]) * i / n - c[1]) - haut / 2)));
    return d;
  };
  S.placeNom = function (a, b, larg, haut, o) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], loin = Math.abs(n[0]) * larg / 2 + Math.abs(n[1]) * haut / 2;
    let mieux = null;
    [6, 10, 15, 22, 30, 38].forEach(function (e, i) { [.5, .42, .58, .34, .66, .26, .74, .18, .82].forEach(function (t, j) { [1, -1].forEach(function (s) {
      const c = [a[0] + t * (b[0] - a[0]) + s * (loin + e) * n[0], a[1] + t * (b[1] - a[1]) + s * (loin + e) * n[1]];
      const gene = o.segments.reduce(function (g, u) { return g + Math.max(0, 4 - ecartBoite(u, c, larg, haut)); }, 0) + o.points.reduce(function (g, p) { return g + Math.max(0, 9 - ecartBoite([p, p], c, larg, haut)); }, 0) +
        o.boites.reduce(function (g, r) { return g + 2 * Math.max(0, Math.min((larg + r[2]) / 2 + 6 - Math.abs(c[0] - r[0]), (haut + r[3]) / 2 + 2 - Math.abs(c[1] - r[1]))); }, 0) +
        (c[0] - larg / 2 < o.cadre[0] || c[1] - haut / 2 < o.cadre[1] || c[0] + larg / 2 > o.cadre[2] || c[1] + haut / 2 > o.cadre[3] ? 50 : 0);
      const cout = gene + .05 * j + .1 * i + ((s * n[1] || -s * n[0]) > 0 ? .02 : 0); // à gêne égale : au milieu, tout près, au-dessus
      if (!mieux || cout < mieux[3]) mieux = [c[0], c[1], gene, cout];
    }); }); });
    return mieux;
  };

  // Une flèche à tracer sur quadrillage ou sur feuille blanche (transformations:vecteur). q : { v, o et O si l'origine est imposée }
  S.parFleche = function (base) {
    const but = function (q) { const v = { vecteur: S.somme(q) }; if (q.O) v.origine = q.o; return v; }, c = Math.min(44, 700 / 23), X = function (p) { return [10 + c * p[0], 10 + c * p[1]]; };
    const lignes = function (q) { return q.v.map(function (w) { return [X(w.de), X(w.vers)]; }); };
    return Object.assign({
      essais: 2, modules: ['transformations'].concat(S.BASE), but: but,
      saisie: function (q) {
        const l = lignes(q), O = q.O ? [X(q.o)] : [];
        return { type: 'transformations:vecteur', quadrillage: { colonnes: 23, lignes: 8, papier: base.papier }, copies: base.copies, somme: true,
          vecteurs: q.v.map(function (w, i) { return { nom: w.nom, de: w.de, vers: w.vers, cote: S.coteFleche(l[i][0], l[i][1], l.filter(function (g, j) { return j !== i; }), O) }; }),
          points: q.O ? [{ p: q.o, nom: q.O, cote: S.cote(O[0], l) }] : [] };
      },
      figure: function (q, zone, champ) { zone.append(champ('vecteur')); },
      verifier: function (q, r) { return MEP.comparerVecteurTrace(r, but(q), base.papier === 'blanc' ? { tolerance: 0.25 } : {}); },
      solution: function (q) { const a = q.O ? q.o : q.v[0].de; return { vecteur: a.join(';') + ' ' + plus(a, S.somme(q)).join(';') }; }
    }, base, {
      remarques: Object.assign({ vide: 'Il faut tracer le vecteur demandé !', nul: 'Ta flèche n’a pas de longueur !' }, base.remarques),
      messages: Object.assign({ faux: 'Faux !', sens: 'Faux ! Ta flèche va dans le mauvais sens !' }, base.messages)
    });
  };

  /* ---------- Feuille d'instruments ---------- */

  let compteur = 0;
  // o : { points: { A: [x, y] }, vecteurs: [{ nom, de, vers }], grille, fleches (le crayon trace des flèches), plan (options de MEP.creerPlan) }
  S.feuille = function (zone, o) {
    const objets = [], fleches = (o.vecteurs || []).map(function (w) { return [xy(w.de), xy(w.vers)]; }), noms = Object.keys(o.points || {}), P = noms.map(function (n) { return xy(o.points[n]); });
    if (o.grille) for (let i = 0; i <= 23; i++) for (let j = 0; j <= 12; j++) objets.push({ type: 'point', p: xy([i, j]), classe: 'noeud2G3' });
    fleches.forEach(function (f) { objets.push({ type: 'segment', a: f[0], b: f[1], classe: 'cache2G3' }); });
    noms.forEach(function (n, i) { objets.push({ type: 'point', p: P[i], nom: n, lettre: S.cote(P[i], fleches, P) }); });
    const plan = MEP.creerPlan(zone, Object.assign({ actif: 'crayon', objets: objets, aimants: o.grille ? { point: 23, trait: 0, bord: 0 } : undefined }, o.plan));
    const svg = plan.svg, id = 'pointe2G3-' + (++compteur), donnees = svg.querySelector('.calque-donnees');
    [].forEach.call(svg.querySelectorAll('.noeud2G3 .trace'), function (t) { // un petit rond au lieu d'une croix
      const m = /^M(\S+) (\S+?)l/.exec(t.getAttribute('d')), c = [Number(m[1]) + 5, Number(m[2]) + 5];
      t.setAttribute('d', 'M' + c.join(' ') + 'h.01');
    });
    const defs = MEP.svg('defs', {});
    [['', '#0b4f9e'], ['c', '#1d6b32']].forEach(function (k) {
      const m = MEP.svg('marker', { id: id + k[0], markerUnits: 'userSpaceOnUse', markerWidth: 18, markerHeight: 14, refX: 13, refY: 7, orient: 'auto' }, defs);
      MEP.svg('path', { d: 'M0 1L16 7L0 13Z', fill: k[1] }, m);
    });
    const regle = function (calque, k) { return '#' + id + '-svg .calque-' + calque + ' .segment .trace{marker-end:url(#' + id + k + ')}'; };
    svg.id = id + '-svg';
    MEP.svg('style', {}, defs, '.noeud2G3 .trace{stroke:#5d7187;stroke-width:4.5;stroke-linecap:round}.cache2G3{display:none}.copie2G3 .trace{stroke-width:2.5;stroke-dasharray:9 5}' + (o.fleches ? regle('traces', '') + regle('cours', '') + regle('correction', 'c') : ''));
    svg.insertBefore(defs, svg.firstChild);
    (o.vecteurs || []).forEach(function (w, i) {
      const autres = fleches.filter(function (f, j) { return j !== i; });
      MEP.flecheVecteur(donnees, fleches[i][0], fleches[i][1], { nom: w.nom, couleur: COULEURS[i % 3], cote: w.nom ? S.coteFleche(fleches[i][0], fleches[i][1], autres, P) : 1, taille: 24 });
    });
    if (o.fleches) { // le crayon trace des vecteurs : le bouton le dit
      const barre = zone.querySelector('.plan-reglages'), dire = function () { const b = barre && barre.querySelector('[data-mode=segment]'); if (b && b.textContent !== 'Vecteur') b.textContent = 'Vecteur'; };
      dire();
      if (barre && typeof MutationObserver !== 'undefined') new MutationObserver(dire).observe(barre, { childList: true });
    }
    // Après une réponse juste : les flèches de l'explication ; après un échec, la correction animée les trace.
    plan.montrer = function (liste) { liste.forEach(function (f) { MEP.flecheVecteur(donnees, xy(f[0]), xy(f[1]), { nom: f[2], couleur: f[3] || '#1d6b32', taille: 22 }); }); };
    return plan;
  };
  const arcVers = function (c, p) { const g = MEP.geo; return { type: 'arc', centre: c, rayon: g.distance(c, p), depart: g.cap(c, p) - 13, balayage: 26 }; };
  // Étapes au compas : R tel que DR = PQ, quatrième sommet d'un parallélogramme. t : { long (longueur PQ), D, Q, cote (longueur PD) }
  S.reporter = function (P0, Q0, D0, t) {
    const geo = MEP.geo, P = xy(P0), Q = xy(Q0), D = xy(D0), R = xy(plus(D0, vers(P0, Q0))), a = geo.distance(P, Q), b = geo.distance(P, D);
    return [
      { texte: 'Le compas prend ' + t.long + '.', instruments: { compas: { x: P[0], y: P[1], ecart: a, rotation: geo.cap(P, Q) } } },
      { texte: 'On trace un arc de centre ' + t.D + ' avec cet écartement.', instruments: { compas: { x: D[0], y: D[1], ecart: a, rotation: geo.cap(D, R) - 13 } }, objets: [arcVers(D, R)] },
      { texte: 'Le compas prend ' + t.cote + '.', instruments: { compas: { x: P[0], y: P[1], ecart: b, rotation: geo.cap(P, D) } } },
      { texte: 'On trace un arc de centre ' + t.Q + ' avec cet écartement.', instruments: { compas: { x: Q[0], y: Q[1], ecart: b, rotation: geo.cap(Q, R) - 13 } }, objets: [arcVers(Q, R)] }
    ];
  };

  const plein = function (r) { return r && r.gestes && r.objets; };
  const boite = function (p, but, tol) { return Math.abs(p[0] - but[0]) < tol && Math.abs(p[1] - but[1]) < tol; };
  const construction = function (base, figure) {
    return Object.assign({
      essais: 2, toujoursExpliquer: true, modules: S.MODULES, styles: ['instruments'], saisie: [],
      solution: function () { return undefined; },
      figure: function (q, zone) {
        let corrige = false;
        const f = figure(q, zone), plan = f.plan;
        return { lire: function () { return plan.lire(); }, corriger: function () { corrige = true; plan.animer(base.etapes(q)); }, bloquer: function () { plan.bloquer(); if (!corrige) plan.montrer(f.fin); } };
      }
    }, base);
  };
  // Un point à placer. Dans q : grille ; dans base : but(q), nom(q), donnees(q) → { points, vecteurs }, fin(q) → flèches de l'explication, confusions(q) → { code: [points] }
  S.placer = function (base) {
    const exo = construction(base, function (q, zone) {
      const d = base.donnees(q);
      return { fin: base.fin(q), plan: S.feuille(zone, { points: d.points, vecteurs: d.vecteurs, grille: q.grille,
        plan: { outils: q.grille ? ['crayon', 'gomme'] : ['crayon', 'gomme', 'compas', 'regle'], modes: q.grille ? ['point'] : ['point', 'droite'], noms: [base.nom(q)] } }) };
    });
    exo.verifier = function (q, r) {
      const p = plein(r) && MEP.geo.pointNomme(r.objets, base.nom(q));
      if (!p) return 'vide';
      if (boite(p.p, xy(base.but(q)), 5.6)) return 'juste';
      const c = base.confusions(q);
      return Object.keys(c).filter(function (n) { return c[n].some(function (m) { return boite(p.p, xy(m), 5.6); }); })[0] || 'faux';
    };
    exo.remarques = Object.assign({ vide: function (q) { return 'Il faut placer le point ' + base.nom(q) + ' !'; } }, base.remarques);
    return exo;
  };
  // Une flèche à tracer. q : { O (nom), o, v: [{ nom, de, vers }], grille }
  S.tracer = function (base) {
    const exo = construction(Object.assign({
      etapes: function (q) { return S.etapesSomme(q); },
      consigne: function (q) {
        const V = MEP.vecteurs2G3, noms = q.v.map(function (w) { return 'vec(' + w.nom + ')'; });
        return V.ps(['Dessine le représentant d’origine ' + q.O + ' du vecteur $' + noms.join('+') + '$.', q.v.length > 2 ? 'Tu peux marquer les points ' + S.relais(q).join(' et ') + ' pour t’aider. La dernière flèche tracée est ta réponse.' : 'La dernière flèche tracée est ta réponse.']);
      },
      explication: function (q) { return S.expliquerSomme(q); }
    }, base), function (q, zone) {
      const l = {};
      l[q.O] = q.o;
      let ici = q.o;
      const fin = q.v.map(function (w, i) { const n = plus(ici, vers(w.de, w.vers)), f = [ici, n, w.nom, COULEURS[i]]; ici = n; return f; });
      return { fin: fin, plan: S.feuille(zone, { points: l, vecteurs: q.v, grille: q.grille, fleches: true,
        plan: { outils: q.grille ? ['crayon', 'gomme'] : ['crayon', 'gomme', 'compas', 'regle'], modes: q.v.length > 2 ? ['point', 'segment'] : ['segment'], noms: S.relais(q) } }) };
    });
    exo.verifier = function (q, r) {
      const f = plein(r) ? r.objets.filter(function (o) { return o.type === 'segment'; }).pop() : null;
      if (!f) return 'vide';
      const s = S.somme(q), d = [f.b[0] - f.a[0], f.b[1] - f.a[1]], but = [PAS * s[0], PAS * s[1]], ici = boite(f.a, xy(q.o), 5.6);
      if (boite(d, but, 7.8)) return ici ? 'juste' : 'origine';
      return boite(d, [-but[0], -but[1]], 7.8) ? 'sens' : 'faux';
    };
    exo.remarques = Object.assign({ vide: 'Il faut tracer le vecteur demandé !' }, base.remarques);
    exo.messages = Object.assign({ faux: 'Faux !', sens: 'Faux ! Ta flèche va dans le mauvais sens !', origine: function (q) { return 'Le vecteur est correct, mais son origine doit être ' + q.O + ' !'; } }, base.messages);
    return exo;
  };
  S.relais = function (q) { return [q.O + '’', q.O + '’’']; };
  S.etapesSomme = function (q) {
    const ordre = q.grille ? q.v.map(function (w, i) { return i; }) : S.ordre(q), relais = S.relais(q);
    let ici = q.o, nom = q.O, etapes = [];
    ordre.forEach(function (i, k) {
      const w = q.v[i], n = plus(ici, vers(w.de, w.vers)), dernier = k === ordre.length - 1, suivant = q.v.length > 2 && !dernier ? relais[k] : 'son extrémité';
      const trace = [{ type: 'segment', a: xy(ici), b: xy(n), classe: 'copie2G3' }];
      if (q.v.length > 2 && !dernier) trace.push({ type: 'point', p: xy(n), nom: relais[k] });
      if (q.grille) etapes.push({ texte: 'À partir de ' + nom + ', on reproduit le vecteur ' + w.nom + ' : ' + S.chemin(vers(w.de, w.vers)) + '.', objets: trace });
      else if (meme(w.de, ici)) etapes.push({ texte: 'Le vecteur ' + w.nom + ' part déjà de ' + nom + '.', objets: trace });
      else {
        const t = S.reporter(w.de, w.vers, ici, { long: 'la longueur du vecteur ' + w.nom, D: nom, Q: 'l’extrémité du vecteur ' + w.nom, cote: 'l’écartement entre l’origine du vecteur ' + w.nom + ' et ' + nom });
        etapes = etapes.concat(t, { texte: 'Les deux arcs se coupent : on trace le représentant du vecteur ' + w.nom + ' qui part de ' + nom + '.', objets: trace });
      }
      ici = n;
      nom = suivant === 'son extrémité' ? 'l’extrémité de cette flèche' : suivant;
    });
    etapes.push({ texte: 'La somme va de ' + q.O + ' à l’extrémité de la dernière flèche.', objets: [{ type: 'segment', a: xy(q.o), b: xy(ici) }] });
    return etapes;
  };
  S.expliquerSomme = function (q) {
    const V = MEP.vecteurs2G3, noms = q.v.map(function (w) { return 'vec(' + w.nom + ')'; });
    const l = ['On met les représentants bout à bout à partir de ' + q.O + ' (l’ordre ne change pas le résultat). La somme $' + noms.join('+') + '$ va de ' + q.O + ' à l’extrémité du dernier.'];
    if (q.carreaux || q.grille) l.push(q.v.map(function (w) { return '$vec(' + w.nom + ')$ : ' + S.chemin(vers(w.de, w.vers)); }).join(' ; ') + '. Au total : ' + S.chemin(S.somme(q)) + '.');
    return V.ps(l);
  };

  /* ---------- Point défini par une somme, sur un quadrillage ---------- */

  S.COLONNES = 23;
  S.LIGNES = 10;
  // base.page(q) → { points: { A: [x, y] }, traits: [['A', 'B']], tirets: [...], X (nom à placer), depart (nom), termes: ['BC', …], fin (explication en plus) }
  S.arrivee = function (p) { return p.termes.reduce(function (l, t) { return l.concat([plus(l[l.length - 1], vers(p.points[t[0]], p.points[t[1]]))]); }, [p.points[p.depart]]); };
  S.surQuadrillage = function (base) {
    const vues = new WeakMap(), page = function (q) { if (!vues.has(q)) vues.set(q, base.page(q)); return vues.get(q); };
    const but = function (q) { return S.arrivee(page(q)).pop(); };
    let place = null;
    return Object.assign({
      essais: 2, toujoursExpliquer: true, modules: S.BASE,
      remarques: { vide: function (q) { return 'Il faut placer le point ' + page(q).X + ' !'; } },
      messages: { faux: 'Faux !' },
      consigne: function (q) { const p = page(q); return MEP.vecteurs2G3.ps('Place le point ' + p.X + ' tel que $vec(' + p.depart + p.X + ') = ' + p.termes.map(function (t) { return 'vec(' + t + ')'; }).join('+') + '$.'); },
      saisie: function (q) {
        const p = page(q);
        return { type: 'quadrillage', colonnes: S.COLONNES, lignes: S.LIGNES, pasX: PAS, pasY: PAS, precis: true, champs: { point: { genre: 'point', etiquette: p.X } },
          fond: function (g, pl) {
            place = pl;
            const noms = Object.keys(p.points), P = noms.map(function (n) { return pl(p.points[n][0], p.points[n][1]); }), de = function (n) { return P[noms.indexOf(n)]; };
            const trait = function (t, tirets) { const a = de(t[0]), b = de(t[1]); MEP.svg('path', { 'class': 'trait', d: 'M' + a.join(' ') + 'L' + b.join(' '), style: 'stroke-width:2' + (tirets ? ';stroke-dasharray:7 5' : '') }, g); return [a, b]; };
            const lignes = (p.traits || []).map(function (t) { return trait(t); }).concat((p.tirets || []).map(function (t) { return trait(t, true); }));
            noms.forEach(function (m, i) {
              const ici = noms.filter(function (k) { return meme(p.points[k], p.points[m]); }), n = ici.join(', '); // deux points confondus : « F, S »
              if (ici[0] !== m) return;
              MEP.croix(P[i][0], P[i][1], g);
              const c = S.cote(P[i], lignes, P, ici.length > 1 ? 25 : 17), t = MEP.svg('text', { 'class': 'lettre', x: P[i][0] + c[0], y: P[i][1] + c[1], dy: '.35em', 'text-anchor': 'middle' }, g, n);
              t.setAttribute('data-ancre', P[i].join(' '));
            });
          } };
      },
      figure: function (q, zone, champ) {
        const e = champ('quadrillage'), p = page(q);
        zone.append(e);
        let fait = false;
        return { bloquer: function () { // les vecteurs bout à bout
          const g = e.querySelector('.imprime-svg');
          if (fait || !g || !place) return;
          fait = true;
          const l = S.arrivee(p).map(function (c) { return place(c[0], c[1]); });
          const de = function (n) { return place(p.points[n][0], p.points[n][1]); }, trait = function (t) { return [de(t[0]), de(t[1])]; };
          p.termes.forEach(function (t, i) { MEP.flecheVecteur(g, l[i], l[i + 1], { couleur: COULEURS[i] }); });
          if (MEP.placerNoms) MEP.placerNoms(g.ownerSVGElement, { exclure: '.carreaux,.apercu' }); // les noms des points s'écartent des flèches
          const gene = { segments: (p.traits || []).concat(p.tirets || []).map(trait).concat(p.termes.map(function (t, i) { return [l[i], l[i + 1]]; })), points: Object.keys(p.points).map(de).concat(l), cadre: place(0, 0).concat(place(S.COLONNES, S.LIGNES)),
            boites: [].map.call(e.querySelectorAll('[data-ancre]'), function (t) { return [Number(t.getAttribute('x')), Number(t.getAttribute('y')), 5 + 13 * t.textContent.replace(/[, ]+/g, '').length + 9 * (t.textContent.split(',').length - 1), 20]; }).concat([].map.call(e.querySelectorAll('circle.halo'), function (c) { return [Number(c.getAttribute('cx')), Number(c.getAttribute('cy')), 26, 26]; })) }; // le point corrigé et celui de l'élève
          p.termes.forEach(function (t, i) { // le nom se met à la place la plus libre le long de la flèche
            const f = MEP.formuleSvg('vec(' + t + ')', { taille: 19, ancre: 'milieu', couleur: COULEURS[i] }), c = S.placeNom(l[i], l[i + 1], f.largeur, f.hauteur, gene);
            f.setAttribute('transform', 'translate(' + c[0].toFixed(2) + ' ' + (c[1] + (f.haut - f.bas) / 2).toFixed(2) + ')');
            f.setAttribute('data-gene', c[2].toFixed(1));
            gene.boites.push([c[0], c[1], f.largeur, f.hauteur]);
            g.append(f);
          });
        } };
      },
      verifier: function (q, r) { return !r || !r.point ? 'vide' : r.point === but(q).join(';') ? 'juste' : 'faux'; },
      solution: function (q) { return { point: but(q).join(';') }; },
      explication: function (q) {
        const p = page(q), sauts = p.termes.map(function (t) { return '$vec(' + t + ')$ : ' + S.chemin(vers(p.points[t[0]], p.points[t[1]])); });
        const sur = Object.keys(p.points).filter(function (n) { return meme(p.points[n], but(q)); })[0];
        return MEP.vecteurs2G3.ps(['On met les vecteurs bout à bout à partir de ' + p.depart + '. ' + sauts.join(' ; ') + '. On arrive en ' + p.X + (sur ? ', qui est confondu avec ' + sur : '') + '.'].concat(p.fin || []));
      }
    }, base);
  };

  /* ---------- Aides ---------- */

  S.aideSomme = function (zone, o) {
    const V = MEP.vecteurs2G3, svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Deux flèches mises bout à bout et leur somme' }, zone);
    MEP.flecheVecteur(svg, [40, 140], [170, 50], { nom: 'a', couleur: COULEURS[0] });
    MEP.flecheVecteur(svg, [170, 50], [370, 105], { nom: 'b', couleur: COULEURS[1] });
    MEP.flecheVecteur(svg, [40, 140], [370, 105], { nom: 'a)+vec(b', cote: -1, couleur: '#1d6b32' });
    V.dire(zone, 'Pour dessiner $vec(a)+vec(b)$, on met les flèches bout à bout : le second vecteur part de l’extrémité du premier. La somme va de l’origine du premier à l’extrémité du second.');
    if (o && o.trois) V.dire(zone, 'Avec trois vecteurs, on continue : le troisième part de l’extrémité du deuxième. On peut changer l’ordre des vecteurs.');
  };
  S.aideCarreaux = function (zone) {
    const V = MEP.vecteurs2G3;
    MEP.dessinerQuadrillage(zone, { colonnes: 12, lignes: 5, pasX: 32, pasY: 32, papier: 'points', titre: 'Deux flèches égales sur un quadrillage : 3 carreaux vers la droite, 2 vers le haut', fond: function (g, p) {
      MEP.svg('path', { 'class': 'trait', style: 'stroke-width:1.5;stroke-dasharray:5 4', fill: 'none', d: 'M' + p(1, 4).join(' ') + 'L' + p(4, 4).join(' ') + 'L' + p(4, 2).join(' ') + 'M' + p(7, 3).join(' ') + 'L' + p(10, 3).join(' ') + 'L' + p(10, 1).join(' ') }, g);
      MEP.flecheVecteur(g, p(1, 4), p(4, 2), { couleur: COULEURS[0] });
      MEP.flecheVecteur(g, p(7, 3), p(10, 1), { couleur: COULEURS[0] });
    } });
    V.dire(zone, 'Sur un quadrillage, un vecteur se lit comme un chemin. Ici : 3 carreaux vers la droite et 2 vers le haut. Le même chemin, à partir d’un autre point, donne un vecteur égal.');
  };
  S.aideCompas = function (zone) {
    const V = MEP.vecteurs2G3, svg = V.dessiner(zone, { P: { R: [60, 150], S: [230, 180], U: [130, 40], T: [300, 70] }, taille: [390, 215], fleches: ['RS', 'UT'], tirets: ['RU', 'ST'], titre: 'Parallélogramme RSTU : T est à l’intersection de deux arcs' });
    const arc = function (c, p) { const r = Math.hypot(p[0] - c[0], p[1] - c[1]), a = Math.atan2(p[1] - c[1], p[0] - c[0]), q = function (t) { return (c[0] + r * Math.cos(t)).toFixed(1) + ' ' + (c[1] + r * Math.sin(t)).toFixed(1); }, e = 26 / r; MEP.svg('path', { 'class': 'trait', fill: 'none', style: 'stroke-width:1.6', d: 'M' + q(a - e) + 'A' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + q(a + e) }, svg); };
    arc([130, 40], [300, 70]);
    arc([230, 180], [300, 70]);
    V.dire(zone, 'Au compas, pour reporter le vecteur $vec(RS)$ à partir du point U, on construit le parallélogramme RSTU :');
    V.puces(zone, ['un arc de centre U, avec l’écartement RS ;', 'un arc de centre S, avec l’écartement RU.']);
    V.dire(zone, 'Les arcs se coupent en T, et $vec(UT) = vec(RS)$.');
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
