/*
 * 4G3s2ex3.js — « Déterminer la distance »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G3commun', 'exercices/communs/4G3distances', 'exercices/communs/4G3schemas'];
  const valeur = function (q) { return q.lignes[q.i].d; }; // en centièmes de centimètre
  const centiemes = function (a, b) { return Math.round(MEP.g3.distance(a, b) * 100 / 30); };
  const rayons = function (q) { return [].concat.apply([], q.lignes.map(function (l) { return (l.d ? [l.pied] : []).concat(l.obliques); })); };
  // Place des longueurs : à côté de leur segment, sans toucher un autre trait ni une autre longueur. false si c'est impossible.
  const LARGEUR = 38, HAUTEUR = 12;
  const croise = function (c, a, b, w, ht) { // le segment ab passe-t-il dans le rectangle de centre c ?
    for (let k = 0; k <= 60; k++) { const x = a[0] + (b[0] - a[0]) * k / 60, y = a[1] + (b[1] - a[1]) * k / 60; if (Math.abs(x - c[0]) < w && Math.abs(y - c[1]) < ht) return true; }
    return false;
  };
  const placer = function (q, traits) {
    const pris = [], libre = function (c, w, ht) {
      return c[0] > w + 4 && c[0] < 716 - w && c[1] > ht + 4 && c[1] < 416 - ht && !traits.some(function (t) { return croise(c, t[0], t[1], w, ht); }) && !pris.some(function (p) { return Math.abs(p[0] - c[0]) < p[2] + w + 4 && Math.abs(p[1] - c[1]) < p[3] + ht + 4; });
    };
    const poser = function (choix, w, ht) { for (let i = 0; i < choix.length; i++) if (libre(choix[i], w, ht)) { pris.push([choix[i][0], choix[i][1], w, ht]); return choix[i]; } return null; };
    const ok = rayons(q).every(function (r) {
      const c = MEP.direction(q.A, r.p), n = MEP.polaire(0, 0, 1, c + 90), d = LARGEUR * Math.abs(n[0]) + HAUTEUR * Math.abs(n[1]) + 5, choix = [];
      [0.6, 0.5, 0.7, 0.4, 0.8].forEach(function (t) { [1, -1].forEach(function (s) { choix.push([q.A[0] + t * (r.p[0] - q.A[0]) + s * d * n[0], q.A[1] + t * (r.p[1] - q.A[1]) + s * d * n[1]]); }); });
      return r.ou = poser(choix, LARGEUR, HAUTEUR);
    });
    return ok && q.lignes.every(function (l) {
      const choix = [];
      [0, 1].forEach(function (f) { [1, -1].forEach(function (c) { choix.push(MEP.q3.nomDroite(l.H, l.cap, f, c)); }); });
      return l.ou = poser(choix, 18, 12);
    }) && !!(q.lettre = poser([24, 28, 34].reduce(function (t, r) { for (let a = 0; a < 360; a += 15) t.push(MEP.polaire(q.A[0], q.A[1], r, a + 270)); return t; }, []), 11, 11));
  };
  const tirer = function (numero, alea) {
    const Q = MEP.q3, G = MEP.g3, n = numero < 6 ? 1 : numero < 8 ? 2 : 3;
    for (;;) {
      const depart = numero === 1 ? alea.un([90, 270]) : numero === 2 ? alea.un([0, 180]) : alea.un([0, 90, 180, 270]) + alea.entier(18, 72);
      const q = { nom: alea.un('ABCD'.split('')), i: alea.entier(0, n - 1), lignes: [], A: null }, zero = numero === 5;
      q.A = [360 + alea.entier(-120, 120), 210 + alea.entier(-90, 90)];
      for (let k = 0; k < n; k++) {
        const c = depart + (n === 2 ? k * alea.entier(95, 180) : k * 120 + (k ? alea.entier(-18, 18) : 0)), d = zero ? 0 : alea.entier(70, n === 1 ? 210 : 150), H = Q.polaire(q.A, d, c), l = { nom: n === 1 ? '(d)' : '(d' + (k + 1) + ')', cap: ((c + 90) % 180 + 180) % 180, H: H, d: zero ? 0 : centiemes(q.A, H), obliques: [] };
        const cote = alea.signe();
        (n === 1 ? [1, -1] : k === q.i || n === 2 ? [cote] : []).forEach(function (s) { const p = Q.polaire(H, s * alea.entier(75, zero ? 200 : 150), c + 90); l.obliques.push({ p: p, d: centiemes(q.A, p) }); });
        l.pied = { p: H, d: l.d };
        // Le petit carré se met du côté libre.
        l.coin = l.obliques.length === 1 && Math.abs(((MEP.direction(H, l.obliques[0].p) - l.cap) % 360 + 540) % 360 - 180) < 90 ? 180 : 0;
        q.lignes.push(l);
      }
      const r = rayons(q);
      if (!G.dedans(r.map(function (x) { return x.p; }).concat([q.A]), 30)) continue;
      const v = r.map(function (x) { return x.d; }), traits = r.map(function (x) { return [q.A, x.p]; }).concat(q.lignes.map(function (l) { return Q.bouts(l.H, l.cap); }));
      if (v.some(function (x, i) { return v.indexOf(x) !== i; })) continue;
      if (r.some(function (x) { return q.lignes.some(function (l) { const u = Q.surLigne([l.H, l.cap]); return Q.ecart(x.p, u[0], u[1]) > 1.5 && (Q.ecart(x.p, u[0], u[1]) < 22 || dela(q.A, x.p, l)); }); })) continue;
      if (q.lignes.some(function (l) { return l.d && l.obliques.some(function (o) { return o.d < l.d + 30; }); })) continue;
      if (!placer(q, traits)) continue;
      return q;
    }
  };
  // p est-il de l'autre côté de la droite l que A ?
  const dela = function (A, p, l) { const u = [A[0] - l.H[0], A[1] - l.H[1]]; return u[0] * (p[0] - l.H[0]) + u[1] * (p[1] - l.H[1]) < 0; };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return {
      id: '4G3s2ex3',
      titre: 'Déterminer la distance',
      questions: 10,
      essais: 2,
      modules: ['figures', 'nombres', 'champs'],
      remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !' },
      messages: { oblique: 'Faux ! Ce segment n’est pas perpendiculaire à la droite.', autre: 'Faux ! C’est la distance à une autre droite.', faux: 'Faux !' },
      tirer: function (numero, alea) { return tirer(numero, alea); },
      consigne: function (q) { return 'D’après la figure, la distance du point ' + q.nom + ' à la droite ' + q.lignes[q.i].nom + ' est égale à {reponse} cm.'; },
      saisie: { type: 'champs', touches: Q.PAVE, max: 6 },
      verifier: function (q, r) {
        const c = Q.jugerNombre(r, valeur(q), 0);
        if (c !== 'faux') return c;
        const est = function (v) { return Q.jugerNombre(r, v, 0) === 'juste'; };
        if (q.lignes.some(function (l) { return l.d && est(l.d); })) return 'autre';
        return q.lignes.some(function (l) { return l.obliques.some(function (o) { return est(o.d); }); }) ? 'oblique' : 'faux';
      },
      solution: function (q) { return MEP.decimal(valeur(q), 2).texte(); },
      exemples: function (q) {
        const l = [['0,1', 'faux'], [',,', 'ecriture']], t = function (v) { return MEP.decimal(v, 2).texte(); };
        q.lignes.forEach(function (x, i) { x.obliques.forEach(function (o) { l.push([t(o.d), 'oblique']); }); if (i !== q.i) l.push([t(x.d), 'autre']); });
        return l;
      },
      explication: function (q) { const l = q.lignes[q.i]; return l.d ? 'La distance de ' + q.nom + ' à ' + l.nom + ' se lit sur le segment perpendiculaire à ' + l.nom + ' : ' + MEP.decimal(l.d, 2).texte() + ' cm.' : 'Le point ' + q.nom + ' est sur la droite ' + l.nom + ' : la distance est égale à 0 cm.'; },
      figure: function (q, zone) {
        const s = G.feuille(zone, [0, 0, 720, 420], 'Le point ' + q.nom + ', des droites et des segments avec leurs longueurs'), dessiner = function (corrige) {
          MEP.vider(s);
          q.lignes.forEach(function (l) { const b = Q.bouts(l.H, l.cap); MEP.svg('path', { 'class': 'trait', d: 'M' + b[0].join(' ') + 'L' + b[1].join(' ') }, s); });
          rayons(q).forEach(function (r) { MEP.svg('path', { 'class': 'trait', d: 'M' + q.A.join(' ') + 'L' + r.p.join(' ') }, s); MEP.croix(r.p[0], r.p[1], s); });
          q.lignes.forEach(function (l) {
            if (!l.d) return;
            const a = MEP.polaire(0, 0, 14, l.cap + (l.coin || 0)), b = MEP.polaire(0, 0, 14, MEP.direction(l.H, q.A));
            MEP.svg('path', { 'class': 'trait codage', d: 'M' + [[l.H[0] + a[0], l.H[1] + a[1]], [l.H[0] + a[0] + b[0], l.H[1] + a[1] + b[1]], [l.H[0] + b[0], l.H[1] + b[1]]].map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') }, s);
          });
          const c = q.lignes[q.i];
          if (corrige && c.d) MEP.svg('path', { 'class': 'marque', d: 'M' + q.A.join(' ') + 'L' + c.H.join(' ') }, MEP.svg('g', { 'class': 'reponse-svg corrige' }, s));
          MEP.croix(q.A[0], q.A[1], s);
          rayons(q).forEach(function (r) { G.ecrire(r.ou, MEP.decimal(r.d, 2).texte() + ' cm', s); });
          q.lignes.forEach(function (l) { G.ecrire(l.ou, l.nom, s); });
          MEP.lettre(q.lettre[0], q.lettre[1], q.nom, s);
        };
        dessiner(false);
        return { corriger: function () { dessiner(true); } };
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.distance(), 'La distance d’un point M à une droite (d) est la longueur du plus court chemin entre M et (d).',
          ['La perpendiculaire à (d) passant par M coupe (d) en H : on cherche l’angle droit.', 'La distance de M à (d) est la longueur MH.', 'MN est plus longue que MH : ce n’est pas la distance.'], 'Cas particulier : si M est sur (d), la distance est égale à 0.');
      }
    };
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
