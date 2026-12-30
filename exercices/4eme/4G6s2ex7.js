/*
 * 4G6s2ex7.js — « Nommer et reconnaître »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Points numérotés ; une lettre minuscule : point sans nom. centres : [triangle, point, sorte].
  const FIGURES = [
    { milieux: ['8 est le milieu de [13], 9 celui de [12] et X celui de [23].'], centres: [['123', '4', 'circonscrit'], ['123', '5', 'orthocentre'], ['123', '6', 'gravite'], ['123', '7', 'inscrit']],
      points: function (F) {
        const P = { 1: [153, 105], 3: [31, 203], 2: [381, 300] }, a = P[1], b = P[2], c = P[3], bis = function (s, u, v) { return F.sur(u, v, F.dist(s, u) / (F.dist(s, u) + F.dist(s, v))); };
        P[8] = F.milieu(a, c); P[9] = F.milieu(a, b); P.X = F.milieu(b, c); P[4] = F.centre('circonscrit', a, b, c); P[5] = F.centre('orthocentre', a, b, c); P[6] = F.centre('gravite', a, b, c); P[7] = F.centre('inscrit', a, b, c);
        P.m = bis(a, b, c); P.n = bis(c, a, b); P.u = F.pied(a, b, c); P.v = F.pied(b, a, c);
        return P;
      },
      trait: { polygones: ['123'], segments: ['84', 'X4', '39', '1X', '1m', '3n', '5u', '52'], tirets: ['1v'], droits: ['184', '3X4', '1u3', '1v2'], angles: { '31m': { traits: 2, rayon: 24 }, 'm12': { traits: 2, rayon: 30 }, '13n': { traits: 1, rayon: 30 }, 'n32': { traits: 1, rayon: 36 } } } },
    { milieux: ['8 est le milieu de [12], 9 celui de [23] et Z celui de [3X].'], centres: [['123', '4', 'circonscrit'], ['123', '5', 'orthocentre'], ['123', '6', 'gravite'], ['123', '7', 'inscrit'], ['23X', '5', 'circonscrit'], ['23X', 'Y', 'gravite']],
      points: function (F) { // triangle isocèle d'angles 36°, 72° et 72°
        const h = 100 * Math.tan(72 * Math.PI / 180), P = { 1: [0, -h], 2: [100, 0], 3: [-100, 0], 9: [0, 0] }, a = P[1], b = P[2], c = P[3];
        P[8] = F.milieu(a, b); P.X = F.sur(a, c, F.dist(a, b) / (F.dist(a, b) + F.dist(b, c))); P.Z = F.milieu(c, P.X);
        P[4] = F.centre('circonscrit', a, b, c); P[5] = F.centre('orthocentre', a, b, c); P[6] = F.centre('gravite', a, b, c); P[7] = F.centre('inscrit', a, b, c); P.Y = F.centre('gravite', b, c, P.X);
        return P;
      },
      trait: { polygones: ['123'], segments: ['19', '8X', '38', '2X', '2Z', 'X9'], droits: ['294', '28X', '2ZX'], angles: { '32X': { traits: 1, rayon: 44 }, 'X21': { traits: 1, rayon: 52 } } } },
    { milieux: ['7 est le milieu de [12], 8 celui de [23] et 9 celui de [38].'], centres: [['123', '4', 'circonscrit'], ['123', '5', 'orthocentre'], ['123', '6', 'gravite']],
      points: function (F) { // triangle isocèle en 3
        const P = { 3: [0, 0], 2: [260, 0], 1: [65, -Math.sqrt(260 * 260 - 65 * 65)] }, a = P[1], b = P[2], c = P[3];
        P[7] = F.milieu(a, b); P[8] = [130, 0]; P[9] = [65, 0]; P[4] = F.centre('circonscrit', a, b, c); P[5] = F.centre('orthocentre', a, b, c); P[6] = F.centre('gravite', a, b, c); P.x = F.croise(P[8], P[4], a, b);
        return P;
      },
      trait: { polygones: ['123'], segments: ['19', '18', '37', '8x'], droits: ['193', 'x82', '371'] } },
    { milieux: ['6 est le milieu de [15] et 2 celui de [13].'], centres: [['135', '7', 'circonscrit'], ['135', '1', 'orthocentre'], ['135', '9', 'gravite'], ['145', '7', 'orthocentre'], ['145', '8', 'gravite']],
      points: function (F) {
        const a = 85, b = 127, P = { 1: [0, 0], 3: [2 * a, 0], 5: [0, 2 * b], 4: [b * b / a, b], 6: [0, b], 2: [a, 0], 7: [a, b], 8: [b * b / (3 * a), b], 9: [2 * a / 3, 2 * b / 3] };
        P.m = F.milieu(P[4], P[5]); P.n = F.croise(P[1], P[4], P[3], P[5]);
        return P;
      },
      trait: { polygones: ['135', '145'], segments: ['64', '36', '52', '1m'], marques: { '4m': 2, 'm5': 2 }, droits: ['315', '164', '1n3'] } },
    { milieux: ['6 est le milieu de [48], X celui de [18] et 2 celui de [38].'], centres: [['148', '7', 'orthocentre'], ['148', '9', 'gravite'], ['348', '1', 'circonscrit'], ['348', '5', 'gravite']],
      points: function (F) {
        const t = 52 * Math.PI / 180, P = { 6: [0, 0], 8: [-100, 0], 4: [100, 0], 2: [100 * Math.cos(t), -100 * Math.sin(t)] };
        P[1] = F.croise(P[4], P[2], [0, 0], [0, 1]); P[3] = F.sur(P[8], P[2], 2); P[7] = F.croise(P[8], P[2], [0, 0], [0, 1]); P.X = F.milieu(P[1], P[8]);
        P[9] = F.centre('gravite', P[1], P[8], P[4]); P[5] = F.centre('gravite', P[3], P[8], P[4]);
        return P;
      },
      trait: { polygones: ['148', '348'], segments: ['16', '36', '4X'], droits: ['164', '824'] } }
  ];
  const nommer = function (t, noms) { return t.replace(/[1-9XYZ]/g, function (c) { return noms[c] || c; }); };
  const traduire = function (o, noms) { const r = {}; Object.keys(o || {}).forEach(function (k) { r[nommer(k, noms)] = o[k]; }); return r; };
  const trier = function (t) { return t.split('').sort().join(''); };
  // Vrai si le point p est le centre demandé du triangle t (par le calcul : d'autres triangles que celui prévu peuvent convenir).
  const convient = function (q, t, p, sorte) {
    const F = MEP.fig4G6, l = t.split(''), P = q.f.points;
    if (l.length !== 3 || !l.every(function (n) { return q.noms.indexOf(n) >= 0; }) || trier(t).match(/(.)\1/)) return false;
    const a = P[l[0]], b = P[l[1]], c = P[l[2]];
    if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-6 * F.dist(a, b) * F.dist(a, c)) return false; // points alignés
    return F.dist(F.centre(sorte, a, b, c), P[p]) < 1e-6 * F.dist(a, b);
  };
  const triangles = function (q) { // tous les triangles qui conviennent
    const l = [], n = q.noms;
    n.forEach(function (a, i) { n.slice(i + 1).forEach(function (b, j) { n.slice(i + j + 2).forEach(function (c) { if (convient(q, a + b + c, q.p, q.sorte)) l.push(a + b + c); }); }); });
    return l;
  };
  const exo = {
    id: '4G6s2ex7',
    titre: 'Nommer et reconnaître',
    questions: 5,
    essais: 2,
    modules: ['choix', 'champs', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: function (q) { return q && q.genre !== 1 ? 'Il faut saisir une réponse !' : 'Il faut choisir une réponse !'; }, point: 'Un point se note avec une seule lettre.', triangle: 'Un triangle se nomme avec ses trois sommets.' },
    preparer: function (alea) { return [[1, 2, 3, 1, 2], [2, 3, 1, 2, 1], [3, 1, 2, 1, 2]][alea.entier(0, 2)]; },
    tirer: function (numero, alea, partie) {
      const F = MEP.fig4G6, d = FIGURES[numero - 1], brut = F.tourner(d.points(F), alea.entier(-10, 10), alea.entier(0, 1) === 1), cles = Object.keys(brut).filter(function (k) { return /[1-9XYZ]/.test(k); });
      const lettres = MEP.g3.lettres(alea, cles.length, 4), noms = {};
      cles.forEach(function (k, i) { noms[k] = lettres[i]; });
      const c = alea.un(d.centres), t = nommer(c[0], noms), liste = function (l) { return (l || []).map(function (x) { return nommer(x, noms); }); };
      return {
        genre: partie.serie[numero - 1], t: t, nom: alea.melange(t.split('')).join(''), p: noms[c[1]], sorte: c[2], noms: lettres, ordre: alea.melange(Object.keys(F.CENTRES)),
        f: { points: traduire(brut, noms), polygones: liste(d.trait.polygones), segments: liste(d.trait.segments), tirets: liste(d.trait.tirets), droits: liste(d.trait.droits), marques: traduire(d.trait.marques, noms), angles: traduire(d.trait.angles, noms), legende: liste(d.milieux) }
      };
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.genre === 1) return r === q.sorte ? 'juste' : 'faux';
      const s = r.toUpperCase().replace(/\s/g, '');
      if (q.genre === 2) return !/^[A-Z]$/.test(s) ? 'point' : s === q.p ? 'juste' : 'faux';
      return !/^[A-Z]{3}$/.test(s) || /(.)\1/.test(trier(s)) ? 'triangle' : convient(q, s, q.p, q.sorte) ? 'juste' : 'faux';
    },
    solution: function (q) { return q.genre === 1 ? q.sorte : q.genre === 2 ? q.p : q.t; },
    exemples: function (q) {
      if (q.genre === 1) return Object.keys(MEP.fig4G6.CENTRES).filter(function (s) { return s !== q.sorte; }).map(function (s) { return [s, 'faux']; });
      const autre = q.noms.filter(function (n) { return n !== q.p; });
      if (q.genre === 2) return [[autre[0], 'faux'], [q.nom, 'point']];
      for (let i = 0; i < autre.length - 2; i++) { const t = autre[i] + autre[i + 1] + autre[i + 2]; if (!convient(q, t, q.p, q.sorte)) return [[t, 'faux'], [q.t.slice(0, 2), 'triangle']]; }
      return [];
    },
    autresJustes: function (q) { return q.genre !== 3 ? [] : [q.t.split('').reverse().join(''), q.t[1] + q.t[2] + q.t[0]].concat(triangles(q).filter(function (t) { return t !== q.t; })); },
    explication: function (q) { const c = MEP.fig4G6.CENTRES[q.sorte]; return 'Dans le triangle ' + q.t + ', ' + q.p + ' est le point de concours des ' + c[1] + ' : c’est ' + c[0] + '.'; },
    consigne: function (q) {
      const c = MEP.fig4G6.CENTRES[q.sorte][0];
      return q.genre === 1 ? 'Dans le triangle ' + q.nom + ', le point ' + q.p + ' est :' : q.genre === 2 ? 'Dans le triangle ' + q.nom + ', le point {reponse} est ' + c + '.' : 'Dans le triangle {reponse}, le point ' + q.p + ' est ' + c + '.';
    },
    saisie: function (q) { return q.genre === 1 ? { type: 'choix', choix: q.ordre.map(function (s) { return [s, MEP.fig4G6.CENTRES[s][0]]; }) } : { type: 'champs', touches: q.noms.slice().sort(), max: 3, majuscules: true }; },
    figure: function (q, zone) { MEP.fig4G6.figure(zone, Object.assign({ ronds: true, L: 640, H: 500, marge: 40, titre: 'Triangles, droites remarquables codées et points nommés' }, q.f)); },
    aide: function (zone) {
      zone.append(MEP.fig4G6.p('Repère le triangle, puis les droites qui passent par le point. Lis les codages et le texte sous la figure : angle droit, milieu, angles de même mesure.'));
      MEP.fig4G6.aideCentres(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
