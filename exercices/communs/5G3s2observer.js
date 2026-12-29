/*
 * exercices/communs/5G3s2observer.js — figures à déplacer et propriétés à compléter (5G3s2ex2, 5G3s3ex3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {}, O5 = MEP.g5o = MEP.g5o || {};
  const h = MEP.html, NOMS = ['A', 'B', 'C', 'D'];
  O5.COMMUNS = ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer', '5G3s2observer'];

  /* ---------- Figures qui gardent leur nature quand on les déplace ---------- */

  const plus = function (p, a, b) { return [p[0] + b[0] - a[0], p[1] + b[1] - a[1]]; };
  const FIGURES = {
    parallelogramme: { mobiles: ['A', 'B', 'C'], points: function (e) { return { A: e.A, B: e.B, C: e.C, D: plus(e.A, e.B, e.C) }; } },
    rectangle: { mobiles: ['A', 'B', 'C'], points: function (e) { const C = MEP.polaire(e.B[0], e.B[1], e.h, G.cap(e.A, e.B) + 90); return { A: e.A, B: e.B, C: C, D: plus(e.A, e.B, C) }; } },
    losange: { mobiles: ['A', 'B', 'C'], points: function (e) { const C = MEP.polaire(e.B[0], e.B[1], G.distance(e.A, e.B), G.cap(e.B, e.A) + e.t); return { A: e.A, B: e.B, C: C, D: plus(e.A, e.B, C) }; } },
    carre: { mobiles: ['A', 'B'], points: function (e) { return FIGURES.rectangle.points({ A: e.A, B: e.B, h: G.distance(e.A, e.B) }); } }
  };
  O5.points = function (genre, e) { const P = FIGURES[genre].points(e); P.O = G.milieu(P.A, P.C); return P; };
  // Figure centrée sur la feuille : longueurs en centimètres, angle en B, inclinaison.
  O5.placer = function (genre, ab, bc, angle, cap) {
    const A = [0, 0], B = MEP.polaire(0, 0, 30 * ab, cap), C = MEP.polaire(B[0], B[1], 30 * bc, genre === 'rectangle' || genre === 'carre' ? cap + 90 : cap + 180 + angle), m = G.milieu(A, C), v = function (p) { return G.arrondi([p[0] - m[0] + 360, p[1] - m[1] + 210]); };
    return genre === 'parallelogramme' ? { A: v(A), B: v(B), C: v(C) } : genre === 'rectangle' ? { A: v(A), B: v(B), h: 30 * bc } : genre === 'losange' ? { A: v(A), B: v(B), t: angle } : { A: v(A), B: v(B) };
  };
  O5.dedans = function (genre, e, marge) { const P = O5.points(genre, e); return G.dedans(NOMS.map(function (n) { return P[n]; }), marge); };
  O5.mm = function (P, s) { return Math.round(G.distance(P[s[0]], P[s[1]]) / 3); }; // longueur affichée, en millimètres
  O5.angle = function (P, n) { return Math.round(G.deg(P[n[0]], P[n[1]], P[n[2]])); };
  const bouger = function (genre) {
    return function (e, n, p) {
      const s = Object.assign({}, e);
      if (n === 'C' && genre === 'rectangle') { const u = MEP.polaire(0, 0, 1, G.cap(e.A, e.B) + 90); s.h = Math.round(((p[0] - e.B[0]) * u[0] + (p[1] - e.B[1]) * u[1]) * 100) / 100; }
      else if (n === 'C' && genre === 'losange') s.t = Math.round((G.cap(e.B, p) - G.cap(e.B, e.A)) * 100) / 100;
      else s[n] = G.arrondi(p);
      const P = O5.points(genre, s);
      return G.dedans(NOMS.map(function (x) { return P[x]; }), 18) && !G.confondus(P, NOMS) && G.distance(P.A, P.B) >= 30 && G.distance(P.B, P.C) >= 30 ? s : null;
    };
  };

  /* ---------- Exercice ---------- */

  // q : { genre, etat, but, voir: ['AB', 'OA', 'ABC'…], diagonales }  figure à déplacer ;
  //     { …, listes: { a: 'cle' }, attendu: { a: '1' }, lignes: ['Si …', 'alors ses {a}'] }  propriété à compléter ;
  //     { etat, attendus: { CD: nombre }, … }  mesures à écrire, à côté d'une figure fixe.
  // exo.juger(q, P) pour une figure déplacée, exo.LISTES : { cle: [['1', 'texte'], …] }
  O5.champs = function (q) { return Object.keys(q.attendu || q.attendus || {}); };
  O5.mobile = function (q) {
    return {
      etat: q.etat, but: q.but || q.etat, mobiles: FIGURES[q.genre].mobiles,
      points: function (e) { const P = O5.points(q.genre, e); if (!q.diagonales) delete P.O; return P; },
      bouger: bouger(q.genre),
      dessin: function () { return { polygones: ['ABCD'], segments: q.diagonales ? ['AC', 'BD'] : [], croix: (q.genre === 'carre' ? ['C'] : []).concat('D', q.diagonales ? 'O' : []) }; },
      mesures: function (P) { return q.voir.map(function (s) { return s.length === 2 ? s + ' = ' + G.mesure(P[s[0]], P[s[1]]) : 'angle ' + s + ' : ' + O5.angle(P, s) + '°'; }); }
    };
  };
  const figeFigure = function (q, zone, texte) { // même feuille, sans rien à déplacer
    const plan = MEP.creerPlan(zone, { outils: [], modes: [] });
    let g = MEP.svg('g', {}, plan.svg);
    ['.plan-barre', '.plan-reglages', '.plan-conseil'].forEach(function (s) { plan.element.querySelector(s).hidden = true; });
    const dessiner = function (plus) { G.dessiner(g, Object.assign({ points: O5.mobile(q).points(q.etat), polygones: ['ABCD'], segments: q.diagonales ? ['AC', 'BD'] : [], lettres: q.diagonales ? { O: O5.presDeO(q) } : {} }, plus)); };
    dessiner(q.dessin);
    return { lire: function () { return { gestes: 0, etat: q.etat }; }, corriger: function () { const p = g.parentNode; p.removeChild(g); g = MEP.svg('g', {}, p); dessiner(q.dessinFin); plan.element.querySelector('.plan-reglages').hidden = false; plan.element.querySelector('.plan-conseil').hidden = false; plan.animer([{ texte: texte }], true); }, bloquer: function () { plan.bloquer(); } };
  };
  O5.presDeO = function (q) {
    const P = O5.points(q.genre, q.etat), caps = NOMS.map(function (n) { return G.cap(P.O, P[n]); }), note = function (a) { return Math.min.apply(null, caps.map(function (c) { return Math.abs(MEP.geo.ecartAngle(a, c)); })); };
    let mieux = 0;
    for (let a = 0; a < 360; a += 5) if (note(a) > note(mieux)) mieux = a;
    return MEP.polaire(0, 0, 24, mieux).map(Math.round);
  };
  O5.exercice = function (exo) {
    const moi = G.construire(Object.assign({
      questions: 10,
      modules: G.modules.concat('champs', 'exercices/communs/6G3deplacer', 'exercices/communs/5G3s2observer'),
      verifier: function (q, r) {
        const c = r && r.champs || {}, noms = O5.champs(q);
        if (!noms.length) return !r || !r.gestes ? 'vide' : moi.juger(q, O5.points(q.genre, r.etat));
        const vides = noms.filter(function (n) { return !c[n]; }).length;
        if (vides) return vides === noms.length ? 'vide' : 'incomplet';
        if (q.attendus) return noms.some(function (n) { return /^0\d/.test(c[n]); }) ? 'zeros' : G.jugerLongueurs(O5.exacts(q), c);
        return moi.jugerPhrase ? moi.jugerPhrase(q, c) : noms.every(function (n) { return c[n] === q.attendu[n]; }) ? 'juste' : 'faux';
      },
      solution: function (q) { return q.attendu || q.attendus || {}; },
      reponseJuste: function (q) { return { gestes: O5.champs(q).length ? 0 : 1, etat: q.but || q.etat, champs: q.attendu || q.attendus || {} }; },
      etapes: function (q) { return [{ texte: q.attendus ? 'Regarde les mesures de la figure, deux par deux.' : q.attendu ? 'Relis les mesures de cette figure.' : 'Voici une figure qui convient.' }]; },
      saisie: function (q) {
        if (q.attendus) return { type: 'champs', touches: G.touchesNombre, max: 5, champs: O5.champs(q).reduce(function (s, n) { s[n] = { max: 5, etiquette: n }; return s; }, {}) };
        if (q.attendu) return { type: 'champs', champs: O5.champs(q).reduce(function (s, n) { s[n] = { choix: moi.LISTES[q.listes[n]], etiquette: 'À compléter' }; return s; }, {}) };
        return [];
      },
      figure: function (q, zone) {
        const f = q.attendus ? figeFigure(q, zone, moi.etapes(q)[0].texte) : G.deplacer(zone, O5.mobile(q));
        return { lire: function (lu) { const r = f.lire(''); return { gestes: r.gestes, etat: r.etat, champs: JSON.parse(JSON.stringify(typeof lu === 'object' && lu ? lu : {})) }; }, corriger: function () { f.corriger(moi.etapes(q)); }, bloquer: f.bloquer };
      },
      consigne: function (q, champ) {
        const l = q.intro.map(function (t) { return /\^/.test(t) ? G.phrase(G.lier(t), champ) : h('p', {}, G.lier(t)); });
        return l.concat((q.lignes || []).map(function (t) { return G.phrase(t, champ); }));
      }
    }, exo));
    return moi;
  };
  O5.exacts = function (q) { return Object.keys(q.attendus).reduce(function (s, n) { s[n] = MEP.lireNombre(q.attendus[n]).valeur; return s; }, {}); };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
