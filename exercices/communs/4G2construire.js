/*
 * exercices/communs/4G2construire.js — constructions et conjectures du chapitre 4G2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À appeler dans une fonction : MEP.geo n'existe qu'une fois instruments.js chargé.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.t4 = MEP.t4 || {};
  const MM = 3;
  const g = function () { return MEP.g3; };

  T.instruments = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/4G2', 'exercices/communs/4G2construire'];

  /* ---------- Tirages ---------- */

  // batir() -> { A: [x, y], … } ou null ; la figure est centrée dans la feuille, à plus de marge des bords.
  T.centrer = function (batir, marge) {
    for (;;) {
      const P = batir();
      if (!P) continue;
      const l = Object.keys(P).map(function (k) { return P[k]; }), bord = function (f, i) { return f.apply(null, l.map(function (p) { return p[i]; })); };
      const d = [360 - (bord(Math.min, 0) + bord(Math.max, 0)) / 2, 210 - (bord(Math.min, 1) + bord(Math.max, 1)) / 2], r = {};
      Object.keys(P).forEach(function (k) { r[k] = g().arrondi([P[k][0] + d[0], P[k][1] + d[1]]); });
      if (g().dedans(Object.keys(r).map(function (k) { return r[k]; }), marge || 48)) return r;
    }
  };
  // Triangle ABC ; ab, ac, bc en millimètres ; [BC] presque horizontal, A en haut (cote -1) ou en bas (1).
  T.triangleMm = function (ab, ac, bc, cap, cote) {
    const B = [0, 0], C = MEP.polaire(0, 0, bc * MM, cap), A = g().sommet(B, C, ab * MM, ac * MM, cote);
    return A && g().lisible([A, B, C], 0.88, -0.5) ? { A: A, B: B, C: C } : null;
  };
  T.pairs = function (alea, a, b) { return 2 * alea.entier(Math.ceil(a / 2), Math.floor(b / 2)); };
  T.symetrique = function (p, c) { return g().arrondi([2 * c[0] - p[0], 2 * c[1] - p[1]]); };
  T.cm = function (mm) { return MEP.decimal(mm, 1).texte() + String.fromCharCode(160) + 'cm'; };

  /* ---------- Points de l'élève ---------- */

  T.place = function (q, r, role) { return g().place(r, T.nom(q, role)); };
  T.manque = function (q, r, roles) { return roles.filter(function (n) { return !T.place(q, r, n); }).map(function (n) { return T.nom(q, n); }); };
  // Objets donnés : roles des points (avec leur nom), segments donnés ['AB'].
  T.donnees = function (q, roles, segments) {
    const G = g(), P = T.renommer(q, q.P), c = G.centre(roles.map(function (r) { return q.P[r]; }));
    return (segments || []).map(function (s) { return G.seg(q.P[s[0]], q.P[s[1]]); }).concat(G.donnes(P, roles.map(function (r) { return T.nom(q, r); }), c));
  };
  // Figure à observer : (IJ) est tracée ; les noms I et J se placent du côté de A, hors du triangle, jamais sur la droite.
  T.observee = function (q) {
    const o = T.donnees(q, ['A', 'B', 'C'], ['AB', 'AC', 'BC']), P = q.P, v = P.A[1] < P.I[1] ? -17 : 17;
    return [g().droite(P.I, P.J)].concat(o, ['I', 'J'].map(function (r) { return { type: 'point', p: P[r], nom: T.nom(q, r), lettre: [P[r][0] < (P.I[0] + P.J[0]) / 2 ? -17 : 17, v] }; }));
  };
  T.point = function (q, role, p) { return g().point(p || q.P[role], T.nom(q, role)); };

  // Quadrillage de carreaux de 30 unités sous la figure, demi-carreaux en trait fin.
  T.quadriller = function (plan) {
    const calque = plan.svg.querySelector('.calque-donnees'), f = MEP.svg('g', { 'class': 'quadrillage-4g2', 'aria-hidden': 'true' });
    for (let x = 0; x <= 720; x += 15) MEP.svg('path', { d: 'M' + x + ' 0V420', stroke: '#8aa0b5', 'stroke-width': x % 30 ? 0.5 : 1.1, fill: 'none' }, f);
    for (let y = 0; y <= 420; y += 15) MEP.svg('path', { d: 'M0 ' + y + 'H720', stroke: '#8aa0b5', 'stroke-width': y % 30 ? 0.5 : 1.1, fill: 'none' }, f);
    calque.parentNode.insertBefore(f, calque);
  };

  /* ---------- Étapes de correction ---------- */

  T.etapeMilieu = function (q, a, b, role) { // à la règle graduée
    const G = g(), n = function (r) { return T.nom(q, r); }, d = Math.round(G.distance(q.P[a], q.P[b]) / MM), x = q.P[a][0] <= q.P[b][0] ? [a, b] : [b, a];
    return { texte: '[' + n(a + b) + '] mesure ' + T.cm(d) + ' et ' + T.cm(d) + ' ÷ 2 = ' + MEP.decimal(d * 5, 2).texte() + String.fromCharCode(160) + 'cm : on marque ' + n(role) + ' à cette distance de ' + n(x[0]) + '.', instruments: { regle: G.regle(q.P[x[0]], q.P[x[1]]) }, objets: [T.point(q, role)] };
  };
  T.etapesMediatrice = function (q, a, b, role) { // au compas
    const G = g(), A = q.P[a], B = q.P[b], n = function (r) { return T.nom(q, r); }, d = G.distance(A, B), h = Math.max(45, d * 0.36), m = G.milieu(A, B), c = MEP.direction(A, B);
    const k = [c - 90, c + 90].map(function (t) { return G.arrondi(MEP.polaire(m[0], m[1], h, t)); });
    return [{ texte: 'On écarte le compas de plus de la moitié de [' + n(a + b) + ']. Pointe en ' + n(a) + ', on trace un arc de chaque côté.', instruments: { compas: G.compas(A, k[0]) }, objets: [G.arc(A, k[0]), G.arc(A, k[1])] },
      { texte: 'Avec le même écartement, pointe en ' + n(b) + ', on trace deux autres arcs.', instruments: { compas: G.compas(B, k[0]) }, objets: [G.arc(B, k[0]), G.arc(B, k[1])] },
      { texte: 'La droite qui passe par les points d’intersection des arcs est la médiatrice de [' + n(a + b) + '] : elle coupe [' + n(a + b) + '] en son milieu ' + n(role) + '.', objets: [G.droite(k[0], k[1]), T.point(q, role)] }];
  };
  // Les instruments montrés par la correction (transparents) restent en place jusqu'à la fin ; seuls ceux de l'élève se rangent.
  T.suite = function (etapes) {
    const vus = {};
    return etapes.map(function (e) {
      const s = e.cacher ? Object.assign({}, e, { cacher: e.cacher.filter(function (n) { return !vus[n]; }) }) : e;
      Object.keys(e.instruments || {}).forEach(function (n) { vus[n] = true; });
      return s;
    });
  };
  // Pose de la règle-équerre dont un bord suit la droite (ab), en passant par p.
  T.longer = function (p, a, b) { const r = MEP.g2.poseRequerre({ P: p, a: a, b: b }); return Object.assign({ glisse: r.droite }, r.pose); };
  // Parallèle à (ab) passant par p, avec la règle-équerre ; nd : nom de la droite, np : nom du point ; suite : objets en plus.
  T.etapesParallele = function (p, a, b, nd, np, suite) {
    const r = MEP.g2.poseRequerre({ P: p, a: a, b: b }), c = MEP.direction(a, b);
    return [{ texte: 'Un côté de l’équerre se pose sur la droite ' + nd + '.', cacher: ['compas', 'regle', 'equerre'], instruments: { requerre: Object.assign({ glisse: r.droite }, r.pose) } },
      { texte: 'La règle ne bouge plus : on fait glisser l’équerre jusqu’au point ' + np + '.', instruments: { requerre: Object.assign({ glisse: r.point }, r.pose) } },
      { texte: 'On trace la parallèle à ' + nd + ' passant par ' + np + '.' + (suite ? ' ' + suite.texte : ''), objets: [{ type: 'droite', a: p, b: g().arrondi(MEP.polaire(p[0], p[1], 100, c)), bord: 'requerre' }].concat(suite ? suite.objets : []) }];
  };
  // Point m tel que b soit le milieu de [am] : droite (ab), puis arc de centre b.
  T.etapesDoubler = function (q, a, b, role) {
    const G = g(), n = function (r) { return T.nom(q, r); }, A = q.P[a], B = q.P[b], M = q.P[role];
    return [{ texte: 'On trace la droite (' + n(a + b) + ').', cacher: ['compas'], instruments: { requerre: T.longer(B, A, B) }, objets: [G.droite(A, B, 'requerre')] },
      { texte: 'Pointe en ' + n(b) + ', on ouvre le compas jusqu’à ' + n(a) + ' et on reporte cette longueur de l’autre côté : ' + n(b) + ' est le milieu de [' + n(a + role) + '].', cacher: ['requerre'], instruments: { compas: G.compas(B, M) }, objets: [G.arc(B, M), T.point(q, role)] }];
  };

  /* ---------- Conjectures : figure à construire, à observer ou à déplacer, avec des réponses écrites ---------- */

  // q.genre : 'plan' (instruments), 'observer' (figure fixe, règle graduée), 'mobile' (un point à déplacer).
  // Réponse : { gestes, objets, etat, texte: { champ: valeur } }.
  T.conjecture = function (exo) {
    const moi = MEP.g3.construire(Object.assign({
      modules: T.instruments.concat('champs', 'choix', 'exercices/communs/6G3deplacer'),
      figure: function (q, zone) {
        const G = g();
        if (q.genre === 'mobile') {
          const f = G.deplacer(zone, moi.mobile(q));
          return { lire: function (saisi) { const r = f.lire(''); return { gestes: r.gestes, etat: r.etat, texte: saisi || {} }; }, corriger: function () { f.corriger(moi.etapes(q)); }, bloquer: f.bloquer };
        }
        const plan = MEP.creerPlan(zone, moi.plan(q));
        return {
          lire: function (saisi) { const r = plan.lire(); return { gestes: r.gestes, objets: r.objets, texte: saisi || {} }; },
          corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer
        };
      },
      // Un point X (B ou C, ou un milieu qui entraîne ce sommet) se déplace ; les deux autres sommets sont fixes.
      mobile: function (q) {
        const G = g(), nom = function (r) { return T.nom(q, r); }, X = q.X, Y = X === 'B' ? 'C' : 'B', libre = q.mobile;
        const points = function (e) {
          const x = libre === X ? e.p : [2 * e.p[0] - q.P.A[0], 2 * e.p[1] - q.P.A[1]], P = { A: q.P.A };
          P[X] = x; P[Y] = q.P[Y];
          P.I = G.milieu(P.A, P.B); P.J = G.milieu(P.A, P.C);
          return P;
        };
        const nomme = function (e) { return T.renommer(q, points(e)); };
        return {
          brut: points, etat: { p: q.depart }, but: { p: q.P[libre] }, mobiles: [nom(libre)], points: nomme,
          bouger: function (e, n, p) {
            const s = { p: G.arrondi(p) }, P = points(s), t = [P.A, P.B, P.C];
            return G.dedans(t, 20) && G.lisible(t, 0.985, -0.985) && G.distance(P.A, P.B) > 45 && G.distance(P.A, P.C) > 45 && G.distance(P.B, P.C) > 45 ? s : null;
          },
          dessin: function () {
            const f = { polygones: [nom('ABC')], droites: [], croix: ['I', 'J'].map(nom).filter(function (n) { return n !== nom(libre); }), marques: {} };
            f.segments = [nom('IJ')];
            (q.codes || ['I', 'J']).forEach(function (m) { const b = m === 'I' ? 'B' : 'C'; f.marques[nom('A' + m)] = f.marques[nom(m + b)] = m === 'I' ? 1 : 2; });
            return f;
          },
          mesures: function (P) { return (q.montrer || []).map(function (s) { const k = nom(s); return k + ' = ' + G.mesure(P[k[0]], P[k[1]]); }); }
        };
      }
    }, exo));
    return moi;
  };
  // Tirage d'une figure à déplacer : longueurs voulues en millimètres, { AX: …, BC: … } ; libre : point déplacé (B, C, I ou J).
  T.tirerMobile = function (alea, libre, ax, bc) {
    const G = g(), X = libre === 'B' || libre === 'I' ? 'B' : 'C', milieu = libre !== X, cote = alea.signe();
    for (;;) {
      const ay = alea.entier(45, 72), P = T.centrer(function () { const t = X === 'B' ? T.triangleMm(ax, ay, bc, alea.entier(-6, 6), cote) : T.triangleMm(ay, ax, bc, alea.entier(-6, 6), cote); return t; }, 50);
      P.I = G.arrondi(G.milieu(P.A, P.B)); P.J = G.arrondi(G.milieu(P.A, P.C));
      const d = G.arrondi(MEP.polaire(P[libre][0], P[libre][1], milieu ? 32 : 58, alea.entier(0, 359))), x = milieu ? [2 * d[0] - P.A[0], 2 * d[1] - P.A[1]] : d, t = X === 'B' ? [P.A, x, P.C] : [P.A, P.B, x];
      if (!G.dedans(t, 40) || !G.lisible(t, 0.9, -0.8)) continue;
      return { P: P, X: X, mobile: libre, depart: d };
    }
  };
  // Longueurs voulues { AB: 57 } non obtenues, lues comme elles sont affichées.
  T.ecarts = function (q, r, exo) {
    const P = exo.mobile(q).brut(r.etat);
    return Object.keys(q.vise).filter(function (s) { return Math.round(g().distance(P[s[0]], P[s[1]]) / MM) !== q.vise[s]; });
  };
  T.OUI = [['oui', 'Oui'], ['non', 'Non']];

  /* ---------- Mots écrits ---------- */

  T.LETTRES = 'abcdefghijklmnopqrstuvwxyzéè'.split('');
  const simple = function (t) { return t.toLowerCase().replace(/[éèê]/g, 'e'); };
  // 'juste', 'presque' (faute d'orthographe) ou 'faux'
  T.jugerMot = function (t, bons) {
    const s = simple(t), sec = function (m) { return simple(m).replace(/(.)\1+/g, '$1').replace(/[sx]$/, ''); };
    return bons.some(function (b) { return simple(b) === s; }) ? 'juste' : bons.some(function (b) { return sec(b) === sec(t); }) ? 'presque' : 'faux';
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
