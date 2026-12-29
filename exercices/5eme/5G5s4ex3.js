/*
 * 5G5s4ex3.js — « Dominos sur les angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // mesure de l'angle « ? » -> dessin dans un carré de 52 sur 52, centré en (0, 0), aux vraies mesures.
  // rayons : [x, y, direction, longueur] ; arcs : [x, y, de, à, rayon, 1 pour l'angle cherché] ; egaux : côtés de même longueur.
  const PARALLELES = 'M-24 -7H24M-24 11H24';
  const DESSINS = {
    120: { trace: PARALLELES, rayons: [[8, -7, -60, 18], [8, -7, 120, 36]], arcs: [[8, -7, 180, 300, 6, 1], [-2.39, 11, 0, -60, 7]], textes: [[1, -18, '?'], [14, 3, '60°']] },
    80: { trace: PARALLELES, rayons: [[2, -7, -80, 17], [2, -7, 100, 32]], arcs: [[2, -7, 0, -80, 7, 1], [-1.17, 11, 180, 280, 6]], textes: [[13, -16, '?'], [-13.5, 3, '100°', 11]] },
    40: { trace: PARALLELES, rayons: [[11, -7, -40, 19], [11, -7, 140, 48]], arcs: [[11, -7, 180, 140, 11, 1], [-10.45, 11, 0, -40, 11]], textes: [[-9, -1, '?'], [12, 5, '40°']] },
    10: { rayons: [[-20, 17, 0, 37], [-20, 17, -90, 38], [-20, 17, -10, 37]], droit: 'M-20 11H-14V17', arcs: [[-20, 17, 0, -10, 26, 1], [-20, 17, -10, -90, 12]], textes: [[22, 14, '?'], [2, 1, '80°']] },
    60: { trace: 'M0 -20L21.94 18H-21.94Z', arcs: [[0, -20, 60, 120, 9, 1]], egaux: [[0, -20, 21.94, 18], [0, -20, -21.94, 18], [-21.94, 18, 21.94, 18]], textes: [[0, -3, '?']] },
    45: { trace: 'M-16 -20V18H22Z', droit: 'M-16 12H-10V18', arcs: [[-16, -20, 45, 90, 11, 1]], egaux: [[-16, -20, -16, 18], [-16, 18, 22, 18]], textes: [[-9, 1, '?']] },
    65: { trace: 'M0 -11L14.45 20H-14.45Z', arcs: [[0, -11, 65, 115, 7], [-14.45, 20, 0, -65, 7, 1]], egaux: [[0, -11, 14.45, 20], [0, -11, -14.45, 20]], textes: [[0, -18, '50°'], [-1.5, 13, '?']] },
    75: { trace: 'M-23 11H23L-6.16 -18.16Z', arcs: [[-6.16, -18.16, 45, 120, 7, 1], [-23, 11, 0, -60, 7], [23, 11, 180, 225, 8]], textes: [[-14, 18, '60°'], [14, 18, '45°'], [-4.5, -4, '?']] },
    20: { trace: 'M-22 11V-5.38L23 11Z', droit: 'M-22 6H-17V11', arcs: [[-22, -5.38, 90, 20, 6], [23, 11, 180, 200, 15, 1]], textes: [[-13, -15, '70°'], [15, 19, '?']] },
    110: { trace: 'M-23 11H23L0 -5.1Z', arcs: [[0, -5.1, 35, 145, 5, 1], [-23, 11, 0, -35, 9]], egaux: [[0, -5.1, 23, 11], [0, -5.1, -23, 11]], textes: [[0, 6, '?'], [-13, 18, '35°']] },
    50: { rayons: [[4, 0, 25, 21], [4, 0, -25, 21], [4, 0, 155, 30], [4, 0, 205, 30]], arcs: [[4, 0, 155, 205, 8], [4, 0, -25, 25, 7, 1]], textes: [[-15, 0, '50°'], [17, 0, '?']] },
    90: { rayons: [[-14, 14, 0, 34], [-14, 14, -90, 34]], droit: 'M-14 7H-7V14', textes: [[1, -1, '?']] },
    30: { rayons: [[-2, -3, 15, 26], [-2, -3, -15, 26]], arcs: [[-2, -3, 15, 345, 6], [-2, -3, -15, 15, 11, 1]], textes: [[18, -3, '?'], [-8, 14, '330°']] },
    100: { rayons: [[0, 1, 0, 24], [0, 1, 200, 25], [0, 1, 100, 24]], arcs: [[0, 1, 200, 360, 6], [0, 1, 100, 200, 6], [0, 1, 0, 100, 8, 1]], textes: [[3, -12, '160°'], [-13, 14, '100°', 11], [11, 12, '?']] },
    55: { rayons: [[-20, 17, 0, 44], [-20, 17, -90, 38], [-20, 17, -35, 46]], droit: 'M-20 11H-14V17', arcs: [[-20, 17, 0, -35, 16], [-20, 17, -35, -90, 11, 1]], textes: [[10, 9, '35°'], [-9, -3, '?']] },
    125: { trace: 'M-24 11H24', rayons: [[0, 11, -125, 34]], arcs: [[0, 11, 180, 235, 7], [0, 11, 0, -125, 6, 1]], textes: [[-16, 4, '55°'], [6, -2, '?']] },
    70: { trace: 'M-24 11H24', rayons: [[2, 11, -70, 32]], arcs: [[2, 11, 180, 290, 6], [2, 11, 0, -70, 8, 1]], textes: [[-9, -2, '110°'], [16, 2, '?']] },
    105: { trace: 'M-24 10H24', rayons: [[0, 10, -150, 26], [0, 10, -45, 31]], arcs: [[0, 10, 180, 210, 11], [0, 10, 0, -45, 9], [0, 10, 210, 315, 6, 1]], textes: [[-14, 17.5, '30°'], [14, 17.5, '45°'], [-1, -4, '?']] }
  };

  const exo = {
    id: '5G5s4ex3',
    titre: 'Dominos sur les angles',
    questions: 5,
    essais: 2,
    modules: ['figures', 'dominos'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' dominos mal placés !' : 'Il y a un domino mal placé !'; } },
    // 3, 6, 9, 13 puis 17 dominos à placer, en plus du premier. Un domino porte une figure et une mesure.
    tirer: function (numero, alea) {
      const nombre = [3, 6, 9, 13, 17][numero - 1] + 1, cles = alea.melange(Object.keys(DESSINS)), reste = cles.slice(nombre - 1);
      // Les deux bouts de la chaîne : une figure et une mesure qui ne vont pas ensemble.
      return { jeu: MEP.jeuDominos(alea, { forme: 'domino', nombre: nombre, debut: alea.entier(0, 20 - nombre),
        contacts: cles.slice(0, nombre - 1).map(function (c) { return { cle: c, a: c + '°', b: { figure: c } }; }), seules: [{ figure: reste[0] }, (reste[1] || '35') + '°'] }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Chaque figure touche la mesure de l’angle marqué « ? ».'; },
    consigne: function () { return 'Place les dominos : chaque figure doit toucher la mesure de l’angle marqué « ? ». Le premier domino est déjà placé.'; },
    dessiner: function (place, contenu) {
      const ecrire = function (x, y, t, taille) { MEP.svg('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', style: 'font-size:' + taille + 'px;font-weight:bold;fill:#1c2733' }, place, t); };
      if (typeof contenu === 'string') { ecrire(0, 0, contenu, 19); return; }
      const d = DESSINS[contenu.figure], trait = function (chemin, style) { MEP.svg('path', { d: chemin, style: 'fill:none;stroke:#1c2733;stroke-width:1.3;stroke-linejoin:round;' + (style || '') }, place); };
      const point = function (x, y, r, a) { return (x + r * Math.cos(a * Math.PI / 180)).toFixed(2) + ' ' + (y + r * Math.sin(a * Math.PI / 180)).toFixed(2); };
      (d.arcs || []).forEach(function (a) { // [x, y, de, à, rayon] ; l'angle cherché est plein
        const arc = 'A' + a[4] + ' ' + a[4] + ' 0 ' + (Math.abs(a[3] - a[2]) > 180 ? 1 : 0) + ' ' + (a[3] > a[2] ? 1 : 0) + ' ' + point(a[0], a[1], a[4], a[3]);
        trait('M' + a[0] + ' ' + a[1] + 'L' + point(a[0], a[1], a[4], a[2]) + arc + 'Z', 'stroke:none;fill:' + (a[5] ? '#6fb1ea' : '#f7d9a0'));
        trait('M' + point(a[0], a[1], a[4], a[2]) + arc, 'stroke:#8a4b00');
      });
      if (d.droit) trait(d.droit, 'stroke:#a81414');
      (d.rayons || []).forEach(function (r) { trait('M' + r[0] + ' ' + r[1] + 'L' + point(r[0], r[1], r[3], r[2])); }); // [x, y, direction, longueur]
      if (d.trace) trait(d.trace);
      (d.egaux || []).forEach(function (s) { // petit trait au milieu de chaque côté égal
        const x = (s[0] + s[2]) / 2, y = (s[1] + s[3]) / 2, a = Math.atan2(s[3] - s[1], s[2] - s[0]) * 180 / Math.PI + 75;
        trait('M' + point(x, y, 3.5, a) + 'L' + point(x, y, -3.5, a), 'stroke:#a81414');
      });
      d.textes.forEach(function (t) { ecrire(t[0], t[1], t[2], t[3] || 12.5); });
    },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Avant de chercher la mesure, reconnais la figure.'), h('ul', {}, [
        l('Angle droit partagé en deux : la somme est 90°. Angle plat : la somme est 180°. Tour complet autour d’un point : 360°.'),
        l('Deux droites qui se coupent : les angles opposés par le sommet ont la même mesure.'),
        l('Deux droites parallèles et une sécante : les angles alternes-internes ont la même mesure, les angles correspondants aussi.'),
        l('Triangle : la somme des trois angles est 180°. Les petits traits marquent les côtés de même longueur : le triangle est isocèle ou équilatéral. Le petit carré marque un angle droit.')]),
        h('p', {}, 'Exemple : dans un angle plat, à côté d’un angle de 65°, l’autre angle mesure 180 − 65 = 115°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
