/*
 * 3G3s5ex4.js — « Découpages d’une boule »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '3G3s5ex4',
    titre: 'Découpages d’une boule',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    preparer: function (alea) { return { r: alea.un([60, 75, 90, 105, 120]) }; }, // rayon en dixièmes de centimètre
    tirer: function (numero, alea, partie) { const r = partie.serie.r; return { numero: numero, r: r, d: Math.round(5 * r / 9) }; },
    calculs: function (q) {
      const S = MEP.sections3G3, R = S.dix(q.r), d = S.dix(q.d), c = { V: '(4×π×' + R + '³)/3', A: 'π×(' + R + '²−' + d + '²)' };
      c.ray = '√(' + R + '²−' + d + '²)'; c.A2 = 'π×' + S.arrondi(c.ray, 2) + '²'; c.a = S.arrondi(c.A, 2);
      c.h = S.exact(R + '+' + d); c.C = '(π×' + c.h + '²×(3×' + R + '−' + c.h + '))/3'; c.c = S.arrondi(c.C, 3);
      c.K = '(' + c.a + '×' + d + ')/3'; c.K2 = '(' + c.A + ')×' + d + '/3'; c.k = S.arrondi(c.K, 3);
      c.F = c.c + '−' + c.k; c.F2 = c.C + '−' + c.K2;
      return c;
    },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, c = exo.calculs(q), R = S.lire(S.dix(q.r)), d = S.lire(S.dix(q.d)), L = S.lire;
      const un = function (calc, o, textes, avant, unite, explication, figure) { return [S.temps({ champs: { res: S.nb(calc, Object.assign({ max: 9, etiquette: 'Résultat' }, o)) }, consigne: function (champ) { return textes.map(p).concat([p([avant + ' ≈ ', S.serre([champ('res'), ' ' + unite])])]); }, explication: explication, figure: figure })]; };
      const boule = function (zone) { S.sphere(zone, q.r / 10, q.d / 10, ['O', 'H', 'A'], { cotes: [['O', 'H', d + ' cm'], ['O', 'A', R + ' cm']] }); };
      if (n === 1) return [S.temps({
        champs: { v: S.nb('4×' + S.dix(q.r) + '³/3', { pi: true, max: 9, etiquette: 'Volume exact' }), cl: S.nb(c.V + '/10', { rang: 0, etiquette: 'Volume en centilitres' }) },
        consigne: function (champ) { return [p('Une boule de centre O a pour rayon ' + R + ' cm.'), p(['Valeur exacte de son volume : ', S.serre(['V = ', champ('v'), ' cm³'])]), p(['Volume arrondi au centilitre : ', S.serre(['V ≈ ', champ('cl'), ' cL'])])]; },
        explication: [S.f('V = 4/3×π×' + S.dix(q.r) + '³ = ' + S.exact('4×' + S.dix(q.r) + '³/3') + 'π'), '1 cL = 10 cm³, donc V ≈ ' + S.montrer(c.V + '/10', 0) + ' cL.'],
        figure: function (zone) { MEP.dessinerSolide(S.svg(zone, 'Boule de centre O', 420, 380), MEP.solide('sphere', { rayon: 3 }), { vue: [0, 18], points: { O: 'centre', A: ['cercle', 'centre', 0] }, segments: [['O', 'A']], cotes: [['O', 'A', R + ' cm']] }); }
      })];
      if (n === 2) return un(c.A, { rang: 2, aussi: [c.A2] }, ['On coupe la boule de rayon ' + R + ' cm par un plan. La section est un disque de centre H, avec OH = ' + d + ' cm.', 'Calcule l’aire de ce disque, arrondie au centième.'], 'Aire', 'cm²', ['Le triangle OHA est rectangle en H : HA² = OA² − OH².', S.f('"Aire" = π×HA² = ' + c.A), 'Aire ≈ ' + L(c.a) + ' cm².'], boule);
      if (n === 3) return un(c.C, { rang: 3 }, ['On enlève la petite partie de la boule. Il reste une calotte sphérique de hauteur h = R + OH, avec R = ' + R + ' cm et OH = ' + d + ' cm.', ['Volume d’une calotte de hauteur h : ', S.f('V = (π×h²×(3×R−h))/3')], 'Calcule le volume de cette calotte, arrondi au millième.'], 'Volume', 'cm³', ['h = ' + R + ' + ' + d + ' = ' + L(c.h) + ' cm', S.f('V = ' + c.C), 'V ≈ ' + L(c.c) + ' cm³.'], function (zone) { S.calotte(zone, q.r, q.d, false); });
      if (n === 4) return un(c.K, { rang: 3, aussi: [c.K2] }, ['On fait tourner le triangle OHA autour de (OH) : on obtient un cône de sommet O. L’aire de sa base est d’environ ' + L(c.a) + ' cm² et OH = ' + d + ' cm.', 'Calcule le volume de ce cône, arrondi au millième de cm³ (c’est-à-dire au mm³).'], 'Volume', 'cm³', ['Volume d’un cône : aire de la base × hauteur ÷ 3.', S.f('V = (' + c.a + '×' + S.dix(q.d) + ')/3'), 'V ≈ ' + L(c.k) + ' cm³.'], function (zone) { S.calotte(zone, q.r, q.d, true); });
      return un(c.F, { rang: 3, aussi: [c.F2] }, ['On creuse ce cône dans la calotte. Volume de la calotte : environ ' + L(c.c) + ' cm³. Volume du cône : environ ' + L(c.k) + ' cm³.', 'Calcule le volume du solide restant, au millième.'], 'Volume restant', 'cm³', [S.f(c.c + '−' + c.k + ' = ' + S.exact(c.F)), 'Le volume restant est d’environ ' + L(S.exact(c.F)) + ' cm³.'], function (zone) { S.calotte(zone, q.r, q.d, true); });
    },
    aide: function (zone) {
      const S = MEP.sections3G3, g = MEP.html('div');
      S.aide(zone, [['Volume d’une boule de rayon r : ', S.f('V = 4/3×π×r³'), '. Exemple : pour r = 3 cm, la valeur exacte est 36π cm³, soit environ 113,1 cm³ ou 11 cL (1 cL = 10 cm³).']]);
      zone.append(g);
      S.sphere(g, 5, 3, ['C', 'I', 'M'], { cotes: [['C', 'I', '3 cm'], ['C', 'M', '5 cm']] });
      S.aide(zone, [['Le triangle CIM est rectangle en I : ', S.f('IM² = 5²−3² = 16'), '. L’aire du disque de rayon [IM] est ', S.f('π×16'), ', soit environ 50,27 cm².'], 'Volume d’un cône : aire de la base × hauteur ÷ 3. Quand on creuse un solide, on soustrait le volume enlevé.', 'Dans la formule de la calotte, remplace chaque lettre par sa valeur et respecte les priorités : le carré d’abord, puis la parenthèse.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
