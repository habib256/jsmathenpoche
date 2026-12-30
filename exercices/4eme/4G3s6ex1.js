/*
 * 4G3s6ex1.js — « Régions du plan »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const UNITE = 36; // pixels pour 1 cm
  // [côté : 'A', 'B' ou '' ; cercle : 'moins', 'plus' ou '' ; droite : 'moins', 'plus' ou ''], dans l'ordre de l'original.
  const SIMPLES = ['A plus plus', 'A moins plus', 'A moins moins', 'A plus moins', 'B moins moins', 'B plus moins', 'B plus plus'];
  const DOUBLES = [' moins moins', 'A moins ', 'A plus ', 'B plus ', 'A  moins', 'B  moins', ' plus plus'];
  const distance = function (p, m) { return Math.hypot(p[0] - m[0], p[1] - m[1]); };
  const cm = function (v) { return MEP.saisi(MEP.decimal(v, 1)) + String.fromCharCode(160) + 'cm'; };

  const exo = {
    id: '4G3s6ex1',
    titre: 'Régions du plan',
    questions: 10,
    essais: 2,
    modules: ['zones', 'nombres'],
    remarques: { vide: 'Il faut sélectionner une zone !' },
    messages: { faux: 'Non !', manque: 'Non ! Il manque au moins une zone.', trop: 'Non ! Tu as sélectionné trop de zones.' },
    preparer: function (alea) { return alea.melange(alea.parmi(5, SIMPLES).concat(alea.parmi(5, DOUBLES))); },
    tirer: function (numero, alea, partie) {
      const cas = partie.serie[numero - 1].split(' ');
      for (;;) {
        const l = alea.parmi(2, 'ABCDEF'.split('')), r = alea.entier(25, 40), D = r + alea.signe() * alea.entier(2, 5), R = r * UNITE / 10, e = D * UNITE / 10;
        // d : droite de normale u, à la distance k de O ; A du côté de O.
        const t = alea.entier(-40, 40) * Math.PI / 180, s = alea.signe(), u = [s * Math.cos(t), Math.sin(t)], O = [360 - s * alea.entier(20, 70), alea.entier(190, 230)], k = R * alea.entier(30, 62) / 100;
        const sur = function (d, w) { return [O[0] + u[0] * (k + d) - u[1] * w, O[1] + u[1] * (k + d) + u[0] * w]; }, trait = function (d) { return [sur(d, -100), sur(d, 100)]; };
        const a = alea.entier(45, Math.round(k + R + 40)), w = alea.signe() * alea.entier(30, 190), A = sur(-a, w), B = sur(a, w);
        const q = { cas: cas, n: { A: l[0], B: l[1] }, r: r, D: D, O: O, R: R, A: A, B: B, d: trait(0), e: trait(-e), f: trait(e) };
        const dedans = function (p) { return p[0] > 34 && p[0] < 686 && p[1] > 40 && p[1] < 380; };
        if (!dedans(A) || !dedans(B) || distance(A, O) < R + 14 || distance(B, O) < R + 14 || Math.abs(a - e) < 16) continue;
        if (Math.abs(k - e) < 14 || Math.abs(k - e) > R - 24 || k + e < R + 12) continue; // une parallèle coupe le cercle, l'autre non
        // Les noms A et B, écrits au-dessus des points, ne touchent ni le cercle ni les droites.
        const libre = function (p) { const m = [p[0], p[1] - 20], h = (m[0] - O[0]) * u[0] + (m[1] - O[1]) * u[1] - k; return Math.abs(distance(m, O) - R) >= 13 && [0, e, -e].every(function (v) { return Math.abs(h - v) >= 13; }); };
        if (!libre(A) || !libre(B)) continue;
        // Le nom de la droite, au bord de la feuille, loin des autres lettres.
        const bouts = [-1, 1].map(function (z) { for (let i = 0; i < 700; i += 4) { const p = sur(0, z * i); if (p[0] < 30 || p[0] > 690 || p[1] < 30 || p[1] > 395) return [p[0] + 20 * u[0], p[1] + 20 * u[1]]; } });
        q.nom = bouts.filter(function (p) { return [A, B, O].every(function (m) { return distance(p, m) > 60; }) && distance(p, O) > R + 20 && p[0] > 20 && p[0] < 700; })[0];
        if (!q.nom) continue;
        const regions = MEP.regions(exo.plan(q)); // calcul long : une seule fois par question
        if (regions.length !== 8 || regions.some(function (z) { return z.rayon < 18; })) continue;
        const garder = exo.garder(q), nom = function (z) { return z.id; };
        q.sous = regions.some(function (z) { return distance(z.centre, [O[0], O[1] - 20]) < 32; }); // la coche de la correction couvrirait la lettre O
        q.toutes = regions.map(nom); q.bonnes = regions.filter(function (z) { return garder(z.centre); }).map(nom);
        return q;
      }
    },
    plan: function (q) { return { droites: [q.d.concat('plein'), q.e.concat('tirets'), q.f.concat('tirets')], cercles: [[q.O, q.R]] }; },
    // Position d'un point : côté de la médiatrice, cercle, bande.
    situer: function (q, p) {
      const n = [q.d[1][1] - q.d[0][1], q.d[0][0] - q.d[1][0]], d = Math.abs((p[0] - q.d[0][0]) * n[0] + (p[1] - q.d[0][1]) * n[1]) / Math.hypot(n[0], n[1]);
      return [distance(p, q.A) < distance(p, q.B) ? 'A' : 'B', distance(p, q.O) < q.R ? 'moins' : 'plus', d < q.D * UNITE / 10 ? 'moins' : 'plus'].join(' ');
    },
    garder: function (q) {
      return function (p) { const s = exo.situer(q, p).split(' '); return q.cas.every(function (c, i) { return !c || c === s[i]; }); };
    },
    conditions: function (q) {
      const c = q.cas, l = [];
      if (c[0]) l.push('plus près de ' + q.n[c[0]] + ' que de ' + q.n[c[0] === 'A' ? 'B' : 'A']);
      if (c[1]) l.push('à ' + c[1] + ' de ' + cm(q.r) + ' de O');
      if (c[2]) l.push('à ' + c[2] + ' de ' + cm(q.D) + ' de la droite (d)');
      return l;
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'On a tracé un cercle de centre O et de rayon ' + cm(q.r) + '. La droite (d) est la médiatrice du segment [' + q.n.A + q.n.B + ']. Les points des deux droites en pointillés sont situés à ' + cm(q.D) + ' de la droite (d).'),
        MEP.html('p', {}, 'On cherche l’ensemble des points situés à la fois :'), MEP.html('ul', {}, exo.conditions(q).map(function (t) { return MEP.html('li', {}, t); })), MEP.html('p', {}, 'Touche la ou les zones correspondantes. Tu peux sélectionner plusieurs zones.')];
    },
    saisie: function (q) {
      return Object.assign({ type: 'zones:regions', dessus: function (g) {
        [[q.n.A, q.A], [q.n.B, q.B], ['O', q.O]].forEach(function (c) { MEP.croix(c[1][0], c[1][1], g); MEP.lettre(c[1][0], c[1][1] + (c[0] === 'O' && q.sous ? 20 : -20), c[0], g); });
        MEP.svg('text', { 'class': 'nom-droite', x: q.nom[0].toFixed(1), y: q.nom[1].toFixed(1), dy: '.35em', 'text-anchor': 'middle', 'font-size': 22, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', fill: '#1d2733' }, g, '(d)');
      } }, exo.plan(q));
    },
    figure: function (q, zone, champ) { zone.append(champ('regions')); },
    verifier: function (q, r) { return MEP.comparerZones(r, q.bonnes); },
    solution: function (q) { return { regions: q.bonnes.join(' ') }; },
    explication: function (q) {
      const c = q.cas, l = [];
      if (c[0]) l.push('du côté de ' + q.n[c[0]] + ' par rapport à la médiatrice (d)');
      if (c[1]) l.push(c[1] === 'moins' ? 'à l’intérieur du cercle' : 'à l’extérieur du cercle');
      if (c[2]) l.push(c[2] === 'moins' ? 'entre les deux droites en pointillés' : 'à l’extérieur de la bande limitée par les deux droites en pointillés');
      return 'Voici l’ensemble des points cherchés : ils sont ' + l.join(' et ') + '.';
    },
    exemples: function (q) {
      const s = q.bonnes, autre = q.toutes.filter(function (z) { return s.indexOf(z) < 0; });
      return [[{ regions: autre[0] }, 'faux'], [{ regions: s.concat(autre[0]).join(' ') }, 'trop']].concat(s.length > 1 ? [[{ regions: s[0] }, 'manque']] : []);
    },
    aide: function (zone) {
      const schema = function (nom, dessiner, textes) {
        const svg = MEP.svg('svg', { viewBox: '0 0 400 170', 'class': 'schema', role: 'img', 'aria-label': nom });
        dessiner(svg);
        zone.append(svg); textes.forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      };
      const trait = function (svg, x, tirets) { MEP.svg('path', { 'class': tirets ? 'trait tirets' : 'trait', d: 'M' + (x + 12) + ' 6L' + (x - 12) + ' 164', 'stroke-dasharray': tirets ? '8 6' : 'none' }, svg); };
      const mot = function (svg, x, y, t) { MEP.svg('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': 17, fill: '#1d2733' }, svg, t); };
      schema('Cercle de centre O : moins de 2,8 cm à l’intérieur, plus de 2,8 cm à l’extérieur', function (svg) {
        MEP.svg('circle', { cx: 130, cy: 85, r: 76, 'class': 'trait', fill: 'none' }, svg); MEP.croix(130, 85, svg); MEP.lettre(130, 66, 'O', svg); mot(svg, 130, 125, 'moins de 2,8'); mot(svg, 290, 90, 'plus de 2,8 cm');
      }, ['Le cercle de centre O et de rayon 2,8 cm est constitué de tous les points situés à 2,8 cm de O. À l’intérieur, les points sont à moins de 2,8 cm de O ; à l’extérieur, à plus de 2,8 cm.']);
      schema('Bande entre deux parallèles à la droite (d)', function (svg) {
        trait(svg, 100, true); trait(svg, 200); trait(svg, 300, true); mot(svg, 232, 24, '(d)'); mot(svg, 150, 90, 'moins'); mot(svg, 250, 90, 'moins'); mot(svg, 48, 90, 'plus'); mot(svg, 350, 90, 'plus');
      }, ['Les deux parallèles en pointillés sont constituées de tous les points situés à 2 cm de (d). Les points placés entre elles sont à moins de 2 cm de (d) ; tous les autres sont à plus de 2 cm.']);
      schema('Médiatrice (d) du segment [MN]', function (svg) {
        trait(svg, 200); mot(svg, 232, 24, '(d)'); [['M', 90, 77], ['N', 308, 94]].forEach(function (p) { MEP.croix(p[1], p[2], svg); MEP.lettre(p[1], p[2] - 20, p[0], svg); }); mot(svg, 95, 130, 'plus près de M'); mot(svg, 300, 145, 'plus près de N');
      }, ['(d) est la médiatrice de [MN] : ses points sont à la même distance de M et de N. D’un côté de (d), les points sont plus près de M que de N ; de l’autre, plus près de N que de M.', 'Cherche les zones qui respectent toutes les conditions à la fois.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo;
  else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
