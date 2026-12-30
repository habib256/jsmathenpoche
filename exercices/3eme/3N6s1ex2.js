/*
 * 3N6s1ex2.js — « Fractions et puissances (niveau 1) »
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
    id: '3N6s1ex2',
    titre: 'Fractions et puissances (niveau 1)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique', 'exercices/communs/3N6s1fractions'],
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    get remarques() { return MEP.quotients3N6.REMARQUES; },
    get messages() { return MEP.quotients3N6.messages; },
    // a × 10^(e) sur b × 10^(f) ; n et d : les deux entiers obtenus quand on a fait disparaître les puissances de 10 et les virgules.
    tirer: function (numero, alea) {
      const A = MEP.arithmetique3N1, bon = function (n, d, g) { return !A.divise(n, d) && A.euclide(n, d).length < 5 && A.pgcd(n, d) > g; };
      let a, b, e, f, n, d;
      if (numero < 5) {
        const bas = numero < 3 ? 11 : 10, haut = numero < 3 ? 85 : 99;
        do {
          a = alea.entier(bas, haut); b = alea.entier(bas, haut);
          if (numero < 3) { e = alea.entier(2, 4); f = alea.entier(2, 4); } else { e = -alea.entier(2, 4); f = e - alea.entier(1, 2); }
          n = a * Math.pow(10, Math.max(e - f, 0)); d = b * Math.pow(10, Math.max(f - e, 0));
        } while (a === b || e === f || A.pgcd(a, b) < 13 || A.divise(n, d) || A.euclide(n, d).length > 4);
        return { a: String(a), b: String(b), e: e, f: f, n: n, d: d };
      }
      do { n = alea.entier(200, 999); d = alea.entier(200, 999); } while (!bon(n, d, 20));
      do { e = alea.entier(2, 5); f = alea.entier(2, 5); } while (e === f);
      return { a: MEP.saisi(MEP.decimal(n, e - 1)), b: MEP.saisi(MEP.decimal(d, f - 1)), e: e, f: f, n: n, d: d, decimaux: true }; // parfois deux entiers, comme 45 et 2
    },
    depart: function (q) { return '(' + q.a + '×' + MEP.quotients3N6.pw(10, q.e) + ')/(' + q.b + '×' + MEP.quotients3N6.pw(10, q.f) + ')'; },
    attendu: function (q) { const g = MEP.arithmetique3N1.pgcd(q.n, q.d); return [q.n / g, q.d / g]; },
    consigne: function (q, champ) {
      const p = MEP.arithmetique3N1.p, dix = function (k) { return '$' + MEP.quotients3N6.pw(10, k) + '$'; };
      const l = q.decimaux ? [p('Écris sous la forme d’une fraction irréductible.')] : [p('Simplifie les puissances de 10, puis la fraction restante. Tu peux utiliser pour cela le PGCD du numérateur et du dénominateur.'),
        p(q.e > 0 ? 'Tu peux diviser le numérateur et le dénominateur par ' + dix(Math.min(q.e, q.f)) + ' pour obtenir une fraction plus simple.' : 'Tu peux multiplier le numérateur et le dénominateur par ' + dix(-q.f) + ' pour obtenir un numérateur et un dénominateur entiers.')];
      return l.concat(MEP.html('p', {}, [MEP.formule(exo.depart(q) + ' = {num}/{den}', champ)]));
    },
    saisie: function () { return MEP.quotients3N6.saisie(); },
    verifier: function (q, r) { return MEP.quotients3N6.verifier(r, exo.attendu(q)); },
    fautes: function (q, r) { return MEP.quotients3N6.fautes(r, exo.attendu(q)); },
    solution: function (q) { return MEP.quotients3N6.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.quotients3N6.exemples(exo.attendu(q)); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, F = MEP.quotients3N6, g = A.pgcd(q.n, q.d), s = exo.attendu(q), m = Math.min(q.e, q.f);
      const l = q.decimaux ? ['$' + q.a + '×' + F.pw(10, q.e) + ' = ' + A.n(q.n * 10) + '$ et $' + q.b + '×' + F.pw(10, q.f) + ' = ' + A.n(q.d * 10) + '$. On divise ces deux nombres par 10 : on obtient $' + q.n + '/' + q.d + '$.']
        : ['On ' + (m > 0 ? 'divise' : 'multiplie') + ' le numérateur et le dénominateur par $' + F.pw(10, Math.abs(m)) + '$ : on obtient $' + q.n + '/' + q.d + '$.'];
      return A.ps(l.concat('PGCD(' + q.n + ' ; ' + q.d + ') = ' + g + '.', q.n + ' ÷ ' + g + ' = ' + s[0] + ' et ' + q.d + ' ÷ ' + g + ' = ' + s[1] + ', donc $' + exo.depart(q) + ' = ' + s[0] + '/' + s[1] + '$.'));
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('1. On fait disparaître les puissances de 10 et les virgules : on multiplie, ou on divise, le numérateur et le dénominateur par une même puissance de 10.'),
        A.ul(['$(21×10^(5))/(35×10^(4)) = 210/35$ : on a divisé par $10^(4)$.', '$(21×10^(−5))/(35×10^(−6)) = 210/35$ : on a multiplié par $10^(6)$.', '$(2,1×10^(3))/(0,49×10^(4)) = 2100/4900$ : on a calculé chaque produit.']),
        A.p('2. On rend la fraction irréductible : on divise son numérateur et son dénominateur par leur PGCD.'));
      A.aideEuclide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
