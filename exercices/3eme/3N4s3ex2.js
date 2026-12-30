/*
 * 3N4s3ex2.js — « Problèmes en deux temps »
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
    id: '3N4s3ex2',
    titre: 'Problèmes en deux temps',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'inverse', 'une_fausse']); },
    // Cinq problèmes : on résout le système (questions impaires), puis on répond au problème qu'il traduit (questions paires).
    // Type 1 : y isolable (substitution) ; type 2 : combinaison. Les trois premiers problèmes mêlent les deux types.
    preparer: function (alea) {
      const s = S(), e = function (a, b) { return alea.entier(a, b); }, rang = [0, e(0, 2), e(0, 2)], types = alea.un([[1, 1, 2], [1, 2, 1], [2, 1, 1], [2, 2, 1], [2, 1, 2], [1, 2, 2]]);
      const serie = types.map(function (type) { rang[type] = (rang[type] + 1) % 3; return exo.probleme(alea, type, rang[type]); });
      const prix = function (a, b, c, d) { return function () { return { x: 10 * e(a, b), y: 10 * e(c, d) }; }; };
      const n = alea.un(['pommes', 'cahiers', 'feutres']), k = alea.un([2, 5, 10]), t = s.quatre(alea, 2, 7, prix(15, 25, 15, 25)), l = s.lettres(alea), c = s.centimes(t, l[0], l[1]), A = s.achats[n], maj = function (x) { return 'le ' + x; };
      const lot = function (a, b) { return a + ' ' + A[0] + ' et ' + b + ' ' + A[1]; }, C2 = t.a2 * t.x + t.b2 * t.y;
      serie.push({ l: l, c: c, type: 2, texte: [lot(t.a1, t.b1) + ' coûtent ' + c.p1 + '.', lot(k * t.a2, k * t.b2) + ' coûtent ' + s.euros(k * C2) + '.', 'Calcule ' + maj(A[2]) + ' et ' + maj(A[3]) + '.'], champs: [A[2], A[3]], unite: ' €',
        plus: ['La seconde phrase se traduit par $' + s.eq(k * t.a2, l[0], k * t.b2, l[1], s.d(k * C2, 2)) + '$. On divise ses deux membres par ' + k + ' : on obtient la seconde équation du système.'] });
      const k2 = e(2, 15), m = k2 < 6 ? 'cd' : k2 < 11 ? 'gaufres' : 'maillots', B = s.achats[m], t2 = s.quatre(alea, 2, 7, m === 'cd' ? function () { return { x: 100 * e(5, 10), y: 100 * e(5, 10) }; } : m === 'gaufres' ? function () { return { x: 100 * e(3, 6), y: 100 * e(3, 6) }; } : function () { return { x: 100 * e(5, 10), y: 100 * e(10, 19) }; });
      const l2 = s.lettres(alea), c3 = s.centimes(t2, l2[0], l2[1]), total = t2.a2 * t2.x + t2.b2 * t2.y;
      serie.push({ l: l2, c: c3, type: 2, texte: [t2.a1 + ' ' + B[0] + ' et ' + t2.b1 + ' ' + B[1] + ' coûtent ' + c3.p1 + '.', t2.a2 + ' ' + B[0] + ', ' + t2.b2 + ' ' + B[1] + ' et ' + B[4] + ' à ' + k2 + ' € coûtent ' + s.euros(total + 100 * k2) + '.', 'Calcule ' + maj(B[2]) + ' et ' + maj(B[3]) + '.'], champs: [B[2], B[3]], unite: ' €',
        plus: ['La seconde phrase se traduit par $' + s.l([[t2.a2, l2[0]], [t2.b2, l2[1]], [k2, '']]) + ' = ' + (total / 100 + k2) + '$. On soustrait ' + k2 + ' aux deux membres : on obtient la seconde équation du système.'] });
      return serie;
    },
    probleme: function (alea, type, rang) {
      const s = S(), e = function (a, b) { return alea.entier(a, b); }, l = s.lettres(alea), t = { l: l, type: type, unite: '', plus: [] }, noter = function (c) { t.c = s.centimes(c, l[0], l[1]); return t.c; };
      if (type === 1) { // x + y = c1 et a2 x + b2 y = c2 : les prix ou les masses sont les coefficients
        const f = [function () { return { a2: 10 * e(5, 9), b2: 10 * e(5, 9), x: e(2, 12), y: e(1, 11) }; }, function () { return { a2: 100 * e(10, 30), b2: 100 * e(10, 30), x: e(5, 20), y: e(5, 20) }; }, function () { return { a2: 20, b2: 50, x: e(16, 30), y: e(16, 30) }; }][rang];
        const v = s.jusqua(f, function (u) { return u.x !== u.y && Math.abs(u.a2 - u.b2) > (rang === 1 ? 100 : 0); }), c1 = v.x + v.y, c2 = v.a2 * v.x + v.b2 * v.y;
        t.c = { x: s.n(v.x), y: s.n(v.y), equations: [s.eq(1, l[0], 1, l[1], c1), s.eq(s.d(v.a2, 2), l[0], s.d(v.b2, 2), l[1], s.d(c2, 2))] };
        if (rang === 0) { t.texte = ['Un bouquet, d’une valeur de ' + s.euros(c2) + ', est composé d’iris et de roses. Ce bouquet comporte ' + c1 + ' fleurs.', 'Sachant qu’un iris coûte ' + s.euros(v.a2) + ' et qu’une rose coûte ' + s.euros(v.b2) + ', combien d’iris et de roses y a-t-il dans ce bouquet ?']; t.champs = ['nombre d’iris', 'nombre de roses']; }
        else if (rang === 1) { t.texte = ['On a posé sur une balance des billes rouges et des billes vertes, soit un total de ' + c1 + ' billes. La masse totale des billes est ' + c2 / 100 + ' g.', 'Sachant qu’une bille rouge pèse ' + v.a2 / 100 + ' g et qu’une bille verte pèse ' + v.b2 / 100 + ' g, combien de billes rouges et de billes vertes y a-t-il sur la balance ?']; t.champs = ['nombre de billes rouges', 'nombre de billes vertes']; }
        else { t.texte = ['La tirelire d’Albert contient ' + c1 + ' pièces, les unes de 0,20 € et les autres de 0,50 €.', 'Sachant que la somme contenue dans la tirelire est ' + s.euros(c2) + ', combien y a-t-il de pièces de chaque sorte ?']; t.champs = ['nombre de pièces de 0,20 €', 'nombre de pièces de 0,50 €']; }
      } else if (rang === 0) {
        const v = s.quatre(alea, 2, 10, function () { return { x: 100 * e(4, 14), y: 100 * e(4, 14) }; }), c = noter(v);
        t.texte = ['Alice achète ' + v.a1 + ' sachets de bonbons à la menthe et ' + v.b1 + ' sachets de bonbons à la fraise, soit un total de ' + c.c1 + ' bonbons. Samir achète ' + v.a2 + ' sachets de bonbons à la menthe et ' + v.b2 + ' sachets de bonbons à la fraise, soit un total de ' + c.c2 + ' bonbons.', 'Combien y a-t-il de bonbons à la menthe par sachet ? Combien y a-t-il de bonbons à la fraise par sachet ?'];
        t.champs = ['nombre de bonbons d’un sachet à la menthe', 'nombre de bonbons d’un sachet à la fraise'];
      } else if (rang === 1) {
        const v = s.quatre(alea, 2, 8, function () { return { x: 10 * e(2, 9), y: 10 * e(2, 9) }; }), c = noter(v), A = s.achats.croissants;
        t.texte = ['Amandine achète ' + v.a1 + ' croissants et ' + v.b1 + ' chocolatines pour ' + c.p1 + '. Sarah achète ' + v.a2 + ' croissants et ' + v.b2 + ' chocolatines pour ' + c.p2 + '.', 'Combien coûte un croissant ? Combien coûte une chocolatine ?'];
        t.champs = [A[2], A[3]]; t.unite = ' €';
      } else {
        const v = s.jusqua(function () { const b1 = e(2, 6), b2 = e(2, 6); return { a1: 10 * e(5, 9) * b1, b1: b1, a2: 10 * e(5, 9) * b2, b2: b2, x: e(12, 25), y: 100 * e(15, 30) }; }, function (u) { return u.b1 % u.b2 !== 0 && u.b2 % u.b1 !== 0 && u.a1 !== u.a2 && u.a1 * u.b2 !== u.a2 * u.b1 && u.a1 * u.x + u.b1 * u.y !== u.a2 * u.x + u.b2 * u.y; }), c = noter(v);
        t.texte = ['Dans une agence, le prix de la location d’une voiture dépend du nombre de jours de location et du nombre de kilomètres parcourus. Anaïs a loué une voiture pendant ' + v.b1 + ' jours, a parcouru ' + v.a1 + ' km et a payé ' + c.p1 + '. Christopher a loué la même voiture pendant ' + v.b2 + ' jours, a parcouru ' + v.a2 + ' km et a payé ' + c.p2 + '.', 'Quel est le prix par kilomètre parcouru ? Quel est le prix par jour de location ?'];
        t.champs = ['prix par kilomètre parcouru', 'prix par jour de location']; t.unite = ' €';
      }
      return t;
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie[Math.floor((numero - 1) / 2)], x = t.l[0], y = t.l[1], c = t.c, maj = function (m) { return m[0].toUpperCase() + m.slice(1); };
      if (numero % 2) return s.questionSysteme(x, y, c.x, c.y, c.equations, t.type === 1 ? { methode: 'substitution' } : { elimine: y });
      return { lettres: t.l, nombres: true, couple: ['x', 'y'], bas: ['On a trouvé précédemment que le couple (' + c.x + ' ; ' + c.y + ') est solution de ce système :', { s: c.equations }, 'Utilise ce résultat pour résoudre le problème suivant.'].concat(t.texte, [maj(t.champs[0]) + ' : {x}' + t.unite, maj(t.champs[1]) + ' : {y}' + t.unite]),
        champs: s.champsCouple(x, y, c.x, c.y).map(function (f, i) { f.e = maj(t.champs[i]); return f; }),
        corr: ['On note $' + x + '$ le ' + t.champs[0] + ' et $' + y + '$ le ' + t.champs[1] + '. Le problème se traduit alors par le système :', { s: c.equations }].concat(t.plus, [maj(t.champs[0]) + ' : ' + c.x + t.unite + '. ' + maj(t.champs[1]) + ' : ' + c.y + t.unite + '.']) };
    },
    aide: function (zone) {
      S().aide(zone, ['Pour résoudre le système, travaille au brouillon, par substitution ou par combinaison. Exemple :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] },
        'Pour résoudre le problème, choisis ce que représente chaque lettre, puis traduis chaque phrase par une équation : tu dois retrouver le système.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
