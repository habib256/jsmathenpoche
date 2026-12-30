/*
 * 3N4s2ex3.js — « Combinaison (assisté) »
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
    id: '3N4s2ex3',
    titre: 'Combinaison (assisté)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'gauche', 'droite', 'non_multiplie', 'non_reduite', 'valeur']); },
    // Deux systèmes, cinq questions chacun : multiplier, ajouter, réduire, trouver le premier nombre, puis le second.
    preparer: function (alea) {
      const s = S(), t = s.jusqua(function () {
        const e = function (a, b) { return alea.entier(a, b); }, a1 = e(2, 6), x = e(1, 5), b1 = e(2, 4), y = e(1, 4), n = e(2, 3), a2 = e(3, 6), b2 = -n * b1;
        return { a1: a1, b1: b1, c1: a1 * x + b1 * y, a2: a2, b2: b2, c2: a2 * x + b2 * y, x: x, y: y, m1: n, m2: 1 };
      }, function (u) { return u.a1 !== u.b1 && u.a1 !== u.a2 && u.a2 !== u.b1 && u.a2 !== -u.b2 && u.c2 && u.a2 !== Math.abs(u.c2) && u.b2 !== -Math.abs(u.c2); }), v = s.combinaison(alea);
      return [Object.assign(t, { l: s.lettres(alea) }), Object.assign(v, { l: s.lettres(alea), m1: -v.b2, m2: v.b1 })];
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie[numero < 6 ? 0 : 1], etape = (numero - 1) % 5, x = t.l[0], y = t.l[1], systeme = s.equations(t, x, y), double = t.m2 !== 1;
      const A = [t.m1 * t.a1, t.m1 * t.b1, t.m1 * t.c1], B = [t.m2 * t.a2, t.m2 * t.b2, t.m2 * t.c2], fois = s.n(t.m1), autre = s.n(t.m2);
      const g = function (r) { return s.l([[r[0], x], [r[1], y]]); }, somme = function (p, q) { return s.l([[p[0], x], [q[0], x], [p[1], y], [q[1], y]]) + ' = ' + s.l([[p[2], ''], [q[2], '']]); };
      const but = 'On cherche le couple de nombres $(' + x + ' ; ' + y + ')$ solution de ce système :', q = { lettres: t.l, nombres: false, textes: {} }, reduite = s.mono(A[0] + B[0], x) + ' = ' + s.n(A[2] + B[2]);
      const dit = 'multiplié la première équation par ' + fois + (double ? ' et la seconde par ' + autre : '');
      if (etape === 0) {
        q.bas = [but, { s: systeme }, 'Réécris la première équation en multipliant ses deux membres par ' + fois + ' :', '{g1} = {d1}'];
        q.champs = [{ n: 'g1', g: 'e', v: g(A), e: 'Première équation, membre de gauche', f: 'gauche', max: 10, p: [['valeur', g([A[0], t.b1])]] }, { n: 'd1', g: 'n', v: s.n(A[2]), e: 'Première équation, membre de droite', f: 'droite', max: 5, p: [['non_multiplie', s.n(t.c1)]] }];
        if (double) {
          q.bas.push('Réécris la seconde équation en multipliant ses deux membres par ' + autre + ' :', '{g2} = {d2}');
          q.champs.push({ n: 'g2', g: 'e', v: g(B), e: 'Seconde équation, membre de gauche', f: 'gauche', max: 10 }, { n: 'd2', g: 'n', v: s.n(B[2]), e: 'Seconde équation, membre de droite', f: 'droite', max: 5, p: [['non_multiplie', s.n(t.c2)]] });
        }
        q.textes.valeur = 'Il faut multiplier tous les termes du membre de gauche !';
        q.corr = ['On multiplie chaque terme de la première équation par ' + fois + (double ? ', et chaque terme de la seconde par ' + autre : '') + ' :', { s: [g(A) + ' = ' + s.n(A[2]), g(B) + ' = ' + s.n(B[2])] }];
      } else if (etape === 1) {
        const m = function (r, a, b, c) { return [a * r[0], b * r[1], c * r[2]]; }, bon = somme(A, B);
        const faux = [[somme(m(A, -1, 1, 1), B), 'gauche'], [somme(m(A, 1, -1, 1), B), 'gauche'], [somme(m(A, 1, 1, -1), m(B, 1, 1, -1)), 'droite'], [somme(A, m(B, -1, 1, -1)), 'faux']];
        const ordre = alea.melange([0, 1, 2, 3, 4]), toutes = [[bon, '']].concat(faux);
        q.bas = ['On obtient ce système après avoir ' + dit + ' :', { s: [g(A) + ' = ' + s.n(A[2]), g(B) + ' = ' + s.n(B[2])] }, 'Quelle est l’équation obtenue en ajoutant membre à membre ?'];
        q.choix = ordre.map(function (i) { return ['p' + i, toutes[i][0]]; }); q.bon = 'p0'; q.diag = { p1: 'gauche', p2: 'gauche', p3: 'droite', p4: 'faux' };
        q.corr = ['On ajoute les deux membres de gauche, puis les deux membres de droite :', { l: [[null, bon]] }];
      } else if (etape === 2) {
        q.bas = [but, { s: systeme }, 'Après avoir ' + dit + ', puis ajouté membre à membre, on a obtenu :', { l: [[null, somme(A, B)]] }, 'Réduis l’écriture de chaque membre de cette égalité :', '{g1} = {d1}'];
        q.champs = [{ n: 'g1', g: 'e', v: s.mono(A[0] + B[0], x), e: 'Membre de gauche', f: 'gauche', max: 8 }, { n: 'd1', g: 'n', v: s.n(A[2] + B[2]), e: 'Membre de droite', f: 'droite', max: 5 }];
        q.corr = ['Les termes en $' + y + '$ sont opposés : ils disparaissent.', { l: [[null, somme(A, B)], [null, reduite]] }];
      } else if (etape === 3) {
        q.nombres = true;
        q.bas = [but, { s: systeme }, 'Par combinaison, on a obtenu :', { l: [[null, reduite]] }, 'Résous cette équation pour trouver la valeur de $' + x + '$ :', '$' + x + ' =$ {vx}'];
        q.champs = [{ n: 'vx', g: 'n', v: s.n(t.x), e: 'Valeur de ' + x, f: 'faux', max: 5 }];
        q.corr = [{ l: [[null, reduite], [null, x + ' = (' + s.n(A[2] + B[2]) + ')/(' + s.n(A[0] + B[0]) + ') = ' + s.n(t.x)]] }];
      } else {
        const v = {}; v[x] = s.n(t.x);
        q.nombres = true;
        q.bas = [but, { s: systeme }, 'On sait que $' + systeme[0] + '$ et que $' + x + ' = ' + s.n(t.x) + '$. On peut donc trouver la valeur de $' + y + '$ :', '$' + y + ' =$ {vy}', 'La solution du système est donc le couple ( {x} ; {y} ).'];
        q.champs = [{ n: 'vy', g: 'n', v: s.n(t.y), e: 'Valeur de ' + y, f: 'valeur', max: 5 }].concat(s.champsCouple(x, y, t.x, t.y)); q.couple = ['x', 'y'];
        q.textes.valeur = 'La valeur de ' + y + ' est fausse !'; q.textes.faux = 'Le couple est faux !';
        q.corr = ['On remplace $' + x + '$ par $' + s.n(t.x) + '$ dans la première équation :', { l: [[null, MEP.substituer(systeme[0].split(' = ')[0], v) + ' = ' + s.n(t.c1)], [null, s.mono(t.b1, y) + ' = ' + s.n(t.c1 - t.a1 * t.x)], [null, y + ' = ' + s.n(t.y)]] }, 'Le couple solution est $(' + s.n(t.x) + ' ; ' + s.n(t.y) + ')$.'];
      }
      return q;
    },
    aide: function (zone) {
      S().aide(zone, ['On multiplie les équations par des nombres bien choisis, pour que les termes en $n$ deviennent opposés. En ajoutant membre à membre, $n$ disparaît.', 'Exemple :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
