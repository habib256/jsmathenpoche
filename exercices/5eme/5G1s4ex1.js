/*
 * 5G1s4ex1.js — « Conservation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const O = [360, 210], N = [0, 1, 2, 3];
  const dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const image = function (p) { return [2 * O[0] - p[0], 2 * O[1] - p[1]]; };
  const loin = function (p, a, b) { const l = dist(a, b), t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l))); return dist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); };
  const angle = function (p, i) { const s = p[i], a = p[(i + 3) % 4], b = p[(i + 1) % 4], d = Math.abs(MEP.direction(s, a) - MEP.direction(s, b)) % 360; return d > 180 ? 360 - d : d; };
  const milieu = function (p) { return [0, 1].map(function (k) { return p.reduce(function (s, x) { return s + x[k] / 4; }, 0); }); };
  const etiquette = function (p, i) { const m = milieu(p), d = dist(p[i], m); return [0, 1].map(function (k) { return p[i][k] + 23 * (p[i][k] - m[k]) / d; }); };
  const cotes = function (p) { return N.map(function (i) { return [p[i], p[(i + 1) % 4]]; }); };
  const differents = function (l, mini) { return l.every(function (v, i) { return l.every(function (w, k) { return k <= i || Math.abs(v - w) >= mini; }); }); };
  const convexe = function (p) { // tous les virages du même côté
    const s = N.map(function (i) { const a = p[i], b = p[(i + 1) % 4], c = p[(i + 2) % 4]; return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); });
    return s.every(function (v) { return v > 0; }) || s.every(function (v) { return v < 0; });
  };
  const lisible = function (p) {
    const im = p.map(image), traits = cotes(p).concat(cotes(im)), noms = N.map(function (i) { return etiquette(p, i); }), tous = noms.concat(noms.map(image), [[O[0] + 16, O[1] - 18]]);
    return p.every(function (a) { return im.every(function (b) { return dist(a, b) >= 42; }) && dist(a, O) >= 42; }) && traits.every(function (t) { return loin(O, t[0], t[1]) >= 16 && tous.every(function (n) { return loin(n, t[0], t[1]) >= 16; }); }) &&
      tous.every(function (a, i) { return a[0] > 14 && a[0] < 706 && a[1] > 14 && a[1] < 406 && tous.every(function (b, k) { return k <= i || dist(a, b) >= 27; }); });
  };
  const exo = {
    id: '5G1s4ex1',
    titre: 'Conservation',
    essais: 2,
    modules: ['figures', 'zones'],
    remarques: { vide: function (q) { return q.angles ? 'Il faut toucher un angle !' : 'Il faut toucher un côté !'; } },
    messages: { faux: 'Faux !' },
    // Q1-5 : un côté ; Q6-10 : un angle. Q1 et Q6 : figure à gauche du centre ; Q2 et Q7 : à droite ; ensuite n'importe où, les deux figures peuvent se croiser.
    tirer: function (numero, alea) {
      const rang = (numero - 1) % 5, x = rang === 0 ? [45, 335] : rang === 1 ? [385, 675] : [45, 675];
      let p;
      do {
        p = N.map(function () { return [alea.entier(x[0], x[1]), alea.entier(45, 375)]; });
        const m = milieu(p);
        p.sort(function (a, b) { return Math.atan2(a[1] - m[1], a[0] - m[0]) - Math.atan2(b[1] - m[1], b[0] - m[0]); });
      } while (!convexe(p) || cotes(p).some(function (c) { return dist(c[0], c[1]) < 95; }) || N.some(function (i) { return angle(p, i) < 40 || angle(p, i) > 145; }) ||
        !differents(cotes(p).map(function (c) { return dist(c[0], c[1]); }), 14) || !differents(N.map(function (i) { return angle(p, i); }), 8) || !lisible(p));
      return { points: p, noms: alea.lettres(9), angles: numero > 5, bonne: alea.entier(0, 3) };
    },
    nom: function (q, i, im) { const n = q.noms.slice(im ? 4 : 0, im ? 8 : 4); return q.angles ? n[(i + 3) % 4] + n[i] + n[(i + 1) % 4] : '[' + n[i] + n[(i + 1) % 4] + ']'; },
    consigne: function (q) {
      return ['La figure en traits pleins et la figure en pointillés sont symétriques par rapport au point ' + q.noms[8] + '.', MEP.html('p', {}, q.angles ? 'Touche l’angle de la figure en traits pleins dont tu es sûr qu’il a la même mesure que l’angle rouge, marqué d’un double arc.' : 'Touche le côté de la figure en traits pleins dont tu es sûr qu’il a la même longueur que le côté rouge, marqué de deux petits traits.')];
    },
    saisie: function (q) {
      const p = q.points, im = p.map(image);
      return { type: 'zones', nombre: 1,
        zones: N.map(function (i) { return q.angles ? { id: 'a' + i, forme: ['angle', p[(i + 3) % 4], p[i], p[(i + 1) % 4]], etiquette: 'angle ' + exo.nom(q, i), rayon: 44 } : { id: 'c' + i, forme: ['segment', p[i], p[(i + 1) % 4]], etiquette: 'côté ' + exo.nom(q, i) }; }),
        fond: function (svg) {
          const k = q.bonne, a = im[k], b = im[(k + 1) % 4], ligne = function (l, o) { MEP.svg('path', Object.assign({ d: 'M' + l.map(function (x) { return x.join(' '); }).join('L') + (l.length > 2 ? 'Z' : ''), fill: 'none' }, o), svg); };
          if (q.angles) {
            const d = MEP.direction(a, im[(k + 3) % 4]), e = ((MEP.direction(a, b) - d + 540) % 360 + 360) % 360 - 180;
            [44, 34].forEach(function (r, i) { const u = MEP.polaire(a[0], a[1], r, d), v = MEP.polaire(a[0], a[1], r, d + e); MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + u.join(' ') + 'A' + r + ' ' + r + ' 0 0 ' + (e > 0 ? 1 : 0) + ' ' + v.join(' ') + 'Z', fill: '#c62828', 'fill-opacity': i ? 0 : 0.4, stroke: '#a81414', 'stroke-width': 2.5 }, svg); });
          }
          ligne(im, { stroke: '#0b4f9e', 'stroke-width': 2.5, 'stroke-dasharray': '10 6' });
          if (q.angles) ligne(p, { stroke: '#1c2733', 'stroke-width': 2.5 });
          else {
            ligne([a, b], { stroke: '#c62828', 'stroke-width': 6 });
            const u = [(b[0] - a[0]) / dist(a, b), (b[1] - a[1]) / dist(a, b)], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            [-4, 4].forEach(function (t) { const c = [m[0] + t * u[0], m[1] + t * u[1]]; ligne([[c[0] - 12 * u[1] - 4 * u[0], c[1] + 12 * u[0] - 4 * u[1]], [c[0] + 12 * u[1] + 4 * u[0], c[1] - 12 * u[0] + 4 * u[1]]], { stroke: '#a81414', 'stroke-width': 3 }); });
          }
        },
        dessus: function (g) {
          MEP.svg('circle', { cx: O[0], cy: O[1], r: 6, fill: '#1d6b32', stroke: '#fff', 'stroke-width': 2 }, g);
          MEP.lettre(O[0] + 16, O[1] - 18, q.noms[8], g);
          N.forEach(function (i) { const n = etiquette(p, i), m = image(n); MEP.lettre(n[0], n[1], q.noms[i], g); MEP.lettre(m[0], m[1], q.noms[i + 4], g); });
        } };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    solution: function (q) { return { zones: (q.angles ? 'a' : 'c') + q.bonne }; },
    verifier: function (q, r) { return MEP.comparerZones(r, exo.solution(q).zones); },
    explication: function (q) {
      const a = exo.nom(q, q.bonne), b = exo.nom(q, q.bonne, true);
      return q.angles ? ['Les angles ', MEP.chapeau(a), ' et ', MEP.chapeau(b), ' sont symétriques par rapport au point ' + q.noms[8] + ' : ils ont la même mesure.'] : 'Les segments ' + a + ' et ' + b + ' sont symétriques par rapport au point ' + q.noms[8] + ' : ils ont la même longueur.';
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 460 210', 'class': 'schema', role: 'img', 'aria-label': 'Un triangle RST et son symétrique UVW par rapport au point M' }, zone), M = [230, 105], t = [[50, 60], [165, 35], [140, 120]], t2 = t.map(function (p) { return [460 - p[0], 210 - p[1]]; });
      const trait = function (l, o) { MEP.svg('path', Object.assign({ d: 'M' + l.map(function (p) { return p.join(' '); }).join('L'), fill: 'none', stroke: '#1c2733', 'stroke-width': 2.5 }, o), svg); };
      N.slice(0, 3).forEach(function (i) { trait([t[i], t2[i]], { stroke: '#a81414', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }); });
      trait(t.concat([t[0]])); trait(t2.concat([t2[0]]), { stroke: '#0b4f9e', 'stroke-dasharray': '10 6' });
      MEP.svg('circle', { cx: M[0], cy: M[1], r: 6, fill: '#1d6b32' }, svg);
      [['R', 32, 60], ['S', 172, 20], ['T', 128, 138], ['U', 428, 150], ['V', 288, 192], ['W', 332, 74], ['M', 230, 82]].forEach(function (n) { MEP.lettre(n[1], n[2], n[0], svg); });
      zone.append(MEP.html('ul', {}, ['La symétrie centrale conserve les longueurs et les mesures d’angles.', 'Cherche d’abord le symétrique de chaque sommet : le centre est au milieu. Ici, R et U sont symétriques par rapport à M, S et V aussi, T et W aussi.', 'Donc [RS] et [UV] ont la même longueur, et les angles de sommets T et W ont la même mesure.'].map(function (x) { return MEP.html('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
