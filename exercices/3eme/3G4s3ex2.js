/*
 * 3G4s3ex2.js — « Calculs d’angles d’un polygone régulier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const deux = function (t) {
      const o = { O: ['point', 185, 210], c: ['cercle', 'O', 130], I: ['point', 535, 210], d: ['cercle', 'I', 130] };
      ['A', 'B', 'C'].forEach(function (n, i) { o[n] = ['sur', 'c', (720 - t - 120 * i) % 360]; });
      ['D', 'E', 'F', 'G'].forEach(function (n, i) { o[n] = ['sur', 'd', (720 - t - 90 * i) % 360]; });
      Object.assign(o, C.segments(['AB', 'BC', 'CA', 'DE', 'EF', 'FG', 'GD', 'OA', 'OB', 'ID', 'IE']), { x: ['angle', 'A', 'O', 'B', { style: '1' }], y: ['angle', 'D', 'I', 'E', { style: '2', droit: false }] });
      return { objets: o, mobiles: [], titre: 'Triangle équilatéral ABC de centre O et carré DEFG de centre I' };
    };
    return C.exercice({
      id: '3G4s3ex2',
      titre: 'Calculs d’angles d’un polygone régulier',
      questions: 10,
      tirer: function (numero, alea) { return { numero: numero, t: alea.entier(0, 71) * 5 }; },
      page: function (q) {
        const i = q.numero, n = [0, 3, 5, 6, 8, 5, 5, 6, 6, 8, 8][i], nom = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone' }[n], c = 360 / n, b = (180 - c) / 2, db = C.demi(180 - c), T = 'ABCDEFGH'.slice(0, n), L = T.split('').slice(0, 5).concat('O');
        const fig = function (o) { return C.cercle(C.regulier(n, q.t), Object.assign(C.segments(C.cotes(n)), o), { titre: (nom || 'Polygone') + ' régulier ' + T + ' de centre O' }); }, ang = function (x, s, op) { return ['angle', x[0], x[1], x[2], Object.assign({ style: s, rayon: x[1] === 'O' ? 30 : 34, droit: false }, op)]; };
        const pose = T + ' est un ' + nom + ' régulier inscrit dans le cercle de centre O.', centre = 'Les ' + n + ' angles au centre qui interceptent les côtés ont la même mesure, et leur somme est 360°. Donc ^AOB^ = 360° ÷ ' + n + ' = ' + c + '°.';
        if (i === 1) return { fig: deux(q.t), texte: ['ABC est un triangle équilatéral de centre O. DEFG est un carré de centre I.', '^AOB^ = {a}', '^DIE^ = {b}'], att: { a: C.mesure(120), b: C.mesure(90) }, noms: { a: 'Mesure de l’angle AOB', b: 'Mesure de l’angle DIE' }, exp: 'Les trois angles au centre du triangle équilatéral ont la même mesure : ^AOB^ = 360° ÷ 3 = 120°. Les quatre angles au centre du carré ont la même mesure : ^DIE^ = 360° ÷ 4 = 90°.' };
        if (i < 5) return { fig: fig(Object.assign(C.segments(['OA', 'OB']), { x: ang('AOB', '1') })), texte: [pose, '^AOB^ = {a}'], att: { a: C.mesure(c) }, noms: { a: 'Mesure de l’angle AOB' }, exp: centre };
        if (i % 2) {
          const equi = n === 6, att = Object.assign({ a: C.motPresque(['isocèle'], ['isocéle', 'isocel']), b: C.point('O'), c: C.mesure(c) }, equi ? { g: C.motPresque(['équilatéral'], ['équilateral', 'équilatérale']) } : {}, { d: C.mesure(db), e: C.motPresque(['adjacents'], ['adjacent', 'adjaçents']), f: C.mesure(180 - c) });
          return { fig: fig(Object.assign(C.segments(['OA', 'OB', 'OC']), { x: ang('AOB', '1'), y: ang('ABO', '2'), z: ang('OBC', '2', { rayon: 42 }) })), lettres: L, att: att, noms: { c: 'Mesure de l’angle AOB', d: 'Mesure de l’angle ABO', f: 'Mesure de l’angle ABC' },
            texte: [pose + ' On cherche la mesure de ^ABC^.', 'Le triangle AOB est {a} en {b} et ^AOB^ = {c}'].concat(equi ? ['Donc le triangle AOB est aussi {g}.'] : [], ['Donc ^ABO^ = {d}', 'Les angles ^ABO^ et ^OBC^ sont {e} et ont la même mesure, donc ^ABC^ = {f}']),
            exp: ['OA = OB, donc AOB est isocèle en O, et ^AOB^ = 360° ÷ ' + n + ' = ' + c + '°.', equi ? 'Un triangle isocèle qui a un angle de 60° est équilatéral, donc ^ABO^ = 60°.' : '^ABO^ = (180° − ' + c + '°) ÷ 2 = ' + db + '°.', 'Les angles ^ABO^ et ^OBC^ sont adjacents, donc ^ABC^ = 2 × ' + db + '° = ' + (180 - c) + '°.'] };
        }
        return { fig: fig(Object.assign(C.segments(['OA', 'OC']), { x: ang('ABC', '1'), y: ang('AOC', '2', { rentrant: true }) })), texte: ['Autre méthode : ' + pose, 'L’angle inscrit ^ABC^ intercepte le même arc de cercle que l’angle au centre marqué, de côtés [OA) et [OC), qui mesure plus de 180°.', 'Donc ^ABC^ mesure la {a} de cet angle au centre.', 'Or cet angle au centre mesure ' + (n - 2) + ' × {b} = {c}', 'Donc ^ABC^ = {d}'], att: { a: C.motPresque(['moitié'], ['moité', 'moitiée']), b: C.mesure(c), c: C.mesure((n - 2) * c), d: C.mesure(180 - c) }, noms: { b: 'Mesure d’un angle au centre entre deux sommets voisins', c: 'Mesure de l’angle au centre marqué', d: 'Mesure de l’angle ABC' },
          exp: ['L’angle inscrit ^ABC^ mesure la moitié de l’angle au centre qui intercepte le même arc.', 'Cet arc est formé de ' + (n - 2) + ' arcs entre deux sommets voisins : ' + (n - 2) + ' × ' + c + '° = ' + (n - 2) * c + '°. Donc ^ABC^ = ' + (n - 2) * c + '° ÷ 2 = ' + (180 - c) + '°.'] };
      },
      outils: ['calculatrice'],
      aide: function (zone, c) {
        const i = c && c.question ? c.question.numero : 1;
        C.dessinPolygone(zone, 10, { cercle: true, centre: 'O', rayons: [0, 1, 2], noms: { 0: 'R', 1: 'S', 2: 'T' }, titre: 'Décagone régulier de centre O, avec trois rayons [OR], [OS] et [OT]' });
        C.puces(zone, ['Dans un polygone régulier, tous les angles au centre qui interceptent un côté ont la même mesure. Leur somme est 360°.', 'Exemple : pour un décagone régulier (10 côtés), ^ROS^ = 360° ÷ 10 = 36°.'].concat(i < 5 ? [] : i % 2 ? ['[OR] et [OS] sont deux rayons : compare leurs longueurs pour trouver la nature du triangle ROS.', '^RSO^ = (180° − 36°) ÷ 2 = 72°. Les angles ^RSO^ et ^OST^ ont un côté commun, [SO) : ^RST^ = 72° + 72° = 144°.'] : ['Un angle inscrit et un angle au centre qui interceptent le même arc : relis le théorème de l’angle inscrit.', 'Ici, ^RST^ intercepte un arc formé de 8 des 10 arcs égaux : 8 × 36° = 288°. Donc ^RST^ = 144°.']));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
