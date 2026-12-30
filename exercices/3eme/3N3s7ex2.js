/*
 * 3N3s7ex2.js — « Hauteur d’un triangle équilatéral »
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
    id: '3N3s7ex2',
    titre: 'Hauteur d’un triangle équilatéral',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte', 'rang', 'tronque']); },
    preparer: function (alea) { return { noms: MEP.radicaux3N3s7.noms(4, alea), moitie: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.radicaux3N3s7, s = partie.serie, q = { numero: numero, noms: numero < 3 ? s.noms : R.noms(4, alea), moitie: s.moitie };
      if (numero === 3) q.a = 2 * alea.entier(2, 10);
      if (numero === 4) q.a = alea.entier(2, 10);
      if (numero === 5) { q.rang = alea.entier(1, 3); do q.a = 3 * alea.entier(2, 10); while (!MEP.loinDuMilieu(2 * q.a / 3 + '√3', q.rang)); }
      return q;
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, T = N.slice(0, 3).join(''), C = N[2], H = N[3], CH = C + H, P = N[q.moitie], tri = P + C + H;
      const meme = function (t, l) { return t.length === 3 && l.split('').every(function (c) { return t.indexOf(c) >= 0; }); };
      const question = {
        1: function () {
          return { lignes: [T + ' est un triangle équilatéral de côté $a$, où $a$ désigne un nombre positif. On va exprimer la longueur de la hauteur [' + CH + '] issue de ' + C + ' en fonction de $a$.', 'On utilise le théorème de Pythagore dans le triangle {t}, rectangle en {s}.'], lettres: N.slice().sort(),
            x: { t: { nom: true, ecrit: N[0] + C + H, max: 3, etiquette: 'Triangle' }, s: { nom: true, ecrit: H, max: 1, etiquette: 'Sommet de l’angle droit' } },
            controle: function (r) { return r.s === H && (meme(r.t, N[0] + C + H) || meme(r.t, N[1] + C + H)) ? '' : 'faux'; },
            autres: [{ t: H + N[1] + C, s: H }], faux: [[{ t: T, s: C }, 'faux'], [{ t: N[0] + C + H, s: C }, 'faux'], [{ t: T, s: H }, 'faux']],
            explication: ['(' + CH + ') est une hauteur : elle est perpendiculaire à (' + N[0] + N[1] + '). Les triangles ' + N[0] + C + H + ' et ' + N[1] + C + H + ' sont rectangles en ' + H + '.'], figure: R.equilateral(N, { cote: 'a' }) };
        },
        2: function () {
          return { lignes: ['Dans le triangle ' + tri + ', rectangle en ' + H + ', d’après le théorème de Pythagore, on a :', '$' + P + C + '² = ' + P + H + '²+' + CH + '²$, donc $' + CH + '² = ' + P + C + '²−' + P + H + '²$', 'C’est-à-dire : $' + CH + '² = {x}²−(({y})/2)²$', 'donc $' + CH + ' = ({k}√({n}))/2$'],
            x: { x: { expr: 'a', lettres: 'a', signes: '√²', max: 4 }, y: { expr: 'a', lettres: 'a', signes: '√²', max: 4 }, k: { expr: 'a', lettres: 'a', signes: '√²', max: 4 }, n: { nombre: '3', max: 3 } }, faux: [[{ x: 'a', y: 'a', k: '3a', n: '3' }, 'faux']],
            explication: ['Dans un triangle équilatéral, la hauteur est aussi une médiane, donc $' + P + H + ' = a/2$.', '$' + CH + '² = a²−(a/2)² = a²−a²/4 = (3a²)/4$', 'donc $' + CH + ' = √((3a²)/4) = (a√3)/2$, car $a$ est positif.'], figure: R.equilateral(N, { cote: 'a' }) };
        },
        3: function () {
          const v = q.a / 2 + '√3';
          return { lignes: [T + ' est un triangle équilatéral de côté ' + q.a + '.', 'Donne la longueur exacte de la hauteur issue de ' + C + ' : $' + CH + ' = {x}$'], x: { x: { reel: v } }, faux: [[{ x: q.a + '√3' }, 'faux'], [{ x: MEP.saisi(MEP.arrondiReel(v, 2)) }, 'valeur_exacte']],
            explication: ['La hauteur d’un triangle équilatéral de côté $a$ mesure $(a√3)/2$.', '$' + CH + ' = (' + q.a + '√3)/2 = ' + v + '$'], figure: R.equilateral(N, { cote: String(q.a) }) };
        },
        4: function () {
          return { lignes: [T + ' est un triangle équilatéral de hauteur [' + CH + ']. On donne $' + CH + ' = ' + q.a + '√3$.', 'Calcule la valeur exacte du côté de ce triangle : côté = {x}'], x: { x: { reel: String(2 * q.a) } }, faux: [[{ x: String(q.a) }, 'faux']],
            explication: ['La hauteur d’un triangle équilatéral de côté $a$ mesure $(a√3)/2$.', '$(a√3)/2 = ' + q.a + '√3$, donc $a/2 = ' + q.a + '$ et $a = ' + 2 * q.a + '$'], figure: R.equilateral(N, { hauteur: q.a + '√3' }) };
        },
        5: function () {
          const v = 2 * q.a / 3 + '√3', r = ['', 'dixième', 'centième', 'millième'][q.rang], b = MEP.arrondiReel(v, q.rang), plus = MEP.arrondiReel(v, q.rang + 1), t = MEP.reel(v).tronque(q.rang);
          return { lignes: [T + ' est un triangle équilatéral de hauteur [' + CH + ']. On donne $' + CH + ' = ' + q.a + '$. Calcule le côté de ce triangle.', 'Valeur exacte : côté = {x}', 'Valeur arrondie au ' + r + ' : côté ≈ {y}'],
            x: { x: { reel: v }, y: { arrondi: v, rang: q.rang } }, faux: [[{ x: v, y: MEP.saisi(plus) }, plus.egale(b) ? 'juste' : 'rang'], [{ x: v, y: MEP.saisi(t) }, t.egale(b) ? 'juste' : 'tronque'], [{ x: MEP.saisi(plus), y: MEP.saisi(b) }, 'valeur_exacte']],
            explication: ['Si $a$ est le côté du triangle, $(a√3)/2 = ' + q.a + '$.', 'donc $a = ' + 2 * q.a + '/√3 = (' + 2 * q.a + '√3)/3 = ' + v + '$', 'côté ≈ ' + b.texte(q.rang)], figure: R.equilateral(N, { hauteur: String(q.a) }) };
        }
      };
      return [R.champs(question[q.numero]())];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Dans un triangle équilatéral, une hauteur est aussi une médiane : elle coupe le côté opposé en son milieu. Elle partage le triangle en deux triangles rectangles.',
        'Exemple : un triangle isocèle a deux côtés de longueur $7$ et une base de longueur $4$. Sa hauteur $h$ relative à la base vérifie $h² = 7²−(4/2)² = 49−4 = 45$, donc $h = √(45) = 3√5$.',
        'Pour enlever une racine au dénominateur : $10/√5 = (10×√5)/(√5×√5) = (10√5)/5 = 2√5$.', 'Utilise la touche √ pour écrire une racine carrée.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
