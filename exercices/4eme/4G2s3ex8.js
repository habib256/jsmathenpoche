/*
 * 4G2s3ex8.js — « Problèmes concrets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Chaque situation : l (longueurs, avec leur nombre de décimales), h (quotient exact), rang de l'arrondi, unité…
  const quotient = function () { return MEP.quotient.apply(null, arguments); };
  const q1 = function (n, d) { return MEP.quotient(MEP.decimal(n, d), 1); };
  const SITUATIONS = {
    immeuble: {
      tirer: function (a) { return [a.entier(400, 500), a.entier(15, 17), a.entier(20, 24), a.entier(25, 29)]; }, // m, m, cm, cm
      hauteur: function (l) { return quotient(l[2], l[3]).fois(q1(l[0], 1)).plus(q1(l[1], 1)); },
      piege: function (l) { return quotient(l[2], l[3]).fois(q1(l[0], 1)); },
      message: 'Faux ! N’oublie pas la hauteur à laquelle se trouve l’œil de l’observateur !', rang: 1
    },
    arbre: {
      tirer: function (a) { return [a.entier(15, 19), a.entier(25, 29), a.entier(90, 100)]; },
      hauteur: function (l) { return q1(l[0], 1).fois(q1(l[2], 1)).divise(q1(l[1], 1)); },
      piege: function (l) { return q1(l[1], 1).fois(q1(l[2], 1)).divise(q1(l[0], 1)); },
      message: 'Faux ! Attention à l’ordre dans les rapports !', rang: 1
    },
    sapin: {
      tirer: function (a) { return [a.entier(14, 19), a.entier(85, 100), a.entier(10, 12)]; },
      hauteur: function (l) { return q1(l[2], 1).fois(q1(l[0] + l[1], 1)).divise(q1(l[0], 1)); },
      piege: function (l) { return q1(l[2], 1).fois(q1(l[1], 1)).divise(q1(l[0], 1)); },
      message: 'Faux ! Quels sont les côtés du grand triangle ?', rang: 1
    },
    detecteur: {
      tirer: function (a) { return [a.entier(9, 12), a.entier(25, 31), 2 * a.entier(22, 27)]; },
      hauteur: function (l) { return q1(l[0], 1).fois(q1(l[2] / 2, 1)).divise(q1(l[1], 1)); },
      piege: function (l) { return q1(l[0], 1).fois(q1(l[2], 1)).divise(q1(l[1], 1)); },
      message: 'Faux ! Au départ, le détecteur est au milieu du mur !', rang: 2
    },
    but: {
      tirer: function (a) { return [a.entier(17, 24)]; },
      hauteur: function (l) { return MEP.quotient(MEP.nb('2,44'), 1).fois(MEP.quotient(MEP.nb('15,15'), 1)).divise(quotient(l[0], 1)); },
      piege: function (l) { return MEP.quotient(MEP.nb('2,44'), 1).fois(quotient(l[0], 1)).divise(MEP.quotient(MEP.nb('15,15'), 1)); },
      message: 'Faux ! Le mur est plus près du ballon que le but : h est plus petit que 2,44 m !', rang: 2
    }
  };
  const fraction = function (a, b) { return MEP.fraction(a, b); };

  const exo = {
    id: '4G2s3ex8',
    titre: 'Problèmes concrets',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !', piege: function (q) { return SITUATIONS[q.type].message; } },
    preparer: function (alea) { return alea.melange(Object.keys(SITUATIONS)); },
    tirer: function (numero, alea, partie) { const t = partie.serie[numero - 1]; return { type: t, l: SITUATIONS[t].tirer(alea) }; },
    valeur: function (q) { return SITUATIONS[q.type].hauteur(q.l); },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r || ''), s = SITUATIONS[q.type];
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur) return 'ecriture';
      if (MEP.t4.proche(lu.valeur, exo.valeur(q), s.rang)) return 'juste';
      return MEP.t4.proche(lu.valeur, s.piege(q.l), s.rang) ? 'piege' : 'faux';
    },
    solution: function (q) { return MEP.saisi(MEP.t4.arrondir(exo.valeur(q), SITUATIONS[q.type].rang)); },
    explication: function (q) {
      const T = MEP.t4, h = MEP.html, l = q.l, v = exo.valeur(q), d = function (i) { return MEP.decimal(l[i], 1).texte(); }, fin = T.valeur(v, SITUATIONS[q.type].rang) + ' m.';
      const lignes = function () { return h('div', {}, [].map.call(arguments, function (c) { return h('p', {}, c); })); }, thales = 'D’après la propriété de Thalès : ';
      if (q.type === 'immeuble') return lignes(['On note k la hauteur de la partie de l’immeuble située au-dessus de l’œil. La règle et l’immeuble sont verticaux, donc parallèles. ' + thales, fraction('k', d(0)), ' = ', fraction(String(l[2]), String(l[3]))],
        ['La hauteur de l’immeuble est k + ' + d(1) + ' = ', fraction(d(0) + ' × ' + l[2], String(l[3])), ' + ' + d(1) + ' ' + fin]);
      if (q.type === 'arbre') return lignes(['Les rayons du soleil sont parallèles : en faisant glisser le triangle de la personne au bout de l’ombre de l’arbre, on applique la propriété de Thalès : ', fraction(d(0), 'h'), ' = ', fraction(d(1), d(2))],
        ['et ainsi h = ', fraction(d(0) + ' × ' + d(2), d(1)), ' ' + fin]);
      if (q.type === 'sapin') { const t = MEP.decimal(l[0] + l[1], 1).texte(); return lignes(['Le bâton et le sapin sont verticaux, donc parallèles. La distance du piquet au sapin est ' + d(0) + ' + ' + d(1) + ' = ' + t + ' m. ' + thales, fraction(d(2), 'h'), ' = ', fraction(d(0), t)],
        ['et ainsi h = ', fraction(d(2) + ' × ' + t, d(0)), ' ' + fin]); }
      if (q.type === 'detecteur') { const m = MEP.decimal(l[2] / 2, 1).texte(); return lignes(['Au départ, AM = ' + d(2) + ' ÷ 2 = ' + m + ' m. Le détecteur glisse sans tourner, donc (DE) et (MF) sont parallèles. ' + thales, fraction('AD', 'AM'), ' = ', fraction('AE', 'AF'), ', soit ', fraction('x', m), ' = ', fraction(d(0), d(1))],
        ['et ainsi x = ', fraction(m + ' × ' + d(0), d(1)), ' ' + fin]); }
      return lignes(['Le mur de joueurs et le poteau sont verticaux, donc parallèles. ' + thales, fraction('h', '2,44'), ' = ', fraction('15,15', String(l[0]))],
        ['et ainsi h = ', fraction('2,44 × 15,15', String(l[0])), ' ' + fin]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, l = q.l, m = function (i) { return i < l.length ? T.mesure(l[i], 1, 'm') : ''; }, rang = SITUATIONS[q.type].rang;
      const t = ({
        immeuble: ['Un observateur se tient à ' + m(0) + ' d’un immeuble. Son œil est à ' + m(1) + ' du sol. Il tient verticalement, à ' + l[3] + ' cm de son œil, une règle de ' + l[2] + ' cm qui lui cache exactement la partie de l’immeuble située au-dessus de son œil.', 'L’immeuble a une hauteur d’environ '],
        arbre: ['Une personne de ' + m(0) + ' a une ombre de ' + m(1) + '. Au même moment, l’ombre de l’arbre mesure ' + m(2) + '. On admettra que les rayons du soleil sont parallèles.', 'L’arbre a une hauteur h d’environ '],
        sapin: ['Un piquet planté au ras du sol, le haut d’un bâton vertical de ' + m(2) + ' et la cime du sapin sont alignés. Le bâton est à ' + m(0) + ' du piquet et à ' + m(1) + ' du sapin.', 'Le sapin a une hauteur h d’environ '],
        detecteur: ['Vue de dessus : un détecteur est placé au milieu M du mur [AB], avec AB = ' + m(2) + '. Il surveille la zone coloriée, limitée par (MF), avec AF = ' + m(1) + '. On veut le faire glisser en D, sans le tourner, pour qu’il surveille toute la fenêtre, qui commence en E, avec AE = ' + m(0) + '.', 'Il faut que la longueur x = AD soit d’environ '],
        but: ['À l’entraînement, un joueur tire un coup franc à ' + l[0] + ' m du but. Un mur de joueurs est placé à 15,15 m du ballon. La barre transversale est à 2,44 m du sol. Le tir est si fort que la trajectoire est considérée comme rectiligne.', 'Pour que le ballon puisse passer au ras du mur et juste sous la barre, la hauteur h du mur doit être d’environ ']
      })[q.type];
      return [T.p(t[0]), MEP.html('p', {}, [t[1], T.unite(champ('reponse'), 'm')]), MEP.html('p', { 'class': 'mode' }, 'Donne une valeur approchée à ' + (rang === 1 ? '0,1' : '0,01') + ' près.')];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7 },
    autresJustes: function (q) {
      const s = MEP.nb(exo.solution(q)), pas = SITUATIONS[q.type].rang === 1 ? '0,1' : '0,01';
      return [s.plus(pas), s.moins(pas)].map(function (n) { return MEP.saisi(n); }).concat(exo.solution(q) + '7').filter(function (r) { return exo.verifier(q, r) === 'juste'; });
    },
    exemples: function (q) {
      const s = SITUATIONS[q.type], n = MEP.nb(exo.solution(q)), pas = s.rang === 1 ? '0,2' : '0,02';
      return [[MEP.saisi(MEP.t4.arrondir(s.piege(q.l), s.rang)), 'piege'], ['4,', 'ecriture'], [MEP.saisi(n.plus(pas)), 'faux'], [MEP.saisi(MEP.t4.arrondir(exo.valeur(q), 4)), 'juste']];
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, l = q.l, m = function (i) { return T.mesure(l[i], 1, 'm'); };
      const svg = G.feuille(zone, [0, 0, 600, 400], 'Schéma de la situation');
      const trait = function (d, extra) { return MEP.svg('path', Object.assign({ 'class': 'trait', d: d }, extra), svg); }, tiret = { 'stroke-dasharray': '6 5' }, epais = { style: 'stroke-width:5' };
      const rond = function (x, y, r) { MEP.svg('circle', { 'class': 'trait', cx: x, cy: y, r: r, fill: '#fff' }, svg); };
      const personne = function (x, sol, haut) { const r = haut * 0.13; trait('M' + x + ' ' + (sol - haut + 2 * r) + 'V' + (sol - haut * 0.42) + 'L' + (x - haut * 0.14) + ' ' + sol + 'M' + x + ' ' + (sol - haut * 0.42) + 'L' + (x + haut * 0.14) + ' ' + sol + 'M' + (x - haut * 0.18) + ' ' + (sol - haut * 0.6) + 'H' + (x + haut * 0.18)); rond(x, sol - haut + r, r); };
      if (q.type === 'immeuble') {
        const sol = 345, oeil = [530, 290], haut = 60, mur = 130, r = [430, 290 - (290 - haut) * 100 / 400];
        trait('M20 ' + sol + 'H580');
        MEP.svg('rect', { 'class': 'trait', x: 30, y: haut, width: 100, height: sol - haut, fill: '#f0f4f8' }, svg);
        for (let i = 0; i < 5; i++) [45, 90].forEach(function (x) { MEP.svg('rect', { 'class': 'trait', x: x, y: 76 + i * 44, width: 25, height: 26, fill: '#dce9f5' }, svg); });
        MEP.svg('rect', { 'class': 'trait', x: 66, y: 303, width: 28, height: 42, fill: '#fff' }, svg);
        trait('M' + mur + ' ' + haut + 'L' + oeil.join(' ') + 'H' + mur, tiret);
        trait('M' + r[0] + ' ' + r[1] + 'V290', epais);
        trait('M548 306V326L538 345M548 326L558 345');
        rond(544, 292, 14);
        MEP.svg('circle', { cx: 531, cy: 290, r: 4, fill: '#1c2733' }, svg);
        T.fleche(svg, [130, 368], [530, 368], m(0), 0, 18);
        T.fleche(svg, [170, 290], [170, 345], m(1), 42, 0);
        T.fleche(svg, [430, 306], [530, 306], l[3] + ' cm', -4, 18);
        G.ecrire([r[0] - 66, 268], 'règle : ' + l[2] + ' cm', svg);
      } else if (q.type === 'arbre') {
        const sol = 330, u = 27, p = l[0] / 10 * u, o = l[1] / 10 * u, O = l[2] / 10 * u, h = O * p / o;
        trait('M20 ' + sol + 'H580');
        personne(60, sol, p);
        trait('M' + (60 - o * 0.15) + ' ' + (sol - p * 1.15) + 'L' + (60 + o) + ' ' + sol, tiret);
        const x = 260;
        const cime = function (k) { return ' ' + (sol - k * h).toFixed(1) + ' '; };
        MEP.svg('path', { 'class': 'trait', style: 'fill:#e3f1e6', d: 'M' + x + cime(1) + 'Q' + (x + 30) + cime(0.8) + (x + 42) + cime(0.5) + 'Q' + (x + 46) + cime(0.25) + x + cime(0.25) + 'Q' + (x - 46) + cime(0.25) + (x - 42) + cime(0.5) + 'Q' + (x - 30) + cime(0.8) + x + cime(1) }, svg);
        trait('M' + x + ' ' + sol + 'V' + (sol - h * 0.45), epais);
        trait('M' + (x - O * 0.15) + ' ' + (sol - h * 1.15) + 'L' + (x + O) + ' ' + sol, tiret);
        trait('M60 ' + sol + 'H' + (60 + o) + 'M' + x + ' ' + sol + 'H' + (x + O), epais);
        T.fleche(svg, [32, sol], [32, sol - p], m(0), 0, -p / 2 - 34);
        T.fleche(svg, [60, sol + 16], [60 + o, sol + 16], m(1), 0, 20);
        T.fleche(svg, [x, sol + 16], [x + O, sol + 16], m(2), 0, 20);
        T.fleche(svg, [198, sol], [198, sol - h], 'h', -14, 0);
      } else if (q.type === 'sapin') {
        const sol = 330, u = 38, x0 = 50, xb = x0 + l[0] / 10 * u, xs = xb + l[1] / 10 * u, b = l[2] / 10 * u, h = b * (l[0] + l[1]) / l[0], y = function (k) { return sol - k * h; };
        trait('M20 ' + sol + 'H585');
        let d = 'M' + (xs - 8) + ' ' + sol + 'V' + y(0.12) + 'H' + (xs - 62) + 'L' + (xs - 30) + ' ' + y(0.42) + 'H' + (xs - 48) + 'L' + (xs - 18) + ' ' + y(0.7) + 'H' + (xs - 32) + 'L' + xs + ' ' + y(1) + 'L' + (xs + 32) + ' ' + y(0.7) + 'H' + (xs + 18) + 'L' + (xs + 48) + ' ' + y(0.42) + 'H' + (xs + 30) + 'L' + (xs + 62) + ' ' + y(0.12) + 'H' + (xs + 8) + 'V' + sol;
        MEP.svg('path', { 'class': 'trait', d: d, style: 'fill:#e3f1e6' }, svg);
        trait('M' + x0 + ' ' + sol + 'L' + xs + ' ' + y(1), tiret);
        trait('M' + xb + ' ' + sol + 'V' + (sol - b), epais);
        MEP.svg('circle', { cx: x0, cy: sol, r: 4, fill: '#1c2733' }, svg);
        T.fleche(svg, [x0, sol + 16], [xb, sol + 16], m(0), 0, 20);
        T.fleche(svg, [xb, sol + 16], [xs, sol + 16], m(1), 0, 20);
        G.ecrire([xb + 38, sol - b / 2], m(2), svg);
        T.fleche(svg, [xs + 74, sol], [xs + 74, y(1)], 'h', 14, 0);
      } else if (q.type === 'detecteur') {
        const u = 68, y0 = 100, x0 = 300 - l[2] / 20 * u, x1 = 300 + l[2] / 20 * u, bas = 395, F = [x0, y0 + l[1] / 10 * u], E = [x0, y0 + l[0] / 10 * u], M = [300, y0], D = [x0 + (300 - x0) * l[0] / l[1], y0];
        MEP.svg('path', { d: 'M' + [M, F, [x0, bas], [x1, bas], [x1, F[1]]].map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: '#dce9f5' }, svg);
        trait('M' + x0 + ' ' + bas + 'V' + y0 + 'H' + x1 + 'V' + bas);
        trait('M' + F.join(' ') + 'L' + M.join(' ') + 'L' + x1 + ' ' + F[1]);
        trait('M' + E.join(' ') + 'L' + D.join(' ') + 'L' + x1 + ' ' + (y0 + (x1 - D[0]) * (F[1] - y0) / (300 - x0)).toFixed(1), tiret);
        MEP.svg('rect', { 'class': 'trait', x: x0 - 5, y: E[1], width: 10, height: 52, fill: '#fff' }, svg);
        G.ecrire([x0 - 50, E[1] + 32], 'fenêtre', svg);
        [['A', x0 - 16, y0 - 12], ['B', x1 + 16, y0 - 12], ['M', 300, y0 - 20], ['D', D[0], y0 - 20], ['E', x0 - 20, E[1] - 4], ['F', x0 - 20, F[1] + 4]].forEach(function (t) { MEP.lettre(t[1], t[2], t[0], svg); });
        [M, D].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 5, fill: '#1c2733' }, svg); });
        T.fleche(svg, [x0, 60], [D[0], 60], 'x', (D[0] - x0) / 2 + 14, -2);
        T.fleche(svg, [x0, 34], [x1, 34], m(2), 0, -17);
        T.fleche(svg, [x0 - 40, y0], [x0 - 40, E[1]], m(0), -32, 0);
        T.fleche(svg, [x1 + 28, y0], [x1 + 28, F[1]], '', 0, 0);
        trait('M' + (x1 + 8) + ' ' + F[1] + 'H' + (x1 + 36), tiret);
        G.ecrire([x1 + 62, (y0 + F[1]) / 2], m(1), svg);
      } else {
        const sol = 300, x0 = 50, u = 500 / l[0], xb = x0 + 500, xm = x0 + 15.15 * u, H = 170, h = H * 15.15 / l[0];
        trait('M20 ' + sol + 'H585');
        rond(x0, sol - 7, 7);
        trait('M' + x0 + ' ' + sol + 'L' + xb + ' ' + (sol - H), tiret);
        trait('M' + xb + ' ' + sol + 'V' + (sol - H), epais);
        personne(xm, sol, h);
        T.fleche(svg, [x0, sol + 18], [xm, sol + 18], '15,15 m', 0, 20);
        T.fleche(svg, [x0, sol + 62], [xb, sol + 62], l[0] + ' m', 0, 20);
        T.fleche(svg, [xm - 38, sol], [xm - 38, sol - h], 'h', -14, 0);
        T.fleche(svg, [xb + 14, sol], [xb + 14, sol - H], '', 0, 0);
        G.ecrire([xb - 4, sol - H - 20], '2,44 m', svg);
      }
      G.avertissement(zone, 'Le schéma n’est pas à l’échelle.');
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 400, 200], 'Triangle RST avec U sur [RS] et V sur [RT]', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [40, 170], S: [360, 170], T: [360, 20], U: [190, 170], V: [190, 99.7] }, polygones: ['RST'], segments: ['UV'], lettres: { R: [-18, 0], S: [18, 6], T: [18, 0], U: [0, 20], V: [-6, -18] } });
      zone.append(T.p('Cherche dans le schéma un triangle coupé par une droite parallèle à l’un de ses côtés.'),
        h('p', {}, ['Ici, U appartient à [RS], V appartient à [RT] et (UV) est parallèle à (ST), donc ', MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST')]),
        T.p('Écris l’égalité avec les longueurs du problème, puis utilise les produits en croix. Vérifie que ta réponse est vraisemblable.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
