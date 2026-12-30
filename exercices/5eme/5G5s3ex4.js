/*
 * 5G5s3ex4.js — « Utiliser les propriétés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const MOTS = [['paralleles', 'parallèles'], ['perpendiculaires', 'perpendiculaires'], ['mesure', 'mesure'], ['sommet', 'sommet']];
  const AI = 'alternes-internes', CO = 'correspondants';
  // sens : direct (droites parallèles, donc angles égaux) ou reciproque. Droites : [x, y, direction, avant, après, bout du nom].
  // Angles : [droite, sens, droite, sens, texte, teinte, rayon]. Toutes les mesures écrites sont celles du dessin.
  const FIGURES = [
    { sens: 'direct', genre: AI, paire: ['d2', 'd3'], secante: 'd1', donnees: [['d2', 'd3']], droites: { d1: [310, 160, 83, 125, 135, -1], d2: [300, 110, -26, 150, 170, 1], d3: [320, 220, -26, 150, 190, 1] }, angles: [['d2', -1, 'd1', 1], ['d3', 1, 'd1', -1]] },
    { sens: 'direct', genre: CO, paire: ['d2', 'd3'], secante: 'd1', donnees: [['d2', 'd3']], droites: { d1: [310, 160, 43, 170, 180, -1], d2: [290, 130, -26, 170, 170, 1], d3: [370, 210, -26, 190, 150, 1] }, angles: [['d2', -1, 'd1', -1], ['d3', -1, 'd1', -1]] },
    { sens: 'reciproque', genre: AI, paire: ['d2', 'd3'], secante: 'd1', droites: { d1: [310, 160, 85, 125, 135, -1], d2: [300, 110, -25, 150, 170, 1], d3: [320, 220, -25, 150, 190, 1] }, angles: [['d2', -1, 'd1', 1, '70°'], ['d3', 1, 'd1', -1, '70°']] },
    { sens: 'reciproque', genre: CO, paire: ['d1', 'd4'], secante: 'd5', droites: { d1: [375, 195.55, 40, 175, 172, -1], d2: [170, 300, 0, 20, 370, 1], d3: [170, 180, 90, 120, 128, -1], d4: [250, 259.24, 40, 125, 70, -1], d5: [170, 300, -27, 15, 360, 1] }, angles: [['d5', -1, 'd4', -1, '67°'], ['d5', -1, 'd1', -1, '67°']] },
    { sens: 'direct', genre: AI, paire: ['d1', 'd2'], secante: 'd3', donnees: [['d1', 'd2']], lettres: ['a', 'b', 'c'], noms: ['a', 'c'], droites: { d1: [215, 80, 0, 80, 280, 1], d2: [348, 250, 0, 180, 230, 1], d3: [215, 80, 52, 45, 260, 1], d4: [390, 80, 57, 45, 250, 1] }, angles: [['d1', 1, 'd3', 1, 'a'], ['d1', -1, 'd4', 1, 'b', 1], ['d2', -1, 'd3', -1, 'c', 2]] },
    { sens: 'direct', genre: CO, paire: ['d5', 'd6'], secante: 'd2', donnees: [['d4', 'd5'], ['d5', 'd6']], lettres: ['a', 'b', 'c', 'd', 'e', 'f'], noms: ['d', 'f'], droites: { d1: [330, 70, 125, 40, 270, 1], d2: [330, 70, 105, 40, 222, 1], d3: [330, 70, 55, 40, 270, 1], d4: [330, 70, 0, 150, 190, 1], d5: [330, 165, 0, 150, 190, 1], d6: [330, 270, 0, 190, 220, 1] },
      angles: [['d4', -1, 'd1', 1, 'a', 0, 24], ['d5', 1, 'd3', 1, 'b', 0, 24], ['d6', -1, 'd3', -1, 'c', 0, 24], ['d5', 1, 'd2', -1, 'd', 1, 24], ['d6', 1, 'd1', -1, 'e', 0, 24], ['d6', 1, 'd2', -1, 'f', 2, 24]] },
    { sens: 'reciproque', genre: AI, paire: ['d2', 'd3'], secante: 'd1', droites: { d1: [260, 230, 0, 110, 260, 1], d2: [260, 230, 75, 195, 55, -1], d3: [410, 230, 75, 195, 55, -1], d4: [310, 90, -4, 160, 210, -1] }, angles: [['d1', 1, 'd2', -1, '105°'], ['d1', -1, 'd3', 1, '105°'], ['d4', 1, 'd2', 1, '79°', 1]] },
    { sens: 'reciproque', genre: CO, paire: ['d3', 'd4'], secante: 'd2', droites: { d1: [360, 245, -28, 150, 150, 1], d2: [130, 50, 28, 0, 360, 1], d3: [156.5, 64, 58, 40, 215, 1], d4: [333.1, 158, 58, 100, 130, 1] }, angles: [['d2', 1, 'd3', 1, '30°', 0, 40], ['d2', 1, 'd4', 1, '30°', 0, 40]] },
    { sens: 'direct', genre: AI, paire: ['d4', 'd5'], secante: 'd3', donnees: [['d4', 'd5']], lettres: ['a', 'b', 'c', 'd'], noms: ['c', 'd'], droites: { d1: [376, 88.5, -32, 285, 90, 1], d2: [140, 235, -12, 20, 390, 1], d3: [280, 246, 8, 180, 290, 1], d4: [280, 246, 63, 180, 60, -1], d5: [470, 272.7, 63, 260, 40, -1] },
      angles: [['d1', 1, 'd5', -1, 'a', 0, 26], ['d1', -1, 'd5', 1, 'b', 0, 26], ['d3', 1, 'd4', 1, 'c', 1, 26], ['d3', -1, 'd5', -1, 'd', 2, 26]] },
    { sens: 'reciproque', genre: AI, paire: ['d2', 'd5'], secante: 'd4', droites: { d1: [190, 182.7, 40, 120, 160, -1], d2: [330, 190, 3, 215, 170, 1], d3: [274, 253.2, 4, 150, 200, 1], d4: [330, 190, -33, 60, 270, 1], d5: [489.3, 86.5, 3, 150, 110, 1] },
      angles: [['d2', 1, 'd4', 1, '36°', 0, 40], ['d5', -1, 'd4', -1, '36°', 0, 40], ['d2', 1, 'd1', 1, '37°', 1, 40], ['d3', -1, 'd1', -1, '36°', 1, 40]] }
  ];

  const exo = {
    id: '5G5s3ex4',
    titre: 'Utiliser les propriétés',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !' },
    messages: { conclusion: 'La conclusion est fausse !', donnees: 'Les données sont incorrectes !' },
    preparer: function (alea) { return [0].concat(alea.melange([1, 2, 3, 4, 5, 6, 7, 8]), 9); }, // la première et la dernière question sont fixes
    tirer: function (numero, alea, partie) { return { rang: partie.serie[numero - 1] }; },
    // Places : p, q droites, s sécante, m1 mot des données ; x, y droites ou angles, m2 mot de la conclusion.
    places: function (q) {
      const f = FIGURES[q.rang];
      return f.sens === 'direct' ? { donnees: ['p', 'q', 's', 'c', 'd', 'm1'], conclusion: f.noms ? ['x', 'y', 'm2'] : ['m2'] } : { donnees: ['p', 'q', 's', 'm1'], conclusion: ['x', 'y', 'm2'] };
    },
    solution: function (q) {
      const f = FIGURES[q.rang], r = { p: f.paire[0], q: f.paire[1], s: f.secante };
      if (f.sens === 'direct') { Object.assign(r, { c: f.paire[0], d: f.paire[1], m1: 'paralleles', m2: 'mesure' }); if (f.noms) { r.x = f.noms[0]; r.y = f.noms[1]; } }
      else Object.assign(r, { m1: 'mesure', x: f.paire[0], y: f.paire[1], m2: 'paralleles' });
      return r;
    },
    // Deux droites, ou deux angles, s'écrivent dans l'ordre que l'on veut.
    fautes: function (q, r) {
      const s = exo.solution(q), pris = {};
      [['p', 'q'], ['c', 'd'], ['x', 'y']].forEach(function (c) {
        if (!s[c[0]]) return;
        if (r[c[0]] === s[c[1]] && r[c[1]] === s[c[0]]) return;
        c.forEach(function (n) { if (r[n] !== s[n]) pris[n] = true; });
      });
      ['s', 'm1', 'm2'].forEach(function (n) { if (r[n] !== s[n]) pris[n] = true; });
      return Object.keys(pris);
    },
    verifier: function (q, r) {
      const p = exo.places(q), tous = p.donnees.concat(p.conclusion), vides = tous.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === tous.length ? 'vide' : 'incomplet';
      const f = exo.fautes(q, r);
      return !f.length ? 'juste' : f.some(function (n) { return p.donnees.indexOf(n) >= 0; }) ? 'donnees' : 'conclusion';
    },
    autresJustes: function (q) {
      const s = exo.solution(q), l = [Object.assign({}, s, { p: s.q, q: s.p })];
      if (s.c) l.push(Object.assign({}, s, { c: s.d, d: s.c }));
      if (s.x) l.push(Object.assign({}, s, { x: s.y, y: s.x }));
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q);
      return [[Object.assign({}, s, { s: s.p }), 'donnees'], [Object.assign({}, s, { m2: 'perpendiculaires' }), 'conclusion'], [Object.assign({}, s, { m2: '' }), 'incomplet']];
    },
    propriete: function (f) {
      const h = MEP.html, fort = function (t) { return h('strong', { style: 'color:inherit' }, t); };
      return f.sens === 'direct' ? [fort('Si'), ' deux droites parallèles sont coupées par une sécante, ', fort('alors'), ' elles forment des angles ' + f.genre + ' de même mesure.']
        : [fort('Si'), ' deux droites sont coupées par une sécante en formant des angles ' + f.genre + ' de même mesure, ', fort('alors'), ' elles sont parallèles.'];
    },
    explication: function (q) {
      const f = FIGURES[q.rang], A = MEP.angles5;
      return ['La sécante est ', A.htmlDroite(f.secante), ' : elle coupe ', A.htmlDroite(f.paire[0]), ' et ', A.htmlDroite(f.paire[1]), ', et les angles ' + f.genre + ' sont ' + (f.genre === 'correspondants' ? 'du même côté' : 'de part et d’autre') + ' de cette sécante.'];
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'Complète la démonstration avec cette propriété :'), MEP.html('p', { style: 'margin:6px 0;padding:8px 10px;border:2px solid #1f5078;border-radius:8px;background:#eef4f9;font-size:18px' }, exo.propriete(FIGURES[q.rang]))];
    },
    saisie: {
      type: 'etiquettes', plusieurs: true,
      etiquettes: function (q) {
        const f = FIGURES[q.rang], A = MEP.angles5;
        return Object.keys(f.droites).sort().map(function (d) { return [d, A.htmlDroite(d)]; }).concat((f.lettres || []).map(function (a) { return [a, MEP.chapeau(a)]; }), MOTS);
      },
      cibles: function (q) {
        const p = exo.places(q);
        return p.donnees.concat(p.conclusion).reduce(function (o, n) { o[n] = n[0] === 'm' ? { etiquette: 'Un mot' } : { etiquette: 'Une droite ou un angle', classe: 'petite' }; return o; }, {});
      }
    },
    figure: function (q, zone, champ) {
      const h = MEP.html, A = MEP.angles5, f = FIGURES[q.rang], D = f.droites, svg = A.feuille(zone, 640, 320, 'Droites ' + Object.keys(D).sort().join(', ') + ' et angles marqués');
      f.angles.forEach(function (a) { // [droite, sens, droite, sens, texte, teinte]
        const u = D[a[0]], v = D[a[2]], S = A.croiser(u, u[2], v, v[2]), nom = a[4];
        A.angle(svg, S, u[2] + (a[1] < 0 ? 180 : 0), v[2] + (a[3] < 0 ? 180 : 0), { texte: nom || undefined, r: a[6] || 30, couleur: A.TEINTES[a[5] || 0] });
      });
      Object.keys(D).forEach(function (n) { // [x, y, direction, avant, après, bout qui porte le nom]
        const l = D[n], P = [l[0], l[1]], bout = l[5] < 0 ? -l[3] - 22 : l[4] + 22;
        A.droite(svg, P, l[2], l[3], l[4]);
        A.nomDroite(svg, A.polaire(P, bout, l[2]), n);
      });
      if (f.donnees) zone.append(h('p', { style: 'margin:2px 10px;font-weight:bold' }, f.donnees.reduce(function (t, c, i) { return t.concat(i ? ' et ' : 'On sait que ', A.htmlDroite(c[0]), ' // ', A.htmlDroite(c[1])); }, []).concat('.')));
      const ligne = function (l) { return h('p', { 'class': 'phrase', style: 'margin:2px 0' }, l); }, titre = function (t) { return h('strong', {}, t); }, c = {}, p = exo.places(q);
      p.donnees.concat(p.conclusion).forEach(function (n) { c[n] = champ(n); });
      const phrases = [ligne([titre('Données : '), 'les droites ', c.p, ' et ', c.q, ' sont coupées par la sécante ', c.s, '.'])];
      if (f.sens === 'direct') phrases.push(ligne(['Les droites ', c.c, ' et ', c.d, ' sont ', c.m1, '.']), ligne([titre('Conclusion : ')].concat(f.noms ? ['les angles ', c.x, ' et ', c.y, ' ont la même ', c.m2, '.'] : ['les angles coloriés sont de même ', c.m2, '.'])));
      else phrases.push(ligne(['Les angles ' + f.genre + ' sont de la même ', c.m1, '.']), ligne([titre('Conclusion : '), 'les droites ', c.x, ' et ', c.y, ' sont ', c.m2, '.']));
      zone.append(h('div', { style: 'padding:2px 10px 8px;border-top:1px solid #c9d3dc;font-size:1.05em' }, phrases));
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5;
      zone.append(h('p', {}, 'Dans la propriété, ce qui suit « si », ce sont les données. Ce qui suit « alors », c’est la conclusion.'),
        A.ligneAide(A.vignette(3, 5, 'Angles alternes-internes', { ef: 58 }), 'Angles alternes-internes : de part et d’autre de la sécante, entre les deux droites.'),
        A.ligneAide(A.vignette(4, 8, 'Angles correspondants', { ef: 58 }), 'Angles correspondants : du même côté de la sécante, l’un entre les deux droites, l’autre à l’extérieur.'),
        h('p', {}, 'Repère d’abord les deux angles utiles. La sécante est la droite qui porte un côté de chacun de ces deux angles. Les deux autres droites sont celles dont parle la propriété.'),
        h('p', {}, 'Une même étiquette peut servir plusieurs fois.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
