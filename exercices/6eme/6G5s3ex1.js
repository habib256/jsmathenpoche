/*
 * 6G5s3ex1.js — « Dans un quadrillage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, CHAMPS = ['p1', 'p2', 'p3'];
    const lire = function (r) { return CHAMPS.map(function (c) { return r[c] ? MEP.lirePoints(r[c])[0] : null; }); };
    const manquants = function (q, r) { return q.nomsImages.filter(function (n, i) { return !r[CHAMPS[i]]; }); };
    const exo = {
      id: '6G5s3ex1',
      titre: 'Dans un quadrillage',
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G5'],
      remarques: { vide: 'Place les trois points sur le quadrillage !', incomplet: function (q, r) { const m = manquants(q, r); return 'Il manque ' + (m.length > 1 ? 'les points ' : 'le point ') + g5.liste(m) + ' !'; } },
      messages: g5.MESSAGES_TRIANGLE,
      // Q1-2 : axe vertical ; Q3-5 : horizontal ; Q6-7 : diagonal ; Q8-10 : deux axes en diagonale, on demande (d’)
      tirer: function (numero, alea) {
        const C = g5.COLONNES, H = g5.LIGNES;
        for (;;) {
          const q = { cible: 0, noms: alea.lettres(numero < 4 || numero === 6 ? 3 : 6) }, cote = alea.signe(), m = [alea.entier(6, 10), numero < 3 ? 0 : alea.entier(4, 6)], monte = alea.signe();
          const l = numero < 3 ? { a: m, b: [m[0], H] } : numero < 6 ? { a: [0, m[1]], b: [C, m[1]] } : { a: m, b: [m[0] + 1, m[1] + monte] };
          q.nomsImages = q.noms.length === 3 ? q.noms.map(function (n) { return n + '’'; }) : q.noms.splice(3);
          q.axes = [l];
          if (numero > 7) { const k = m[0] + alea.entier(-3, 3); q.axes.unshift({ a: [k, m[1]], b: [k + 1, m[1] - monte] }); q.cible = 1; }
          q.axes.forEach(function (d, i) { d.nom = g5.AXES[i]; });
          q.points = [1, 2, 3].map(function () { return [alea.entier(1, C - 2), alea.entier(1, H - 1)]; });
          q.images = q.points.map(function (p) { return g5.sym(p, l).map(Math.round); });
          const tous = q.points.concat(q.images), surAxe = q.points.filter(function (p) { return g5.loin(p, l) < 0.1; }).length;
          if (!q.images.every(function (p) { return p[0] >= 1 && p[1] >= 1 && p[0] < C && p[1] < H; }) || g5.hauteur(q.points) < 1.4 || surAxe > (numero < 6 ? 0 : 1)) continue;
          if (numero < 6 && !q.points.every(function (p) { return g5.cote(p, l) * cote > 0; })) continue;
          if (!g5.ecartes(q.points, 2) || q.points.some(function (p) { return q.images.some(function (s, i) { return g5.dist(p, s) < 1.9 && q.points[i] !== p; }); })) continue;
          if (q.points.some(function (p) { const d = g5.loin(p, l); return d > 0.1 && d < 1; }) || tous.length < 6) continue;
          if (g5.dist(q.points[0], q.points[1]) > 9 || g5.dist(q.points[1], q.points[2]) > 9 || g5.dist(q.points[0], q.points[2]) > 9) continue;
          return q;
        }
      },
      verifier: function (q, r) {
        const p = lire(r), n = p.filter(function (x) { return x; }).length;
        return !n ? 'vide' : n < 3 ? 'incomplet' : g5.jugerTriangle(p, q, 0.01, 0.01);
      },
      solution: function (q) { return CHAMPS.reduce(function (s, c, i) { s[c] = MEP.ecrirePoints([q.images[i]]); return s; }, {}); },
      explication: function (q) {
        const sur = q.noms.filter(function (n, i) { return g5.dist(q.points[i], q.images[i]) < 0.1; }), hors = q.noms.filter(function (n) { return sur.indexOf(n) < 0; });
        if (!sur.length) return g5.expliquerTriangle(q);
        return 'Le point ' + sur[0] + ' est sur l’axe : il est son propre symétrique. L’axe ' + q.axes[q.cible].nom + ' est perpendiculaire aux segments ' + g5.liste(hors.map(function (n) { return '[' + n + q.nomsImages[q.noms.indexOf(n)] + ']'; })) + ', et les coupe en leur milieu.';
      },
      consigne: function (q) {
        return 'Place les points ' + g5.liste(q.nomsImages) + ', images respectives des points ' + g5.liste(q.noms) + ', afin d’obtenir le symétrique du triangle ' + q.noms.join('') + ' par rapport à la droite ' + q.axes[q.cible].nom + '.';
      },
      saisie: function (q) {
        return { type: 'quadrillage', colonnes: g5.COLONNES, lignes: g5.LIGNES, champs: CHAMPS.reduce(function (s, c, i) { s[c] = { genre: 'point', etiquette: q.nomsImages[i] }; return s; }, {}),
          fond: g5.fondGrille(q.axes, q.points.map(function (p, i) { return { p: p, nom: q.noms[i] }; }), true, q.images) };
      },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
      regles: function (zone) { zone.append(MEP.html('p', {}, 'Choisis un nom de point sous le quadrillage, puis touche le quadrillage pour le placer. Tu peux commencer par n’importe quel sommet.')); },
      aide: function (zone) {
        g5.dessinAide(zone, 9, 4, 'E et son symétrique F sont chacun à trois carreaux de l’axe vertical', [{ a: [4, 0], b: [4, 4], nom: '(m)' }], [{ p: [1, 3], nom: 'E' }, { p: [7, 3], nom: 'F' }], [[[1, 3], [7, 3]]]);
        g5.puces(zone, ['Pour chaque sommet, va jusqu’à l’axe en suivant la perpendiculaire, puis continue du même nombre de carreaux.', 'Si l’axe suit les diagonales des carreaux, suis les autres diagonales et compte-les.', 'Un point placé sur l’axe est son propre symétrique.', 'On peut commencer par n’importe quel sommet. Vérifie ensuite le nom de chaque image.']);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
