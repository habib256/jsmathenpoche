/*
 * 3N1s4ex3.js — « PPCM »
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
    id: '3N1s4ex3',
    titre: 'PPCM',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    outils: ['calculatrice'],
    outilsPour: function (q) { return 'EFG'.indexOf(q.genre) >= 0 ? ['calculatrice'] : []; }, // comme dans l'original, à partir de la question 5
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ta liste est mal écrite : sépare les nombres par un point-virgule !', zeros: 'Supprime les zéros inutiles !', ordre: 'Écris les nombres dans l’ordre croissant !', double: 'Un nombre est écrit plusieurs fois !',
      facile: function (q, r) { return 'Ce sont bien des multiples de ' + r.p + ', mais ce serait trop facile ! Cherche un nombre plus grand.'; } },
    messages: { faux: 'Faux !', manque: 'Faux ! Il manque des nombres dans ta liste !', trop: 'Faux ! Il y a des nombres en trop dans ta liste !', non_simplifie: 'Faux ! Ta fraction est égale à la somme, mais elle n’est pas simplifiée.' },
    // Genres : A et D multiples communs, B quatre PPCM, C dénominateurs, E et F PPCM et PGCD, G somme simplifiée.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1, g = A.pgcd, e = alea.entier;
      let b, d, a, c;
      do { b = e(2, 8); d = e(2, 8); a = e(2, 30); c = e(2, 30); } while (A.divise(b, d) || g(b, d) !== 1 || a === c || g(a * d + b * c, b * d) !== 1);
      const l = [{ genre: 'A', a: a, b: b, c: c, d: d }];
      ['B', 'C'].forEach(function (genre) {
        const x = [];
        while (x.length < 4) {
          const n = e(2, 8), m = e(2, 30), u = e(2, 50), v = e(2, 30);
          if (n !== m && g(n, m) === 1 && x.every(function (y) { return y[0] !== n && y[1] !== m; }) && (genre === 'B' || g(u, n) === 1 && g(v, m) === 1)) x.push([n, m, u, v]);
        }
        l.push({ genre: genre, x: x });
      });
      let k, s, t;
      do { k = e(2, 10); s = e(2, 8); t = e(2, 8); b = k * s; d = k * t; a = e(2, 30); c = e(2, 30); } while (g(s, t) !== 1 || a === c || g(a * t + c * s, b * d) !== 1);
      l.push({ genre: 'D', a: a, b: b, c: c, d: d }, { genre: 'E', b: b, d: d });
      ['F', 'F', 'G', 'G', 'G'].forEach(function (genre) {
        let ok;
        do {
          b = e(2, 30); d = e(2, 30); a = e(2, 30); c = e(2, 30);
          const p = A.ppcm(b, d);
          ok = !A.divise(b, d) && g(b, d) > 1 && g(b, d) < 10 && (genre === 'F' || g(a, b) === 1 && g(c, d) === 1 && g(a * p / b + c * p / d, p) === 1) && l.every(function (q) { return q.b !== b || q.d !== d; });
        } while (!ok);
        l.push(genre === 'F' ? { genre: genre, b: b, d: d } : { genre: genre, a: a, b: b, c: c, d: d });
      });
      return l;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    longueur: function (q) { return q.genre === 'A' ? 25 : 20; },
    multiples: function (q, x) { const l = []; for (let i = 0; i < exo.longueur(q); i++) l.push(i * x); return l; },
    communs: function (q) { const m = exo.multiples(q, q.d); return exo.multiples(q, q.b).filter(function (x) { return m.indexOf(x) >= 0; }); },
    somme: function (q) { const p = MEP.arithmetique3N1.ppcm(q.b, q.d); return [q.a * p / q.b + q.c * p / q.d, p]; },
    attendu: function (q) {
      const A = MEP.arithmetique3N1, o = {}, b = q.b, d = q.d;
      if (q.genre === 'A' || q.genre === 'D') return { liste: [exo.communs(q), 'Multiples communs'], p: [A.ppcm(b, d), 'Ce sont des multiples de'] };
      if (q.genre === 'B' || q.genre === 'C') { q.x.forEach(function (x, i) { o['p' + (i + 1)] = [x[0] * x[1], (q.genre === 'B' ? 'PPCM de ' : 'Dénominateur de la somme, avec ') + x[0] + ' et ' + x[1]]; }); return o; }
      if (q.genre === 'E') return { x: [b * d, 'Produit'], g: [A.pgcd(b, d), 'PGCD'], p: [A.ppcm(b, d), 'PPCM'], y: [A.ppcm(b, d), 'Produit divisé par le PGCD'] };
      if (q.genre === 'F') return { x: [b * d, 'Produit'], p: [A.ppcm(b, d), 'PPCM'] };
      const s = exo.somme(q);
      return { num: [s[0], 'Numérateur', { passe: { '/': 'den' } }], den: [s[1], 'Dénominateur'] };
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, a = q.a, b = q.b, c = q.c, d = q.d, P = 'PPCM(' + b + ' ; ' + d + ')', G = 'PGCD(' + b + ' ; ' + d + ')', REGLE = 'On admet que, pour deux entiers positifs a et b différents de 0 : PPCM(a ; b) = a × b ÷ PGCD(a ; b).';
      const f = q.genre;
      if (f === 'A' || f === 'D') {
        const p = A.ppcm(b, d), u = p / b, v = p / d, n = exo.longueur(q);
        return A.ps(['On a détaillé le calcul de la somme de deux fractions :', '$' + a + '/' + b + '+' + c + '/' + d + '=(' + a + '×' + u + ')/(' + b + '×' + u + ')+(' + c + '×' + v + ')/(' + d + '×' + v + ')$ $=' + a * u + '/' + p + '+' + c * v + '/' + p + '=' + (a * u + c * v) + '/' + p + '$',
          'Voici les ' + n + ' premiers multiples de ' + b + ' : ' + A.liste(exo.multiples(q, b)) + '.', 'Voici les ' + n + ' premiers multiples de ' + d + ' : ' + A.liste(exo.multiples(q, d)) + '.',
          'Relève dans ces listes tous les multiples communs à ' + b + ' et à ' + d + ', dans l’ordre croissant, séparés par un point-virgule : {liste}', 'Ces multiples communs sont tous des multiples d’un même nombre, le plus grand possible : {p}'], champ);
      }
      if (f === 'B') return [A.p('Le PPCM de deux nombres est leur plus petit commun multiple autre que 0. Ici, dans chaque couple, les deux nombres sont premiers entre eux. Calcule :')].concat(q.x.map(function (x, i) { return A.p('PPCM(' + x[0] + ' ; ' + x[1] + ') = {p' + (i + 1) + '}', champ); }));
      if (f === 'C') return [A.p('Dans chaque égalité, la somme est écrite avec un dénominateur égal au PPCM des deux dénominateurs. Complète :')].concat(q.x.map(function (x, i) {
        return MEP.html('p', {}, [MEP.formule(x[2] + '/' + x[0] + '+' + x[3] + '/' + x[1]), ' = ', MEP.fraction(String(x[2] * x[1] + x[3] * x[0]), champ('p' + (i + 1)))]);
      }));
      if (f === 'E') return A.ps(['Une propriété du PPCM. Complète :', b + ' × ' + d + ' = {x}', G + ' = {g}', P + ' = {p}', b + ' × ' + d + ' ÷ ' + G + ' = {y}'], champ);
      if (f === 'F') return A.ps([REGLE, 'Sachant que ' + G + ' = ' + A.pgcd(b, d) + ', complète :', b + ' × ' + d + ' = {x}', P + ' = {p}'], champ);
      return [A.p('Pour additionner deux fractions, le plus petit dénominateur commun possible est le PPCM des dénominateurs. Complète l’égalité suivante en donnant le résultat sous la forme d’une fraction simplifiée :'),
        MEP.html('p', {}, [MEP.formule(a + '/' + b + '+' + c + '/' + d), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    juger: function (q, r) {
      const A = MEP.arithmetique3N1, j = A.juger(r, exo.attendu(q));
      if (j.code === 'faux' && q.genre === 'G') { const s = exo.somme(q); if (Number(r.den) && Number(r.num) * s[1] === Number(r.den) * s[0]) return { code: 'non_simplifie', fautes: j.fautes }; }
      if ((q.genre === 'A' || q.genre === 'D') && j.fautes.length === 1 && j.fautes[0] === 'p' && Number(r.p) && A.ppcm(q.b, q.d) % Number(r.p) === 0) return { code: 'facile', fautes: [] };
      return j;
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    autresJustes: function (q) { return MEP.arithmetique3N1.autresListes(exo.attendu(q)); },
    exemples: function (q) {
      const s = exo.solution(q), l = MEP.arithmetique3N1.exemples(exo.attendu(q));
      if (s.liste) l.push([{ liste: s.liste, p: String(q.b) }, 'facile'], [{ liste: s.liste, p: '1' }, 'facile']);
      if (q.genre === 'G') l.push([{ num: String(2 * s.num), den: String(2 * s.den) }, 'non_simplifie']);
      return l;
    },
    explication: function (q) {
      const A = MEP.arithmetique3N1, b = q.b, d = q.d, f = q.genre, p = b && A.ppcm(b, d), P = 'PPCM(' + b + ' ; ' + d + ')', G = 'PGCD(' + b + ' ; ' + d + ')', g = b && A.pgcd(b, d);
      if (f === 'A' || f === 'D') return A.ps(['Nombres écrits dans les deux listes : ' + A.liste(exo.communs(q)) + '. Ce sont des multiples de ' + p + '.', p + ' est le plus petit commun multiple de ' + b + ' et de ' + d + ' autre que 0. On note ' + P + ' = ' + p + '. C’est aussi le dénominateur de la somme calculée.']);
      if (f === 'B') return [A.p('On cherche le premier multiple commun autre que 0. Les nombres sont premiers entre eux : leur PPCM est leur produit :'), A.ul(q.x.map(function (x) { return 'PPCM(' + x[0] + ' ; ' + x[1] + ') = ' + x[0] * x[1] + '.'; }))];
      if (f === 'C') return [A.p('Le dénominateur de la somme est le PPCM des dénominateurs :'), A.ul(q.x.map(function (x) { return 'PPCM(' + x[0] + ' ; ' + x[1] + ') = ' + x[0] * x[1] + ' ; $' + x[2] + '/' + x[0] + '+' + x[3] + '/' + x[1] + '=' + x[2] * x[1] + '/' + x[0] * x[1] + '+' + x[3] * x[0] + '/' + x[0] * x[1] + '=' + (x[2] * x[1] + x[3] * x[0]) + '/' + x[0] * x[1] + '$.'; }))];
      if (f === 'E' || f === 'F') return A.ps([b + ' × ' + d + ' = ' + b * d + ' et ' + G + ' = ' + g + '.', P + ' = ' + b * d + ' ÷ ' + g + ' = ' + p + '.'].concat(f === 'E' ? ['On admettra cette propriété pour deux entiers positifs a et b différents de 0 : PPCM(a ; b) = a × b ÷ PGCD(a ; b).'] : []));
      const s = exo.somme(q), u = p / b, v = p / d;
      return A.ps([P + ' = ' + b * d + ' ÷ ' + g + ' = ' + p + '.', '$' + q.a + '/' + b + '+' + q.c + '/' + d + '=(' + q.a + '×' + u + ')/(' + b + '×' + u + ')+(' + q.c + '×' + v + ')/(' + d + '×' + v + ')$ $=' + q.a * u + '/' + p + '+' + q.c * v + '/' + p + '=' + s[0] + '/' + p + '$', 'Cette fraction ne se simplifie pas.']);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Le PPCM de deux nombres est leur plus petit commun multiple autre que 0.'),
        A.p('Exemple avec 36 et 48. Multiples de 36 : 0 ; 36 ; 72 ; 108 ; 144 ; 180… Multiples de 48 : 0 ; 48 ; 96 ; 144 ; 192… Le premier multiple commun autre que 0 est 144 : PPCM(36 ; 48) = 144. Tous les multiples communs sont des multiples de 144.'),
        A.p('On peut aussi utiliser le PGCD : 36 × 48 = 1728 et PGCD(36 ; 48) = 12, donc PPCM(36 ; 48) = 1728 ÷ 12 = 144.'),
        A.p('Le PPCM sert à additionner des fractions : $1/36+1/48=4/144+3/144=7/144$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
