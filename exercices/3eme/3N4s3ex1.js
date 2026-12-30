/*
 * 3N4s3ex1.js — « Mise en système »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s3ex1',
    titre: 'Mise en système',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques([]); },
    get messages() { return S().messages(['faux', 'signe', 'inverse', 'droite', 'roles']); },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    tirer: function (numero, alea, partie) {
      const s = S(), n = partie.serie[numero - 1], l = s.lettres(alea), x = l[0], y = l[1], X = '$' + x + '$', Y = '$' + y + '$', e = function (a, b) { return alea.entier(a, b); };
      const v = [null, [2, 9, function () { return [10 * e(3, 6), 10 * e(3, 6)]; }, 2], [2, 6, function () { return [e(3, 6), e(3, 6)]; }, 0], [2, 14, function () { return [e(12, 21), e(12, 21)]; }, 0], null, [2, 9, function () { return [e(32, 71), e(32, 71)]; }, 2]][n];
      const t = s.jusqua(function () {
        if (n === 4) { const b1 = e(2, 7), b2 = e(2, 7), p = [e(12, 21), 100 * e(12, 21)]; return { a1: b1, b1: e(2, 7) * e(8, 11) * 10, a2: b2, b2: e(2, 7) * e(8, 11) * 10, x: p[1], y: p[0], rang: 2 }; }
        const p = v[2](); return { a1: e(v[0], v[1]), b1: e(v[0], v[1]), a2: e(v[0], v[1]), b2: e(v[0], v[1]), x: p[0], y: p[1], rang: v[3] };
      }, function (u) { return u.x !== u.y && new Set([u.a1, u.b1, u.a2, u.b2]).size === 4 && u.a1 * u.b2 !== u.a2 * u.b1 && u.a1 * u.x + u.b1 * u.y !== u.a2 * u.x + u.b2 * u.y; });
      const c1 = s.d(t.a1 * t.x + t.b1 * t.y, t.rang), c2 = s.d(t.a2 * t.x + t.b2 * t.y, t.rang), eu = function (a, b) { return s.euros(a * t.x + b * t.y); }, p1 = eu(t.a1, t.b1), p2 = eu(t.a2, t.b2);
      const texte = [null,
        ['Amandine achète ' + t.a1 + ' croissants et ' + t.b1 + ' chocolatines pour ' + p1 + '. Sarah achète ' + t.a2 + ' croissants et ' + t.b2 + ' chocolatines pour ' + p2 + '.', 'On note ' + X + ' le prix d’un croissant et ' + Y + ' le prix d’une chocolatine, en euros.'],
        ['À la confiserie K-Lori, Alice achète ' + t.a1 + ' sachets de bonbons à la menthe et ' + t.b1 + ' sachets de bonbons à la fraise, soit un total de ' + c1 + ' bonbons. Nadia achète ' + t.a2 + ' sachets de bonbons à la menthe et ' + t.b2 + ' sachets de bonbons à la fraise, soit un total de ' + c2 + ' bonbons.', 'On note ' + X + ' le nombre de bonbons d’un sachet à la menthe et ' + Y + ' le nombre de bonbons d’un sachet à la fraise.'],
        ['Lucien pèse des billes. ' + t.a1 + ' billes rouges et ' + t.b1 + ' billes vertes ont une masse totale de ' + c1 + ' g. ' + t.a2 + ' billes rouges et ' + t.b2 + ' billes vertes ont une masse totale de ' + c2 + ' g.', 'On note ' + X + ' la masse d’une bille rouge et ' + Y + ' la masse d’une bille verte, en grammes.'],
        ['Le prix de la location d’une voiture dépend du nombre de jours de location et du nombre de kilomètres parcourus. Anaïs a loué une voiture pendant ' + t.a1 + ' jours, a parcouru ' + t.b1 + ' km et a payé ' + p1 + '. Christopher a loué la même voiture pendant ' + t.a2 + ' jours, a parcouru ' + t.b2 + ' km et a payé ' + p2 + '.', 'On note ' + X + ' le prix d’une journée de location et ' + Y + ' le prix d’un kilomètre parcouru, en euros.'],
        ['Un fleuriste vend deux bouquets. Le premier est composé de ' + t.a1 + ' iris et de ' + t.b1 + ' roses, et coûte ' + p1 + '. Le second est composé de ' + t.a2 + ' iris et de ' + t.b2 + ' roses, et coûte ' + p2 + '.', 'On note ' + X + ' le prix d’un iris et ' + Y + ' le prix d’une rose, en euros.']][n];
      const q = function (a, b, c, d, f, g) { return [s.eq(a, x, b, y, c), s.eq(d, x, f, y, g)]; }, bon = q(t.a1, t.b1, c1, t.a2, t.b2, c2);
      const tous = [bon, q(t.a1, t.b1, c1, t.a2, -t.b2, c2), q(t.b1, t.a1, c1, t.b2, t.a2, c2), q(t.a1, t.b1, c2, t.a2, t.b2, c1), q(t.a1, -t.b1, c1, t.a2, -t.b2, c2), q(c1, t.b1, t.a1, c2, t.b2, t.a2)];
      return { lettres: l, bas: texte.concat('Quel système traduit cette situation ?'), choix: alea.melange([0, 1, 2, 3, 4, 5]).map(function (i) { return ['p' + i, tous[i]]; }), bon: 'p0', colonnes: 1, diag: { p1: 'signe', p2: 'inverse', p3: 'droite', p4: 'signe', p5: 'roles' },
        textes: { signe: 'Les deux quantités s’ajoutent !', inverse: 'Tu as échangé ' + x + ' et ' + y + ' !', droite: 'Tu as échangé les deux totaux !', roles: 'Le total doit être seul dans un membre !' },
        corr: ['Chaque phrase se traduit par une équation. $' + t.a1 + x + '$ et $' + t.b1 + y + '$ s’ajoutent pour donner ' + c1 + ' ; $' + t.a2 + x + '$ et $' + t.b2 + y + '$ s’ajoutent pour donner ' + c2 + ' :', { s: bon }] };
    },
    aide: function (zone) {
      S().aide(zone, ['Chaque phrase de l’énoncé donne une équation.', 'Exemple : 10 entrées d’adulte et 20 entrées d’enfant coûtent 190 €. 11 entrées d’adulte et 25 entrées d’enfant coûtent 224 €.', 'On note $m$ le prix d’une entrée d’adulte et $n$ le prix d’une entrée d’enfant, en euros :', { s: ['10m+20n = 190', '11m+25n = 224'] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
