/*
 * 4N2s2ex8.js — « Partages et comparaison »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4N2s2ex8',
    titre: 'Partages et comparaison',
    questions: 5,
    essais: 1,
    modules: ['zones', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    remarques: { vide: 'Il faut toucher une grille !' },
    messages: { faux: 'Faux !' },
    // q.g : les deux grilles { c, l : colonnes et lignes, n : nombre de cases bleues, bleues : leurs rangs, x, large, haut }.
    tirer: function (numero, alea) {
      const R = alea.entier, max = Math.max, bas = Math.floor;
      let c, l, C, L, n, N, larges = [300, 300], hauts = [200, 200];
      if (numero < 4) {
        do {
          c = numero === 2 ? R(2, 5) : R(4, 8); l = numero === 2 ? R(2, 5) : R(4, 8); C = c * numero; L = l;
          n = max(R(0, bas(c * l / 2) + (numero === 1 ? 4 : 1)), bas(c * l / 3));
          N = numero === 2 ? 2 * n - R(1, 2) : numero * n + R(1, numero === 1 ? 3 : 2) * alea.signe();
        } while (N < 1);
        if (numero > 1) larges = numero === 2 ? [200, 400] : [150, 450];
      } else {
        do { c = R(3, 11); l = R(3, 11); C = R(3, 11); L = R(3, 11); } while (MEP.fractions.pgcd(c * l, C * L) !== 1 || c * l * C * L >= 500);
        n = max(R(0, bas(c * l / 2) + 1), bas(c * l / 3));
        N = bas((2 * n * C * L + c * l) / (2 * c * l)); // l'entier le plus proche de n × CL ÷ cl
        larges = [600 * c / (c + C), 600 * C / (c + C)];
        hauts = [200 * l / max(l, L), 200 * L / max(l, L)];
      }
      const grille = function (c, l, n, i) {
        const rangs = []; for (let k = 0; k < c * l; k++) rangs.push(k);
        return { c: c, l: l, n: n, bleues: alea.parmi(n, rangs), x: i ? 60 + larges[0] : 20, large: larges[i], haut: hauts[i] };
      };
      return { g: [grille(c, l, n, 0), grille(C, L, N, 1)] };
    },
    fraction: function (g) { return [g.n, g.c * g.l]; },
    bonne: function (q) { return MEP.fractions4N2.signe(exo.fraction(q.g[0]), exo.fraction(q.g[1])) === '>' ? 0 : 1; },
    verifier: function (q, r) { return MEP.comparerZones(r, 'G' + (exo.bonne(q) + 1)); },
    solution: function (q) { return { zones: 'G' + (exo.bonne(q) + 1) }; },
    explication: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, a = exo.fraction(q.g[0]), b = exo.fraction(q.g[1]), D = R.ppcm([a[1], b[1]]), s = R.signe(a, b);
      const chaine = function (f) { const k = D / f[1]; return R.chaine('', k === 1 ? [R.fr(f)] : [R.fr(f), F.produits(f[0], k, f[1], k), R.fr(R.avec(f, D))]); };
      const fin = ', donc la grille ' + (exo.bonne(q) + 1) + ' est plus remplie que l’autre.';
      const debut = ['Fraction de cases bleues, grille 1 : ', R.fr(a), ' ; grille 2 : ', R.fr(b), '. '];
      if (a[0] === b[0] && a[1] !== b[1]) return debut.concat('Les numérateurs sont égaux et ' + Math.min(a[1], b[1]) + ' < ' + Math.max(a[1], b[1]) + fin);
      return debut.concat(a[1] === b[1] ? [] : ['Avec le même dénominateur : ', chaine(a), ' et ', chaine(b), '. '], R.n(R.avec(a, D)[0]) + ' ' + s + ' ' + R.n(R.avec(b, D)[0]) + fin);
    },
    consigne: function () { return MEP.fractions.p('De ces deux grilles, touche celle qui est la plus remplie par les cases bleues : compare la fraction de cases bleues dans chaque grille.'); },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    saisie: function (q) { return {
      type: 'zones', nombre: 1, largeur: 680, hauteur: 260, dessin: false,
      // Les cases par-dessus la zone : ses hachures ne gênent pas pour compter ; elle dépasse de 6 et sert de cadre.
      dessus: function (g) { exo.dessiner(g, q); },
      zones: q.g.map(function (g, i) { const x = g.x - 6, X = x + g.large + 12, y = 34, Y = 46 + g.haut; return { id: 'G' + (i + 1), forme: ['polygone', [[x, y], [X, y], [X, Y], [x, Y]]], etiquette: 'grille ' + (i + 1), coche: [x + g.large / 2, Y] }; })
    }; },
    dessiner: function (svg, q) {
      q.g.forEach(function (g, i) {
        const l = g.large / g.c, k = g.haut / g.l;
        MEP.svg('text', { x: g.x, y: 24, style: 'font-size:20px;fill:#1c2733;text-anchor:start' }, svg).textContent = 'Grille ' + (i + 1);
        for (let r = 0; r < g.c * g.l; r++) MEP.fractions5.part(svg, g.x + r % g.c * l, 40 + Math.floor(r / g.c) * k, l, k, g.bleues.indexOf(r) >= 0 ? 'bleu' : '', '/');
      });
    },
    exemples: function (q) { return [[{ zones: 'G' + (2 - exo.bonne(q)) }, 'faux']]; },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('On détermine la fraction de chaque figure qui est coloriée, puis on compare les deux fractions.'),
        F.p(['Exemple : un disque est partagé en 18 parts égales et 11 parts sont coloriées, soit ', F.fr(11, 18), ' du disque. Un autre est partagé en 12 parts égales et 7 parts sont coloriées, soit ', F.fr(7, 12), ' du disque.']),
        F.p([F.ensemble([F.fr(11, 18), ' = ', F.produits(11, 2, 18, 2), ' = ', F.fr(22, 36)]), ' et ', F.ensemble([F.fr(7, 12), ' = ', F.produits(7, 3, 12, 3), ' = ', F.fr(21, 36)]), '. Comme 22 > 21, le premier disque est le plus rempli.']),
        F.p('Pour compter les cases d’une grille, on multiplie le nombre de lignes par le nombre de colonnes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
