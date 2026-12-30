/*
 * 3G3s5ex6.js — « Cônes de liquide (bis) »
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
    id: '3G3s5ex6',
    titre: 'Cônes de liquide (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    VERRES: [[300, 1100], [325, 1300], [425, 650], [350, 800], [400, 1000], [500, 400]], // rayon et hauteur, en centièmes de centimètre
    // Verre rempli aux n cinquièmes de sa hauteur ; v : volume du liquide, en cL.
    preparer: function (alea) {
      const S = MEP.sections3G3, l = [];
      exo.VERRES.forEach(function (x) { [2, 3, 4].forEach(function (n) {
        const s = { r: x[0], h: x[1], n: n }, brut = '(π×(' + S.dix(x[0], 2) + '×' + n + '/5)²×' + S.dix(x[1], 2) + '×' + n + '/5)/30';
        s.v = S.arrondi(brut, 1); s.V = S.arrondi(exo.grand(s), 0); s.H = S.arrondi(exo.hauteur(s), 1);
        if (MEP.loinDuMilieu(brut, 1) && MEP.loinDuMilieu(exo.grand(s), 0) && MEP.loinDuMilieu(exo.hauteur(s), 1)) l.push(s);
      }); });
      return alea.un(l);
    },
    grand: function (s) { return '10×' + s.v + '×125/' + s.n * s.n * s.n; },
    hauteur: function (s) { return '(3×' + s.V + ')/(π×' + MEP.sections3G3.dix(s.r, 2) + '²)'; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, m = { 2: 'deux cinquièmes', 3: 'trois cinquièmes', 4: 'quatre cinquièmes' }[q.n], n3 = q.n * q.n * q.n, L = S.lire, d = S.exact('2×' + S.dix(q.r, 2));
      const figure = function (zone) { S.verre(S.svg(zone, 'Verre conique rempli aux ' + m + ' de sa hauteur', 420, 400), q.r / 100, q.h / 100, q.n / 5, n < 4 ? ['', 'h', 'liquide'] : [L(d) + ' cm', n === 4 ? 'h' : L(q.H) + ' cm', 'liquide']); };
      const debut = 'Un verre conique est rempli jusqu’aux ' + m + ' de sa hauteur.';
      return [S.temps([,
        { champs: { a: S.nb(5, { max: 5, etiquette: 'Numérateur' }), b: S.nb(q.n, { max: 5, etiquette: 'Dénominateur' }) }, fractions: [{ champs: ['a', 'b'], valeur: [5, q.n] }], consigne: function (champ) { return [p(debut), p(['Le verre est un agrandissement du cône de liquide, de coefficient ', S.f('{a}/{b}', champ), ' .']), p('Écris une fraction irréductible.')]; }, explication: ['La hauteur du liquide est ' + m + ' de celle du verre. Pour passer du liquide au verre, on multiplie donc par l’inverse :', S.f('5/' + q.n)], figure: figure },
        { champs: { a: S.nb(125, { max: 5, etiquette: 'Numérateur' }), b: S.nb(n3, { max: 5, etiquette: 'Dénominateur' }) }, fractions: [{ champs: ['a', 'b'], valeur: [125, n3] }], consigne: function (champ) { return [p(debut), p(['Le coefficient d’agrandissement est ', S.f('5/' + q.n), '. Le volume du liquide est donc multiplié par ', S.f('{a}/{b}', champ), ' .']), p('Écris une fraction irréductible.')]; }, explication: ['Dans un agrandissement de coefficient k, les volumes sont multipliés par k³.', S.f('(5/' + q.n + ')³ = 125/' + n3)], figure: figure },
        { champs: { cm: S.nb('10×' + q.v, { etiquette: 'Volume du liquide' }), V: S.nb(exo.grand(q), { rang: 0, etiquette: 'Volume du verre' }) }, consigne: function (champ) { return [p([debut + ' Il contient ' + L(q.v) + ' cL de liquide. Le volume du verre est égal à ', S.f('125/' + n3), ' de celui du liquide.']), p([L(q.v) + ' cL = ', S.serre([champ('cm'), ' cm³'])]), p(['Volume du verre, arrondi au cm³ : ', S.serre([champ('V'), ' cm³'])])]; }, explication: ['1 cL = 10 cm³, donc ' + L(q.v) + ' cL = ' + L(S.exact('10×' + q.v)) + ' cm³.', S.f('V = ' + S.exact('10×' + q.v) + '×125/' + n3), 'V ≈ ' + L(q.V) + ' cm³.'], figure: figure },
        { champs: { h: S.nb(exo.hauteur(q), { rang: 1, etiquette: 'Hauteur du verre' }) }, consigne: function (champ) { return [p('Le verre a un volume de ' + L(q.V) + ' cm³ et un diamètre de ' + L(d) + ' cm.'), p('Calcule sa hauteur h, arrondie au dixième.'), p(['h ≈ ', S.serre([champ('h'), ' cm'])])]; }, explication: ['Rayon : ' + L(d) + ' ÷ 2 = ' + L(S.dix(q.r, 2)) + ' cm.', S.f('V = (π×r²×h)/3'), S.f('h = ' + exo.hauteur(q)), 'h ≈ ' + L(q.H) + ' cm.'], figure: figure },
        { champs: { h: S.nb(q.H + '×' + q.n + '/5', { rang: 1, aussi: [exo.hauteur(q) + '×' + q.n + '/5'], etiquette: 'Hauteur du liquide' }) }, consigne: function (champ) { return [p('Le verre a une hauteur de ' + L(q.H) + ' cm. Il est rempli jusqu’aux ' + m + ' de sa hauteur.'), p('Calcule la hauteur du liquide. Arrondis au millimètre si c’est nécessaire.'), p(['Hauteur du liquide : ', S.serre([champ('h'), ' cm'])])]; }, explication: [S.f(q.H + '×' + q.n + '/5 = ' + S.exact(q.H + '×' + q.n + '/5')), 'La hauteur du liquide est ' + S.montrer(q.H + '×' + q.n + '/5', 1) + ' cm' + (MEP.reel(q.H + '×' + q.n + '/5').egale(MEP.reel(S.arrondi(q.H + '×' + q.n + '/5', 1))) ? '.' : ' au millimètre près.')], figure: figure }
      ][n])];
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['Exemple : un verre est rempli au tiers de sa hauteur. La hauteur du verre est donc 3 fois celle du liquide : le verre est un agrandissement du cône de liquide, de coefficient 3.', ['Dans un agrandissement de coefficient k, les volumes sont multipliés par k³. Ici, ', S.f('3³ = 27'), '. Pour une fraction, on élève au cube le numérateur et le dénominateur : ', S.f('(7/2)³ = 343/8'), '.'],
        '1 L = 1 dm³ = 1 000 cm³ et 1 L = 100 cL, donc 1 cL = 10 cm³.', ['Volume d’un cône : ', S.f('V = (π×r²×h)/3'), ', donc ', S.f('h = (3×V)/(π×r²)'), '.'], 'Attention : r est le rayon, pas le diamètre.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
