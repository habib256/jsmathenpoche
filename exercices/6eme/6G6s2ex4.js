/*
 * 6G6s2ex4.js — « Trouver les médiatrices »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6textes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
  // Figure de l'original, rendue exactement symétrique par rapport à (d7) : [12][23][34][45][15][14].
  const POINTS = { 1: [127, 126], 2: [237, 42], 3: [503, 42], 4: [613, 126], 5: [285, 219] };
  const SEGMENTS = [[1, 2, 1], [2, 3, 7], [3, 4, 5], [4, 5, 3], [1, 5, 2], [1, 4, 7]]; // deux points, puis numéro de la médiatrice
    const exo = {
      id: '6G6s2ex4',
      titre: 'Trouver les médiatrices',
      questions: 10,
      essais: 2,
      modules: ['figures', 'champs', 'exercices/communs/6G6textes'],
      remarques: { vide: 'Il faut inscrire ta réponse !', ecriture: 'Ta réponse est mal écrite !' },
      messages: { faux: 'Faux !' },
      reperes: POINTS,
      // Questions 1 à 5 : trouver la droite ; 6 à 10 : trouver le segment. Chaque droite n'est demandée qu'une fois par moitié.
      preparer: function (alea) { return alea.melange(SEGMENTS).slice(0, 5).concat(alea.melange(SEGMENTS.slice(2, 5).concat([SEGMENTS[0], SEGMENTS[alea.un([1, 5])]]))); },
      tirer: function (numero, alea, partie) { return { segment: partie.serie[numero - 1], chercher: numero < 6 ? 'droite' : 'segment', lettres: alea.lettres(5) }; },
      ecrire: function (q, s) { return '[' + q.lettres[s[0] - 1] + q.lettres[s[1] - 1] + ']'; },
      solution: function (q) { return q.chercher === 'droite' ? '(d' + q.segment[2] + ')' : exo.ecrire(q, q.segment); },
      // Deux segments ont la même médiatrice (d7) : les deux sont acceptés.
      autresJustes: function (q) {
        if (q.chercher === 'droite') return [];
        const s = exo.solution(q), l = [];
        SEGMENTS.forEach(function (x) { if (x[2] === q.segment[2]) l.push(exo.ecrire(q, x), exo.ecrire(q, [x[1], x[0]])); });
        return l.filter(function (r) { return r !== s; });
      },
      verifier: function (q, r) {
        if (!r) return 'vide';
        if (r === exo.solution(q) || exo.autresJustes(q).indexOf(r) >= 0) return 'juste';
        return (q.chercher === 'droite' ? /^\(d[1-8]\)$/ : /^\[([A-Z])(?!\1)[A-Z]\]$/).test(r) ? 'faux' : 'ecriture';
      },
      consigne: function (q, champ) {
        return MEP.html('p', { 'class': 'phrase' }, q.chercher === 'droite' ? ['La médiatrice du segment ' + exo.ecrire(q, q.segment) + ' semble être la droite ', champ('reponse'), '.'] : ['La droite (d' + q.segment[2] + ') semble être la médiatrice du segment ', champ('reponse'), '.']);
      },
      saisie: { type: 'champs', max: 4, touches: function (q) { return q.chercher === 'droite' ? ['(', ')', '[', ']', 'd', '1', '2', '3', '4', '5', '6', '7', '8'] : ['(', ')', '[', ']'].concat(q.lettres.slice().sort()); } },
      explication: function (q) { return 'La droite (d' + q.segment[2] + ') semble couper ' + exo.ecrire(q, q.segment) + ' en son milieu et à angle droit.'; },
      exemples: function (q) {
        const s = q.segment;
        if (q.chercher === 'droite') return [['(d4)', 'faux'], ['(d6)', 'faux'], ['(d8)', 'faux'], ['d' + s[2], 'ecriture'], ['[d' + s[2] + ']', 'ecriture'], ['', 'vide']];
        const autres = SEGMENTS.filter(function (x) { return x[2] !== s[2]; }), e = exo.solution(q).slice(1, 3);
        return [[exo.ecrire(q, autres[0]), 'faux'], [exo.ecrire(q, autres[1]), 'faux'], ['(' + e + ')', 'ecriture'], [e, 'ecriture'], ['', 'vide']];
      },
      // Droites (d1) à (d8) : [point de passage, direction]. Les trois dernières ne sont médiatrices d'aucun segment tracé.
      droites: function () {
        const l = {};
        SEGMENTS.forEach(function (s) {
          const a = POINTS[s[0]], b = POINTS[s[1]];
          l[s[2]] = [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [a[1] - b[1], b[0] - a[0]]];
        });
        const entre = function (i, j, t) { return [POINTS[i][0] + t * (POINTS[j][0] - POINTS[i][0]), POINTS[i][1] + t * (POINTS[j][1] - POINTS[i][1])]; };
        l[4] = [entre(2, 3, .86), [0, 1]];
        l[6] = [entre(4, 5, .5), [1, .5]];
        l[8] = [entre(1, 5, .8), [-93, 158]];
        return l;
      },
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '85 -24 570 300', role: 'img', 'aria-label': 'Figure de cinq points ' + q.lettres.join(', ') + ' et de huit droites, (d1) à (d8)' }, zone), l = exo.droites();
        // De part et d'autre du point de passage : longueurs vers le nom, puis dans l'autre sens.
        const bouts = { 1: [-62, 58], 2: [60, -58], 3: [70, -70], 4: [-35, 100], 5: [-62, 58], 6: [85, -70], 7: [-119, 130], 8: [55, -70] };
        SEGMENTS.forEach(function (s) { MEP.trait(POINTS[s[0]], POINTS[s[1]], svg); });
        Object.keys(l).forEach(function (n) {
          const p = l[n][0], d = MEP.g6.direction([0, 0], l[n][1]), s = d[1] < 0 ? -1 : 1, en = function (t) { return [p[0] + t * s * d[0], p[1] + t * s * d[1]]; };
          MEP.svg('path', { 'class': 'axe', style: 'stroke:#1f4e79', d: 'M' + en(bouts[n][0]).join(' ') + 'L' + en(bouts[n][1]).join(' ') }, svg);
          const e = en(bouts[n][0] + (bouts[n][0] < 0 ? -13 : 13));
          MEP.svg('text', { x: e[0], y: e[1], dy: '.35em', 'font-size': 18, 'font-weight': 'bold', style: 'fill:#1f4e79' }, svg, '(d' + n + ')');
        });
        [[-18, 0], [-14, -15], [14, -15], [18, 0], [-4, 22]].forEach(function (e, i) { MEP.g6.point(svg, POINTS[i + 1], q.lettres[i], e[0], e[1]); });
      },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Segment [EF] et trois droites : (h) est oblique, (k) est perpendiculaire mais ne passe pas par le milieu, (m) est la médiatrice' }, zone);
        const P = g6.repere([210, 90], -6), nom = function (u, v, t) { const p = P(u, v); MEP.lettre(p[0], p[1], t, svg); };
        MEP.trait(P(-150, 0), P(150, 0), svg);
        [[P(-120, -65), P(-60, 65)], [P(0, -75), P(0, 70)], [P(95, -70), P(95, 65)]].forEach(function (d) { MEP.svg('path', { 'class': 'axe', style: 'stroke:#1f4e79', d: 'M' + d[0].join(' ') + 'L' + d[1].join(' ') }, svg); });
        nom(-98, -62, '(h)'); nom(22, -66, '(m)'); nom(116, -60, '(k)');
        g6.point(svg, P(-150, 0), 'E', -16, 0); g6.point(svg, P(150, 0), 'F', 16, 0);
        zone.append(h('p', {}, 'La médiatrice d’un segment le coupe à angle droit, en son milieu.'),
          h('p', {}, 'Pour [EF], on élimine (h) : elle ne semble pas perpendiculaire. On élimine (k) : elle ne semble pas passer par le milieu. Il reste (m).'),
          h('p', {}, 'N’oublie pas les signes : (m) est une droite, [EF] est un segment.'));
      }
    };
    return Object.assign(exo, exo);
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
