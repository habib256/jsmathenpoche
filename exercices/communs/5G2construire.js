/*
 * exercices/communs/5G2construire.js — triangle à construire à partir d’un côté : angles et longueurs donnés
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
  const T = MEP.t5 = MEP.t5 || {};
  const MM = 3; // 1 mm sur la feuille
  const rad = function (d) { return d * Math.PI / 180; };
  const deg = function (d) { return d + '°'; };

  /* ---------- Tirage ---------- */

  // Longueurs AC et BC, en millimètres (nombre à virgule), d'après AB et les angles en A et en B.
  T.cotes = function (ab, a, b) { return { AC: ab * Math.sin(rad(b)) / Math.sin(rad(a + b)), BC: ab * Math.sin(rad(a)) / Math.sin(rad(a + b)) }; };
  // Assez proche d'un nombre entier de millimètres pour que la donnée arrondie ne change pas la figure.
  T.ronde = function (v) { return Math.abs(v - Math.round(v)) <= 0.15; };
  // [AB] en bas de la feuille ; C au-dessus. angle : en A ou en B, longueur : AC ou BC. Renvoie { A, B, C }, ou null si la figure sort de la feuille.
  T.placer = function (ab, cap, o) {
    const G = MEP.g3, bas = 335 - Math.abs(Math.sin(rad(cap))) * ab * MM / 2;
    let A = G.vers([360, bas], ab * MM / 2, cap + 180), B = G.vers([360, bas], ab * MM / 2, cap), C;
    if (o.AC && o.BC) C = G.sommet(A, B, o.AC * MM, o.BC * MM, -1);
    else if (o.a && o.AC) C = G.vers(A, o.AC * MM, cap - o.a);
    else if (o.b && o.BC) C = G.vers(B, o.BC * MM, cap + 180 + o.b);
    else C = G.vers(A, T.cotes(ab, o.a, o.b).AC * MM, cap - o.a);
    if (!C) return null;
    const x = [A, B, C].map(function (p) { return p[0]; }), d = 360 - (Math.min.apply(null, x) + Math.max.apply(null, x)) / 2;
    const P = [A, B, C].map(function (p) { return G.arrondi([p[0] + d, p[1]]); });
    if (!G.dedans(P, 45) || !G.lisible(P, 0.94, -0.88)) return null;
    A = P[0]; B = P[1]; C = P[2];
    return { A: A, B: B, C: C };
  };
  // essai() -> question sans figure { ab, pose, donnees, conditions, methode… } ou null ; on recommence jusqu'à une figure convenable.
  T.tirerConstruction = function (alea, essai) {
    for (;;) {
      const q = essai();
      if (!q) continue;
      const cap = alea.entier(-10, 10), P = T.placer(q.ab, cap, q.pose);
      if (!P) continue;
      q.noms = MEP.g3.lettres(alea, 3, 3);
      q.cap = cap;
      q.P = P;
      delete q.pose;
      return q;
    }
  };

  /* ---------- Écriture : A, B, C deviennent les lettres de la question ---------- */

  T.nommer = function (q, t) { return t.replace(/(^|[^A-Za-zÀ-ÿ])([ABC]{1,3})(?![A-Za-zÀ-ÿ’°])/g, function (m, avant, n) { return avant + n.replace(/[ABC]/g, function (c) { return q.noms['ABC'.indexOf(c)]; }); }); };
  // Longueurs sur une ligne, puis chaque angle sur la sienne : une égalité n'est jamais coupée.
  const lignes = function (q) {
    const l = q.donnees.filter(function (d) { return d[0].length === 2; }).map(T.ecrireDonnee).join(' ; '), a = q.donnees.filter(function (d) { return d[0].length === 3; }).map(T.ecrireDonnee);
    return [l].concat(a).map(function (t, i, r) { return t + (i < r.length - 1 ? ' ;' : '.'); });
  };
  T.ecrireDonnee = function (d) { return d[0].length === 3 ? '^' + d[0] + '^ = ' + deg(d[1]) : d[0] + ' = ' + MEP.g3.cm(d[1], 1); };

  /* ---------- Jugement ---------- */

  // conditions : [nom, valeur, caché] ; 'AC' en millimètres, 'BAC' en degrés. caché : la valeur est à trouver, on ne la donne pas.
  T.fautes = function (q, r) {
    const G = MEP.g3, P = { A: q.P.A, B: q.P.B, C: G.place(r, q.noms[2]) };
    return q.conditions.filter(function (c) {
      const p = c[0].split('').map(function (k) { return P[k]; });
      return p.length === 2 ? Math.abs(G.distance(p[0], p[1]) - c[1] * MM) > MEP.geo.TOL.longueur : Math.abs(G.deg(p[0], p[1], p[2]) - c[1]) > MEP.geo.TOL.angle;
    }).map(function (c) {
      const p = c[0].split('').map(function (k) { return P[k]; }), mesure = p.length === 2 ? G.mesure(p[0], p[1]) : deg(Math.round(G.deg(p[0], p[1], p[2])));
      const nom = T.nommer(q, p.length === 2 ? c[0] : 'l’angle de sommet ' + c[0][1]);
      return nom + ' mesure ' + mesure + (c[2] ? ' : ce n’est pas la bonne mesure' : ' au lieu de ' + (p.length === 2 ? G.cm(c[1], 1) : deg(c[1])));
    });
  };

  /* ---------- Correction animée ---------- */

  const rapporteur = function (q, s) { return { x: q.P[s][0], y: q.P[s][1], rotation: MEP.normaliser(q.cap) }; };
  const bout = function (q, s) { return MEP.geo.polaire(q.P[s], 200, MEP.g3.cap(q.P[s], q.P.C)); };
  T.etapeAngle = function (q, s, mesure) {
    const autre = s === 'A' ? 'B' : 'A';
    return { texte: T.nommer(q, 'Le centre du rapporteur se pose en ' + s + ', un zéro sur [' + s + autre + ']. On trace une demi-droite qui forme un angle de ' + mesure + '° avec [' + s + autre + '].'),
      instruments: { rapporteur: rapporteur(q, s) }, objets: [{ type: 'demi-droite', a: q.P[s], b: bout(q, s) }] };
  };
  const relier = function (q, texte) { const G = MEP.g3, P = q.P; return { texte: T.nommer(q, texte + ' On trace le triangle ABC.'), objets: [G.point(P.C, q.noms[2]), G.seg(P.A, P.C), G.seg(P.B, P.C)] }; };
  // methode : 'deux' (deux angles), 'A' ou 'B' (un angle, puis une longueur sur son côté), 'arcs' (deux longueurs)
  T.etapes = function (q) {
    const G = MEP.g3, P = q.P, m = q.methode;
    if (m === 'arcs') { const L = {}; q.noms.forEach(function (n, i) { L[n] = P['ABC'[i]]; }); return G.etapesTriangle(L, q.noms[0], q.noms[1], q.noms[2]); }
    if (m === 'deux') return [T.etapeAngle(q, 'A', q.a), T.etapeAngle(q, 'B', q.b), relier(q, 'Les deux demi-droites se coupent en C.')];
    const droit = q.a === 90 && m === 'A', autre = m === 'A' ? 'B' : 'A';
    const debut = droit ? { texte: T.nommer(q, 'Le coin de l’équerre se pose en A, un côté de l’angle droit le long de [AB]. On trace la perpendiculaire.'), instruments: { equerre: G.equerre(P.A, P.B, P.C) }, objets: [{ type: 'demi-droite', a: P.A, b: G.vers(P.A, 170, G.cap(P.A, P.C)), bord: 'equerre' }] } : T.etapeAngle(q, m, m === 'A' ? q.a : q.b);
    return [debut, { texte: T.nommer(q, 'Sur cette demi-droite, on place C à ' + G.mesure(P[m], P.C) + ' de ' + m + ', avec la règle graduée.'), instruments: { regle: G.regle(P[m], P.C) }, objets: [G.point(P.C, q.noms[2])] },
      Object.assign(relier(q, 'Le point C est placé.'), { objets: [G.seg(P[autre], P.C), G.seg(P[m], P.C)] })];
  };

  /* ---------- Exercice complet ---------- */

  T.construction = function (exo) {
    const G = MEP.g3, dire = function (q, r) { return G.direFautes(T.fautes(q, r)); };
    return G.construire(Object.assign({
      modules: G.modules.concat('exercices/communs/5G2figures', 'exercices/communs/5G2construire'),
      remarques: {
        vide: function (q) { return 'Il faut placer le point ' + q.noms[2] + ' !'; },
        absent: function (q) { return 'Je ne vois pas le point ' + q.noms[2] + ' ! Marque-le avec le crayon, en mode « Point ».'; },
        confondus: function (q) { return 'Le point ' + q.noms[2] + ' est sur la droite (' + q.noms[0] + q.noms[1] + ') : il faut un vrai triangle !'; }
      },
      messages: { une: dire, deux: dire },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const C = G.place(r, q.noms[2]);
        if (!C) return 'absent';
        if (MEP.geo.distanceDroite(C, q.P.A, q.P.B) < 8) return 'confondus';
        return G.CODES[T.fautes(q, r).length];
      },
      plan: function (q) {
        const P = {};
        q.noms.forEach(function (n, i) { P[n] = q.P['ABC'[i]]; });
        return { outils: exo.outilsPlan, modes: ['point', 'demi-droite', 'segment'], noms: [q.noms[2]], objets: [G.seg(q.P.A, q.P.B)].concat(G.donnes(P, q.noms.slice(0, 2), [360, 60])) };
      },
      etapes: T.etapes,
      consigne: function (q) {
        const h = MEP.html, nature = q.nature ? 'Le triangle ABC est ' + q.nature + '. ' : '';
        return [h('p', {}, G.lier(T.nommer(q, nature + 'Le côté [AB] est déjà tracé en vraie grandeur. Place le point C en respectant les données :')))].concat(lignes(q).map(function (t) { return T.dire(G.lier(T.nommer(q, t))); }));
      },
      explication: function (q) { return T.nommer(q, q.dit); }
    }, exo));
  };
  T.OUTILS = ['crayon', 'gomme', 'regle', 'rapporteur', 'compas'];
  T.PRATIQUE = 'Dans la feuille : trace une demi-droite avec le crayon, du sommet jusqu’à la graduation voulue du rapporteur. Le crayon s’accroche au croisement des tracés.';
  // Dessin de l'aide : [EF] tracé, deux demi-droites qui se coupent en G.
  T.aideDeux = function (zone, etapes) {
    T.triangle(zone, { noms: ['G', 'F', 'E'], angles: [80, 35, 65], textes: { 1: '35°', 2: '65°' } }, 'Triangle EFG : 65 degrés en E, 35 degrés en F', 'schema');
    T.phrases(zone, etapes);
    zone.append(MEP.html('p', {}, T.PRATIQUE));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
