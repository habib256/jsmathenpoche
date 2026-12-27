/*
 * exercices/communs/6G3construire.js — construire des triangles et des quadrilatères aux instruments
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
  const G = MEP.g3 = MEP.g3 || {};
  const MM = 3; // 1 mm sur la feuille

  /* ---------- Tirages et calculs ---------- */

  const arrondi = G.arrondi = function (p) { return p.map(function (v) { return Math.round(v * 100) / 100; }); };
  const vers = G.vers = function (p, d, cap) { return arrondi(MEP.polaire(p[0], p[1], d, cap)); };
  G.dedans = function (pts, marge) { return pts.every(function (p) { return p[0] >= marge && p[0] <= 720 - marge && p[1] >= marge && p[1] <= 420 - marge; }); };
  // Troisième sommet, à da de a et à db de b ; cote -1 : au-dessus si a est à gauche de b.
  G.sommet = function (a, b, da, db, cote) {
    const c = G.distance(a, b), x = (da * da + c * c - db * db) / (2 * c), h2 = da * da - x * x;
    if (h2 <= 0) return null;
    const y = Math.sqrt(h2) * cote, u = [(b[0] - a[0]) / c, (b[1] - a[1]) / c];
    return arrondi([a[0] + u[0] * x - u[1] * y, a[1] + u[1] * x + u[0] * y]);
  };
  // Triangle bien ouvert (angles de 25° à 130°), entier dans la feuille. Longueurs en millimètres.
  G.tirerTriangle = function (alea, min, max, cap, bas) {
    for (;;) {
      const l = { AB: alea.entier(min, max), AC: alea.entier(min, max), BC: alea.entier(min, max) }, c = cap(), m = [360, bas];
      const A = vers(m, l.AB * MM / 2, c + 180), B = vers(m, l.AB * MM / 2, c), C = G.sommet(A, B, l.AC * MM, l.BC * MM, -1);
      // Deux longueurs presque égales : l'aimant du compas irait sur le mauvais point de la règle.
      if ([l.AB - l.AC, l.AB - l.BC, l.AC - l.BC].some(function (d) { return Math.abs(d) < 4; })) continue;
      if (C && G.lisible([A, B, C], 0.9, -0.64) && G.dedans([A, B, C], 48)) return { A: A, B: B, C: C, l: l };
    }
  };
  G.deg = function (a, s, b) { return Math.acos(Math.max(-1, Math.min(1, G.cosinus(a, s, b)))) * 180 / Math.PI; };
  G.mesure = function (a, b) { return G.cm(Math.round(G.distance(a, b) / MM), 1); };

  /* ---------- Lire la construction de l'élève ---------- */

  G.place = function (r, nom) { const o = r.objets.filter(function (t) { return t.type === 'point' && t.nom === nom; })[0]; return o ? o.p : null; };
  // Les points donnés et ceux que l'élève a placés ; null s'il en manque un.
  G.releve = function (r, donnes, noms) {
    const P = Object.assign({}, donnes);
    return noms.every(function (n) { P[n] = P[n] || G.place(r, n); return P[n]; }) ? P : null;
  };
  G.manquants = function (r, noms) { return noms.filter(function (n) { return !G.place(r, n); }); };
  // Chaque côté est couvert par un trait.
  G.estTrace = function (r, P, nom) {
    return nom.split('').every(function (n, i) {
      const a = P[n], b = P[nom[(i + 1) % nom.length]];
      return r.objets.some(function (o) { return /^(segment|droite|demi-droite)$/.test(o.type) && MEP.geo.surTrace(o, a) && MEP.geo.surTrace(o, b); });
    });
  };
  // longueurs { AB: millimètres } ; droit 'BAC' (angle droit en A). Renvoie une phrase par erreur.
  G.fautes = function (P, longueurs, droit) {
    const l = Object.keys(longueurs).filter(function (s) { return Math.abs(G.distance(P[s[0]], P[s[1]]) - longueurs[s] * MM) > MEP.geo.TOL.longueur; })
      .map(function (s) { return s + ' mesure ' + G.mesure(P[s[0]], P[s[1]]) + ' au lieu de ' + G.cm(longueurs[s], 1); });
    if (droit && !(Math.abs(G.deg(P[droit[0]], P[droit[1]], P[droit[2]]) - 90) <= MEP.geo.TOL.angle)) l.push('l’angle de sommet ' + droit[1] + ' n’est pas droit');
    return l;
  };
  G.CODES = ['juste', 'une', 'deux', 'trois', 'quatre'];
  G.direFautes = function (l) { return G.erreurs(l.length) + ' Sur ta figure, ' + l.join(' ; ') + '.'; };
  G.confondus = function (P, noms) { return noms.some(function (a, i) { return noms.some(function (b, j) { return i < j && G.distance(P[a], P[b]) < 15; }); }); };
  G.liste = function (noms) { return noms.length < 2 ? noms.join('') : noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1]; };
  G.direManque = function (noms) { return 'Je ne vois pas ' + (noms.length > 1 ? 'les points ' : 'le point ') + G.liste(noms) + ' !'; };
  G.ordre = function (noms) { return 'Le crayon, en mode « Point », nomme les points dans cet ordre : ' + noms.join(', puis ') + '.'; };

  /* ---------- Étapes de la correction ---------- */

  const cap = G.cap = function (a, b) { return MEP.direction(a, b); };
  G.seg = function (a, b, bord) { return { type: 'segment', a: a, b: b, bord: bord || null }; };
  G.droite = function (a, b, bord) { return { type: 'droite', a: a, b: b, bord: bord || null }; };
  G.point = function (p, nom) { return { type: 'point', p: p, nom: nom }; };
  G.arc = function (centre, p, demi) { return { type: 'arc', centre: centre, rayon: G.distance(centre, p), depart: cap(centre, p) - (demi || 14), balayage: 2 * (demi || 14) }; };
  G.cercle = function (centre, p) { return { type: 'arc', centre: centre, rayon: G.distance(centre, p), depart: cap(centre, p), balayage: 360 }; };
  G.regle = function (a, b) { return { x: a[0], y: a[1], rotation: MEP.normaliser(cap(a, b)) }; };
  G.compas = function (centre, p, ecart) { return { x: centre[0], y: centre[1], ecart: ecart || G.distance(centre, p), rotation: MEP.normaliser(cap(centre, p)) }; };
  // Équerre dont le coin est en s, un côté vers a et l'autre vers b.
  G.equerre = function (s, a, b) {
    const u = cap(s, a), v = cap(s, b), d = ((v - u) % 360 + 360) % 360;
    return { x: s[0], y: s[1], rotation: MEP.normaliser(d > 180 ? u : v) };
  };
  G.contour = function (P, nom) { return nom.split('').map(function (n, i) { return G.seg(P[n], P[nom[(i + 1) % nom.length]]); }); };
  // [ab] est tracé : on trouve le sommet c avec la règle graduée et le compas.
  G.etapesTriangle = function (P, a, b, c) {
    const A = P[a], B = P[b], C = P[c], reporter = function (p, centre) { // l'écartement se prend sur la règle, posée sur [ab]
      return { texte: 'On écarte le compas de ' + G.mesure(centre, p) + ' sur la règle graduée.', instruments: { regle: G.regle(A, B), compas: G.compas(A, B, G.distance(centre, p)) } };
    };
    const egaux = Math.abs(G.distance(A, C) - G.distance(B, C)) < 0.5;
    return [reporter(C, A), { texte: 'Pointe en ' + a + ', on trace un arc : ' + c + ' est à ' + G.mesure(A, C) + ' de ' + a + '.', instruments: { compas: G.compas(A, C) }, objets: [G.arc(A, C)] }]
      .concat(egaux ? [] : [reporter(C, B)], [{ texte: 'Pointe en ' + b + ', ' + (egaux ? 'avec le même écartement' : 'on trace un autre arc') + ' : ' + c + ' est à ' + G.mesure(B, C) + ' de ' + b + '.', instruments: { compas: G.compas(B, C) }, objets: [G.arc(B, C)] },
        { texte: 'Les deux arcs se coupent en ' + c + '. On trace [' + a + c + '] et [' + b + c + '].', objets: [G.point(C, c), G.seg(A, C), G.seg(B, C)] }]);
  };
  G.etapeSegment = function (P, a, b) {
    return { texte: 'On trace à la règle un segment [' + a + b + '] de ' + G.mesure(P[a], P[b]) + '.', instruments: { regle: G.regle(P[a], P[b]) }, objets: [G.point(P[a], a), G.point(P[b], b), G.seg(P[a], P[b], 'regle')] };
  };

  /* ---------- Exercice complet ---------- */

  // exo.plan(q) : options de MEP.creerPlan ; exo.etapes(q) : correction.
  G.POINT = { type: 'point' };
  G.lettreVers = function (p, centre, d) { const m = G.versExterieur(p, centre, d || 22); return [Math.round(m[0] - p[0]), Math.round(m[1] - p[1])]; };
  // Points donnés, avec leur nom écrit vers l'extérieur.
  G.donnes = function (P, noms, centre) { return noms.map(function (n) { return { type: 'point', p: P[n], nom: n, lettre: entre(P, noms, n) || G.lettreVers(P[n], centre) }; }); };
  // Entre deux points donnés, la lettre se met en biais : ni sur leur segment, ni sur sa perpendiculaire.
  const entre = function (P, noms, n) {
    const p = P[n], bouts = noms.filter(function (k) { return k !== n; });
    for (let i = 0; i < bouts.length; i += 1) for (let j = i + 1; j < bouts.length; j += 1) {
      const a = P[bouts[i]], b = P[bouts[j]];
      if (G.distance(a, p) + G.distance(p, b) - G.distance(a, b) > 0.5) continue;
      const m = MEP.polaire(0, 0, 22, MEP.direction(a, b) - 45);
      return [Math.round(m[0]), Math.round(m[1])];
    }
    return null;
  };
  G.construire = function (exo) {
    const moi = Object.assign({
      questions: 5,
      essais: 2,
      modules: G.modules,
      styles: ['instruments'],
      saisie: [],
      solution: function () { return undefined; },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, Object.assign({ outils: ['crayon', 'gomme', 'regle', 'compas'], modes: ['point', 'segment'] }, moi.plan(q)));
        return { lire: plan.lire, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      }
    }, exo, {
      consigne: function (q, champ) { const c = exo.consigne(q, champ); return typeof c === 'string' ? G.lier(c) : c.map(function (t) { return typeof t === 'string' ? G.lier(t) : t; }); },
      explication: function (q, r) { return G.lier(exo.explication ? exo.explication(q, r) : ''); }
    });
    return moi;
  };
  // « AB = 5 cm » ne se coupe pas en fin de ligne.
  G.lier = function (t) { const b = String.fromCharCode(160); return t.split(' = ').join(b + '=' + b); };
  G.modules = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire'];
  G.liseAide = function (zone, intro, etapes, fin) {
    const h = MEP.html;
    if (intro) zone.append(h('p', {}, intro));
    zone.append(h('ol', {}, etapes.map(function (t) { return h('li', {}, t); })));
    if (fin) zone.append(h('p', {}, fin));
  };
  G.PRATIQUE = 'Dans la feuille : écarte le compas avec sa poignée « écarter », trace l’arc avec « tracer ». Le crayon s’accroche au croisement des arcs.';

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
