/*
 * 3G3s2ex2.js — « Points sur une sphère »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const L = 720, H = 660, O = [360, 330], R = 215;
  const exo = {
    id: '3G3s2ex2',
    titre: 'Points sur une sphère',
    questions: 5,
    essais: 2,
    modules: ['figures', 'zones'],
    remarques: { vide: 'Tu dois sélectionner des points !', manque: 'C’est bien, mais ta réponse est incomplète !' },
    messages: { faux: function (q) { return { sphere: 'Tu as sélectionné des points n’appartenant pas à la sphère !', boule: 'Tu as sélectionné des points n’appartenant pas à la boule !', dehors: 'Tu as sélectionné des points qui appartiennent à la boule !' }[q.but]; } },
    // Questions 1 et 2, puis 3 et 4 : la boule et la sphère, dans un ordre au hasard. Question 5 : l'extérieur une fois sur deux.
    preparer: function (alea) { return alea.melange(['boule', 'sphere']).concat(alea.melange(['boule', 'sphere']), alea.un(['sphere', 'boule', 'dehors', 'dehors'])); },
    // Un point : lettre, lieu (s : sur la sphère, i : à l'intérieur, e : à l'extérieur), direction sur le dessin, raccourci dû à la perspective, distance à O (centièmes du rayon).
    tirer: function (numero, alea, partie) {
      const n = numero < 3 ? [2, 2, 1] : numero < 5 ? [alea.entier(3, 5), alea.entier(3, 5), 2] : [alea.entier(2, 5), alea.entier(2, 5), alea.entier(2, 5)];
      const l = alea.melange('s'.repeat(n[0]).concat('i'.repeat(n[1]), 'e'.repeat(n[2])).split('')), depart = alea.entier(0, 359), noms = alea.parmi(l.length, 'ABCDEFGHJKLMNPRSTUV'.split(''));
      return { but: partie.serie[numero - 1], points: l.map(function (x, i) { return { nom: noms[i], lieu: x, angle: depart + 360 * i / l.length, vue: alea.entier(85, 98), k: x === 's' ? 100 : x === 'i' ? alea.entier(58, 70) : alea.entier(128, 138) }; }) };
    },
    place: function (p, k) { const a = p.angle * Math.PI / 180, d = R * p.vue / 100 * (k || p.k) / 100; return [O[0] + d * Math.cos(a), O[1] - d * Math.sin(a)]; },
    zones: function (q) { return [{ id: 'O', forme: ['point', O], etiquette: 'point O', dessin: false }].concat(q.points.map(function (p) { const M = exo.place(p), a = p.angle * Math.PI / 180; return { id: p.nom, forme: ['point', M], coche: [M[0] - 22 * Math.sin(a), M[1] - 22 * Math.cos(a)], etiquette: 'point ' + p.nom, dessin: false }; })); },
    bons: function (q) { return (q.but === 'boule' ? ['O'] : []).concat(q.points.filter(function (p) { return q.but === 'sphere' ? p.lieu === 's' : q.but === 'boule' ? p.lieu !== 'e' : p.lieu === 'e'; }).map(function (p) { return p.nom; })); },
    verifier: function (q, r) { const c = MEP.comparerZones(r, exo.bons(q).join(' ')); return c === 'trop' ? 'faux' : c; },
    solution: function (q) { return { zones: exo.bons(q).join(' ') }; },
    exemples: function (q) {
      const b = exo.bons(q), autre = ['O'].concat(q.points.map(function (p) { return p.nom; })).filter(function (n) { return b.indexOf(n) < 0; }), l = [[{ zones: b.slice(1).join(' ') }, 'manque']];
      return autre.length ? [[{ zones: autre[0] }, 'faux']].concat(l) : l;
    },
    consigne: function (q) {
      const p = function (t) { return MEP.html('p', {}, t); };
      return [p('On a représenté une sphère de centre O en perspective.'), p('Pour chaque point, on a tracé la demi-droite qui part de O. Un petit trait marque l’endroit où elle traverse la sphère.'), p([MEP.html('strong', {}, 'Touche tous les points ' + { sphere: 'appartenant à la sphère.', boule: 'appartenant à la boule.', dehors: 'extérieurs à la boule.' }[q.but])])];
    },
    fond: function (svg, q) {
      MEP.svg('circle', { cx: O[0], cy: O[1], r: R, style: 'fill:#eaf2f9;stroke:#22303c;stroke-width:3' }, svg);
      MEP.svg('path', { d: 'M' + (O[0] - R) + ' ' + O[1] + 'A' + R + ' 60 0 0 0 ' + (O[0] + R) + ' ' + O[1], style: 'fill:none;stroke:#8a9bab;stroke-width:2' }, svg);
      MEP.svg('path', { d: 'M' + (O[0] - R) + ' ' + O[1] + 'A' + R + ' 60 0 0 1 ' + (O[0] + R) + ' ' + O[1], style: 'fill:none;stroke:#8a9bab;stroke-width:2;stroke-dasharray:7 6' }, svg);
      q.points.forEach(function (p) {
        const M = exo.place(p), s = exo.place(p, 100), f = exo.place(p, p.lieu === 'e' ? p.k : 112), a = p.angle * Math.PI / 180, u = [Math.sin(a), Math.cos(a)];
        MEP.svg('path', { d: 'M' + O.join(' ') + 'L' + s.join(' '), style: 'stroke:#5b7896;stroke-width:1.8;stroke-dasharray:6 5;fill:none' }, svg);
        MEP.svg('path', { d: 'M' + s.join(' ') + 'L' + f.join(' '), style: 'stroke:#5b7896;stroke-width:1.8;fill:none' }, svg);
        MEP.svg('path', { d: 'M' + (s[0] - 13 * u[0]) + ' ' + (s[1] - 13 * u[1]) + 'L' + (s[0] + 13 * u[0]) + ' ' + (s[1] + 13 * u[1]), style: 'stroke:#7a1010;stroke-width:3.5;fill:none' }, svg);
        MEP.svg('circle', { cx: M[0], cy: M[1], r: 6, style: 'fill:#22303c' }, svg);
        const e = p.lieu === 's' ? 27 : 20;
        MEP.svg('text', { x: M[0] + e * u[0], y: M[1] + e * u[1] + 8, 'text-anchor': 'middle', 'class': 'lettre' }, svg, p.nom);
      });
      MEP.svg('circle', { cx: O[0], cy: O[1], r: 6, style: 'fill:#22303c' }, svg);
      MEP.svg('text', { x: O[0], y: O[1] + 32, 'text-anchor': 'middle', 'class': 'lettre' }, svg, 'O');
    },
    saisie: function (q) { return { type: 'zones', nombre: 'libre', largeur: L, hauteur: H, zones: exo.zones(q), fond: function (svg) { exo.fond(svg, q); } }; },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    explication: function (q) {
      const g = function (l) { const n = q.points.filter(function (p) { return p.lieu === l; }).map(function (p) { return p.nom; }); return n.join(', '); };
      return 'Sur la sphère, à une distance de O égale au rayon : ' + g('s') + '. À l’intérieur : O, ' + g('i') + '.' + (g('e') ? ' À l’extérieur : ' + g('e') + '.' : '') + ' La boule réunit les points de la sphère et ceux de l’intérieur, avec le centre O.';
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 420 90', 'class': 'schema', role: 'img', 'aria-label': 'Demi-droite d’origine I : X est avant le petit trait, Y dessus, Z après' });
      zone.append(svg);
      MEP.svg('path', { d: 'M30 50H400', style: 'stroke:#5b7896;stroke-width:2' }, svg); MEP.svg('path', { d: 'M240 34V66', style: 'stroke:#7a1010;stroke-width:4' }, svg);
      [['I', 30], ['X', 140], ['Y', 240], ['Z', 350]].forEach(function (p) { MEP.svg('circle', { cx: p[1], cy: 50, r: 5, style: 'fill:#22303c' }, svg); MEP.svg('text', { x: p[1], y: 24, 'text-anchor': 'middle', 'class': 'lettre' }, svg, p[0]); });
      ['Exemple avec une sphère de centre I : Y est sur le petit trait, il appartient à la sphère. X est avant le trait, à l’intérieur. Z est après le trait, à l’extérieur.', 'La sphère de centre I et de rayon r est l’ensemble des points situés à la distance r de I : c’est seulement la surface.', 'La boule de centre I et de rayon r est l’ensemble des points situés à une distance de I inférieure ou égale à r : c’est la surface et tout l’intérieur.', 'N’oublie aucun point de la figure, même le centre.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
