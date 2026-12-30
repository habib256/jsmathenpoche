/*
 * 2N8s4ex10.js — « Descriptions de signes et de variations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  const VARIATIONS = { croissante: 'est croissante', decroissante: 'est décroissante', constante: 'est constante', change: 'change de variation' };
  const SIGNES = { positive: 'est positive', negative: 'est négative', change: 'change de signe' };
  const intervalle = function (q) { return '[' + E().nb(q.g * q.kx, 2) + ' ; ' + E().nb(q.d * q.kx, 2) + ']'; };
  // Zéros approchés : ils servent seulement à écarter les intervalles dont une borne est à moins d'un demi-carreau d'un zéro.
  const zeros = function (q) {
    const f = E().f(q.F), l = [];
    for (let i = -100; i < 100; i++) {
      let a = i / 20, b = (i + 1) / 20;
      if (f(a) === 0) { l.push(a); continue; }
      if (f(a) * f(b) >= 0) continue;
      for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
      l.push(a);
    }
    return l;
  };

  const exo = {
    id: '2N8s4ex10',
    titre: 'Descriptions de signes et de variations',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Tu dois choisir deux propositions !', incomplet: 'Tu dois choisir deux propositions !' },
    messages: { faux: 'Faux !', variation: 'Le signe est juste, mais pas les variations !', signe: 'Les variations sont justes, mais pas le signe !' },
    tirer: function (numero, alea) {
      const unite = function () { const c = alea.entier(0, 8); return (c < 2 ? 2 : c < 4 ? 5 : 3) * alea.entier(1, 2); };
      const q = { numero: numero, max: 5, f: alea.un(['f', 'g', 'h']), kx: 1, ky: 1 };
      if (numero > 1) { q.kx = unite(); q.ky = numero < 4 ? q.kx : unite(); }
      let z, lieux;
      do {
        const h = function (a, b) { return alea.entier(a, b) / 2; }, s = alea.signe();
        if (numero === 1) { let a, b; do { a = alea.signe() * h(1, 11); b = alea.signe() * h(1, 11); } while (Math.abs(a - b) <= 1); q.F = { t: 'lig', p: [[-5, a], [5, b]] }; lieux = []; }
        if (numero === 2) { const x = alea.signe() * h(1, 4); q.F = { t: 'lig', p: [[-5, s * h(2, 11)], [x, -s * h(2, 11)], [5, s * h(2, 11)]] }; lieux = [x]; }
        if (numero === 3) {
          const a = s * h(2, 11), b = -s * h(2, 11), c = s * h(2, 11), i = alea.entier(1, 3); // place du palier
          q.F = { t: 'lig', p: [[-5, a], [-h(2, 6), i === 1 ? a : b], [h(2, 6), i === 3 ? c : b], [5, c]] };
          if (i === 3) q.F.p[2][1] = c;
          lieux = [q.F.p[1][0], q.F.p[2][0]];
        }
        if (numero === 4) { const x = alea.signe() * h(1, 8); q.F = { t: 'som', h: x, k: -s * h(2, 11), u: -5, v: s * h(1, 11) }; lieux = [x]; if (s * E().f(q.F)(5) < .5 || Math.abs(E().f(q.F)(5)) > 5.5) continue; }
        if (numero === 5) { q.F = { t: 'bosse', x1: -h(3, 6), y1: s * h(2, 11), x2: h(3, 6), y2: -s * h(2, 11) }; lieux = [q.F.x1, q.F.x2]; const f = E().f(q.F); if (s * f(-5) > -.3 || s * f(5) < .3 || Math.abs(f(-5)) > 5.5 || Math.abs(f(5)) > 5.5) continue; }
        z = zeros(q);
        if (!z.length) continue;
        const essais = [];
        for (let g = -9; g <= 7; g++) for (let d = g + 2; d <= Math.min(9, g + 6); d++) if (z.concat(lieux).every(function (v) { return Math.abs(v - g / 2) > .5 && Math.abs(v - d / 2) > .5; })) essais.push([g, d]);
        if (!essais.length) continue;
        const b = alea.un(essais);
        q.g = b[0]; q.d = b[1];
        break;
      } while (true);
      const dedans = function (l) { return l.some(function (v) { return v > q.g / 2 && v < q.d / 2; }); }, f = E().f(q.F), m = (q.g + q.d) / 4;
      const e = f(q.d / 2) - f(q.g / 2);
      q.v = dedans(lieux) ? 'change' : Math.abs(e) < 1e-9 ? 'constante' : e > 0 ? 'croissante' : 'decroissante';
      q.s = dedans(z) ? 'change' : f(m) > 0 ? 'positive' : 'negative';
      return q;
    },
    verifier: function (q, r) {
      if (!r.v || !r.s) return r.v || r.s ? 'incomplet' : 'vide';
      return r.v === q.v ? r.s === q.s ? 'juste' : 'signe' : r.s === q.s ? 'variation' : 'faux';
    },
    fautes: function (q, r) { return ['v', 's'].filter(function (n) { return r[n] !== q[n]; }); },
    solution: function (q) { return { v: q.v, s: q.s }; },
    exemples: function (q) {
      const v = q.v === 'change' ? 'croissante' : 'change', s = q.s === 'change' ? 'positive' : 'change';
      return [[{ v: v, s: s }, 'faux'], [{ v: v, s: q.s }, 'variation'], [{ v: q.v, s: s }, 'signe'], [{ v: q.v, s: '' }, 'incomplet']];
    },
    consigne: function (q, champ) { return [E().presentation(q) + 'Complète la phrase.', MEP.html('br'), 'Sur l’intervalle ' + intervalle(q) + ', la fonction ' + q.f + ' ', champ('v'), ' et ', champ('s'), '.']; },
    saisie: { type: 'champs', champs: {
      v: { choix: [['croissante', VARIATIONS.croissante], ['decroissante', VARIATIONS.decroissante], ['constante', VARIATIONS.constante], ['change', VARIATIONS.change]], etiquette: 'Variations' },
      s: { choix: [['positive', SIGNES.positive], ['negative', SIGNES.negative], ['change', SIGNES.change]], etiquette: 'Signe' } } },
    figure: function (q, zone) {
      const l = MEP.creerLecture(zone, { repere: E().repere(q), finesse: q.kx / 10, depart: -5 * q.kx });
      return { corriger: function () { const a = q.g * q.kx / 2, b = q.d * q.kx / 2; l.corriger([E().surAxe(q, a, b), E().dessin(q, { de: a, a: b })]); }, bloquer: l.bloquer };
    },
    explication: function (q) {
      const v = { croissante: 'monte', decroissante: 'descend', constante: 'est horizontale', change: 'monte puis descend, ou l’inverse' }[q.v], s = { positive: 'reste au-dessus de l’axe des abscisses', negative: 'reste en dessous de l’axe des abscisses', change: 'traverse l’axe des abscisses' }[q.s];
      return 'Quand x varie de ' + E().nb(q.g * q.kx, 2) + ' à ' + E().nb(q.d * q.kx, 2) + ', la courbe ' + (q.v === 'change' ? 'change de sens de variation' : v) + ' : la fonction ' + q.f + ' ' + VARIATIONS[q.v] + '. La courbe ' + s + ' : ' + q.f + ' ' + SIGNES[q.s] + '.';
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-3, 0], [-1, 2], [1, 0], [2, -1], [4, 0], [5, 2]], 'C_k']] });
      zone.append(E().p('On ne regarde que la partie de la courbe située au-dessus ou en dessous de l’intervalle demandé.'),
        E().p('Variations : la courbe monte-t-elle, descend-elle, est-elle horizontale, ou change-t-elle de sens ? Signe : est-elle au-dessus de l’axe des abscisses, en dessous, ou le traverse-t-elle ?'),
        E().p('Exemple : sur [−2 ; 0], k change de variation et est positive. Tu peux déplacer le point sur la courbe de la question.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
