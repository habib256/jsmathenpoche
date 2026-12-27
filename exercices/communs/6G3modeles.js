/*
 * exercices/communs/6G3modeles.js — modèles d’exercices : triangles à construire, quatrième sommet
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chaque modèle reçoit ce qui est propre à l'exercice et renvoie l'exercice complet (voir 6G3construire.js).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {};
  const h = MEP.html;

  // Triangle EFG de l'aide : [EF] tracé, deux arcs qui se coupent en G.
  G.dessinArcs = function (zone) {
    const E = [90, 150], F = [270, 150], O = G.sommet(E, F, 120, 150, -1), svg = G.feuille(zone, [0, 0, 360, 185], 'Triangle EFG : deux arcs de cercle, de centres E et F, se coupent en G', 'schema');
    G.dessiner(svg, { points: { E: E, F: F, G: O }, polygones: ['EFG'], mesures: { EF: G.cm(6, 0), EG: G.cm(4, 0), FG: G.cm(5, 0) }, lettres: { G: [0, -28] } });
    [G.arc(E, O, 18), G.arc(F, O, 18)].forEach(function (a) {
      const p = [a.depart, a.depart + a.balayage].map(function (d) { return MEP.polaire(a.centre[0], a.centre[1], a.rayon, d).map(function (v) { return v.toFixed(1); }).join(' '); });
      MEP.svg('path', { 'class': 'arc', d: 'M' + p[0] + 'A' + a.rayon.toFixed(1) + ' ' + a.rayon.toFixed(1) + ' 0 0 1 ' + p[1] }, svg);
    });
  };
  G.aideTriangle = function (zone, debut) {
    G.dessinArcs(zone);
    G.liseAide(zone, 'Exemple : EFG avec EF = ' + G.cm(6, 0) + ', EG = ' + G.cm(4, 0) + ' et FG = ' + G.cm(5, 0) + '.', [
      debut || 'Le côté [EF] est déjà tracé : on part de lui.',
      'G est à ' + G.cm(4, 0) + ' de E. Écarte le compas de ' + G.cm(4, 0) + ' sur la règle graduée, place la pointe en E et trace un arc.',
      'G est à ' + G.cm(5, 0) + ' de F. Écarte le compas de ' + G.cm(5, 0) + ', place la pointe en F et trace un autre arc.',
      'G est au croisement des deux arcs.'], G.PRATIQUE);
  };

  /* ---------- [AB] est tracé, placer C ---------- */

  // exo.tirer : { A, B, C, l } ; exo.dessus : C doit être au-dessus de [AB]
  G.placerSommet = function (exo) {
    return G.construire(Object.assign({
      remarques: { vide: 'Il faut construire le point C !', absent: 'Je ne vois pas le point C ! Marque-le avec le crayon, en mode « Point ».', dessous: 'Le point C doit se trouver au-dessus de la base [AB] !' },
      messages: {
        echange: 'Faux ! Tu as échangé les longueurs AC et BC.',
        une: function (q, r) { return G.direFautes(G.fautesSommet(q, r)); },
        deux: function (q, r) { return G.direFautes(G.fautesSommet(q, r)); }
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const C = G.place(r, 'C');
        if (!C) return 'absent';
        if (exo.dessus && MEP.geo.versInstrument({ x: q.A[0], y: q.A[1], rotation: G.cap(q.A, q.B) }, C)[1] > 0) return 'dessous';
        const f = G.fautesSommet(q, r);
        if (f.length === 2 && !G.fautes({ A: q.A, B: q.B, C: C }, { AC: q.l.BC, BC: q.l.AC }).length) return 'echange';
        return G.CODES[f.length];
      },
      plan: function (q) { return { objets: [{ type: 'segment', a: q.A, b: q.B }].concat(G.donnes(q, ['A', 'B'], [360, 60])), noms: ['C'] }; },
      etapes: function (q) { return G.etapesTriangle(q, 'A', 'B', 'C'); },
      explication: function (q) { return 'C est à ' + G.cm(q.l.AC, 1) + ' de A et à ' + G.cm(q.l.BC, 1) + ' de B : il est au croisement de deux arcs de cercle, de centres A et B.'; },
      aide: function (zone) { G.aideTriangle(zone); }
    }, exo));
  };
  G.fautesSommet = function (q, r) { return G.fautes({ A: q.A, B: q.B, C: G.place(r, 'C') }, { AC: q.l.AC, BC: q.l.BC }); };

  /* ---------- Placer tous les sommets ---------- */

  // q : noms (ordre des points), P (une figure juste), l { AB: millimètres }, droit 'BAC' ou absent
  G.placerTout = function (exo) {
    const dire = function (q, r) { return G.direFautes(G.fautes(G.releve(r, {}, q.noms), q.l, q.droit)); };
    return G.construire(Object.assign({
      remarques: {
        vide: 'Il faut construire la figure !',
        absent: function (q, r) { return G.direManque(G.manquants(r, q.noms)) + ' Marque les sommets avec le crayon, en mode « Point ».'; },
        confondus: 'Deux sommets sont presque au même endroit : déplace-toi pour avoir une vraie figure !'
      },
      messages: { une: dire, deux: dire, trois: dire },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const P = G.releve(r, {}, q.noms);
        if (!P) return 'absent';
        if (G.confondus(P, q.noms)) return 'confondus';
        return G.CODES[G.fautes(P, q.l, q.droit).length];
      },
      plan: function (q) { return { noms: q.noms }; }
    }, exo));
  };

  /* ---------- Quatrième sommet d'un rectangle ou d'un carré ---------- */

  // q : nom 'PSRX' (dans l'ordre du contour, X à placer), P { P, S, R, X par leurs lettres }
  G.tirerRectangle = function (alea, numero, larg, haut) { // larg, haut : () -> millimètres
    const l = alea.lettres(4);
    for (;;) {
      const a = larg() * 3, b = haut(a / 3) * 3, cap = numero > 3 ? alea.signe() * alea.entier(8, 35) : 0;
      const u = MEP.polaire(0, 0, a, cap), v = MEP.polaire(0, 0, b, cap - 90), S = [360 - (u[0] + v[0]) / 2, 210 - (u[1] + v[1]) / 2];
      const pts = [[0, 1], [0, 0], [1, 0], [1, 1]].map(function (k) { return G.arrondi([S[0] + k[0] * u[0] + k[1] * v[0], S[1] + k[0] * u[1] + k[1] * v[1]]); });
      if (!G.dedans(pts, 45)) continue;
      // Question 3 : l'angle droit donné est en bas à droite.
      const tour = numero === 3 ? [pts[1], pts[2], pts[3], pts[0]] : pts, P = {};
      l.forEach(function (n, i) { P[n] = tour[i]; });
      return { nom: l.join(''), P: P };
    }
  };
  G.quatrieme = function (exo) {
    const X = function (q) { return q.nom[3]; };
    return G.construire(Object.assign({
      remarques: { vide: function (q) { return 'Il faut construire le point ' + X(q) + ' !'; }, absent: function (q) { return G.direManque([X(q)]) + ' Marque-le avec le crayon, en mode « Point ».'; } },
      messages: { presque: function (q) { return 'Presque ! Le point ' + X(q) + ' n’est pas tout à fait au bon endroit : sois plus précis.'; }, faux: 'Faux !' },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const p = G.place(r, X(q));
        if (!p) return 'absent';
        const d = G.distance(p, q.P[X(q)]);
        return d <= MEP.geo.TOL.position ? 'juste' : d <= 15 ? 'presque' : 'faux';
      },
      plan: function (q) {
        const n = q.nom, c = G.centre(n.split('').map(function (k) { return q.P[k]; }));
        return { outils: exo.outilsPlan, modes: exo.modesPlan, noms: [X(q)], objets: [G.seg(q.P[n[1]], q.P[n[0]]), G.seg(q.P[n[1]], q.P[n[2]])].concat(G.donnes(q.P, n.slice(0, 3).split(''), c)) };
      },
      consigne: function (q) { return 'Place le point ' + X(q) + ' pour que le quadrilatère ' + q.nom + ' soit un ' + exo.nature + (exo.outilsPlan.indexOf('compas') < 0 ? '. Utilise la règle et l’équerre.' : '. Utilise seulement le compas et le crayon.'); }
    }, exo));
  };
  // Au compas : le quatrième sommet est au croisement de deux arcs.
  G.etapesQuatrieme = function (carre) {
    return function (q) {
      const n = q.nom, P = q.P[n[0]], S = q.P[n[1]], R = q.P[n[2]], X = q.P[n[3]];
      const prendre = function (a, b) { return { texte: 'On prend l’écartement ' + n[a] + n[b] + ' avec le compas.', instruments: { compas: G.compas(q.P[n[a]], q.P[n[b]]) } }; };
      const tracer = function (c, k, suite) { return { texte: 'Pointe en ' + n[k] + ', on trace un arc' + suite, instruments: { compas: G.compas(c, X) }, objets: [G.arc(c, X)] }; };
      return [prendre(1, 2), tracer(P, 0, '.')].concat(carre ? [] : [prendre(1, 0)], [tracer(R, 2, carre ? ', avec le même écartement.' : '.'),
        { texte: 'Les deux arcs se coupent en ' + n[3] + '.', objets: [G.point(X, n[3]), G.seg(R, X), G.seg(X, P)] }]);
    };
  };
  G.dessinQuatrieme = function (zone, carre) {
    const l = carre ? 110 : 180, P = { E: [90, 40], F: [90, 150], G: [90 + l, 150], H: [90 + l, 40] }, svg = G.feuille(zone, [0, 0, 360, 185], (carre ? 'Carré' : 'Rectangle') + ' EFGH dont le sommet H est au croisement de deux arcs', 'schema');
    G.dessiner(svg, { points: P, segments: ['EF', 'FG'], tirets: ['GH', 'HE'], droits: ['EFG'], centre: [90 + l / 2, 95] });
    [G.arc(P.E, P.H, 12), G.arc(P.G, P.H, 14)].forEach(function (a) {
      const p = [a.depart, a.depart + a.balayage].map(function (d) { return MEP.polaire(a.centre[0], a.centre[1], a.rayon, d).map(function (v) { return v.toFixed(1); }).join(' '); });
      MEP.svg('path', { 'class': 'arc', d: 'M' + p[0] + 'A' + a.rayon + ' ' + a.rayon + ' 0 0 1 ' + p[1] }, svg);
    });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
