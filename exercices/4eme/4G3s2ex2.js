/*
 * 4G3s2ex2.js — « Justification »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/4G1s4mesures'];
  const rad = function (a) { return a * Math.PI / 180; };
  // P : pied de la perpendiculaire ; la droite (d) fait l'angle q.pente avec l'horizontale ; M est à q.h de P, R à q.r de P sur (d).
  const place = function (q, le, la) { const c = Math.cos(rad(q.pente)), s = Math.sin(rad(q.pente)); return [q.P[0] + le * c + la * s, q.P[1] + le * s - la * c]; };
  const M = function (q) { return place(q, 0, q.h); }, S = function (q) { return place(q, 0, -q.h); }, R = function (q) { return place(q, q.r, 0); };
  const donnes = function (q) { return [{ type: 'droite', a: place(q, -60, 0), b: place(q, 60, 0), nom: '(d)', lettre: q.d }, { type: 'point', p: M(q), nom: 'M' }]; };
  // Longueurs écrites avec M, M’, P et R, l'ordre des deux points étant libre.
  const longueur = function (t) { const l = (t || '').match(/^(M’|M|P|R)(M’|M|P|R)$/); return l && l[1] !== l[2] ? [l[1], l[2]].sort().join('') : ''; };
  const est = function (t, noms) { const l = longueur(t); return !!l && noms.some(function (n) { return longueur(n) === l; }); };
  const LETTRES = ['M', 'P', 'R', '’']; // M’ s'écrit avec deux touches
  const MOTS = { milieu: 'le milieu', centre: 'le centre', moitie: 'la moitié' };

  const figure = function (q, zone) { // questions 2 à 5
    const G = MEP.g3, svg = MEP.svg('svg', { viewBox: '30 10 660 400', role: 'img', 'aria-label': 'Points M et M’ symétriques par rapport à la droite (d)' }, zone), P = q.P, m = M(q), s = S(q), r = R(q);
    const trait = function (a, b, fin) { MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), 'class': fin ? 'trait fin' : 'trait', 'stroke-dasharray': fin ? '7 6' : 'none' }, svg); };
    // Codage : des traits au milieu d'un segment.
    const coder = function (a, b, n) { const d = G.distance(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], c = G.milieu(a, b); for (let i = 0; i < n; i++) { const e = (i - (n - 1) / 2) * 7, p = [c[0] + e * u[0], c[1] + e * u[1]]; MEP.svg('path', { 'class': 'trait', d: 'M' + (p[0] - 9 * u[1]) + ' ' + (p[1] + 9 * u[0]) + 'L' + (p[0] + 9 * u[1]) + ' ' + (p[1] - 9 * u[0]) }, svg); } };
    trait(place(q, -190, 0), place(q, 190, 0)); trait(m, s, true); coder(P, m, 1); coder(P, s, 1);
    const c = 14, e = q.r > 0 ? -c : c, k = [place(q, e, 0), place(q, e, c), place(q, 0, c)];
    MEP.svg('path', { 'class': 'trait', fill: 'none', d: 'M' + k.map(function (p) { return p.join(' '); }).join('L') }, svg);
    if (q.numero > 2) { trait(m, r); trait(s, r); if (q.numero > 3) { coder(m, r, 2); coder(s, r, 2); } }
    [['M', m, place(q, 0, q.h + (q.h > 0 ? 22 : -22))], ['M’', s, place(q, 0, -q.h - (q.h > 0 ? 22 : -22))], ['P', P, place(q, q.r > 0 ? -20 : 20, -20)]].concat(q.numero > 2 ? [['R', r, place(q, q.r + (q.r > 0 ? 24 : -24), 20)]] : []).forEach(function (t) { MEP.croix(t[1][0], t[1][1], svg); MEP.lettre(t[2][0], t[2][1], t[0], svg); });
    const n = place(q, q.r > 0 ? -170 : 170, 22); MEP.svg('text', { x: n[0], y: n[1], 'text-anchor': 'middle', dy: '.35em', 'font-size': 22, fill: '#1d2733' }, svg, '(d)');
  };

  const placer = {
    essais: 2,
    consigne: 'Place le point M’, symétrique du point M par rapport à la droite (d).',
    saisie: [],
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['trait', 'point'], noms: ['M’'], objets: donnes(q) });
      return { lire: plan.lire, corriger: function () { plan.animer(placer.etapes(q)); }, bloquer: plan.bloquer };
    },
    etapes: function (q) {
      const geo = MEP.geo, m = M(q), s = S(q), a = place(q, -70, 0), b = place(q, 70, 0);
      const arc = function (c) { return { type: 'arc', centre: c, rayon: geo.distance(c, m), depart: Math.atan2(s[1] - c[1], s[0] - c[0]) * 180 / Math.PI - 14, balayage: 28 }; };
      return [{ texte: 'On trace un arc de cercle qui a pour centre un point de (d) et qui passerait par M.', objets: [arc(a)] }, { texte: 'On recommence avec un autre point de (d).', objets: [arc(b)] }, { texte: 'M’ est l’autre point commun à ces deux cercles.', objets: [{ type: 'point', p: s, nom: 'M’' }] }];
    },
    verifier: function (q, r) {
      const geo = MEP.geo, p = r.objets && r.objets.filter(function (o) { return o.type === 'point' && o.nom === 'M’'; })[0];
      if (!p) return r.gestes ? 'absent' : 'vide';
      if (geo.distance(p.p, S(q)) <= 7) return 'juste';
      const cote = (p.p[0] - q.P[0]) * Math.sin(rad(q.pente)) - (p.p[1] - q.P[1]) * Math.cos(rad(q.pente));
      return cote * q.h >= 0 ? 'cote' : 'place';
    },
    remarques: { vide: 'Il faut placer le point M’ !', absent: 'Je ne vois pas le point M’ : place-le avec le crayon.' },
    messages: { cote: 'Faux ! M’ doit être de l’autre côté de la droite (d).', place: 'Faux ! M’ n’est pas à la bonne place.' },
    explication: 'La droite (d) est la médiatrice du segment [MM’].'
  };

  const ecrire = {
    essais: 2,
    consigne: function (q, champ) {
      const p = MEP.mesures41.p;
      if (q.numero === 2) return [p('On appelle P le point d’intersection des droites (MM’) et (d).'), p(['Le point P est ', champ('mot'), ' du segment [MM’].']), p(['On a alors : MM’ = ', champ('n'), ' × MP.'])];
      if (q.numero === 3) return [p('Soit R un autre point de la droite (d).'), p('Complète l’égalité de longueurs :'), p(['MR = ', champ('a')])];
      if (q.numero === 4) return [p('En utilisant l’inégalité triangulaire dans le triangle MRM’, on sait que :'), p(['MM’ < ', champ('a')])];
      return [p('Complète les inégalités.'), p('MM’ = 2 × MP et MR = M’R, donc l’inégalité MM’ < MR + RM’ peut s’écrire :'), p(['2 × MP < ', champ('n'), ' × MR,']), p(['donc ', champ('a'), ' < ', champ('b')])];
    },
    saisie: function (q) {
      const l = function (max, nom) { return { max: max, etiquette: nom }; };
      if (q.numero === 2) return { type: 'champs', touches: '1234567890'.split(''), champs: { mot: { choix: q.ordre.map(function (c) { return [c, MOTS[c]]; }) }, n: l(2, 'Nombre') } };
      if (q.numero === 5) return { type: 'champs', touches: '1234567890'.split('').concat(LETTRES), champs: { n: l(2, 'Nombre'), a: l(4, 'Première longueur'), b: l(4, 'Deuxième longueur') } };
      return { type: 'champs', touches: LETTRES.concat(q.numero === 4 ? '+' : []), champs: { a: l(q.numero === 4 ? 9 : 4, q.numero === 4 ? 'Somme de longueurs' : 'Longueur') } };
    },
    figure: figure,
    bons: function (q, r) {
      if (q.numero === 2) return { mot: r.mot === 'milieu', n: r.n === '2' };
      if (q.numero === 3) return { a: est(r.a, ['M’R']) };
      if (q.numero === 4) { const t = r.a.split('+'); return { a: t.length === 2 && (est(t[0], ['MR']) && est(t[1], ['M’R']) || est(t[1], ['MR']) && est(t[0], ['M’R'])) }; }
      return { n: r.n === '2', a: est(r.a, ['MP', 'M’P']), b: est(r.b, ['MR', 'M’R']) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(r), v = MEP.mesures41.vides(r, noms), b = ecrire.bons(q, r);
      if (v) return noms.length === 1 ? 'vide' : noms.length === 2 ? 'deux' : 'trois';
      if (q.numero === 4) {
        const t = r.a.split('+');
        if (!t.every(longueur)) return 'ecriture';
        if (t.length === 2 && t.every(function (x) { return est(x, ['MR', 'M’R']); }) && !b.a) return 'cotes';
      } else if (noms.some(function (n) { return n !== 'n' && n !== 'mot' && !longueur(r[n]); })) return 'ecriture';
      if (q.numero === 3 && est(r.a, ['MR'])) return 'meme';
      return Object.keys(b).every(function (n) { return b[n]; }) ? 'juste' : 'faux';
    },
    fautes: function (q, r) { const b = ecrire.bons(q, r); return Object.keys(b).filter(function (n) { return !b[n]; }); },
    solution: function (q) { return [{ mot: 'milieu', n: '2' }, { a: 'M’R' }, { a: 'MR+RM’' }, { n: '2', a: 'MP', b: 'MR' }][q.numero - 2]; },
    autresJustes: function (q) { return [[], [{ a: 'RM’' }], ['MR+M’R', 'RM+M’R', 'RM+RM’', 'M’R+MR', 'RM’+MR', 'M’R+RM', 'RM’+RM'].map(function (t) { return { a: t }; }), [{ n: '2', a: 'PM', b: 'RM' }, { n: '2', a: 'M’P', b: 'RM’' }]][q.numero - 2]; },
    exemples: function (q) {
      return [[[{ mot: 'centre', n: '2' }, 'faux'], [{ mot: 'milieu', n: '1' }, 'faux'], [{ mot: '', n: '2' }, 'deux']], [[{ a: 'MP' }, 'faux'], [{ a: 'MR' }, 'meme'], [{ a: 'M’' }, 'ecriture'], [{ a: '' }, 'vide']],
        [[{ a: 'MP+PM’' }, 'faux'], [{ a: 'MR' }, 'faux'], [{ a: 'MR+RM' }, 'cotes'], [{ a: 'MR+' }, 'ecriture']], [[{ n: '2', a: 'MR', b: 'MP' }, 'faux'], [{ n: '4', a: 'MP', b: 'MR' }, 'faux'], [{ n: '2', a: 'MP', b: '' }, 'trois']]][q.numero - 2];
    },
    explication: function (q) {
      return ['La droite (d) est la médiatrice de [MM’] : elle coupe [MM’] en son milieu P. Donc MM’ = 2 × MP.', 'R est sur la médiatrice de [MM’], donc R est à la même distance de M et de M’ : MR = M’R.', 'Dans un triangle, la longueur d’un côté est inférieure à la somme des longueurs des deux autres : MM’ < MR + RM’.',
        'MR + RM’ = 2 × MR. Donc MP < MR : P est le point de la droite (d) le plus proche de M. La distance minimale entre M et les points de (d) est MP : c’est la distance du point M à la droite (d).'][q.numero - 2];
    }
  };

  const exo = {
    id: '4G3s2ex2',
    titre: 'Justification',
    questions: 5,
    // Un seul temps par question : la première se fait avec les instruments, les autres au pavé.
    temps: function (q) { return [q.numero === 1 ? placer : ecrire]; },
    modules: ['instruments', 'nombres', 'champs', 'figures', 'formules', 'deroulement', 'exercices/communs/6G3figures'].concat(COMMUNS),
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', deux: 'Il faut saisir les deux réponses !', trois: 'Il faut saisir les trois réponses !', ecriture: 'Une longueur s’écrit avec deux points différents !', meme: 'C’est la même longueur : trouve une autre longueur égale !', cotes: 'C’est vrai, mais écris l’inégalité avec les trois côtés du triangle MRM’ !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) {
      for (;;) {
        const q = { P: [360 + alea.entier(-30, 30), 210 + alea.entier(-15, 15)], pente: alea.signe() * alea.entier(18, 62), h: alea.signe() * alea.entier(84, 135), r: alea.signe() * alea.entier(70, 125), d: [0, 26] };
        if ([M(q), S(q), R(q), place(q, 190, 0), place(q, -190, 0)].every(function (p) { return p[0] > 60 && p[0] < 660 && p[1] > 38 && p[1] < 382; })) return q;
      }
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, ordre: alea.melange(Object.keys(MOTS)) }, partie.serie); },
    aide: function (zone) {
      MEP.mesures41.li(zone, ['Symétrique d’un point au compas : soit N un point de l’axe. Par symétrie, le symétrique de A est à la même distance de N que A : il est sur le cercle de centre N qui passe par A. De même avec un autre point de l’axe : le symétrique est l’autre point commun aux deux cercles.',
        'L’axe de la symétrie est la médiatrice du segment qui joint un point et son symétrique : tout point de cet axe est à la même distance des deux points.', 'Inégalité triangulaire : dans un triangle, la longueur de chaque côté est inférieure à la somme des longueurs des deux autres côtés.', 'Deux longueurs égales peuvent se remplacer l’une par l’autre dans un calcul ou dans une inégalité.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo;
  else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
