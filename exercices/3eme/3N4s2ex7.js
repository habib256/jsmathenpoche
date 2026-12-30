/*
 * 3N4s2ex7.js — « Solutions particulières »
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
    id: '3N4s2ex7',
    titre: 'Solutions particulières',
    questions: 5,
    // Questions 1 et 2 : deux essais ; ensuite, choix entre deux réponses : un seul essai, comme à l'origine.
    temps: function () { return [question]; },
    modules: ['deroulement', 'expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['egalite', 'nature', 'conclusion']); },
    // Genres opposés aux questions 1 et 2, et aux questions 3 et 4 : infinité de solutions (vrai) ou aucune (faux).
    preparer: function (alea) { const a = alea.entier(0, 1) === 1, b = alea.entier(0, 1) === 1; return [a, !a, b, !b, alea.entier(0, 1) === 1]; },
    tirer: function (numero, alea, partie) {
      const s = S(), infini = partie.serie[numero - 1], l = s.lettres(alea), x = l[0], y = l[1], e = function (a, b) { return alea.entier(a, b); }, plus = infini ? 0 : 1;
      const nature = { n: 'v', g: 'c', v: infini ? 'vraie' : 'impossible', o: [['vraie', 'toujours vraie'], ['impossible', 'impossible']], e: 'Cette égalité est', f: 'nature' };
      const fin = { n: 's', g: 'c', v: infini ? 'infinite' : 'aucune', o: [['infinite', 'ce système a une infinité de solutions'], ['aucune', 'ce système n’a pas de solution']], e: 'On en conclut que', f: 'conclusion' };
      const dit = infini ? 'Cette égalité est toujours vraie : le système a une infinité de solutions.' : 'Cette égalité est impossible : le système n’a pas de solution.', q = { numero: numero, lettres: l, nombres: true, textes: { egalite: 'L’égalité est fausse !', nature: 'Compare les deux membres de l’égalité !', conclusion: 'La conclusion est fausse !' } }, suite = ['Cette égalité est : {v}', 'On en conclut que : {s}'];
      const N = function (n, v, quoi) { return { n: n, g: 'n', v: s.n(v), e: quoi, f: 'egalite', max: 4 }; };
      if (numero === 1) {
        const t = s.jusqua(function () { const a = -e(2, 4), b = e(2, 4), c = e(2, 6); return { a: a, b: b, c: c, d: b * c + plus }; }, function (u) { return -u.a * u.b !== u.d && u.b !== u.d; });
        const iso = s.l([[-t.a, x], [t.c, '']]);
        q.bas = ['Alfred a commencé la résolution d’un système par la méthode de substitution :', { s: [s.eq(t.a, x, 1, y, t.c), s.eq(t.a * t.b, x, t.b, y, t.d)] }, { s: [y + ' = ' + iso, s.mono(t.a * t.b, x) + '+' + t.b + '(' + iso + ') = ' + t.d] }, { s: [y + ' = ' + iso, s.l([[t.a * t.b, x], [-t.a * t.b, x], [t.b * t.c, '']]) + ' = ' + t.d] },
          'En réduisant le membre de gauche de la seconde équation, on obtient l’égalité :', '{n1} = {n2}'].concat(suite);
        q.champs = [N('n1', t.b * t.c, 'Membre de gauche'), N('n2', t.d, 'Membre de droite'), nature, fin];
        q.corr = ['Les termes en $' + x + '$ s’annulent : on obtient $' + t.b * t.c + ' = ' + t.d + '$.', dit];
      } else if (numero === 2) {
        // Second membre et coefficients multipliés par n demis, n impair ou pair : −1,5 à −3,5.
        const t = s.jusqua(function () { const a = e(2, 4), b = -alea.un([2, 4]), c = e(2, 5), n = -e(3, 7); return { a: a, b: b, c: c, n: n, b2: n * b / 2, d: n * c + 2 * plus }; }, function (u) { return u.a !== u.b2 && u.d !== 0 && Math.abs(u.n * u.a) !== 2 * u.b2 && u.n * u.a !== u.d && 2 * u.b2 !== -u.d && u.n * u.a !== 2 * u.b; });
        const demi = function (v) { return s.ecrit(v, 2); }, A = s.eq(t.a * t.b2, x, t.b * t.b2, y, t.b2 * t.c), B = s.eq(-t.n * t.a * t.b / 2, x, -t.b * t.b2, y, -t.b * t.d / 2), z = t.b2 * t.c - t.b * t.d / 2;
        q.bas = ['Jacqueline a commencé la résolution d’un système par la méthode de combinaison :', { s: [s.eq(t.a, x, t.b, y, t.c), s.eq(demi(t.n * t.a), x, t.b2, y, demi(t.d))] }, 'Elle a multiplié les deux membres de la première équation par ' + t.b2 + ', et ceux de la seconde par ' + -t.b + ' :', { s: [A, B] },
          'En ajoutant membre à membre les deux équations, on obtient l’égalité :', '{n1} $' + x + '$ + {n2} $' + y + '$ = {n3}'].concat(suite);
        q.champs = [N('n1', 0, 'Nombre devant ' + x), N('n2', 0, 'Nombre devant ' + y), N('n3', z, 'Membre de droite'), nature, fin];
        q.corr = ['On obtient $0' + x + '+0' + y + ' = ' + s.n(z) + '$, c’est-à-dire $0 = ' + s.n(z) + '$.', dit];
      } else {
        const t = s.jusqua(function () { return numero < 5 ? { a: e(2, 6), b: e(3, 6), c: e(2, 9), n: 1 } : { a: e(2, 4), b: e(2, 3), c: e(2, 6), n: alea.signe() * e(2, 3) }; }, function (u) { return u.a !== u.b && u.a !== u.c && u.b !== u.c && u.n * u.c + plus !== 0; });
        const s1 = [s.eq(t.a, x, t.b, y, t.c), s.eq(t.n * t.a, x, t.n * t.b, y, t.n * t.c + plus)], g = s1[0].split(' = ')[0];
        q.bas = ['On cherche à résoudre ce système :', { s: s1 }, 'On en conclut que : {s}'];
        q.champs = [fin];
        q.corr = [t.n === 1 ? 'Les deux membres de gauche sont identiques. Les membres de droite sont ' + (infini ? 'égaux aussi : les deux équations sont les mêmes.' : 'différents : une même somme ne peut pas valoir ' + t.c + ' et ' + (t.c + 1) + ' à la fois.')
          : 'Si on multiplie la première équation par ' + s.n(t.n) + ', on obtient $' + s.eq(t.n * t.a, x, t.n * t.b, y, t.n * t.c) + '$. ' + (infini ? 'C’est la seconde équation : tous les couples solutions de l’une sont solutions de l’autre.' : 'La seconde équation a le même membre de gauche, mais pas le même membre de droite.'), infini ? 'Le système a une infinité de solutions.' : 'Le système n’a pas de solution.'];
      }
      return q;
    },
    aide: function (zone) {
      S().aide(zone, ['Quand les deux inconnues disparaissent, il reste une égalité entre deux nombres.', 'Si elle est toujours vraie, comme $7 = 7$, le système a une infinité de solutions. Si elle est impossible, comme $0 = 5$, il n’a pas de solution.', 'Exemple : si on multiplie la première équation par 7, on obtient le même membre de gauche que dans la seconde.', { s: ['m+8n = 3', '7m+56n = 20'] }, 'Comme $7×3 = 21$ et $21≠20$, ce système n’a pas de solution.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  const question = { essais: function (q) { return q.numero < 3 ? 2 : 1; } };
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    question[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
