/*
 * 3N8s1geometrie.js — grandeurs variables d’une figure : linéaire, affine ou quelconque (3N8s3ex2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une situation par cas : figure à un point mobile, grandeur x lue sur la figure, grandeur y calculée exactement à partir de x arrondi.
// Paramètres de q : entiers ou demi-entiers (4.5), écrits exactement par MEP.nb. Les nombres à virgule de JavaScript ne servent qu'à dessiner.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const nb = function (v) { return MEP.decimal(Math.round(10 * v), 1); };
  const T = function (v) { return nb(v).texte(0, false); }; // '4,5'
  const t = function (v) { return v.texte(0, false); };
  const cache = { cache: true }, BAS = 360;
  const graduer = function (m) { const pas = [1, 2, 5, 10, 20, 50, 100, 200].filter(function (p) { return m / p <= 11; })[0]; return { max: pas * Math.ceil(m / pas), pas: pas }; };
  const trait = function (zone, d, classe) { MEP.svg('path', { 'class': classe || 'fd-trait', d: d }, zone); };
  const arc = function (zone, cx, cy, rx, ry, dessus) { // moitié avant pleine, moitié arrière en tirets (ou pleine si on la voit)
    trait(zone, 'M' + (cx - rx) + ' ' + cy + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + cy);
    trait(zone, 'M' + (cx - rx) + ' ' + cy + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + cy, dessus ? 'fd-trait' : 'fd-trait fd-tirets');
  };
  const vertical = function (x, bas, e, max) { return { S: ['point', x, bas - e / 2, cache], T: ['point', x, bas - e * max, cache], s: ['segment', 'S', 'T', cache] }; };
  const horizontal = function (x, y, e, max) { return { S: ['point', x + e / 2, y, cache], T: ['point', x + e * max, y, cache], s: ['segment', 'S', 'T', cache] }; };
  const long = function (a, b) { return { nom: 'x', valeur: function (g) { return g.distance(a, b); }, unite: 'cm' }; };
  const mesure = function (nom, unite, f) { return { nom: nom, calcul: function (v) { return f(v.x); }, unite: unite, arrondi: 2 }; };
  const lies = function (de, noms, dx, dy) { const o = {}; noms.forEach(function (n) { o[n[0]] = ['calcul', function (g) { const p = g.point(de); return [p[0] + n[1], p[1] + n[2]]; }, { lettre: n[3] }]; }); return o; };
  const PLACES = [.12, .36, .62, .92];

  const CAS = {
    1: function (q) {
      const e = 30, x = 90 + .4 * q.b * e;
      return { mobile: 'C', e: e, titre: 'Triangle EFC', nature: 'lineaire', enonce: '$EFC$ est un triangle tel que $EF = ' + T(q.b) + '$ cm. On déplace le sommet $C$. On note $x$ la hauteur issue de $C$.', quoi: 'l’aire du triangle $EFC$', valeurs: 'à la hauteur du triangle',
        objets: Object.assign(vertical(x, BAS, e, 10), { E: ['point', 90, BAS, { lettre: [-14, 14] }], F: ['point', 90 + q.b * e, BAS, { lettre: [14, 14] }], C: ['sur', 's', .4, { lettre: [0, -26] }], H: ['point', x, BAS, cache], p: ['polygone', 'E', 'F', 'C'], k: ['segment', 'C', 'H', { style: 'tirets' }], z: ['angle', 'C', 'H', 'F', { droit: true }] }),
        mesures: [long('C', 'H'), mesure('aire', 'cm²', function (u) { return u.fois(nb(q.b)).fois('0,5'); })], entetes: ['Hauteur (en cm)', 'Aire (en cm²)'], xmax: 10, f: function (u) { return q.b * u / 2; } };
    },
    21: function (q) {
      const e = 32, l = q.l * e;
      return { mobile: 'F', e: e, titre: 'Rectangle EFGH', nature: 'affine', enonce: '$EFGH$ est un rectangle tel que $EH = ' + T(q.l) + '$ cm. On déplace le point $F$. On note $x$ la longueur $EF$.', quoi: 'le périmètre du rectangle $EFGH$', valeurs: 'à la longueur EF',
        objets: Object.assign(horizontal(100, 370, e, 14), { E: ['point', 100, 370, { lettre: [-14, 14] }], F: ['sur', 's', .4, { lettre: [14, 18] }], H: ['point', 100, 370 - l, { lettre: [-14, -8] }] }, lies('F', [['G', 0, -l, [14, -8]]]), { p: ['polygone', 'E', 'F', 'G', 'H'] }),
        mesures: [long('E', 'F'), mesure('périmètre', 'cm', function (u) { return u.plus(nb(q.l)).fois(2); })], entetes: ['Longueur EF (en cm)', 'Périmètre (en cm)'], xmax: 14, f: function (u) { return 2 * (u + q.l); } };
    },
    22: function (q) {
      const e = 32;
      return { mobile: 'E', e: e, titre: 'Triangle DEF', nature: 'lineaire', enonce: '$DEF$ est un triangle dont la hauteur issue de $F$ mesure ' + T(q.h) + ' cm. On déplace le point $E$. On note $x$ la longueur $DE$.', quoi: 'l’aire du triangle $DEF$', valeurs: 'à la longueur DE',
        objets: Object.assign(horizontal(100, BAS, e, 14), { D: ['point', 100, BAS, { lettre: [-14, 14] }], E: ['sur', 's', .4, { lettre: [14, 18] }], F: ['point', 100 + 2 * e, BAS - q.h * e, { lettre: [0, -26] }], K: ['point', 100 + 2 * e, BAS, cache], d: ['segment', 'D', 'K', { style: 'fin' }], p: ['polygone', 'D', 'E', 'F'], k: ['segment', 'F', 'K', { style: 'tirets' }], z: ['angle', 'D', 'K', 'F', { droit: true }] }),
        mesures: [long('D', 'E'), mesure('aire', 'cm²', function (u) { return u.fois(nb(q.h)).fois('0,5'); })], entetes: ['Longueur DE (en cm)', 'Aire (en cm²)'], xmax: 14, f: function (u) { return q.h * u / 2; } };
    },
    3: function () {
      const e = 32, haut = function (n) { return ['calcul', function (g) { const u = g.point('B')[0] - 190; return [n === 'C' ? 190 + u : 190, 370 - u]; }, { lettre: n === 'C' ? [14, -8] : [-14, -8] }]; };
      return { mobile: 'B', e: e, titre: 'Carré ABCD', nature: 'autre', enonce: '$ABCD$ est un carré. On déplace le sommet $B$. On note $x$ le côté du carré.', quoi: 'l’aire du carré $ABCD$', valeurs: 'au côté du carré',
        objets: Object.assign(horizontal(190, 370, e, 10), { A: ['point', 190, 370, { lettre: [-14, 14] }], B: ['sur', 's', .4, { lettre: [14, 18] }], C: haut('C'), D: haut('D'), p: ['polygone', 'A', 'B', 'C', 'D'] }),
        mesures: [long('A', 'B'), mesure('aire', 'cm²', function (u) { return u.fois(u); })], entetes: ['Côté (en cm)', 'Aire (en cm²)'], xmax: 10, f: function (u) { return u * u; } };
    },
    4: function (q) {
      const e = 30, a = q.t[0], b = q.t[1], c = q.t[2], cx = .45 * b * e, cy = -.35 * b * e;
      return { mobile: 'D', e: e, titre: 'Prisme droit ABCDEF', nature: 'affine', enonce: '$ABCDEF$ est un prisme droit. Sa base $ABC$ est un triangle rectangle en $A$ : $AB = ' + T(a) + '$ cm, $AC = ' + T(b) + '$ cm et $BC = ' + T(c) + '$ cm. On déplace le point $D$. On note $x$ la hauteur $AD$ du prisme.', quoi: 'l’aire totale du prisme (les deux bases et les trois faces latérales)', valeurs: 'à la hauteur du prisme',
        objets: Object.assign(vertical(250, BAS, e, 8), { A: ['point', 250, BAS, { lettre: [-14, 14] }], B: ['point', 250 + a * e, BAS, { lettre: [14, 14] }], C: ['point', 250 + cx, BAS + cy, { lettre: [14, -8] }], D: ['sur', 's', .5, { lettre: [-26, 0] }] }, lies('D', [['E', a * e, 0, [16, 0]], ['F', cx, cy, [4, -14]]]),
          { f: ['polygone', 'A', 'B', 'E', 'D'], g: ['polygone', 'D', 'E', 'F'], u: ['segment', 'A', 'C', { style: 'tirets' }], v: ['segment', 'B', 'C', { style: 'tirets' }], w: ['segment', 'C', 'F', { style: 'tirets' }] }),
        mesures: [long('A', 'D'), mesure('aire', 'cm²', function (u) { return u.fois(nb(a).plus(nb(b)).plus(nb(c))).plus(nb(a).fois(nb(b))); })], entetes: ['Hauteur (en cm)', 'Aire totale (en cm²)'], xmax: 8, f: function (u) { return (a + b + c) * u + a * b; } };
    },
    5: function (q) {
      const e = 30, L = q.L * e, dx = .45 * q.l * e, dy = -.35 * q.l * e, ox = 150 + (L + dx) / 2, oy = BAS + dy / 2;
      return { mobile: 'S', e: e, titre: 'Pyramide SABCD', nature: 'lineaire', enonce: '$SABCD$ est une pyramide de hauteur $[SO]$. Sa base $ABCD$ est un rectangle : $AB = ' + T(q.L) + '$ cm et $BC = ' + T(q.l) + '$ cm. On déplace le sommet $S$. On note $x$ la hauteur $SO$.', quoi: 'le volume de la pyramide', valeurs: 'à la hauteur de la pyramide',
        objets: Object.assign({ U: ['point', ox, oy - e / 2, cache], V: ['point', ox, oy - 8 * e, cache], s: ['segment', 'U', 'V', cache] }, { A: ['point', 150, BAS, { lettre: [-14, 14] }], B: ['point', 150 + L, BAS, { lettre: [14, 14] }], C: ['point', 150 + L + dx, BAS + dy, { lettre: [16, 0] }], D: ['point', 150 + dx, BAS + dy, { lettre: [-14, -4] }], O: ['point', ox, oy, { lettre: [14, 10] }], S: ['sur', 's', .7, { lettre: [0, -26] }],
          f: ['polygone', 'S', 'A', 'B'], g: ['polygone', 'S', 'B', 'C'], u: ['segment', 'A', 'D', { style: 'tirets' }], v: ['segment', 'D', 'C', { style: 'tirets' }], w: ['segment', 'S', 'D', { style: 'tirets' }], k: ['segment', 'S', 'O', { style: 'tirets' }] }),
        mesures: [long('S', 'O'), mesure('volume', 'cm³', function (u) { return t(u.fois(nb(q.L)).fois(nb(q.l))) + '/3'; })], entetes: ['Hauteur (en cm)', 'Volume (en cm³)'], xmax: 8, f: function (u) { return q.L * q.l * u / 3; } };
    },
    6: function (q) {
      const e = 32, bx = 200 + q.a * e;
      return { mobile: 'C', e: e, titre: 'Triangle ABC rectangle en B', nature: 'autre', enonce: '$ABC$ est un triangle rectangle en $B$ tel que $AB = ' + T(q.a) + '$ cm. On déplace le point $C$. On note $x$ la mesure de l’angle $ang(BAC)$, en degrés.', quoi: 'le cosinus de l’angle $ang(BAC)$', valeurs: 'à l’angle marqué',
        objets: Object.assign(vertical(bx, 370, e, 10), { A: ['point', 200, 370, { lettre: [-14, 14] }], B: ['point', bx, 370, { lettre: [14, 14] }], C: ['sur', 's', .5, { lettre: [26, 0] }], p: ['polygone', 'A', 'B', 'C'], z: ['angle', 'A', 'B', 'C', { droit: true }], y: ['angle', 'B', 'A', 'C', { mesure: 'x', droit: false }] }),
        mesures: [{ nom: 'x', valeur: function (g) { return g.angle('B', 'A', 'C'); }, unite: '°' }, { nom: 'cosinus', valeur: function (g) { return Math.cos(Math.round(g.angle('B', 'A', 'C')) * Math.PI / 180); }, arrondi: 3 }],
        entetes: ['Angle (en °)', 'Cosinus'], x: { max: 90, pas: 10 }, y: { max: 1, pas: .1 }, f: function (u) { return Math.cos(u * Math.PI / 180); }, a: 90, places: [.05, .25, .55, .95] };
    },
    7: function (q) {
      const e = 30, r = q.r * e, d = 360 + r;
      return { mobile: 'B', e: e, titre: 'Cylindre', nature: 'lineaire', enonce: 'Le rayon de la base de ce cylindre de révolution est égal à ' + T(q.r) + ' cm. On déplace le point $B$. On note $x$ la hauteur $AB$ du cylindre.', quoi: 'le volume du cylindre', valeurs: 'à la hauteur du cylindre',
        objets: Object.assign(vertical(d, 340, e, 9), { A: ['point', d, 340, { lettre: [16, 8] }], O: ['point', 360, 340, { lettre: [-14, 0] }], B: ['sur', 's', .5, { lettre: [26, 0] }], o: ['segment', 'O', 'A', { style: 'tirets' }], k: ['segment', 'A', 'B', { style: '1' }] }),
        dessin: function (g, z) { const y = g.point('B')[1]; arc(z, 360, 340, r, .3 * r); arc(z, 360, y, r, .3 * r, true); trait(z, 'M' + (360 - r) + ' 340V' + y); },
        mesures: [long('A', 'B'), mesure('volume', 'cm³', function (u) { return 'π×' + t(u.fois(nb(q.r)).fois(nb(q.r))); })], entetes: ['Hauteur (en cm)', 'Volume (en cm³)'], xmax: 9, f: function (u) { return Math.PI * q.r * q.r * u; } };
    },
    cone: function (q, volume) {
      const e = 32, r = q.r * e;
      return { mobile: 'S', e: e, titre: 'Cône de révolution', nature: volume ? 'lineaire' : 'autre', enonce: 'Le rayon de la base de ce cône de révolution est égal à ' + T(q.r) + ' cm. On déplace le sommet $S$. On note $x$ la hauteur $SO$ du cône.', quoi: volume ? 'le volume du cône' : 'l’aire latérale du cône', valeurs: 'à la hauteur du cône',
        objets: Object.assign({ U: ['point', 360, 350 - e / 2, cache], V: ['point', 360, 350 - 9 * e, cache], s: ['segment', 'U', 'V', cache] }, { O: ['point', 360, 350, { lettre: [-14, 8] }], A: ['point', 360 + r, 350, cache], S: ['sur', 's', .5, { lettre: [0, -26] }], o: ['segment', 'O', 'A', { style: 'tirets' }], k: ['segment', 'S', 'O', { style: 'tirets' }], z: ['angle', 'S', 'O', 'A', { droit: true, rayon: 12 }] }),
        dessin: function (g, z) { const y = g.point('S')[1]; arc(z, 360, 350, r, .25 * r); trait(z, 'M' + (360 - r) + ' 350L360 ' + y + 'L' + (360 + r) + ' 350'); },
        mesures: [long('S', 'O'), volume ? mesure('volume', 'cm³', function (u) { return 'π×' + t(u.fois(nb(q.r)).fois(nb(q.r))) + '/3'; }) : mesure('aire', 'cm²', function (u) { return 'π×' + T(q.r) + '×√(' + t(u.fois(u).plus(nb(q.r).fois(nb(q.r)))) + ')'; })],
        entetes: ['Hauteur (en cm)', volume ? 'Volume (en cm³)' : 'Aire latérale (en cm²)'], xmax: 9, f: function (u) { return volume ? Math.PI * q.r * q.r * u / 3 : Math.PI * q.r * Math.sqrt(q.r * q.r + u * u); }, places: volume ? PLACES : [.02, .2, .5, .95] };
    },
    8: function (q) { return CAS.cone(q, true); },
    9: function (q) { return CAS.cone(q, false); },
    10: function (q) {
      const e = 38, k = q.h * e;
      return { mobile: 'A', e: e, titre: 'Cylindre', nature: 'autre', enonce: 'La hauteur de ce cylindre de révolution est égale à ' + T(q.h) + ' cm. On déplace le point $A$. On note $x$ le rayon $OA$ de la base.', quoi: 'le volume du cylindre', valeurs: 'au rayon de la base',
        objets: Object.assign(horizontal(360, 330, e, 5.5), { O: ['point', 360, 330, { lettre: [-14, 0] }], A: ['sur', 's', .4, { lettre: [24, 10] }], o: ['segment', 'O', 'A', { style: '1' }] }),
        dessin: function (g, z) { const r = g.point('A')[0] - 360; arc(z, 360, 330, r, .3 * r); arc(z, 360, 330 - k, r, .3 * r, true); trait(z, 'M' + (360 - r) + ' 330v' + -k + 'M' + (360 + r) + ' 330v' + -k); },
        mesures: [long('O', 'A'), mesure('volume', 'cm³', function (u) { return 'π×' + t(u.fois(u).fois(nb(q.h))); })], entetes: ['Rayon (en cm)', 'Volume (en cm³)'], xmax: 5.5, f: function (u) { return Math.PI * u * u * q.h; } };
    }
  };

  const G = MEP.geometrie3N8 = {
    situation: function (q) { return CAS[q.cas](q); },
    tirer: function (cas, alea) {
      const n = function (a, b) { return alea.entier(a, b); };
      if (cas === 2) return alea.signe() > 0 ? { cas: 21, l: n(6, 15) / 2 } : { cas: 22, h: n(4, 8) };
      return Object.assign({ cas: cas }, { 1: function () { return { b: n(4, 12) }; }, 3: function () { return {}; }, 4: function () { return { t: alea.un([[3, 4, 5], [4, 3, 5], [6, 2.5, 6.5], [4.5, 6, 7.5], [6, 4.5, 7.5]]) }; }, 5: function () { return { L: n(8, 20) / 2, l: n(6, 12) / 2 }; },
        6: function () { return { a: n(4, 8) }; }, 7: function () { return { r: n(2, 4) }; }, 8: function () { return { r: n(4, 7) / 2 }; }, 9: function () { return { r: n(4, 7) / 2 }; }, 10: function () { return { h: n(5, 9) / 2 }; } }[cas]());
    },
    axes: function (s) { return { x: Object.assign({ min: 0, nom: s.entetes[0] }, s.x || { max: Math.ceil(s.xmax) + 1, pas: 1 }), y: Object.assign({ min: 0, nom: s.entetes[1] }, s.y || graduer(s.f(s.xmax))) }; },
    description: function (q) {
      const s = CAS[q.cas](q);
      return { objets: s.objets, dessin: s.dessin, mobiles: [s.mobile], pas: s.e / 10, echelle: s.e, mesures: s.mesures, titre: s.titre, releves: { min: 4, max: 7, colonnes: s.mesures.map(function (m) { return m.nom; }), entetes: s.entetes, graphique: G.axes(s) } };
    },
    solution: function (q) { const s = CAS[q.cas](q); return { figure: '', releves: MEP.releverFigure(G.description(q), (s.places || PLACES).map(function (v) { const o = {}; o[s.mobile] = v; return o; })), nature: s.nature }; },
    verifier: function (q, r) {
      const e = MEP.verifierReleves(r.releves, 4), n = CAS[q.cas](q).nature;
      return e !== 'juste' ? e : !r.nature ? 'choix' : r.nature === n ? 'juste' : n === 'lineaire' && r.nature === 'affine' ? 'precision' : 'faux';
    },
    figure: function (q, zone, champ) {
      const releves = champ('releves');
      zone.append(champ('figure'), releves);
      return { bloquer: function () { // question finie : la courbe est tracée avec les points relevés
        const cadre = releves.querySelector('.fd-graphique'), s = CAS[q.cas](q);
        if (!cadre) return;
        MEP.vider(cadre);
        MEP.dessinerRepere(cadre, Object.assign(G.axes(s), { titre: 'Graphique complet', objets: [['courbe', s.f, '', { de: 0, a: s.a || s.xmax, style: 2 }]].concat(MEP.lireReleves(releves.getAttribute('data-valeur')).map(function (l) { return ['point', l[0], l[1], '', { style: 1 }]; })) }));
      } };
    },
    consigne: function (q) {
      const s = CAS[q.cas](q);
      return F().blocs([s.enonce, 'On s’intéresse à la fonction qui à $x$ associe ' + s.quoi + '.', 'Déplace le point $' + s.mobile + '$ et appuie chaque fois sur « Relever » : il faut au moins quatre valeurs différentes. Cette fonction est-elle linéaire, affine ou quelconque ? Choisis la réponse la plus précise.']);
    },
    explication: function (q) {
      const s = CAS[q.cas](q);
      return F().blocs([s.nature === 'lineaire' ? 'Les points sont alignés avec l’origine : la représentation graphique est une demi-droite d’extrémité l’origine du repère. La fonction est linéaire.'
        : s.nature === 'affine' ? 'Les points sont alignés, mais pas avec l’origine : la représentation graphique est une demi-droite qui ne passe pas par l’origine du repère. La fonction est affine.' : 'Les points ne sont pas alignés : la représentation graphique n’est pas une droite. La fonction est quelconque.']);
    },
    aide: function (zone) {
      const dessin = function (f, l) {
        const d = h('div', { style: 'max-width:290px;margin:0 auto' });
        MEP.dessinerRepere(d, { x: { min: 0, max: 6, pas: 1, ecrire: [0] }, y: { min: 0, max: 6, pas: 1, ecrire: [0] }, titre: 'Exemple', objets: [['courbe', f, '', { de: 0, a: 6, style: 1 }]].concat(l.map(function (x) { return ['point', x, f(x)]; })) });
        return d;
      };
      F().blocs(['Choisis des positions bien espacées : une valeur proche de 0, une grande valeur, et d’autres entre les deux. Regarde ensuite les points sur le graphique.',
        dessin(function (x) { return .8 * x; }, [1, 3, 5]), 'Les points sont alignés avec l’origine du repère : la fonction est linéaire.', dessin(function (x) { return 2 + x / 2; }, [1, 3, 5]), 'Les points sont alignés, mais pas avec l’origine : la fonction est affine.',
        dessin(function (x) { return x * x / 6; }, [1, 3, 5]), 'Les points ne sont pas alignés : la fonction est quelconque. Tu peux poser une règle sur l’écran pour vérifier.']).forEach(function (e) { zone.append(e); });
    },
    cas: function (q, juste) { // pour tests/constructions
      const l = juste.releves.split(' ; '), avec = function (n, p) { return Object.assign({}, juste, { releves: l.slice(0, n).join(' ; ') }, p); }, n = juste.nature;
      const faux = ['lineaire', 'affine', 'autre'].filter(function (c) { return c !== n && !(n === 'lineaire' && c === 'affine'); });
      return [[avec(4, { nature: faux[0] }), 'faux'], [Object.assign({}, juste, { nature: faux[0], releves: l.slice().reverse().join(' ; ') }), 'faux'], [Object.assign({}, juste, { releves: l.slice().reverse().join(' ; ') }), 'juste'], [avec(3), 'incomplet'], [avec(0), 'vide'], [avec(4, { nature: '' }), 'choix']]
        .concat(n === 'lineaire' ? [[avec(4, { nature: 'affine' }), 'precision']] : []);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
