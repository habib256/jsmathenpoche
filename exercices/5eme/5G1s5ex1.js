/*
 * 5G1s5ex1.js — « Figures ayant un centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6axes', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g6 = MEP.g6, gc = MEP.gc, GENRES = [[-1, -1], [-1, 1], [1, -1]]; // demi-tour, pliage selon la verticale, selon l'horizontale
    const image = function (p, g) { return p.map(function (x) { return [x[0] * g[0], x[1] * g[1]]; }); };
    // Écart entre une figure et elle-même après un demi-tour autour du milieu de ses sommets.
    const ecart = function (f) {
      const o = g6.milieuDe(f), s = [].concat.apply([], f);
      return Math.max.apply(null, s.map(function (p) { const i = gc.image(p, o); return Math.min.apply(null, s.map(function (x) { return gc.dist(x, i); })); }));
    };
    // Part de la figure qui change de place après un demi-tour autour de son centre de gravité, mesurée sur une grille.
    const dedans = function (p, l) {
      return l.filter(function (a, i) { const b = l[(i + 1) % l.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]; }).length % 2 === 1;
    };
    const change = function (f) {
      const est = function (p) { return f.some(function (l) { return dedans(p, l); }); }, s = [];
      for (let x = -92; x <= 92; x += 8) for (let y = -108; y <= 108; y += 8) if (est([x + 0.5, y + 0.5])) s.push([x + 0.5, y + 0.5]);
      const o = g6.milieuDe([s]);
      return s.filter(function (p) { return !est(gc.image(p, o)); }).length / s.length;
    };
    const exo = {
      id: '5G1s5ex1',
      titre: 'Figures ayant un centre',
      modules: ['figures', 'exercices/communs/6G6axes', 'exercices/communs/5G1'],
      saisie: [],
      remarques: { vide: 'Il faut choisir une figure !' },
      messages: { faux: 'Cette figure a un axe de symétrie, mais pas de centre de symétrie !' },
      // Un quadrilatère au hasard et son image : par demi-tour, par pliage selon la verticale, par pliage selon l'horizontale.
      // Q1-3 : le quadrilatère est dans un quart de la figure ; ensuite, n'importe où : les deux parties peuvent se chevaucher.
      tirer: function (numero, alea) {
        for (;;) {
          const coin = numero < 4, p = [1, 2, 3, 4].map(function () { return coin ? [-alea.entier(8, 92), -alea.entier(8, 108)] : [alea.entier(-92, 92), alea.entier(-108, 108)]; });
          const m = g6.milieuDe([p]);
          p.sort(function (a, b) { return Math.atan2(a[1] - m[1], a[0] - m[0]) - Math.atan2(b[1] - m[1], b[0] - m[0]); }); // contour sans croisement
          const aire = Math.abs(p.reduce(function (s, a, i) { const b = p[(i + 1) % 4]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
          if (aire < (coin ? 1500 : 4000) || p.some(function (a, i) { return p.some(function (b, k) { return k > i && gc.dist(a, b) < (coin ? 32 : 55); }); })) continue;
          const f = GENRES.map(function (g) { return [p, image(p, g)]; });
          if (ecart(f[1]) < 28 || ecart(f[2]) < 28 || change(f[1]) < 0.2 || change(f[2]) < 0.2 || g6.axesDe(f[0]).length) continue; // aucune figure ambiguë
          return { points: p, places: alea.melange([0, 1, 2]) };
        }
      },
      solution: function (q) { return String(q.places.indexOf(0) + 1); },
      reponseJuste: function (q) { return exo.solution(q); },
      verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
      exemples: function (q) { return ['1', '2', '3'].filter(function (c) { return c !== exo.solution(q); }).map(function (c) { return [c, 'faux']; }); },
      consigne: function () { return [MEP.html('p', {}, 'Touche la figure qui a un centre de symétrie, puis valide.'), MEP.html('p', {}, 'Attention, tu n’as qu’un seul essai !')]; },
      explication: function (q) { return 'La figure ' + exo.solution(q) + ' se superpose à elle-même après un demi-tour. Les deux autres ont un axe de symétrie.'; },
      figure: function (q, zone) {
        return g6.choisirCarte(zone, { cote: [106, 122], solution: exo.solution(q), cartes: q.places.map(function (n) {
          return { texte: n ? 'Un axe de symétrie.' : 'Un centre de symétrie.', dessiner: function (g, corrige) {
            g6.dessinerFigure(g, [q.points, image(q.points, GENRES[n])]);
            if (!corrige) return;
            if (n) MEP.svg('path', { d: n === 1 ? 'M0 -118V118' : 'M-102 0H102', fill: 'none', stroke: '#a81414', 'stroke-width': 3, 'stroke-dasharray': '14 5 3 5' }, g);
            else { MEP.trait(q.points[0], image(q.points, GENRES[0])[0], g).setAttribute('style', 'stroke:#a81414;stroke-width:2;stroke-dasharray:6 5'); MEP.svg('circle', { r: 7, fill: '#a81414', stroke: '#fff', 'stroke-width': 2 }, g); }
          } };
        }) });
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 170', 'class': 'schema', role: 'img', 'aria-label': 'À gauche, une figure qui a un centre de symétrie ; à droite, une figure qui a seulement un axe de symétrie' }, zone);
        const S = [[-70, -40], [10, -40], [10, 10], [70, 10], [70, 40], [-10, 40], [-10, -10], [-70, -10]], T = [[-70, 40], [-50, -10], [-15, -10], [-15, -45], [15, -45], [15, -10], [50, -10], [70, 40]];
        const a = MEP.svg('g', { transform: 'translate(110 75)' }, svg), b = MEP.svg('g', { transform: 'translate(330 75)' }, svg);
        g6.dessinerFigure(a, [S]); g6.dessinerFigure(b, [T]);
        MEP.svg('circle', { r: 6, fill: '#a81414' }, a);
        MEP.svg('path', { 'class': 'axe', d: 'M0 -65V65' }, b);
        MEP.svg('text', { x: 110, y: 155, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Un centre'); MEP.svg('text', { x: 330, y: 155, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Pas de centre');
        zone.append(MEP.html('ul', {}, ['Une figure a un centre de symétrie si elle se superpose exactement à elle-même après un demi-tour autour de ce point.', 'Imagine que tu tournes la tablette pour mettre le haut en bas : la figure de gauche ne change pas, celle de droite a la tête en bas.', 'Une figure que l’on peut plier en deux parties superposables a un axe de symétrie : ce n’est pas la même chose.'].map(function (t) { return MEP.html('li', {}, t); })));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
