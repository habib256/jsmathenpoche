/*
 * 4G1s2ex2.js — « Démonstrations des théorèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer', 'exercices/communs/4G1egalites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const mot = function (juste, a, b) { return ['mot', juste, [juste, a, b]]; };
  const ETAPES = [
    { texte: '1) On construit le point D, symétrique du point B par rapport au point O. Le point {a} est donc le {b} du segment [ {c} ].', champs: { a: ['point', 'O'], b: mot('milieu', 'sommet', 'côté'), c: ['segment', 'BD'] },
      corrige: '1) On construit le point D, symétrique du point B par rapport au point O. Le point O est donc le milieu du segment [BD].', explication: 'Une symétrie de centre O place O au milieu du segment qui joint un point à son symétrique.' },
    { texte: '2) Les {a} du quadrilatère ABCD se coupent en leur {b}, donc le quadrilatère ABCD est un {c}.', champs: { a: mot('diagonales', 'côtés', 'hauteurs'), b: mot('milieu', 'sommet', 'rayon'), c: mot('parallélogramme', 'losange', 'carré') },
      corrige: '2) Les diagonales du quadrilatère ABCD se coupent en leur milieu, donc le quadrilatère ABCD est un parallélogramme.', explication: 'O est le milieu de [AC] et de [BD]. On ne sait encore rien d’autre sur ce quadrilatère.' },
    { texte: '3) Puisque le {a} ABCD possède un angle {b}, on déduit que ABCD est un {c}.', champs: { a: mot('parallélogramme', 'losange', 'cercle'), b: mot('droit', 'aigu', 'plat'), c: mot('rectangle', 'losange', 'carré') },
      corrige: '3) Puisque le parallélogramme ABCD possède un angle droit, on déduit que ABCD est un rectangle.', explication: 'L’angle de sommet B est droit. Un parallélogramme qui a un angle droit est un rectangle.' },
    { texte: '4) Or, dans un {a}, les {b} sont de même {c}. Ainsi OA = OB = OC.', champs: { a: mot('rectangle', 'triangle', 'parallélogramme'), b: mot('diagonales', 'côtés', 'hauteurs'), c: mot('longueur', 'direction', 'aire') },
      corrige: '4) Or, dans un rectangle, les diagonales sont de même longueur. Ainsi OA = OB = OC.', explication: 'AC = BD, et O est le milieu de [AC] et de [BD] : les moitiés sont égales.' },
    { texte: '5) Ce qui signifie que le triangle ABC est {a} dans le cercle de {b} O, c’est-à-dire de {c} [AC].', champs: { a: mot('inscrit', 'isocèle', 'symétrique'), b: mot('centre', 'rayon', 'diamètre'), c: mot('diamètre', 'rayon', 'centre') },
      corrige: '5) Ce qui signifie que le triangle ABC est inscrit dans le cercle de centre O, c’est-à-dire de diamètre [AC].', explication: 'A, B et C sont à la même distance de O, et O est le milieu de l’hypoténuse [AC].' },
    { texte: '1) Les segments [OB], [OC] et [OA] sont des {a} du cercle, donc les triangles BAO et CAO sont {b} en {c}.', champs: { a: mot('rayons', 'diamètres', 'hauteurs'), b: mot('isocèles', 'rectangles', 'équilatéraux'), c: ['point', 'O'] },
      corrige: '1) Les segments [OB], [OC] et [OA] sont des rayons du cercle, donc les triangles BAO et CAO sont isocèles en O.', explication: 'O est le centre du cercle : OA = OB = OC.' },
    { texte: '2) Les angles à la base d’un triangle isocèle ont la même {a}. On déduit que ^ABO^ = {b}° et ^ACO^ = {c}°.', champs: { a: mot('mesure', 'longueur', 'aire'), b: ['expression', 'x'], c: ['expression', 'y'] },
      corrige: '2) Les angles à la base d’un triangle isocèle ont la même mesure. On déduit que ^ABO^ = x° et ^ACO^ = y°.', explication: 'Le triangle BAO est isocèle en O : ses angles de sommets A et B sont égaux. De même pour CAO.' },
    { texte: '3) D’autre part, la mesure de l’angle ^BAC^ vaut ( {a} )°. Dans le triangle ABC, ^ABC^ + ^BAC^ + ^ACB^ = {b}°, donc ( {c} )° = 180°.', champs: { a: ['expression', 'x+y'], b: ['nombre', '180'], c: ['expression', '2x+2y'] }, autres: [{ a: 'y+x', c: 'x+x+y+y' }, { c: '2(x+y)' }, { c: '2y+2x' }],
      corrige: '3) D’autre part, la mesure de l’angle ^BAC^ vaut (x + y)°. Dans le triangle ABC, ^ABC^ + ^BAC^ + ^ACB^ = 180°, donc (2x + 2y)° = 180°.', explication: 'La somme des angles est x + (x + y) + y = 2x + 2y.' },
    { texte: '4) En factorisant, on déduit que 2 × ( {a} ) = {b}, donc finalement ^BAC^ = {c}°.', champs: { a: ['expression', 'x+y'], b: ['nombre', '180'], c: ['nombre', '90'] }, autres: [{ a: 'y+x' }],
      corrige: '4) En factorisant, on déduit que 2 × (x + y) = 180. Donc, finalement, ^BAC^ = (x + y)° = 90°.', explication: '2x + 2y = 2 × (x + y), et la moitié de 180 est 90.' },
    { texte: '5) Ce qui signifie que le triangle ABC est {a} en {b}.', champs: { a: mot('rectangle', 'isocèle', 'équilatéral'), b: ['point', 'A'] },
      corrige: '5) Ce qui signifie que le triangle ABC est rectangle en A.', explication: 'L’angle de sommet A mesure 90°.' }
  ];

  const definir = function () {
    const g3 = MEP.g3;
    return MEP.g41.exerciceDemonstration({
      id: '4G1s2ex2',
      titre: 'Démonstrations des théorèmes',
      etapes: ETAPES,
      touches: ['x', 'y', '2', '+', '×', '(', ')'],
      lettres: ['A', 'B', 'C', 'D', 'O'],
      debut: function (etape) { return etape < 5 ? 0 : 5; },
      enTete: function (q) {
        const n = q.etape < 5 ? 1 : 2;
        return ['Démonstration n° ' + n + '. Le but est de démontrer la propriété :', MEP.html('em', {}, n === 1 ? '« Si un triangle est rectangle, alors il est inscrit dans un cercle dont le diamètre est son hypoténuse. »' : '« Si un triangle est inscrit dans un cercle et a un côté pour diamètre de ce cercle, alors il est rectangle. »'),
          n === 1 ? 'Le triangle ABC est rectangle en B et O est le milieu de [AC].' : 'O est le centre du cercle de diamètre [BC], et A est un point de ce cercle.'];
      },
      dessiner: function (zone, q) {
        const e = q.etape, svg = g3.feuille(zone, [0, 0, 720, 400], e < 5 ? 'Triangle ABC rectangle en B, O milieu de [AC]' : 'Triangle ABC inscrit dans un cercle de centre O et de diamètre [BC]', 'schema');
        if (e < 5) {
          const f = { points: { A: [200, 80], B: [200, 320], C: [520, 320], O: [360, 200] }, polygones: ['ABC'], droits: ['ABC'], marques: { AO: 2, OC: 2 }, lettres: { O: [4, -24] } };
          if (e) { f.points.D = [520, 80]; f.tirets = ['BD', 'AD', 'DC']; f.marques.BO = 2; f.marques.OD = 2; }
          if (e === 4) MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: 360, cy: 200, r: 200 }, svg).setAttribute('r', '199');
          g3.dessiner(svg, f);
        } else {
          MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: 360, cy: 205, r: 165 }, svg);
          g3.dessiner(svg, { points: { B: [195, 205], C: [525, 205], A: [303, 50], O: [360, 205] }, polygones: ['ABC'], segments: ['OA'], angles: e > 5 ? { BAO: { texte: 'x', rayon: 40 }, OAC: { texte: 'y', rayon: 54 } } : {}, lettres: { O: [0, 24] } });
        }
      },
      aide: function (zone) {
        MEP.g41.paragraphes(zone, ['Lis toute la phrase et les étapes déjà écrites : chaque étape utilise la précédente.',
          'Quadrilatères : si les diagonales se coupent en leur milieu, c’est un parallélogramme. Un parallélogramme avec un angle droit est un rectangle. Un rectangle a des diagonales de même longueur.',
          'Triangles : un triangle isocèle a deux côtés de même longueur et deux angles de même mesure. La somme des mesures des angles d’un triangle est toujours la même.',
          'Factoriser : 5a + 5b = 5 × (a + b).']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
