/*
 * 4N5s6ex5.js — « Opposés, inégalités et encadrements »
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
    id: '4N5s6ex5',
    titre: 'Opposés, inégalités et encadrements',
    essais: 1,
    modules: ['champs', 'expressions', 'formules', 'nombres', 'exercices/communs/4N5inegalites'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : chaque borne doit être un seul nombre !', imprecise: 'C’est correct, mais ce n’est pas assez précis !' },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens des inégalités !' },
    tirer: function (numero, alea) {
      const q = { genre: numero, a: alea.entier(1, 8), b: alea.entier(2, 9), c: alea.entier(2, 9) }, N = MEP.ineg.n;
      const B = function (e, bas, haut) { return { genre: 'bornes', e: e, but: N(bas) + '<' + e + '<' + N(haut) }; };
      if (numero === 1) q.l = [{ genre: 'signe', but: '>' }, { genre: 'signe', but: '>' }];
      else if (numero < 6) q.l = [{ genre: 'signe', but: numero === 3 ? '<' : '>' }];
      else if (numero < 9) {
        const e = numero === 6 ? q.b + '−a' : numero === 7 ? '−' + q.b + 'a' : '1−' + q.b + 'a';
        q.l = [{ genre: 'fin', e: e, but: e + '>' + (numero === 6 ? q.a + q.b : numero === 7 ? q.a * q.b : q.a * q.b + 1) }];
      } else if (numero === 9) q.l = [B('−x', -q.b, q.a), B('1−x', 1 - q.b, 1 + q.a), B('1−' + q.c + 'x', 1 - q.b * q.c, 1 + q.a * q.c)];
      else {
        q.c = alea.entier(2, 5); q.d = q.c + alea.entier(1, 8); q.e = alea.entier(2, 9); q.f = alea.entier(2, 9);
        q.l = [B('−y', -q.d, -q.c), B('x−y', -q.a - q.d, q.b - q.c), B(q.e + 'x−' + q.f + 'y', -q.a * q.e - q.d * q.f, q.b * q.e - q.c * q.f)];
      }
      return q;
    },
    verifier: function (q, r) { const c = MEP.ineg.verifier(q, r); return c === 'imprecise' && q.genre > 8 ? 'faux' : c; },
    fautes: function (q, r) { return MEP.ineg.fautes(q, r); },
    solution: function (q) { return MEP.ineg.solution(q); },
    explication: function (q) {
      const I = MEP.ineg, f = function (t) { return '$' + t + '$'; }, p = I.p, a = q.a, b = q.b, c = q.c, n = I.n;
      if (q.genre === 1) return I.blocs(['Si $a<b$, alors $(−1)×a>(−1)×b$ : on multiplie par un nombre négatif, l’ordre est inversé.', 'Donc $−a>−b$.']);
      if (q.genre < 6) return I.blocs([['Si ' + f('a<' + a) + ', alors ' + f('−a>−' + a) + '.', 'Si ' + f('b>−' + a) + ', alors ' + f('−b<' + a) + '.', 'Si ' + f('−x<−' + a) + ', alors ' + f('x>' + a) + '.', 'Si ' + f('−b<' + a) + ', alors ' + f('b>−' + a) + '.'][q.genre - 2], 'Deux nombres sont rangés dans l’ordre inverse de leurs opposés.']);
      const l = ['Si ' + f('a<−' + a) + ', alors ' + f('−a>' + a) + ','];
      if (q.genre === 6) return I.blocs(l.concat('donc ' + f(b + '−a>' + b + '+' + a) + ', c’est-à-dire ' + f(q.l[0].but) + '.'));
      if (q.genre === 7) return I.blocs(l.concat('donc ' + f('−' + b + 'a>' + b + '×' + a) + ', c’est-à-dire ' + f(q.l[0].but) + '.'));
      if (q.genre === 8) return I.blocs(l.concat('donc ' + f('−' + b + 'a>' + b + '×' + a) + ', puis ' + f('−' + b + 'a>' + a * b) + ',', 'd’où ' + f(q.l[0].but) + '.'));
      if (q.genre === 9) return I.blocs(['Si ' + f('−' + a + '<x<' + b) + ', alors ' + f(a + '>−x>−' + b) + '.', 'D’où ' + f('1+' + a + '>1−x>1+(−' + b + ')') + ', soit ' + f(I.retournee(q.l[1].but)) + '.',
        'Enfin, ' + f(a * c + '>−' + c + 'x>−' + b * c) + ', donc ' + f('1+' + a * c + '>1−' + c + 'x>1+(−' + b * c + ')') + ', soit ' + f(I.retournee(q.l[2].but)) + '.']);
      return I.blocs([f(q.l[0].but) + '.', f('−' + a + '+' + p(-q.d) + '<x−y<' + b + '+' + p(-c)) + ', donc ' + f(q.l[1].but) + '.',
        f('−' + a * q.e + '<' + q.e + 'x<' + b * q.e) + ' et ' + f('−' + q.d * q.f + '<−' + q.f + 'y<−' + c * q.f) + ',', 'donc ' + f(q.l[2].but) + '.']);
    },
    consigne: function (q, champ) {
      const I = MEP.ineg, p = function (t, c) { return I.para(t, champ, c); }, a = q.a, b = q.b, quelconques = '$a$ et $b$ désignent des nombres quelconques. ';
      if (q.genre === 1) return [p(quelconques + 'Complète par < ou >.'), p('Si $a<b$, alors $(−1)×a$ {s0} $(−1)×b$,'), p('d’où $−a$ {s1} $−b$.')];
      if (q.genre < 6) return [p(quelconques + 'Dire que $a<b$ revient à dire que $−a>−b$.'), p('Complète par < ou >.'),
        p(['Si $a<' + a + '$, alors $−a$ {s0} $−' + a + '$.', 'Si $b>−' + a + '$, alors $−b$ {s0} $' + a + '$.', 'Si $−x<−' + a + '$, alors $x$ {s0} $' + a + '$.', 'Si $−b<' + a + '$, alors $b$ {s0} $−' + a + '$.'][q.genre - 2])];
      if (q.genre < 9) return [p('$a$ désigne un nombre. Complète avec un signe de comparaison et un nombre.'), p('Si $a<−' + a + '$, en remarquant que $' + (q.genre === 6 ? b + '−a=−a+' + b : q.genre === 7 ? '−' + b + 'a=' + b + '×(−a)' : '1−' + b + 'a=1+' + b + '×(−a)') + '$, on peut écrire que :'), p('$' + q.l[0].e + '$ {f0}')];
      const l = q.l.map(function (x, i) { return p('{g' + i + '} $' + x.e + '$ {d' + i + '}'); }).concat(q.genre > 8 ? p('Écris un nombre et un signe de comparaison dans chaque zone de saisie.') : []);
      if (q.genre === 9) return [p('Si $−' + a + '<x<' + b + '$, encadre les nombres suivants :')].concat(l);
      return [p('Rappel : si $a<b$ et $c<d$, alors $a+c<b+d$.'), p('Si $−' + a + '<x<' + b + '$ et $' + q.c + '<y<' + q.d + '$, encadre les nombres suivants :')].concat(l);
    },
    saisie: function (q) { return MEP.ineg.saisie({})(q); },
    exemples: function (q) {
      const l = MEP.ineg.exemples(q), s = MEP.ineg.solution(q);
      if (q.l[0].genre === 'fin') l.push([{ f0: '>0' }, 'imprecise'], [{ f0: '>999' }, 'faux'], [{ f0: '(' }, 'relation']);
      if (q.genre > 8) l.push([Object.assign({}, s, { d2: '' }), 'incomplet'], [Object.assign({}, s, { d2: '<999' }), 'faux']);
      return l;
    },
    autresJustes: function (q) { return MEP.ineg.autresJustes(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Prendre l’opposé d’un nombre, c’est le multiplier par $−1$. Comme $−1$ est négatif, l’ordre est inversé.'), I.para('Exemple : $12<15$, mais $−12>−15$. De même, si $t<20$, alors $−t>−20$.'),
        I.para('Pour encadrer $30−t$, on ajoute l’opposé de $t$ : si $12<t<15$, alors $−12>−t>−15$, donc $18>30−t>15$.'), I.para('Quand tu encadres, écris le nombre et le signe des deux côtés : « 15 < » à gauche, « < 18 » à droite, par exemple.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
