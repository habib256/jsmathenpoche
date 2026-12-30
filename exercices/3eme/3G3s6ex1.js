/*
 * 3G3s6ex1.js — « Tronc de cône »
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
    id: '3G3s6ex1',
    titre: 'Tronc de cône',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'expressions', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    outilsPour: function (q) { return q.numero < 3 ? [] : q.numero === 3 ? ['brouillon'] : ['calculatrice-scientifique', 'brouillon']; },
    calculatrice: { avec: ['π', '²', '^', '√'] },
    brouillon: { lettres: ['h'] },
    tirer: function (numero) { return { numero: numero }; }, // verre fixe : hauteur 12 cm, diamètres 7 cm et 5 cm
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, figure = function (zone) { exo.dessiner(zone, n); };
      const verre = 'Un verre a la forme d’un tronc de cône de hauteur 12 cm. Son ouverture est un disque de centre O et de diamètre 7 cm ; son fond, un disque de centre O’ et de diamètre 5 cm.', cone = 'On prolonge le verre pour former un cône de sommet S. On note h la longueur SO, en cm.';
      return [S.temps([,
        { champs: { a: S.nb(5, { max: 5, etiquette: 'Numérateur' }), b: S.nb(7, { max: 5, etiquette: 'Dénominateur' }) }, fractions: [{ champs: ['a', 'b'], valeur: [5, 7] }], consigne: function (champ) { return [p(verre), p('On prolonge le verre pour former un cône de sommet S.'), p(['Le petit cône, de base le fond du verre, est une réduction du grand cône, de coefficient ', S.f('{a}/{b}', champ), ' .']), p('Écris une fraction irréductible.')]; }, explication: ['Le coefficient est le quotient des diamètres (ou des rayons) des deux bases :', S.f('5/7')], figure: figure },
        { lettres: ['h'], champs: { e: S.expr('h−12', { etiquette: 'Longueur SO’' }) }, autresJustes: [{ e: '−12+h' }], consigne: function (champ) { return [p('Le verre a une hauteur OO’ = 12 cm. ' + cone), p('Exprime SO’ en fonction de h.'), p(['SO’ = ', champ('e')])]; }, explication: ['O’ est sur le segment [SO], donc SO’ = SO − OO’ = h − 12.'], figure: figure },
        { lettres: ['h'], champs: { num: S.expr('h−12', { etiquette: 'Numérateur' }), den: S.expr('h', { etiquette: 'Dénominateur' }) }, autresJustes: [{ num: '−12+h', den: 'h' }], consigne: function (champ) { return [p('SO = h et SO’ = h − 12. Le petit cône est une réduction du grand cône, de coefficient SO’/SO.'), p('Complète l’équation vérifiée par h.'), p([S.f('{num}/{den}', champ), S.f(' = 5/7')])]; }, explication: [S.f('SO’/SO = 5/7'), 'On remplace SO’ par h − 12 et SO par h :', S.f('(h−12)/h = 5/7')], figure: figure },
        { champs: { h: S.nb(42, { etiquette: 'Valeur de h' }) }, consigne: function (champ) { return [p(['La longueur h vérifie l’équation ', S.f('(h−12)/h = 5/7'), '. Résous cette équation au brouillon.']), p(['h = ', S.serre([champ('h'), ' cm'])])]; }, explication: ['Produits en croix :', S.f('7×(h−12) = 5×h'), S.f('7×h−84 = 5×h'), S.f('2×h = 84'), 'h = 42 cm.'], figure: figure },
        { sans: ['tronque'], champs: { v: S.nb('(π×(3,5²×42−2,5²×30))/30', { rang: 0, etiquette: 'Volume du verre' }) }, consigne: function (champ) { return [p('SO = 42 cm et OO’ = 12 cm. L’ouverture du verre a un diamètre de 7 cm, son fond un diamètre de 5 cm.'), p('Calcule le volume du verre, arrondi au centilitre.'), p(['Volume du verre ≈ ', S.serre([champ('v'), ' cL'])])]; }, explication: ['SO’ = 42 − 12 = 30 cm. Volume du verre = grand cône − petit cône.', S.f('V = (π×3,5²×42)/3−(π×2,5²×30)/3'), S.f('V = 171,5π−62,5π = 109π'), 'V ≈ 342 cm³. Or 1 cL = 10 cm³, donc V ≈ 34 cL.'], figure: figure }
      ][n])];
    },
    // Dessin raccourci : le vrai cône (hauteur 42 cm) serait très étroit.
    dessiner: function (zone, n) {
      const S = MEP.sections3G3, svg = S.svg(zone, 'Verre en tronc de cône, prolongé jusqu’au sommet S', 420, 470), z = 9 * 5 / 7;
      MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: 3.5, hauteur: 9, renverse: true }), { vue: [0, 16], section: { plan: { hauteur: z } }, points: { S: [0, 0, 0], O: [0, 0, 9], 'O’': [0, 0, z], _A: [-3.5, 0, 9], _B: [3.5, 0, 9], _C: [-2.5, 0, z], _D: [2.5, 0, z], _a: [-3.5, 0, 10.8], _b: [3.5, 0, 10.8], _c: [4.3, 0, z], _d: [4.3, 0, 9], _e: [-4.4, 0, 0], _f: [-4.4, 0, 9] },
        cadrer: ['_a', '_b', '_c', '_e'], segments: [['O', '_B'], ['O’', '_D'], ['S', 'O']], cotes: [['_a', '_b', '7 cm', 'fin', 'haut'], ['_c', '_d', '12 cm', 'fin', 'droite']].concat(n > 1 ? [['_e', '_f', n < 5 ? 'h' : '42 cm', 'fin', 'gauche']] : []) });
      zone.append(S.p('Le fond du verre a un diamètre de 5 cm. La figure n’est pas à l’échelle.'));
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['La section d’un cône par un plan parallèle à sa base donne un petit cône, réduction du grand. Le coefficient de réduction est le quotient de deux longueurs qui se correspondent : rayons, diamètres ou hauteurs.', ['Exemple : le grand cône a pour hauteur x, et la base du petit est 6 cm plus près du sommet. La hauteur du petit cône est donc x − 6. Si le coefficient est ', S.f('3/5'), ', alors :'],
        S.f('(x−6)/x = 3/5'), ['Avec les produits en croix : ', S.f('5×(x−6) = 3×x'), ', d’où ', S.f('2×x = 30'), ' et x = 15.'], 'Volume du tronc de cône = volume du grand cône − volume du petit cône. Volume d’un cône : π × rayon² × hauteur ÷ 3. Un rayon est la moitié d’un diamètre, et 1 cL = 10 cm³.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
