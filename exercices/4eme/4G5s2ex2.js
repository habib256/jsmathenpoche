/*
 * 4G5s2ex2.js — « Compléter le patron (pyramide) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pyramides du programme d'origine, dans le cube ABCDEFGH ; I est le milieu de [EG]. L'arête du cube est représentée par 90 unités.
  const COIN = { A: [0, 0, 0], B: [90, 0, 0], C: [90, 90, 0], D: [0, 90, 0], E: [0, 0, 90], F: [90, 0, 90], G: [90, 90, 90], H: [0, 90, 90], I: [45, 45, 90] };
  const PYRAMIDES = [['ABCD', 'E'], ['ABCD', 'I'], ['BFHD', 'A'], ['ACFH', ''], ['ABDE', '']]; // sans sommet principal : tétraèdre, toute face peut servir de base
  const NOMS = ['M', 'N', 'P'], TOL = 6.25; // sur x et sur y ; l'original : 5 ou 3 selon la pyramide, pour une arête de 72
  const loin = function (a, b) { return Math.sqrt(a.reduce(function (s, x, i) { return s + (x - b[i]) * (x - b[i]); }, 0)); };
  const longueur = function (a, b) { return loin(COIN[a], COIN[b]); };
  const cote = function (p, q, x) { return (q[0] - p[0]) * (x[1] - p[1]) - (q[1] - p[1]) * (x[0] - p[0]); };
  // Point à la distance a de p et b de q ; signe : le côté de (pq) où il est.
  const poser = function (p, q, a, b, signe) {
    const d = loin(p, q), t = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - t * t)) * signe, u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d];
    return [p[0] + t * u[0] - h * u[1], p[1] + t * u[1] + h * u[0]];
  };
  const AIDES = { cote: ['Le côté du carré ABCD', 90], diagonale: ['La diagonale du carré ABCD', 90 * Math.SQRT2], IA: ['Le segment [IA]', Math.sqrt(12150)] };

  const exo = {
    id: '4G5s2ex2',
    titre: 'Compléter le patron (pyramide)',
    questions: 5,
    essais: 2,
    modules: ['solides', 'figure-dynamique'],
    remarques: { vide: 'Il faut déplacer le point !', tous: 'Il faut déplacer tous les points !' },
    messages: { faux: 'Faux ! Cherche la longueur de chaque côté de la face.', un: 'Au moins un point est bien placé, mais pas tous !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    tirer: function (numero, alea, partie) {
      const p = PYRAMIDES[partie.serie[numero - 1]], libres = numero < 3 ? 1 : numero < 5 ? 2 : 3;
      const tout = p[1] ? null : alea.melange(p[0].split('')), base = tout ? tout.slice(0, 3).join('') : p[0], n = base.length;
      const manque = alea.parmi(libres, [0, 1, 2, 3].slice(0, n)).sort();
      return { pyramide: partie.serie[numero - 1], base: base, s: tout ? tout[3] : p[1], manque: manque, eventail: libres < 3 && alea.entier(0, 1) === 1, debut: manque.map(function () { return alea.un([.4, .5, .6]); }) };
    },
    nom: function (q) { return q.s + q.base; },
    /* Le patron : base au milieu, une face sur chaque côté. En éventail, la première face manquante est accrochée à une face voisine déjà dessinée.
       Rend { pieces: [[noms, points]], trous: [{ noms: [p, q, x], p, q, x }] }. */
    patron: function (q) {
      const b = q.base.split(''), n = b.length, P = [[0, 0], [longueur(b[0], b[1]), 0]];
      if (n === 3) P.push(poser(P[0], P[1], longueur(b[0], b[2]), longueur(b[1], b[2]), 1));
      else { P.push([P[1][0], longueur(b[1], b[2])]); P.push([0, P[2][1]]); }
      const face = b.map(function (x, i) { const j = (i + 1) % n; return { noms: [x, b[j], q.s], p: P[i], q: P[j], x: poser(P[i], P[j], longueur(x, q.s), longueur(b[j], q.s), -1) }; });
      const pieces = [[b, P]], trous = [];
      face.forEach(function (f, i) { if (q.manque.indexOf(i) < 0) pieces.push([f.noms, [f.p, f.q, f.x]]); });
      let fait = !q.eventail;
      q.manque.forEach(function (i) {
        const f = face[i], avant = (i + n - 1) % n, apres = (i + 1) % n, v = q.manque.indexOf(apres) < 0 ? apres : q.manque.indexOf(avant) < 0 ? avant : -1;
        if (fait || v < 0) { trous.push(f); return; }
        fait = true;
        const w = face[v], commun = v === apres ? f.noms[1] : f.noms[0], autre = v === apres ? f.noms[0] : f.noms[1], c = v === apres ? w.p : w.q, o = v === apres ? w.q : w.p;
        trous.push({ noms: [commun, q.s, autre], p: c, q: w.x, x: poser(c, w.x, longueur(commun, autre), longueur(q.s, autre), cote(c, w.x, o) > 0 ? -1 : 1) });
      });
      const tous = [].concat.apply([], pieces.map(function (x) { return x[1]; })).concat(trous.map(function (t) { return t.x; })), xs = tous.map(function (t) { return t[0]; }), ys = tous.map(function (t) { return t[1]; });
      const dx = 460 - (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, dy = 210 - (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2, bouger = function (t) { return [t[0] + dx, t[1] + dy]; };
      return { pieces: pieces.map(function (x) { return [x[0], x[1].map(bouger)]; }), trous: trous.map(function (t) { return { noms: t.noms, p: bouger(t.p), q: bouger(t.q), x: bouger(t.x) }; }) };
    },
    // Place d'une lettre près de (x, y) : la direction la plus éloignée des traits.
    lettre: function (plat, x) {
      const traits = [];
      plat.pieces.forEach(function (p) { p[1].forEach(function (a, i) { traits.push([a, p[1][(i + 1) % p[1].length]]); }); });
      plat.trous.forEach(function (t) { traits.push([t.p, t.x], [t.q, t.x]); });
      let mieux = null, max = -1;
      for (let k = 0; k < 24; k++) {
        const m = [x[0] + 17 * Math.cos(k * Math.PI / 12), x[1] + 17 * Math.sin(k * Math.PI / 12)];
        const d = Math.min.apply(null, traits.map(function (t) { const l = [t[1][0] - t[0][0], t[1][1] - t[0][1]], r = Math.max(0, Math.min(1, ((m[0] - t[0][0]) * l[0] + (m[1] - t[0][1]) * l[1]) / (l[0] * l[0] + l[1] * l[1]))); return loin(m, [t[0][0] + r * l[0], t[0][1] + r * l[1]]); }));
        if (d > max + .01) { max = d; mieux = m; }
      }
      return mieux;
    },
    ecrire: function (g, x, texte) { MEP.svg('text', { 'class': 'lettre sol-nom', x: x[0], y: x[1], dy: '.35em', 'text-anchor': 'middle' }, g, texte); },
    aides: function (q) { return ['cote', 'diagonale'].concat(q.s === 'I' ? ['IA'] : []); },
    feuille: function (q) {
      const plat = exo.patron(q), objets = {}, montrer = {};
      plat.trous.forEach(function (t, i) {
        const a = 'p' + i, b = 'q' + i, d = q.debut[i], m = [t.p[0] + d * (t.q[0] - t.p[0]), t.p[1] + d * (t.q[1] - t.p[1])];
        objets[a] = ['point', t.p[0], t.p[1], { cache: true }]; objets[b] = ['point', t.q[0], t.q[1], { cache: true }];
        const v = [(t.p[0] + t.q[0]) / 2 - t.x[0], (t.p[1] + t.q[1]) / 2 - t.x[1]], l = 24 / loin(v, [0, 0]);
        objets[NOMS[i]] = ['point', m[0], m[1], { lettre: [v[0] * l, v[1] * l] }]; // du côté de la face : le nom du sommet se met en face à la correction
        objets['s' + i] = ['segment', a, NOMS[i], { style: 'epais' }]; objets['t' + i] = ['segment', b, NOMS[i], { style: 'epais' }];
        exo.aides(q).forEach(function (k) { [a, b].forEach(function (c) { objets[k + c] = ['cercle', c, AIDES[k][1], { si: k, style: 'fin' }]; }); });
      });
      exo.aides(q).forEach(function (k) { montrer[k] = 'Cercles : ' + { cote: 'côté', diagonale: 'diagonale', IA: 'IA' }[k]; });
      return {
        objets: objets, mobiles: NOMS.slice(0, plat.trous.length), montrer: montrer, titre: 'Patron à compléter',
        dessin: function (f, g) {
          const vus = {};
          plat.pieces.forEach(function (p) { MEP.svg('path', { 'class': 'trait', style: 'fill:#e4eff9', d: 'M' + p[1].map(function (x) { return x.join(' '); }).join('L') + 'Z' }, g); });
          plat.pieces.forEach(function (p) { p[1].forEach(function (x, i) { const c = x.map(Math.round).join(); if (vus[c]) return; vus[c] = true; exo.ecrire(g, exo.lettre(plat, x), p[0][i]); }); });
          exo.aides(q).forEach(function (k, i) {
            const y = 60 + 70 * i, l = AIDES[k][1];
            MEP.svg('text', { 'class': 'legende', x: 14, y: y - 18, 'text-anchor': 'start', style: 'text-anchor:start' }, g, AIDES[k][0]);
            MEP.svg('path', { 'class': 'trait', d: 'M14 ' + y + 'h' + l + 'M14 ' + (y - 6) + 'v12M' + (14 + l) + ' ' + (y - 6) + 'v12' }, g);
          });
        }
      };
    },
    saisie: function (q) { return Object.assign({ type: 'figure-dynamique' }, exo.feuille(q)); },
    verifier: function (q, r) {
      if (!r.figure) return 'vide';
      const f = exo.feuille(q), g = MEP.figureDe(f, r.figure), depart = MEP.figureDe(f, ''), trous = exo.patron(q).trous;
      if (trous.some(function (t, i) { return loin(g.point(NOMS[i]), depart.point(NOMS[i])) < 1; })) return trous.length > 1 ? 'tous' : 'vide';
      const bons = trous.filter(function (t, i) { const m = g.point(NOMS[i]); return Math.abs(m[0] - t.x[0]) <= TOL && Math.abs(m[1] - t.x[1]) <= TOL; }).length;
      return bons === trous.length ? 'juste' : bons ? 'un' : 'faux';
    },
    solution: function (q) { const but = {}; exo.patron(q).trous.forEach(function (t, i) { but[NOMS[i]] = t.x; }); return { figure: MEP.ecrireFigure(exo.feuille(q), but) }; },
    explication: function (q) {
      const nommer = function (a, b) { const l = longueur(a, b); return Math.abs(l - 90) < .01 ? 'le côté du carré ABCD' : a === 'I' || b === 'I' ? 'le segment [IA]' : 'la diagonale du carré ABCD'; };
      return exo.patron(q).trous.map(function (t, i) {
        const n = t.noms, a = nommer(n[0], n[2]), b = nommer(n[1], n[2]);
        return 'Le point ' + NOMS[i] + ' complète la face ' + n.join('') + ' : ' + (a === b ? '[' + n[0] + n[2] + '] et [' + n[1] + n[2] + '] ont la même longueur que ' + a : '[' + n[0] + n[2] + '] a la même longueur que ' + a + ' et [' + n[1] + n[2] + '] a la même longueur que ' + b) + '.';
      }).join(' ');
    },
    consigne: function (q) {
      const h = MEP.html, n = q.manque.length, cube = h('div', { style: 'max-width:280px;margin:0 auto' });
      if (typeof window !== 'undefined') MEP.creerSolideTournant(cube, { solide: ['cube', { cote: 3, noms: 'ABCDEFGH' }], vue: 'cavaliere', dessin: { points: q.s === 'I' ? { I: ['milieu', 'E', 'G'] } : {}, dedans: q.base + q.s } });
      return [h('p', {}, 'On considère la pyramide ' + exo.nom(q) + ' inscrite dans le cube ABCDEFGH, que tu peux faire tourner.' + (q.s === 'I' ? ' I est le milieu de [EG].' : '')), cube,
        h('p', {}, (n === 1 ? 'Déplace le point M' : 'Déplace les points ' + (n === 2 ? 'M et N' : 'M, N et P')) + ' afin de compléter un patron de cette pyramide.'), h('p', { 'class': 'mode' }, 'Tu peux utiliser les longueurs des segments fournis : les boutons « Cercles » les reportent à partir des extrémités des côtés à compléter.')];
    },
    figure: function (q, zone, champ) {
      zone.append(champ('figure'));
      return { corriger: function () {
        const plat = exo.patron(q), svg = zone.querySelector('svg');
        plat.trous.forEach(function (t) { exo.ecrire(svg, exo.lettre(plat, t.x), t.noms[2]); });
      } };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 460 230', 'class': 'schema', role: 'img', 'aria-label': 'Un pavé droit avec une pyramide inscrite' }, zone);
      MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 4, largeur: 3, hauteur: 2.5, noms: 'RSTUVWXY' }), { vue: 'cavaliere', dedans: 'RSTUV' });
      zone.append(h('ul', {}, ['Cherche quelle face de la pyramide manque : les noms des sommets du patron t’aident.', 'Regarde sur le cube si chaque côté de cette face est une arête du cube, une diagonale d’une face ou un autre segment.', 'Exemple : dans ce pavé droit, la pyramide de base RSTU et de sommet V a une face VRS, rectangle en R.', 'Le point cherché est à la bonne distance de chaque extrémité : il est à l’intersection de deux cercles.', 'Quand on plie, deux côtés qui se rejoignent ont la même longueur.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
