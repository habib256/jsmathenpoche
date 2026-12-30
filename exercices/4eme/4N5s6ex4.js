/*
 * 4N5s6ex4.js — « Opérations avec des inégalités »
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
    id: '4N5s6ex4',
    titre: 'Opérations avec des inégalités',
    essais: 1,
    modules: ['champs', 'expressions', 'formules', 'nombres', 'exercices/communs/4N5inegalites'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : chaque borne doit être un seul nombre !' },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens des inégalités !', equivalente: 'Faux ! Ce n’est pas l’expression demandée !' },
    tirer: function (numero, alea) {
      const D = function (v, rang) { return MEP.ineg.n(MEP.decimal(v, rang)); }, E = function (e, bas, haut) { return { genre: 'entiere', e: e, but: bas + '<' + e + '<' + haut }; };
      const M = function (nom, bas, haut) { return { genre: 'bornes', mot: true, e: '"' + nom + '"', but: bas + '<T<' + haut }; };
      const q = { genre: numero, lettres: ['x', 'y'] }, n = function (min, max) { return alea.entier(min, max); };
      if (numero < 3) return Object.assign(q, { l: [0, 1, 2].map(function () { return { genre: 'signe', but: '<' }; }) });
      if (numero === 3) {
        q.a = n(2, 11); q.b = n(2, 11); q.c = q.b + n(1, 8); q.carre = true;
        q.l = [E('x+y', 1 + q.b, q.a + q.c), E('xy', q.b, q.a * q.c), E('x²', 1, q.a * q.a)];
      } else if (numero === 4 || numero === 7) {
        q.a = n(2, 11); q.b = q.a + n(1, 8); q.c = n(2, 11); q.d = q.c + n(1, 8); q.e = n(2, 11); q.f = n(2, 11);
        q.l = [E(q.e + 'x+' + q.f + 'y', q.a * q.e + q.c * q.f, q.b * q.e + q.d * q.f)];
      } else if (numero === 5) {
        q.a = n(1, 5); q.b = q.a + n(1, 8); q.c = n(1, 5); q.d = q.c + n(1, 8); q.e = n(2, 9); q.f = n(2, 11);
        q.l = [E(q.e + 'xy−' + q.f, MEP.ineg.n(q.a * q.c * q.e - q.f), q.b * q.d * q.e - q.f)];
      } else if (numero === 6) {
        q.a = n(1, 5); q.b = q.a + n(1, 8); q.c = n(2, 6); q.d = n(1, 8); q.carre = true; q.lettres = ['x'];
        q.l = [E(q.c + 'x²+' + q.d, q.c * q.a * q.a + q.d, q.c * q.b * q.b + q.d)];
      } else if (numero === 8) { // dixièmes : largeur entre a et b, longueur entre c et d
        const a = n(1, 50), b = a + n(1, 20), c = b + n(1, 20), d = c + n(1, 20);
        q.a = D(a, 1); q.b = D(b, 1); q.c = D(c, 1); q.d = D(d, 1); q.s = D(a + c, 1); q.t = D(b + d, 1);
        q.l = [M('aire', D(a * c, 2), D(b * d, 2)), M('périmètre', D(2 * (a + c), 1), D(2 * (b + d), 1))];
      } else if (numero === 9) {
        const a = n(1, 50), b = a + n(1, 20);
        q.a = D(a, 1); q.b = D(b, 1);
        q.l = [M('aire', D(a * a, 2), D(b * b, 2)), M('périmètre', D(4 * a, 1), D(4 * b, 1))];
      } else { q.a = n(2, 9); q.b = q.a + 1; q.l = [M('aire', D(31 * q.a * q.a, 1), D(32 * q.b * q.b, 1))]; }
      if (numero > 7) { q.lettres = []; q.avec = [',']; }
      return q;
    },
    verifier: function (q, r) { const c = MEP.ineg.verifier(q, r); return c === 'imprecise' ? 'faux' : c; },
    fautes: function (q, r) { return MEP.ineg.fautes(q, r); },
    solution: function (q) { return MEP.ineg.solution(q); },
    explication: function (q) {
      const I = MEP.ineg, f = function (t) { return '$' + t + '$'; }, fin = function (i) { return f(q.l[i].but.replace('T', q.l[i].e)); }, e = q.l[0].e;
      if (q.genre === 1) return I.blocs(['Si $a<b$, alors $a+c<b+c$ : on ajoute $c$ aux deux membres.', 'Si $c<d$, alors $b+c<b+d$ : on ajoute $b$ aux deux membres.', 'Donc $a+c<b+c<b+d$, et finalement $a+c<b+d$.']);
      if (q.genre === 2) return I.blocs(['Si $a<b$ et $0<c$, alors $ac<bc$ : on multiplie par $c$, qui est positif.', 'Si $c<d$ et $0<b$, alors $bc<bd$ : on multiplie par $b$, qui est positif.', 'Donc $ac<bc<bd$, et finalement $ac<bd$.']);
      if (q.genre === 3) return I.blocs(['Somme : ' + f('1+' + q.b + '<x+y<' + q.a + '+' + q.c) + ', donc ' + fin(0) + '.', 'Produit : ' + f('1×' + q.b + '<xy<' + q.a + '×' + q.c) + ', donc ' + fin(1) + '.', 'Carré : ' + f('1²<x²<' + q.a + '²') + ', donc ' + fin(2) + '.']);
      if (q.genre === 4 || q.genre === 7) return I.blocs([f(q.a + '<x<' + q.b) + ', donc ' + f(q.a * q.e + '<' + q.e + 'x<' + q.b * q.e) + '.', 'De même, ' + f(q.c + '<y<' + q.d) + ', donc ' + f(q.c * q.f + '<' + q.f + 'y<' + q.d * q.f) + '.', 'D’où ' + fin(0) + '.']);
      if (q.genre === 5) {
        const g = q.a * q.c, h = q.b * q.d, xy = q.e + 'xy';
        return I.blocs([f(q.a + '<x<' + q.b) + ' et ' + f(q.c + '<y<' + q.d) + ', donc ' + f(g + '<xy<' + h) + ',', 'd’où ' + f(g + '×' + q.e + '<' + xy + '<' + h + '×' + q.e) + ', soit ' + f(g * q.e + '<' + xy + '<' + h * q.e) + ',', 'puis ' + f(g * q.e + '−' + q.f + '<' + e + '<' + h * q.e + '−' + q.f) + '.', 'Enfin, ' + fin(0) + '.']);
      }
      if (q.genre === 6) {
        const g = q.a * q.a, h = q.b * q.b, cx = q.c + 'x²';
        return I.blocs([f(q.a + '<x<' + q.b) + ', donc ' + f(g + '<x²<' + h) + ',', 'puis ' + f(g + '×' + q.c + '<' + cx + '<' + h + '×' + q.c) + ', soit ' + f(g * q.c + '<' + cx + '<' + h * q.c) + ',', 'd’où ' + f(g * q.c + '+' + q.d + '<' + e + '<' + h * q.c + '+' + q.d) + '.', 'Enfin, ' + fin(0) + '.']);
      }
      if (q.genre === 8) return I.blocs(['Aire : ' + f(q.a + '×' + q.c + '<"aire"<' + q.b + '×' + q.d) + ', donc ' + fin(0) + '.', 'Demi-périmètre : ' + f(q.a + '+' + q.c + '<"demi-périmètre"<' + q.b + '+' + q.d) + ',', 'd’où ' + f('2×' + q.s + '<"périmètre"<2×' + q.t) + ', enfin ' + fin(1) + '.']);
      if (q.genre === 9) return I.blocs(['Aire : ' + f(q.a + '²<"aire"<' + q.b + '²') + ', donc ' + fin(0) + '.', 'Périmètre : ' + f('4×' + q.a + '<"périmètre"<4×' + q.b) + ', soit ' + fin(1) + '.']);
      return I.blocs([f('3,1<π<3,2') + ' et ' + f(q.a + '<r<' + q.b) + ', donc ' + f(q.a + '²<r²<' + q.b + '²') + ',', 'd’où ' + f('3,1×' + q.a * q.a + '<"aire"<3,2×' + q.b * q.b) + ', soit ' + fin(0) + '.']);
    },
    consigne: function (q, champ) {
      const I = MEP.ineg, p = function (t, c) { return I.para(t, champ, c); };
      if (q.genre === 1) return [p('$a$, $b$, $c$ et $d$ désignent des nombres quelconques. Complète par < ou >.'), p('Si $a<b$, alors $a+c$ {s0} $b+c$,'), p('et si de plus $c<d$, alors $b+c$ {s1} $b+d$.'), p('On en déduit que, si $a<b$ et $c<d$, alors $a+c$ {s2} $b+d$.')];
      if (q.genre === 2) return [p('$a$, $b$, $c$ et $d$ désignent des nombres. Complète par < ou >.'), p('Si $0<a<b$ et $0<c$, alors $ac$ {s0} $bc$,'), p('et si de plus $c<d$, alors $bc$ {s1} $bd$.'), p('On en déduit que, si $0<a<b$ et $0<c<d$, alors $ac$ {s2} $bd$.')];
      const rappel = p('Rappel : si $a<b$ et $c<d$, alors $a+c<b+d$. Si $0<a<b$ et $0<c<d$, alors $a×c<b×d$.'), entre = function (a, b) { return a + ' cm et ' + b + ' cm'; };
      if (q.genre < 8) {
        const x = '$' + (q.genre === 3 ? '1<x<' + q.a : q.a + '<x<' + q.b) + '$', y = q.genre === 6 ? '' : ' et $' + (q.genre === 3 ? q.b + '<y<' + q.c : q.c + '<y<' + q.d) + '$';
        return [rappel, p('Sachant que ' + x + y + ', donne un encadrement de :')].concat(q.l.map(function (l, i) { return p('$' + l.e + '$ : {r' + i + '}'); }));
      }
      const l = function (i) { return '{g' + i + '} $' + q.l[i].e + '$ {d' + i + '}'; };
      if (q.genre === 10) return [rappel, p('Un disque a un rayon compris entre ' + entre(q.a, q.b) + '. En utilisant un encadrement au dixième de $π$, donne un encadrement de l’aire du disque, en cm² :'), p(l(0)), p('Écris un nombre et un signe de comparaison dans chaque zone de saisie.')];
      return [rappel, p(q.genre === 8 ? 'Un rectangle a une largeur comprise entre ' + entre(q.a, q.b) + ' et une longueur comprise entre ' + entre(q.c, q.d) + '. Donne un encadrement de :' : 'Un carré a un côté compris entre ' + entre(q.a, q.b) + '. Donne un encadrement de :'),
        p('son aire, en cm² : ' + l(0)), p('son périmètre, en cm : ' + l(1)), p('Écris un nombre et un signe de comparaison dans chaque zone de saisie.')];
    },
    saisie: function (q) { return MEP.ineg.saisie({})(q); },
    exemples: function (q) {
      const l = MEP.ineg.exemples(q), s = MEP.ineg.solution(q);
      if (q.genre === 3) l.push([Object.assign({}, s, { r2: '' }), 'incomplet'], [Object.assign({}, s, { r2: '0<x²<' + q.a }), 'faux']);
      if (q.genre === 6) l.push([{ r0: (q.a * q.a) + '<x²<' + q.b * q.b }, 'equivalente']);
      return l;
    },
    autresJustes: function (q) { return MEP.ineg.autresJustes(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On peut ajouter membre à membre deux inégalités de même sens : si $a<b$ et $c<d$, alors $a+c<b+d$.'), I.para('On peut multiplier membre à membre deux inégalités de même sens quand tous les nombres sont positifs : si $0<a<b$ et $0<c<d$, alors $ac<bd$.'),
        I.para('Exemple : si $20<x<30$ et $40<y<50$, alors $60<x+y<80$ et $800<xy<1500$.'), I.para('Pour encadrer $2x+3y$, encadre d’abord $2x$, puis $3y$ : $40<2x<60$ et $120<3y<150$, donc $160<2x+3y<210$.'), I.para('Pour encadrer un carré : $20<x<30$, donc $400<x²<900$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
