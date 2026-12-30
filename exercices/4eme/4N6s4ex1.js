/*
 * 4N6s4ex1.js — « Variations et proportionnalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const U = 30; // unités pour 1 cm
  const s = function (n) { return MEP.saisi(n); };
  const arrondi = function (t) { return MEP.arrondiReel(t, 2); };
  const secteur = function (O, r, a) { // du rayon horizontal, dans le sens inverse des aiguilles d'une montre
    const t = a * Math.PI / 180;
    return 'M' + O[0] + ' ' + O[1] + 'L' + (O[0] + r) + ' ' + O[1] + 'A' + r + ' ' + r + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + (O[0] + r * Math.cos(t)).toFixed(1) + ' ' + (O[1] - r * Math.sin(t)).toFixed(1) + 'Z';
  };
  const ellipse = function (g, c, rx, cache) { // le bord arrière d'une base est en pointillés
    const ry = rx * .28, d = function (sens) { return 'M' + (c[0] - rx) + ' ' + c[1] + 'A' + rx + ' ' + ry + ' 0 0 ' + sens + ' ' + (c[0] + rx) + ' ' + c[1]; };
    MEP.svg('path', { 'class': 'fd-trait', d: d(0) }, g);
    MEP.svg('path', { 'class': 'fd-trait', d: d(1), 'stroke-dasharray': cache ? '7 6' : 'none' }, g);
  };
  const trait = function (g, a, b) { MEP.svg('path', { 'class': 'fd-trait', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, g); };
  const vertical = function (nom, x, y, haut, t, lettre) { // point mobile sur un segment vertical : hauteur de 0 à haut cm
    const o = { Z0: ['point', x, y, { cache: true }], Z1: ['point', x, y - U * haut, { cache: true }], rail: ['segment', 'Z0', 'Z1', { style: 'fin' }] };
    o[nom] = ['sur', 'rail', t, { lettre: lettre || [20, -6] }];
    return o;
  };
  const horizontal = function (nom, x, y, long, t, lettre) {
    const o = { Z0: ['point', x, y, { cache: true }], Z1: ['point', x + U * long, y, { cache: true }], rail: ['segment', 'Z0', 'Z1', { style: 'fin' }] };
    o[nom] = ['sur', 'rail', t, { lettre: lettre || [0, 24] }];
    return o;
  };
  const HAUTEUR = 'à la hauteur ', ANGLE = 'à l’angle ';

  // x, y : [nom, unité] ; calcul(v) : la seconde mesure, à partir de la première telle qu'elle est affichée ; f : la même chose pour tracer la courbe.
  const MODELES = {
    hauteur: {
      tirer: function (alea) { return { b: alea.entier(4, 12), p: alea.entier(2, 8) }; }, texte: function (q) { return 'ABC est un triangle tel que AB = ' + q.b + ' cm. Le sommet C se déplace : la hauteur [CH] varie.'; },
      mobile: 'C', long: 12, objets: function (q) {
        const x = 360 - 15 * q.b, o = vertical('C', x + 3 * q.b * q.p, 385, 12, q.t);
        return Object.assign({ A: ['point', x, 385, { lettre: [-16, 18] }], B: ['point', x + U * q.b, 385, { lettre: [16, 18] }] }, o, { H: ['point', x + 3 * q.b * q.p, 385, { lettre: [0, 22] }], t: ['polygone', 'A', 'B', 'C'], h: ['segment', 'C', 'H', { style: 'tirets' }] });
      },
      x: ['Hauteur', 'cm', 12], y: ['Aire', 'cm²'], valeur: function (g) { return g.distance('C', 'H'); }, calcul: function (q, v) { return v.fois(MEP.decimal(5 * q.b, 1)); }, f: function (q, x) { return x * q.b / 2; }, quatre: HAUTEUR + 'du triangle', pourquoi: function (q) { return 'L’aire est toujours égale à la hauteur multipliée par ' + s(MEP.decimal(5 * q.b, 1)) + '.'; }
    },
    carre: {
      tirer: function () { return {}; }, texte: function () { return 'ABCD est un carré. Le sommet B se déplace : le côté du carré varie.'; },
      mobile: 'B', long: 12, objets: function (q) {
        const o = Object.assign({ A: ['point', 180, 385, { lettre: [-16, 16] }] }, horizontal('B', 180, 385, 12, q.t, [18, 16])), c = function (g) { return g.point('B')[0] - 180; };
        return Object.assign(o, { C: ['calcul', function (g) { return [180 + c(g), 385 - c(g)]; }, { lettre: [16, -10] }], D: ['calcul', function (g) { return [180, 385 - c(g)]; }, { lettre: [-16, -10] }], t: ['polygone', 'A', 'B', 'C', 'D'] });
      },
      x: ['Côté', 'cm', 12], y: ['Périmètre', 'cm'], valeur: function (g) { return g.distance('A', 'B'); }, calcul: function (q, v) { return v.fois(4); }, f: function (q, x) { return 4 * x; }, quatre: 'au côté du carré', pourquoi: function () { return 'Le périmètre est toujours égal au côté multiplié par 4.'; }
    },
    cosinus: {
      tirer: function (alea) { return { b: alea.entier(4, 8) }; }, texte: function (q) { return 'ABC est un triangle rectangle en B tel que AB = ' + q.b + ' cm. Le sommet C se déplace : l’angle de sommet A varie.'; },
      mobile: 'C', long: 12, objets: function (q) {
        const x = 330 - 15 * q.b;
        return Object.assign({ A: ['point', x, 385, { lettre: [-16, 16] }], B: ['point', x + U * q.b, 385, { lettre: [18, 16] }] }, vertical('C', x + U * q.b, 385, 12, q.t), { t: ['polygone', 'A', 'B', 'C'], a: ['angle', 'B', 'A', 'C'], d: ['angle', 'A', 'B', 'C'] });
      },
      x: ['Angle', '°', 90], y: ['Cosinus', ''], valeur: function (g) { return g.angle('B', 'A', 'C'); }, calcul: function (q, v) { return arrondi('cos(' + s(v) + ')'); }, f: function (q, x) { return Math.cos(x * Math.PI / 180); }, non: true, quatre: ANGLE + 'marqué', pourquoi: function () { return 'La représentation graphique n’est pas une droite : le cosinus diminue quand l’angle augmente.'; }
    },
    base: {
      tirer: function (alea) { return { h: alea.entier(4, 8), p: alea.entier(2, 7) }; }, texte: function (q) { return 'DEF est un triangle. Sa hauteur issue de F mesure ' + q.h + ' cm. Le sommet E se déplace : la base [DE] varie.'; },
      mobile: 'E', long: 12, objets: function (q) {
        const x = 180, k = x + U * q.p, y = 370 - U * q.h;
        return Object.assign({ D: ['point', x, 370, { lettre: [-16, 16] }], Y: ['point', k, 370, { cache: true }] }, horizontal('E', x, 370, 12, q.t), { F: ['point', k, y], t: ['polygone', 'D', 'E', 'F'], h: ['segment', 'F', 'Y', { style: 'tirets' }] });
      },
      x: ['Base', 'cm', 12], y: ['Aire', 'cm²'], valeur: function (g) { return g.distance('D', 'E'); }, calcul: function (q, v) { return v.fois(MEP.decimal(5 * q.h, 1)); }, f: function (q, x) { return x * q.h / 2; }, quatre: 'à la base du triangle', pourquoi: function (q) { return 'L’aire est toujours égale à la base multipliée par ' + s(MEP.decimal(5 * q.h, 1)) + '.'; }
    },
    cercle: {
      tirer: function () { return {}; }, texte: function () { return 'Le point A se déplace : le rayon [OA] du cercle de centre O varie.'; },
      mobile: 'A', long: 6, objets: function (q) { return Object.assign({ O: ['point', 330, 205, { lettre: [-16, 14] }] }, horizontal('A', 330, 205, 6, q.t, [18, 18]), { c: ['cercle', 'O', 'A'], r: ['segment', 'O', 'A'] }); },
      x: ['Rayon', 'cm', 6], y: ['Périmètre', 'cm'], valeur: function (g) { return g.distance('O', 'A'); }, calcul: function (q, v) { return arrondi('2×π×' + s(v)); }, f: function (q, x) { return 2 * Math.PI * x; }, quatre: 'au rayon du cercle', pourquoi: function () { return 'Le périmètre est toujours égal au rayon multiplié par 2π.'; }
    },
    disque: {
      tirer: function () { return {}; }, texte: function () { return 'Le point A se déplace : le rayon [OA] du disque de centre O varie.'; },
      mobile: 'A', long: 6, objets: function (q) { return MODELES.cercle.objets(q); },
      x: ['Rayon', 'cm', 6], y: ['Aire', 'cm²'], valeur: function (g) { return g.distance('O', 'A'); }, calcul: function (q, v) { return arrondi('π×' + s(v) + '×' + s(v)); }, f: function (q, x) { return Math.PI * x * x; }, non: true, quatre: 'au rayon du disque', pourquoi: function () { return 'La représentation graphique n’est pas une demi-droite d’extrémité l’origine du repère : quand le rayon double, l’aire est multipliée par 4.'; }
    },
    arc: {
      tirer: function (alea) { return { r: alea.entier(3, 5) }; }, texte: function (q) { return 'Le rayon du cercle de centre O est ' + q.r + ' cm. Le point B se déplace sur le cercle : l’angle du secteur circulaire colorié varie, et l’arc qui le borde aussi.'; },
      mobile: 'B', tour: true, objets: function (q) { return { O: ['point', 360, 205, { lettre: [-16, 16] }], A: ['point', 360 + U * q.r, 205, { lettre: [18, 0] }], c: ['cercle', 'O', U * q.r], B: ['sur', 'c', 360 - q.debut] }; },
      dessin: function (q) { return function (g, zone) { const O = g.point('O'); MEP.svg('path', { 'class': 'fd-poly', d: secteur(O, U * q.r, MODELES.arc.valeur(g)) }, zone); }; },
      x: ['Angle', '°', 360], y: ['Longueur de l’arc', 'cm'], valeur: function (g) { const O = g.point('O'), B = g.point('B'); return (Math.atan2(O[1] - B[1], B[0] - O[0]) * 180 / Math.PI + 360) % 360; }, calcul: function (q, v) { return arrondi('2×π×' + q.r + '×' + s(v) + '÷360'); }, f: function (q, x) { return Math.PI * q.r * x / 180; }, quatre: ANGLE + 'du secteur circulaire', pourquoi: function () { return 'La longueur de l’arc est toujours égale à l’angle multiplié par le même nombre : le périmètre du cercle divisé par 360.'; }
    },
    secteur: {
      tirer: function (alea) { return { r: alea.entier(3, 5) }; }, texte: function (q) { return 'Le rayon du cercle de centre O est ' + q.r + ' cm. Le point B se déplace sur le cercle : l’angle du secteur circulaire colorié varie.'; },
      mobile: 'B', tour: true, objets: function (q) { return MODELES.arc.objets(q); }, dessin: function (q) { return MODELES.arc.dessin(q); },
      x: ['Angle', '°', 360], y: ['Aire', 'cm²'], valeur: function (g) { return MODELES.arc.valeur(g); }, calcul: function (q, v) { return arrondi('π×' + q.r * q.r + '×' + s(v) + '÷360'); }, f: function (q, x) { return Math.PI * q.r * q.r * x / 360; }, quatre: ANGLE + 'du secteur circulaire', pourquoi: function () { return 'L’aire du secteur est toujours égale à l’angle multiplié par le même nombre : l’aire du disque divisée par 360.'; }
    },
    cone: {
      tirer: function (alea) { return { r2: alea.entier(4, 7) }; }, texte: function (q) { return 'Le rayon de la base de ce cône de révolution est ' + s(MEP.decimal(5 * q.r2, 1)) + ' cm. Le sommet S se déplace : la hauteur varie.'; },
      mobile: 'S', long: 11, objets: function (q) { return Object.assign({ O: ['point', 360, 360, { lettre: [18, 14] }] }, vertical('S', 360, 360, 11, q.t)); },
      dessin: function (q) { return function (g, zone) { const S = g.point('S'), r = 15 * q.r2; ellipse(zone, [360, 360], r, true); trait(zone, S, [360 - r, 360]); trait(zone, S, [360 + r, 360]); }; },
      x: ['Hauteur', 'cm', 11], y: ['Volume', 'cm³'], valeur: function (g) { return g.distance('S', 'O'); }, calcul: function (q, v) { return arrondi('π×' + q.r2 * q.r2 + '×' + s(v) + '÷12'); }, f: function (q, x) { return Math.PI * q.r2 * q.r2 * x / 12; }, quatre: HAUTEUR + 'du cône', pourquoi: function () { return 'Le volume est toujours égal à la hauteur multipliée par le même nombre : le tiers de l’aire de la base.'; }
    },
    cylindre: {
      tirer: function (alea) { return { r: alea.entier(2, 4) }; }, texte: function (q) { return 'Le rayon de la base de ce cylindre de révolution est ' + q.r + ' cm. Le point B se déplace : la hauteur varie.'; },
      mobile: 'B', long: 10, objets: function (q) { return Object.assign({ O: ['point', 360, 370, { lettre: [18, 14] }] }, vertical('B', 360, 370, 10, q.t)); },
      dessin: function (q) { return function (g, zone) { const y = g.point('B')[1], r = U * q.r; ellipse(zone, [360, 370], r, true); ellipse(zone, [360, y], r); [-r, r].forEach(function (d) { trait(zone, [360 + d, 370], [360 + d, y]); }); }; },
      x: ['Hauteur', 'cm', 10], y: ['Volume', 'cm³'], valeur: function (g) { return g.distance('B', 'O'); }, calcul: function (q, v) { return arrondi('π×' + q.r * q.r + '×' + s(v)); }, f: function (q, x) { return Math.PI * q.r * q.r * x; }, quatre: HAUTEUR + 'du cylindre', pourquoi: function () { return 'Le volume est toujours égal à la hauteur multipliée par le même nombre : l’aire de la base.'; }
    },
    rayon: {
      tirer: function (alea) { return { h2: alea.entier(5, 9) }; }, texte: function (q) { return 'La hauteur de ce cylindre de révolution est ' + s(MEP.decimal(5 * q.h2, 1)) + ' cm. Le point A se déplace : le rayon [OA] de la base varie.'; },
      mobile: 'A', long: 6, objets: function (q) { return Object.assign({ O: ['point', 330, 330, { lettre: [-16, 14] }] }, horizontal('A', 330, 330, 6, q.t, [18, 18]), { r: ['segment', 'O', 'A'] }); },
      dessin: function (q) { return function (g, zone) { const r = g.point('A')[0] - 330, y = 330 - 15 * q.h2; ellipse(zone, [330, 330], r, true); ellipse(zone, [330, y], r); [-r, r].forEach(function (d) { trait(zone, [330 + d, 330], [330 + d, y]); }); }; },
      x: ['Rayon', 'cm', 6], y: ['Volume', 'cm³'], valeur: function (g) { return g.distance('O', 'A'); }, calcul: function (q, v) { return arrondi('π×' + s(v) + '×' + s(v) + '×' + q.h2 + '÷2'); }, f: function (q, x) { return Math.PI * x * x * q.h2 / 2; }, non: true, quatre: 'au rayon du disque de base', pourquoi: function () { return 'La représentation graphique n’est pas une demi-droite d’extrémité l’origine du repère : quand le rayon double, le volume est multiplié par 4.'; }
    }
  };
  const axe = function (max) { // graduations rondes, dix au plus
    const pas = [.1, 1, 2, 5, 10, 20, 50, 100].filter(function (p) { return max / p <= 10.001; })[0];
    return { min: 0, max: Math.round(Math.ceil(max / pas - 1e-9) * pas * 10) / 10, pas: pas };
  };
  const titre = function (l) { return l[0] + (l[1] ? ' (' + (l[1] === '°' ? 'en °' : 'en ' + l[1]) + ')' : ''); };

  const exo = {
    id: '4N6s4ex1',
    titre: 'Variations et proportionnalité',
    questions: 10,
    essais: 1,
    modules: ['nombres', 'figures', 'choix', 'nombres-reels', 'figure-dynamique'],
    remarques: { vide: 'Il faut choisir une réponse !', releves: function (q) { return 'Il faut prendre au moins quatre valeurs différentes ' + MODELES[q.genre].quatre + ' !'; } },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return ['hauteur'].concat(alea.melange(['carre', 'cosinus', 'base', alea.un(['cercle', 'disque']), 'arc', 'secteur', 'cone']), alea.melange(['cylindre', 'rayon'])); },
    tirer: function (numero, alea, partie) {
      const genre = partie.serie[numero - 1];
      return Object.assign({ genre: genre, t: alea.entier(25, 55) / 100, debut: 5 * alea.entier(12, 26) }, MODELES[genre].tirer(alea));
    },
    dynamique: function (q) {
      const m = MODELES[q.genre], x = m.x[0], y = m.y[0], mobiles = [m.mobile];
      return {
        objets: m.objets(q), mobiles: mobiles, pas: 3, dessin: m.dessin && m.dessin(q),
        accepte: function (g) { return m.valeur(g) >= (m.tour ? 4 : m.x[1] === '°' ? 5 : 15); },
        mesures: [{ nom: x, valeur: m.valeur, unite: m.x[1] }, { nom: y, calcul: function (v) { return m.calcul(q, v[x]); }, unite: m.y[1] || undefined, arrondi: 2 }],
        releves: { min: 4, max: 8, colonnes: [x, y], entetes: [titre(m.x), titre(m.y)],
          graphique: { x: Object.assign(m.x[2] === 360 ? { min: 0, max: 360, pas: 60 } : m.x[2] === 90 ? { min: 0, max: 90, pas: 10 } : { min: 0, max: m.x[2], pas: 1 }, { nom: titre(m.x) }), y: Object.assign(axe(q.genre === 'cosinus' ? 1 : m.f(q, m.x[2])), { nom: titre(m.y) }) } }
      };
    },
    noms: function (q) { const m = MODELES[q.genre], n = function (t) { return (/^[AH]/.test(t) ? 'l’' : /^[LB]/.test(t) ? 'la ' : 'le ') + t.charAt(0).toLowerCase() + t.slice(1); }; return n(m.x[0]).replace('l’hauteur', 'la hauteur') + ' et ' + n(m.y[0]); },
    consigne: function (q) {
      return [MEP.html('p', {}, MODELES[q.genre].texte(q)), MEP.html('p', {}, 'Déplace le point ' + MODELES[q.genre].mobile + ' et relève au moins quatre positions. Le tableau et le graphique se complètent.'), MEP.html('p', {}, 'Ces deux grandeurs, ' + exo.noms(q) + ', sont-elles proportionnelles ?')];
    },
    saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, exo.dynamique(q)), { type: 'choix', colonnes: 1, groupes: { prop: { choix: [['oui', 'Elles sont proportionnelles.'], ['non', 'Elles ne sont pas proportionnelles.']] } } }]; },
    figure: function (q, zone, champ) {
      const releves = champ('releves');
      zone.append(champ('figure'), releves);
      // Comme dans l'original, la courbe n'apparaît qu'après la réponse, juste ou fausse.
      return { bloquer: function () {
        const place = releves.querySelector('.fd-graphique'), m = MODELES[q.genre];
        MEP.vider(place);
        const repere = MEP.dessinerRepere(place, exo.dynamique(q).releves.graphique);
        repere.ajouter([['courbe', function (v) { return v < 0 ? NaN : m.f(q, v); }]].concat((releves.getAttribute('data-valeur') || '').split(' ; ').filter(Boolean).map(function (l) { const c = l.split('|'); return ['point', c[0], c[1], '', { style: 1 }]; })));
      } };
    },
    verifier: function (q, r) {
      if (MEP.verifierReleves(r.releves, 4) !== 'juste') return 'releves';
      return !r.prop ? 'vide' : (r.prop === 'oui') === !MODELES[q.genre].non ? 'juste' : 'faux';
    },
    positions: function (q) { const m = MODELES[q.genre]; return [.2, .4, .6, .9].map(function (t) { const o = {}; o[m.mobile] = m.tour ? 360 - 360 * t : t; return o; }); },
    solution: function (q) { return { figure: '', releves: MEP.releverFigure(exo.dynamique(q), exo.positions(q)), prop: MODELES[q.genre].non ? 'non' : 'oui' }; },
    explication: function (q) { const m = MODELES[q.genre]; return (m.non ? '' : 'La représentation graphique est une demi-droite d’extrémité l’origine du repère : les grandeurs sont proportionnelles. ') + m.pourquoi(q); },
    aide: function (zone) {
      ['Le déplacement d’un point fait varier une grandeur en fonction d’une autre. Pour chaque position, appuie sur « Relever » : un point s’ajoute au graphique et ses coordonnées apparaissent dans le tableau.', 'Choisis des positions régulièrement espacées, du plus petit au plus grand.',
        'La représentation graphique de deux grandeurs proportionnelles est une droite, ou une demi-droite, qui passe par l’origine du repère.', 'Si les points ne sont pas alignés, ou si la droite ne passe pas par l’origine, les grandeurs ne sont pas proportionnelles.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      const svg = MEP.svg('svg', { viewBox: '0 0 420 150', 'class': 'schema', role: 'img', 'aria-label': 'Trois exemples de graphiques : droite passant par l’origine, droite ne passant pas par l’origine, courbe' }, zone);
      [['proportionnelles', 'M20 120L110 30'], ['non', 'M160 90L250 30'], ['non', 'M300 120Q350 115 390 30']].forEach(function (c, i) {
        const x = 20 + 140 * i;
        MEP.svg('path', { d: 'M' + x + ' 20V120H' + (x + 105), fill: 'none', stroke: '#1d2733', 'stroke-width': 1.5 }, svg);
        MEP.svg('path', { d: c[1], fill: 'none', stroke: '#0b4f9e', 'stroke-width': 3 }, svg);
        MEP.svg('text', { x: x + 50, y: 142, 'text-anchor': 'middle', 'font-size': 15, fill: '#1d2733' }, svg, c[0]);
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo;
  else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
