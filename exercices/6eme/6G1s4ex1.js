/*
 * 6G1s4ex1.js — « Vocabulaire du cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Trois cercles sécants, d'après les mesures du fichier d'origine : centre et rayon.
  const E = 1.35, CERCLES = [[[-161.6, -9], 94.5], [[-43.5, -31], 61.5], [[109.1, 7.7], 113.2]].map(function (c) { return { c: [c[0][0] * E + 370, c[0][1] * E + 165], r: c[1] * E }; });
  const croisement = function (a, b, signe) { // point commun à deux cercles
    const d = Math.hypot(b.c[0] - a.c[0], b.c[1] - a.c[1]), u = [(b.c[0] - a.c[0]) / d, (b.c[1] - a.c[1]) / d], x = (d * d + a.r * a.r - b.r * b.r) / (2 * d), h = signe * Math.sqrt(a.r * a.r - x * x);
    return [a.c[0] + x * u[0] - h * u[1], a.c[1] + x * u[1] + h * u[0]];
  };
  const oppose = function (p, k) { return [2 * k.c[0] - p[0], 2 * k.c[1] - p[1]]; };
  const surCercle = function (k, degres) { const a = degres * Math.PI / 180; return [k.c[0] + k.r * Math.cos(a), k.c[1] + k.r * Math.sin(a)]; };
  const C1 = CERCLES[0], C2 = CERCLES[1], C3 = CERCLES[2], P = { O1: C1.c, O2: C2.c, O3: C3.c };
  P.R = croisement(C1, C2, -1); P.S = croisement(C1, C2, 1); P.K = croisement(C2, C3, -1); P.Q = croisement(C2, C3, 1);
  P.P = surCercle(C1, 211); P.I = surCercle(C1, -90); P.M = oppose(P.I, C1); P.B = oppose(P.K, C2);
  P.T = surCercle(C3, -116); P.V = oppose(P.T, C3); P.U = surCercle(C3, -37);

  // [nature, bouts, cercles qui conviennent] ; O1 à O3 : les centres
  const SIMPLES = [['centre', ['O1'], '1'], ['centre', ['O2'], '2'], ['centre', ['O3'], '3'], ['rayon', ['O1', 'P'], '1'], ['rayon', ['O2', 'Q'], '2'], ['rayon', ['O3', 'U'], '3'],
    ['diametre', ['I', 'M'], '1'], ['diametre', ['B', 'K'], '2'], ['diametre', ['T', 'V'], '3'], ['corde', ['P', 'M'], '1'], ['corde', ['R', 'K'], '2'], ['corde', ['Q', 'V'], '3'], ['corde', ['T', 'U'], '3']];
  const DIFFICILES = ['1I', '1M', '1S', '1R', '2R', '2S', '2K', '3T', '3V', '3Q', '3K'].map(function (r) { return ['rayon', ['O' + r[0], r[1]], r[0]]; })
    .concat(['PI1', 'IR1', 'RM1', 'SM1', 'PS1', 'RQ2', 'SQ2', 'SK2', 'KT3', 'UV3', 'QT3', 'QU3', 'KU3', 'KV3', 'RS12', 'KQ23'].map(function (c) { return ['corde', [c[0], c[1]], c.slice(2)]; }));
  const TEXTES = { centre: 'le centre', rayon: 'un rayon', diametre: 'un diamètre', corde: 'une corde', centreX: 'un centre', rayonX: 'le rayon', diametreX: 'le diamètre', cordeX: 'la corde' };

  const exo = {
    id: '6G1s4ex1',
    titre: 'Vocabulaire du cercle',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Il faut faire les deux choix !', incomplet: 'Il faut faire les deux choix !' },
    messages: { une: 'Faux, une erreur !', faux: 'Faux !', article: 'Attention au petit mot « un » ou « le » : un cercle a un seul centre, mais une infinité de rayons, de diamètres et de cordes.' },
    preparer: function (alea) { return alea.parmi(6, SIMPLES).concat(alea.parmi(4, DIFFICILES)); },
    tirer: function (numero, alea, partie) {
      const e = partie.serie[numero - 1], autres = Object.keys(TEXTES).filter(function (k) { return k !== e[0] && k !== e[0] + 'X' && !(e[0] === 'diametre' && k === 'corde'); }); // un diamètre est aussi une corde
      const choix = alea.parmi(3, autres);
      choix.splice.apply(choix, [alea.entier(0, 3), 0].concat(alea.melange([e[0], e[0] + 'X']))); // la bonne réponse et sa voisine
      return { nature: e[0], bouts: numero > 4 && numero % 2 ? e[1].slice().reverse() : e[1], cercles: e[2], choix: choix };
    },
    verifier: function (q, r) {
      if (!r || !r.nature && !r.cercle) return 'vide';
      if (!r.nature || !r.cercle) return 'incomplet';
      const nature = r.nature === q.nature, cercle = q.cercles.indexOf(r.cercle) >= 0;
      return nature && cercle ? 'juste' : cercle && r.nature === q.nature + 'X' ? 'article' : nature || cercle ? 'une' : 'faux';
    },
    fautes: function (q, r) { return [r.nature !== q.nature ? 'nature' : '', q.cercles.indexOf(r.cercle) < 0 ? 'cercle' : ''].filter(Boolean); },
    solution: function (q) { return { nature: q.nature, cercle: q.cercles[0] }; },
    autresJustes: function (q) { return q.cercles.split('').map(function (c) { return { nature: q.nature, cercle: c }; }); },
    exemples: function (q) {
      const c = q.cercles[0], f = '123'.split('').filter(function (x) { return q.cercles.indexOf(x) < 0; })[0], n = q.choix.filter(function (x) { return x.indexOf(q.nature) < 0; })[0];
      return [[{ nature: n, cercle: f }, 'faux'], [{ nature: n, cercle: c }, 'une'], [{ nature: q.nature, cercle: f }, 'une'], [{ nature: q.nature + 'X', cercle: c }, 'article'], [{ nature: q.nature, cercle: '' }, 'incomplet']];
    },
    explication: function (q) {
      const n = q.bouts.length > 1 ? '[' + q.bouts.join('') + ']' : q.bouts[0], c = 'du cercle ' + q.cercles.split('').map(function (x) { return '(C' + x + ')'; }).join(' et du cercle ');
      return MEP.g1.riche({ centre: n + ' est à égale distance de tous les points du cercle : c’est le centre ' + c + '.', rayon: n + ' joint le centre à un point du cercle : c’est un rayon ' + c + '.',
        diametre: n + ' joint deux points du cercle et passe par le centre : c’est un diamètre ' + c + '.', corde: n + ' joint deux points du cercle : c’est une corde ' + c + '.' }[q.nature]);
    },
    consigne: function (q, champ) {
      return MEP.g1.riche(q.bouts.length > 1 ? 'Le segment [' + q.bouts.join('') + '] est ' : 'Le point ' + q.bouts[0] + ' est ').concat(champ('nature'), ' du cercle ', champ('cercle'));
    },
    saisie: { type: 'champs', champs: function (q) {
      return { nature: { etiquette: 'Nature', choix: q.choix.map(function (k) { return [k, TEXTES[k]]; }) }, cercle: { etiquette: 'Numéro du cercle', invite: 'n°…', choix: [['1', '(C1)'], ['2', '(C2)'], ['3', '(C3)']] } };
    } },
    figure: function (q, zone) {
      const g1 = MEP.g1, L = 740, H = 340, svg = g1.feuille(zone, L, H, 'Trois cercles (C1), (C2) et (C3) qui se coupent, avec leurs centres et des points nommés');
      const obstacles = CERCLES.map(function (k) { return { c: k.c, r: k.r }; }), sous = MEP.svg('g', {}, svg);
      if (q.bouts.length > 1) { const a = P[q.bouts[0]], b = P[q.bouts[1]]; MEP.trait(a, b, svg); obstacles.push({ a: a, b: b }); }
      CERCLES.forEach(function (k, i) { g1.cercle(svg, k.c, k.r, { style: 'stroke:' + g1.TEINTES[i] }); });
      Object.keys(P).forEach(function (n) {
        const p = P[n], l = g1.placer(g1.autour(p, n[0] === 'O' ? 22 : 18), obstacles, [0, 0, L, H], 17);
        obstacles.push({ p: l });
        if (n[0] === 'O') MEP.croix(p[0], p[1], svg); else MEP.svg('circle', { cx: p[0], cy: p[1], r: 3.2, fill: '#1c2733' }, svg);
        g1.ecrire(svg, l[0], l[1], n, { style: 'font-size:20px' });
      });
      CERCLES.forEach(function (k, i) { // le nom du cercle, à l'extérieur
        const l = g1.placer([[-150, 24], [150, 24], [60, 24], [-60, 24], [45, 24], [30, 24], [135, 24], [90, 24], [110, 24], [70, 24]].map(function (a) { return surCercle({ c: k.c, r: k.r + a[1] }, a[0]); }), obstacles, [0, 0, L, H], 24);
        obstacles.push({ p: l });
        g1.ecrire(svg, l[0], l[1], '(C' + (i + 1) + ')', { style: 'font-size:20px;fill:' + g1.TEINTES[i] });
      });
      return { corriger: function () {
        q.cercles.split('').forEach(function (c) { const k = CERCLES[c - 1]; g1.cercle(sous, k.c, k.r, { style: 'stroke:#7cc08f;stroke-width:7' }); });
        if (q.bouts.length > 1) g1.surligner(sous, P[q.bouts[0]], P[q.bouts[1]], '#7cc08f'); else g1.entourer(svg, P[q.bouts[0]]);
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 170, 'Cercle de centre E ; F, G, H et J sont sur le cercle, [FG] passe par E', 'schema'), k = { c: [230, 85], r: 68 };
      const F = surCercle(k, 180), G = surCercle(k, 0), H = surCercle(k, -60), J = surCercle(k, 70);
      g1.cercle(svg, k.c, k.r);
      MEP.trait(F, G, svg); MEP.trait(k.c, H, svg); MEP.trait(G, J, svg);
      MEP.lettre(222, 102, 'E', svg); MEP.lettre(F[0] - 16, 85, 'F', svg); MEP.lettre(G[0] + 16, 85, 'G', svg); MEP.lettre(H[0] + 16, H[1] - 4, 'H', svg); MEP.lettre(J[0] + 14, J[1] + 6, 'J', svg);
      zone.append(h('ul', {}, ['Le centre E est un point : il est à égale distance de tous les points du cercle. Il n’y en a qu’un : c’est « le » centre.', 'Un rayon joint le centre à un point du cercle : [EH], mais aussi [EF] et [EG].',
        'Une corde joint deux points du cercle : [GJ].', 'Un diamètre est une corde qui passe par le centre : [FG].'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Un cercle a une infinité de rayons, de cordes et de diamètres : on dit « un » rayon, « une » corde, « un » diamètre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
