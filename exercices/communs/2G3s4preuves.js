/*
 * 2G3s4preuves.js — preuves à compléter et figures à déplacer (2G3, série 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après 2G3s1vecteurs.js. W.exercice(base) = V.exercice(base), avec en plus des listes (W.liste), des nombres et des longueurs.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const V = MEP.vecteurs2G3, W = MEP.preuves2G3 = {};
  const dans = function (l, v) { return l.indexOf(v) >= 0; }, retourne = V.retourne;
  W.MODULES = V.MODULES.concat('figure-dynamique', 'exercices/communs/2G3s4preuves');
  W.REMARQUES = { accord: 'Vérifie l’orthographe et l’accord des mots !', liste: 'Il faut choisir la propriété !', autre: 'C’est vrai, mais ce n’est pas ce que cette ligne permet de démontrer !' };

  /* ---------- Réponses ---------- */

  const FAUTES = { 'parallélogramme': ['parallelograme', 'paralelogramme', 'paralellogramme', 'paralelograme'], milieu: ['millieu'], diagonales: ['diagonale'], 'opposés': ['opposé', 'oposés'], 'symétriques': ['symétrique'] };
  // Les mots mal orthographiés que l'original acceptait restent acceptés.
  W.mot = function (champ, mot, faux) { return V.mot(champ, [mot].concat(FAUTES[mot] || []), [], faux); };
  W.liste = function (champ, bon, choix) {
    return { genre: 'liste', champs: [champ], sol: [bon], choix: V.un(champ, choix), justes: [], faux: choix.filter(function (c) { return c[0] !== bon; }).map(function (c) { return [c[0]]; }), juger: function (v) { return v[0] === bon ? 'juste' : 'faux'; } };
  };
  W.nombre = function (champ, n) {
    return { genre: 'nombre', champs: [champ], sol: [String(n)], justes: [], faux: [[String(n + 1)], ['1'], ['0']], juger: function (v) { return /^0*\d+(,0*)?$/.test(v[0]) && Number(v[0].replace(',', '.')) === n ? 'juste' : 'faux'; } };
  };
  // Deux segments, dans n'importe quel ordre et n'importe quel sens.
  W.segments = function (champs, s, noms) {
    const c = function (t) { return '[' + t + ']'; }, un = function (v) { return /^\[[A-Z]{2}\]$/.test(v) && v[1] !== v[2]; }, rang = function (v) { return s.map(function (t) { return t === v.slice(1, 3) || retourne(t) === v.slice(1, 3); }).indexOf(true); };
    return { genre: 'segment', champs: champs, sol: s.map(c), justes: [[c(s[1]), c(s[0])], [c(retourne(s[0])), c(retourne(s[1]))]], faux: [[c(s[0]), c(s[0])], [c(s[0]), c(noms[0] + noms[1])], [c(s[0][0] + s[1][0]), c(s[1])], [s[0], s[1]]],
      juger: function (v) {
        if (!v.every(un)) return 'crochets';
        const r = v.map(rang);
        if (r[0] === r[1] && r[0] >= 0) return { code: 'faux', fautes: [champs[1]] };
        const f = champs.filter(function (n, i) { return r[i] < 0; });
        return f.length ? { code: 'faux', fautes: f } : 'juste';
      } };
  };
  // Des réponses citées une par une : justes [[…], …] (la première est la solution), remarques { code: [[…], …] }.
  W.parmi = function (genre, champs, justes, faux, remarques) {
    const est = function (l, v) { return l.some(function (x) { return x.join() === v.join(); }); }, codes = Object.keys(remarques || {});
    return { genre: genre, champs: champs, sol: justes[0], justes: justes.slice(1), faux: faux.concat(codes.reduce(function (l, c) { return l.concat(remarques[c]); }, [])),
      juger: function (v) {
        if (est(justes, v)) return 'juste';
        const c = codes.filter(function (n) { return est(remarques[n], v); })[0];
        return c || { code: 'faux', fautes: champs.filter(function (n, i) { return !justes.some(function (j) { return j[i] === v[i] && (champs.length < 2 || i === 0 || j[0] === v[0]); }); }) };
      } };
  };
  W.exercice = function (base) {
    const exo = V.exercice(Object.assign({ modules: W.MODULES }, base, { remarques: Object.assign({}, W.REMARQUES, base.remarques) })), avant = exo.saisie, verifier = exo.verifier, figure = exo.figure;
    exo.figure = function (q, zone, champ) { return figure(q, zone, champ && function (n) { return champ(n === 'figure-dynamique:outils' ? 'figure' : n); }); };
    exo.saisie = function (q) {
      const p = base.page(q), l = avant(q);
      p.items.forEach(function (i) {
        i.champs.forEach(function (c, k) {
          const g = i.genres ? i.genres[k] : i.genre;
          l.forEach(function (s) {
            if (!s.champs || !s.champs[c]) return;
            if (g === 'liste') s.champs[c] = { choix: i.choix[c], etiquette: 'Propriété à choisir' };
            if (g === 'nombre') Object.assign(s.champs[c], { max: 3, etiquette: 'Nombre' });
            if (g === 'longueur') Object.assign(s.champs[c], { max: 2, etiquette: 'Longueur, deux points' });
          });
        });
      });
      if (p.chiffres) l.forEach(function (s) { if (s.majuscules) s.touches = s.touches.concat(['0', '1', '2', '3', '4', '5']); });
      return l;
    };
    // Une seule liste non remplie : c'est elle qu'il faut signaler.
    exo.verifier = function (q, r) {
      const c = verifier(q, r), manque = c === 'incomplet' && base.page(q).items.some(function (i) { return i.champs.some(function (n) { return i.choix && i.choix[n] && !r[n]; }); });
      return manque ? 'liste' : c;
    };
    return exo;
  };

  // Comme V.vec. o.autre : égalités vraies, mais qui ne suivent pas de ce que dit la ligne (remarque) ; o.justes : autres écritures acceptées.
  W.vec = function (points, champ, valeur, eviter, o) {
    const i = V.vec(points, champ, valeur, eviter), autre = o.autre || [], justes = o.justes || [];
    const juger = function (v) { return dans(justes, v[0]) ? 'juste' : dans(autre, v[0]) ? 'autre' : i.juger(v); }, faux = i.faux, bons = i.justes, seul = function (x) { return [x]; };
    return Object.assign({}, i, { juger: juger, faux: faux.concat(autre.map(seul)), justes: bons.filter(function (v) { return juger(v) === 'juste'; }).concat(justes.map(seul)) });
  };

  /* ---------- Figures à déplacer (repère de l'original : x de -9 à 8, y de -5 à 6) ---------- */

  W.ici = function (p) { return [36 + 36 * (p[0] + 9), 18 + 36 * (6 - p[1])]; };
  W.point = function (p) { const c = W.ici(p); return ['point', c[0], c[1]]; };
  W.plus = function (p, a, b, k) { return [p[0] + (k || 1) * (b[0] - a[0]), p[1] + (k || 1) * (b[1] - a[1])]; };
  W.dans = function (l) { return l.every(function (p) { return p[0] >= -8 && p[0] <= 7 && p[1] >= -4 && p[1] <= 5; }); };
  W.distance = function (p, a, b) { return b ? Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]) : Math.hypot(p[0] - a[0], p[1] - a[1]); };
  W.ecartes = function (l, d) { return l.every(function (p, i) { return l.slice(i + 1).every(function (m) { return W.distance(p, m) >= d; }); }); };
  // Des points à coordonnées entières dont les trois premiers font un triangle bien ouvert.
  W.tirer = function (alea, n, hauteur, garder) {
    for (;;) {
      const P = [];
      while (P.length < n) P.push([alea.entier(-9, 8), alea.entier(-4, 6)]);
      const t = [0, 1, 2].every(function (i) { const a = P[(i + 1) % 3], b = P[(i + 2) % 3]; return W.distance(a, b) && W.distance(P[i], a, b) > hauteur; });
      const r = t && garder(P);
      if (r) return r;
    }
  };
  W.ouvert = function (a, b, c, h) { return function (g) { return g.distance(a, b + c) > h && g.distance(b, a + c) > h && g.distance(c, a + b) > h; }; };
  W.observer = function (f) { return function (zone) { MEP.creerFigure(zone, f); }; };
})(typeof window !== 'undefined' ? window : global);
