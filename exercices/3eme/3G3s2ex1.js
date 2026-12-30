/*
 * 3G3s2ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PI = Math.PI, H = 15 * PI / 180;
  // Point [x, y, z] d'une sphère de rayon 1 vu un peu d'en haut ; m : miroir.
  const voir = function (p, c, r) { return [c[0] + r * p[0], c[1] - r * (p[2] * Math.cos(H) + p[1] * Math.sin(H))]; }, devant = function (p) { return -p[1] * Math.cos(H) + p[2] * Math.sin(H) >= 0; };
  const croix = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }, unite = function (v) { const n = Math.hypot(v[0], v[1], v[2]); return v.map(function (x) { return x / n; }); };
  const trace = function (l) { return 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); };
  // Cercles de la question 5 : perpendiculaire au plan du cercle, distance du plan au centre (0 : grand cercle).
  const OEIL = [0, -Math.cos(H), Math.sin(H)];
  const CERCLES = [['contour', OEIL, 0], ['equateur', [0, 0, 1], 0], ['g1', [.8, -.35, .5], 0], ['g2', [-.75, -.25, .6], 0], ['g3', [1, -.45, -.1], 0], ['p1', [0, 0, 1], .62], ['p2', [0, 0, 1], -.6], ['p3', [1, -.25, 0], .68], ['p4', [-1, -.25, 0], .64]];
  const CENTRE = [360, 270], R = 235;

  const exo = {
    id: '3G3s2ex1',
    titre: 'Découverte',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'figures', 'zones', 'solides', 'solides-animations'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', accent: 'C’est le bon mot, mais vérifie son orthographe !', manque: 'C’est bien, mais il manque au moins un grand cercle !' },
    messages: { faux: 'Faux !', cercles: function (q, r) { const n = exo.petits(r.zones); return ['', 'Un cercle sélectionné est faux !', 'Deux cercles sélectionnés sont faux !', 'Trois cercles sélectionnés sont faux !', 'Quatre cercles sélectionnés sont faux !'][n]; } },
    tirer: function (numero, alea) { return { numero: numero, miroir: alea.entier(0, 1) === 1, ordre: numero === 5 ? alea.melange(CERCLES.map(function (c, i) { return i; })) : [] }; },
    temps: function (q) { return [exo.pages[q.numero - 1]]; },
    petits: function (t) { return String(t || '').split(' ').filter(function (n) { return n[0] === 'p'; }).length; },
    // Cercle ou disque de diamètre [AB] qui tourne autour de (AB) et laisse sa trace.
    tourner: function (zone, disque) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 390', 'class': 'figure', role: 'img', 'aria-label': 'Cercle de diamètre [AB] et de centre O qui tourne autour de la droite (AB)' }), c = [200, 195], r = 140;
      const g = MEP.svg('g', {}, svg), fixe = MEP.svg('g', {}, svg), h = r * Math.cos(H);
      MEP.svg('path', { d: 'M200 20V370', style: 'stroke:#22303c;stroke-width:1.5;stroke-dasharray:10 4 2 4;fill:none' }, fixe);
      [['A', -h, -12], ['O', 0, 8], ['B', h, 28]].forEach(function (p) { MEP.svg('circle', { cx: 200, cy: 195 + p[1], r: 4, style: 'fill:#22303c' }, fixe); MEP.svg('text', { x: 212, y: 195 + p[1] + p[2], 'class': 'lettre' }, fixe, p[0]); });
      zone.append(svg);
      const cercle = function (l) { const p = []; for (let i = 0; i <= 72; i++) { const a = i * PI / 36; p.push(voir([Math.sin(a) * Math.cos(l), Math.sin(a) * Math.sin(l), Math.cos(a)], c, r)); } return trace(p); };
      MEP.animer(zone, { duree: 6, titre: 'Rotation autour de la droite (AB)', image: function (t) {
        MEP.vider(g);
        if (t >= 1) MEP.svg('circle', { cx: 200, cy: 195, r: r, style: 'fill:#d6e6f4;stroke:#22303c;stroke-width:3' }, g);
        for (let k = 0; k * 9 <= t * 180; k++) MEP.svg('path', { d: cercle(k * 9 * PI / 180), style: (disque ? 'fill:#0b4f9c;fill-opacity:.05' : 'fill:none') + ';stroke:#5b7896;stroke-width:1' }, g);
        MEP.svg('path', { d: cercle(t * PI), style: (disque ? 'fill:#0b4f9c;fill-opacity:.35' : 'fill:none') + ';stroke:#0b4f9c;stroke-width:4' }, g);
      } });
    },
    boule: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 370', 'class': 'figure', role: 'img', 'aria-label': 'Sphère de centre O, A est un point de la sphère' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('sphere', { rayon: 3 }), { vue: [0, 18], points: { O: 'centre', A: ['sphere', 35, 40] }, segments: [['O', 'A', 'fort']], cotes: [['O', 'A', 'r']] });
    },
    // Points d'un cercle de la sphère : perpendiculaire n, distance d du plan au centre.
    contour: function (c, miroir) {
      const n = unite(c[1]), u = unite(croix(n, Math.abs(n[2]) > .9 ? [0, 1, 0] : [0, 0, 1])), v = croix(n, u), r = Math.sqrt(1 - c[2] * c[2]), l = [];
      for (let i = 0; i <= 90; i++) { const a = i * PI / 45, p = [0, 1, 2].map(function (k) { return c[2] * n[k] + r * (Math.cos(a) * u[k] + Math.sin(a) * v[k]); }); if (miroir) p[0] = -p[0]; l.push(p); }
      return l;
    },
    // Sur chaque cercle, la marque est au point le plus éloigné des autres cercles.
    marques: function () {
      if (exo.places) return exo.places;
      const l = CERCLES.map(function (c) { return exo.contour(c).map(function (p) { return voir(p, CENTRE, R); }); });
      return (exo.places = l.map(function (c, i) {
        let bon = null, loin = -1;
        c.forEach(function (p) { let d = 1e9; l.forEach(function (a, j) { if (i !== j) a.forEach(function (x) { d = Math.min(d, Math.hypot(x[0] - p[0], x[1] - p[1])); }); }); if (d > loin) { loin = d; bon = p; } });
        return bon;
      }));
    },
    zones: function (q) {
      const m = exo.marques();
      return q.ordre.map(function (i, k) { return { id: CERCLES[i][0], forme: ['ligne', exo.contour(CERCLES[i], q.miroir).map(function (p) { return voir(p, CENTRE, R); })], coche: [q.miroir ? 2 * CENTRE[0] - m[i][0] : m[i][0], m[i][1]], etiquette: 'cercle numéro ' + (k + 1), dessin: false }; });
    },
    fond: function (q, svg) {
      MEP.svg('circle', { cx: CENTRE[0], cy: CENTRE[1], r: R, style: 'fill:#eaf2f9;stroke:none' }, svg);
      CERCLES.forEach(function (c) {
        const l = exo.contour(c, q.miroir); let suite = [], avant = null;
        const finir = function () { if (suite.length > 1) MEP.svg('path', { d: trace(suite), style: 'fill:none;stroke:#22303c;stroke-width:' + (c[0] === 'contour' ? 3.5 : 2.5) + (avant || c[0] === 'contour' ? '' : ';stroke-dasharray:7 6') }, svg); };
        l.forEach(function (p) { const d = devant(p), e = voir(p, CENTRE, R); if (avant !== null && d !== avant) { suite.push(e); finir(); suite = []; } suite.push(e); avant = d; });
        finir();
      });
      MEP.svg('circle', { cx: CENTRE[0], cy: CENTRE[1], r: 5, style: 'fill:#7a1010' }, svg);
      MEP.svg('text', { x: CENTRE[0] + 9, y: CENTRE[1] - 9, 'class': 'lettre' }, svg, 'O');
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); };
      p('La sphère est une surface, comme la peau très fine d’un ballon. La boule est le solide plein qu’elle entoure.');
      p('Quand une ligne tourne, elle engendre une surface. Quand une surface tourne, elle engendre un solide.');
      p('Le rayon est la distance du centre à un point quelconque de la surface. Dans une définition, repère bien le nom du centre et la lettre qui désigne le rayon.');
      p('Pour reconnaître un grand cercle, cherche son centre : ce doit être celui de la boule. Deux points opposés d’un grand cercle sont alors alignés avec le centre O. Un cercle plus petit a son centre ailleurs.');
    }
  };
  const p = function (t) { return MEP.html('p', {}, t); };
  const lettres = { type: 'champs', touches: 'rABO'.split(''), max: 1, champs: { r: { etiquette: 'Distance' }, o: { etiquette: 'Point' } } };
  const definition = function (debut, texte) {
    return {
      figure: function (q, zone) { exo.boule(zone); },
      consigne: function (q, champ) { return [p(debut), p('Complète la définition :'), p([texte, champ('r'), ' du point ', champ('o'), '.'])]; },
      saisie: lettres,
      verifier: function (q, r) { return !r.r && !r.o ? 'vide' : !r.r || !r.o ? 'incomplet' : r.r.toLowerCase() === 'r' && r.o.toUpperCase() === 'O' ? 'juste' : 'faux'; },
      fautes: function (q, r) { return [r.r.toLowerCase() === 'r' ? '' : 'r', r.o.toUpperCase() === 'O' ? '' : 'o'].filter(Boolean); },
      solution: function () { return { r: 'r', o: 'O' }; },
      exemples: function () { return [[{ r: 'A', o: 'O' }, 'faux'], [{ r: 'r', o: 'A' }, 'faux'], [{ r: 'r', o: '' }, 'incomplet']]; },
      explication: function () { return texte + 'r du point O.'; }
    };
  };
  const MOTS = { sphere: ['sphère'], boule: ['boule'] };
  exo.pages = [
    { observer: true, figure: function (q, zone) { exo.tourner(zone); },
      consigne: function () { return [p('On considère un cercle de centre O et de diamètre [AB].'), p('Fais tourner ce cercle autour de la droite (AB), avec le bouton ou le curseur.'), p('La surface balayée par le cercle de centre O s’appelle la sphère de centre O.'), p('Le solide délimité par cette sphère s’appelle la boule de centre O.')]; } },
    definition('A est un point de la sphère. Tous les points de cette sphère sont situés à la distance OA du centre O.', 'Une sphère de centre O et de rayon r est l’ensemble des points de l’espace situés à la distance '),
    definition('A est un point de la surface de la boule. Tous les points de cette boule sont situés à une distance inférieure ou égale à OA du centre O.', 'Une boule de centre O et de rayon r est l’ensemble des points de l’espace situés à une distance inférieure ou égale à '),
    { figure: function (q, zone) { exo.tourner(zone, true); },
      consigne: function (q, champ) { return [p('Fais tourner le disque et son bord, le cercle, autour de la droite (AB). Complète les phrases :'), p(['La rotation du cercle de centre O autour de son diamètre [AB] engendre la ', champ('sphere'), ' de centre O.']), p(['La rotation du disque de centre O autour de son diamètre [AB] engendre la ', champ('boule'), ' de centre O.'])]; },
      saisie: function () { return { type: 'champs', touches: MEP.TOUCHES.lettres, max: 10, champs: { sphere: { etiquette: 'Premier mot', classe: 'mot-libre' }, boule: { etiquette: 'Second mot', classe: 'mot-libre' } } }; },
      codes: function (r) { return Object.keys(MOTS).map(function (n) { return MEP.comparerMot(r[n], MOTS[n]); }); },
      verifier: function (q, r) {
        const c = exo.pages[3].codes(r);
        if (c.join() === 'vide,vide') return 'vide';
        return ['vide', 'faux', 'accent'].reduce(function (x, n) { return x || (c.indexOf(n) >= 0 ? n === 'vide' ? 'incomplet' : n : ''); }, '') || 'juste';
      },
      fautes: function (q, r) { const c = exo.pages[3].codes(r); return Object.keys(MOTS).filter(function (n, i) { return c[i] !== 'juste'; }); },
      solution: function () { return { sphere: 'sphère', boule: 'boule' }; },
      exemples: function () { return [[{ sphere: 'boule', boule: 'sphère' }, 'faux'], [{ sphere: 'sphere', boule: 'boule' }, 'accent'], [{ sphere: 'sphère', boule: '' }, 'incomplet']]; },
      explication: function () { return 'Le cercle est une ligne : en tournant, il engendre une surface, la sphère. Le disque est une surface pleine : en tournant, il engendre un solide, la boule.'; } },
    { figure: function (q, zone, champ) { zone.append(champ('zones')); },
      consigne: function () { return [p('Un cercle de centre O et de rayon égal à celui de la boule s’appelle un grand cercle.'), p('Neuf cercles sont tracés sur cette boule. Touche tous les grands cercles.')]; },
      saisie: function (q) { return { type: 'zones', nombre: 'libre', largeur: 720, hauteur: 540, zones: exo.zones(q), fond: function (svg) { exo.fond(q, svg); } }; },
      verifier: function (q, r) { const c = MEP.comparerZones(r, exo.pages[4].solution(q).zones); return c === 'trop' || c === 'faux' ? 'cercles' : c; },
      solution: function (q) { return { zones: q.ordre.map(function (i) { return CERCLES[i][0]; }).filter(function (n) { return n[0] !== 'p'; }).join(' ') }; },
      exemples: function (q) { const n = q.ordre.map(function (i) { return CERCLES[i][0]; }), s = function (l) { return { zones: n.filter(function (x) { return l.indexOf(x) >= 0; }).join(' ') }; }; return [[s(['equateur', 'p1']), 'cercles'], [s(['p1', 'p2', 'g1']), 'cercles'], [s(['equateur', 'g1']), 'manque'], [s(['p1', 'p2', 'p3', 'p4']), 'cercles']]; },
      explication: function () { return 'Les cinq grands cercles ont pour centre O, y compris celui qui forme le contour. Les quatre autres ont un centre différent et un rayon plus petit.'; } }
  ];

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
