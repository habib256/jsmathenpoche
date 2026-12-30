/*
 * 3N3s9ex1.js — « Dénominateurs complexes »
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
    id: '3N3s9ex1',
    titre: 'Dénominateurs complexes',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, e = function () { return alea.entier(2, 9); }, s = { noms: alea.parmi(5, 'ABCDEFGHIJ'.split('')) };
      s.debut = R.jusqua(function () { return { a: e(), b: e(), c: e() }; }, function (t) { return R.libre(t.b) && (R.pgcd(t.a, t.c) === 1 || R.pgcd(t.a, t.b) === 1); });
      // a/(u+v√d) : les signes de u et de v changent d'un nombre à l'autre
      s.suite = [[1, 1], [1, -1], [-1, 1]].map(function (signe) {
        return R.jusqua(function () { return { a: e(), u: e() * signe[0], v: e() * signe[1], d: e() }; }, function (t) {
          const n = Math.abs(t.u * t.u - t.v * t.v * t.d);
          return R.libre(t.d) && n > 1 && R.pgcd(R.pgcd(t.a * t.u, t.a * t.v), n) === 1;
        });
      });
      s.fin = R.jusqua(function () { return { a: e(), b: e(), c: e() }; }, function (t) { return R.libre(t.c) && t.a * t.a !== t.b * t.b * t.c; });
      return s;
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, rang = Math.floor((numero - 4) / 2);
      return Object.assign({ numero: numero, ordre: alea.melange(numero > 3 && numero < 10 ? ['r', 's', 't', 'w'] : ['r', 's', 't']) }, numero < 4 ? s.debut : numero < 10 ? s.suite[rang] : s.fin, { nom: s.noms[numero < 4 ? 0 : numero < 10 ? rang + 1 : 4] });
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, n = q.numero, X = q.nom, a = q.a, dol = function (t) { return '$' + t + '$'; };
      if (n < 4) {
        const b = q.b, c = q.c, D = '√' + b + '−' + c, par = ['√' + b, D, '√' + b + '+' + c][n - 1], facteur = n === 1 ? par : '(' + par + ')', carre = b + '−' + 2 * c + '√' + b + '+' + c * c;
        const o = {
          1: { r: '(' + a + '√' + b + ')/(' + b + '−' + c + '√' + b + ')', s: R.entiers(-a, c - 1), t: a + '√' + b + '−' + c, fin: ['$√' + b + '×(' + D + ') = ' + b + '−' + c + '√' + b + '$'] },
          2: { r: '(' + a + '√' + b + '−' + a * c + ')/(' + (b + c * c) + '−' + 2 * c + '√' + b + ')', s: String(a), t: R.quotient(-a * c, a, b, b + c * c), fin: ['$(' + D + ')² = ' + carre + ' = ' + (b + c * c) + '−' + 2 * c + '√' + b + '$'] },
          3: { r: R.quotient(a * c, a, b, b - c * c), s: String(a), t: R.quotient(a * c, a, b, b + c * c), fin: ['$(' + D + ')×(' + par + ') = (√' + b + ')²−' + c + '² = ' + b + '−' + c * c + ' = ' + R.n(b - c * c) + '$', 'Le dénominateur est devenu un nombre entier.'] }
        }[n];
        const debut = X + ' = (' + a + '×' + facteur + ')/((' + D + ')×' + facteur + ')';
        return [R.choix({ lignes: ['On considère le nombre $' + X + ' = ' + a + '/(' + D + ')$.', 'Quel nombre obtient-on en multipliant le numérateur et le dénominateur de $' + X + '$ par $' + par + '$ (fais le calcul au brouillon) ?'],
          choix: { r: dol(X + ' = ' + o.r), s: dol(X + ' = ' + o.s), t: dol(X + ' = ' + o.t) }, ordre: q.ordre, bon: 'r', explication: [dol(debut)].concat(o.fin, dol(X + ' = ' + o.r)) })];
      }
      if (n === 10) {
        const b = q.b, c = q.c, D = a * a - b * b * c, u = a + '−' + b + '√' + c, v = a + '+' + b + '√' + c, w = R.pgcd(R.pgcd(2 * a, 2 * b), D) * (D < 0 ? -1 : 1);
        const haut = D < 0 ? R.somme(2 * a / w, -2 * b / w, c, true) : R.somme(2 * a / w, -2 * b / w, c);
        return [R.choix({ lignes: ['Après avoir réduit au même dénominateur, simplifie l’écriture de :', dol(X + ' = 1/(' + u + ')+1/(' + v + ')'), 'Utilise un brouillon et sélectionne la bonne réponse :'],
          choix: { r: dol(X + ' = ' + R.entiers(2 * a, D)), s: dol(X + ' = ' + R.entiers(2, a)), t: dol(X + ' = ' + (D / w === 1 ? haut : '(' + haut + ')/' + D / w)) }, ordre: q.ordre, bon: 'r',
          explication: [dol(X + ' = (' + v + '+' + u + ')/((' + u + ')×(' + v + '))'), dol(X + ' = ' + 2 * a + '/(' + a + '²−(' + b + '√' + c + ')²) = ' + 2 * a + '/(' + a * a + '−' + b * b * c + ')'), dol(X + ' = ' + R.entiers(2 * a, D))] })];
      }
      const u = q.u, v = q.v, d = q.d, V = Math.abs(v), D = R.somme(u, v, d), conj = R.somme(u, -v, d), rac = '√' + d, vrac = V + '√' + d, uu = u * u, vv = v * v * d, den = uu - vv;
      const produit = function (t) { return '(' + D + ')×' + t; }, plus = function (k, r) { return (k < 0 ? '−' : '+') + Math.abs(k) + (r || ''); };
      if (n % 2 === 0) {
        return [R.choix({ lignes: ['Sélectionne l’expression par laquelle il faut multiplier le numérateur et le dénominateur du nombre $' + X + ' = ' + a + '/(' + D + ')$ pour obtenir une de ses écritures avec un dénominateur entier :'],
          choix: { r: dol(conj), s: dol(D), t: dol(rac), w: dol(vrac) }, ordre: q.ordre, bon: 'r', colonnes: 2,
          explication: ['Avec $' + conj + '$ : $' + produit('(' + conj + ')') + ' = ' + (u < 0 ? '(' + R.n(u) + ')' : u) + '²−(' + vrac + ')² = ' + uu + '−' + vv + ' = ' + R.n(den) + '$, un nombre entier.',
            'Avec les autres expressions, il reste une racine carrée :', dol('(' + D + ')² = ' + uu + plus(2 * u * v, rac) + '+' + vv), dol(produit(rac) + ' = ' + R.n(u) + rac + plus(v * d)), dol(produit(vrac) + ' = ' + R.n(u * V) + rac + plus(v * V * d))] })];
      }
      const s = v > 0 ? '−' : '+', N = R.somme(a * u, -a * v, d, u < 0 && v < 0), f = den < 0 ? -1 : 1, bonN = R.somme(f * a * u, -f * a * v, d, f * u < 0), num = function (x) { return { nombre: R.n(x), relatif: true, max: 5 }; };
      const rapport = function (r) { return R.rapport(r.N, r.D, bonN, String(Math.abs(den))); };
      const bon = { a: num(a * u), b: num(a * V), c: num(d), d: num(uu), e: num(vv), N: { reel: bonN, ecrit: bonN, max: 12, etiquette: 'Numérateur' }, D: { reel: String(Math.abs(den)), max: 5, etiquette: 'Dénominateur' } };
      const juste = { a: R.n(a * u), b: String(a * V), c: String(d), d: String(uu), e: String(vv), N: bonN, D: String(Math.abs(den)) };
      const autres = function (c) { return ['a', 'b', 'c', 'd', 'e'].filter(function (k) { return c[k] !== 'juste'; }); };
      return [R.champs({ lignes: ['Complète les zones de saisie afin de simplifier $' + X + '$ (la réponse attendue est avec un dénominateur positif) :', dol(X + ' = ' + a + '/(' + D + ') = (' + a + '×(' + conj + '))/((' + D + ')×(' + conj + '))'), dol(X + ' = ({a}' + s + '{b}√({c}))/({d}−{e})'), dol(X + ' = ({N})/({D})')],
        x: bon, solution: juste, remarques: { denominateur_positif: R.REMARQUES.denominateur_positif },
        controle: function (r, c) { const f = rapport(r); return ['ecriture', 'parenthese', 'signes', 'zeros', 'incomplet', 'denominateur_nul'].indexOf(f) >= 0 ? f : autres(c).length ? '' : f; },
        fautes: function (r) { const c = {}; ['a', 'b', 'c', 'd', 'e'].forEach(function (k) { c[k] = R.comparer(r[k], juste[k]); }); return autres(c).concat(rapport(r) === 'ok' ? [] : ['N', 'D']); },
        faux: [[Object.assign({}, juste, { N: MEP.reel('−(' + bonN + ')').texte().replace(/\s/g, ''), D: '−' + Math.abs(den) }), 'denominateur_positif'], [Object.assign({}, juste, { N: String(a) }), 'faux'], [Object.assign({}, juste, { e: String(v * v) }), 'faux']],
        explication: ['Numérateur : $' + a + '×(' + conj + ') = ' + R.somme(a * u, -a * v, d) + '$', 'Dénominateur : $' + (u < 0 ? '(' + R.n(u) + ')' : u) + '²−(' + vrac + ')² = ' + uu + '−' + vv + ' = ' + R.n(den) + '$', dol(X + ' = (' + bonN + ')/' + Math.abs(den))] })];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7, f = function (t) { return MEP.formule(t, null, { bloc: true }); };
      R.aide(zone, ['Rappel : $(x−y)(x+y) = x²−y²$. Avec des racines carrées, ce produit permet de faire disparaître les radicaux du dénominateur.', 'Exemple :', f('E = 13/(5−2√3)'), f('E = (13×(5+2√3))/((5−2√3)×(5+2√3))'), f('E = (65+26√3)/(5²−(2√3)²)'), f('E = (65+26√3)/(25−12)'), f('E = (65+26√3)/13 = 5+2√3'),
        'Si le dénominateur obtenu est négatif, on change le signe du numérateur et celui du dénominateur.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
