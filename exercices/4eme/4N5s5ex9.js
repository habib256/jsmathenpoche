/*
 * 4N5s5ex9.js — « Encadrements (bis) »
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
    id: '4N5s5ex9',
    titre: 'Encadrements (bis)',
    essais: 2,
    modules: ['expressions', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/4N5inegalites'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : chaque borne doit être un seul nombre !' },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens des inégalités !', equivalente: 'Faux ! Ce n’est pas l’expression demandée !' },
    preparer: function (alea) { const a = alea.entier(2, 11); return { a: a, b: a + alea.entier(0, 9) }; }, // le rectangle des questions 6 et 7
    tirer: function (numero, alea, partie) {
      const D = function (v, rang) { return MEP.ineg.n(MEP.decimal(v, rang)); }, q = { genre: numero, a: alea.entier(2, 11), b: alea.entier(2, 11), c: alea.entier(2, 9), d: alea.entier(2, 9) };
      const mot = function (nom, bas, haut) { q.nom = nom; q.l = [{ genre: 'bornes', mot: true, e: '"' + nom + '"', but: bas + '<T<' + haut }]; };
      if (numero < 5) { // u : le nombre encadré ; bas et haut, en dixièmes ou en centièmes
        const rang = numero < 3 ? 1 : 2, unite = Math.pow(10, rang), moins = numero === 4;
        let bas = numero === 1 ? 31 : 314;
        q.u = 'π';
        if (numero % 2 === 0) {
          do q.angle = alea.entier(moins ? 10 : 1, moins ? 88 : 89); while (q.angle === 60);
          q.u = 'cos(' + q.angle + '°)';
          bas = Number(MEP.saisi(MEP.reel('cos(' + q.angle + ')').tronque(rang).fois(unite)));
        }
        const v = function (n) { return D((moins ? -1 : 1) * q.b * n + (numero === 3 ? -1 : 1) * q.a * unite, rang); };
        q.e = numero < 3 ? q.a + '+' + q.b + q.u : numero === 3 ? q.b + 'π−' + q.a : '−' + q.b + q.u + '+' + q.a;
        q.bas = D(bas, rang); q.haut = D(bas + 1, rang); q.pbas = D(q.b * bas * (moins ? -1 : 1), rang); q.phaut = D(q.b * (bas + 1) * (moins ? -1 : 1), rang);
        q.l = [{ genre: 'entiere', e: q.u, but: q.bas + '<' + q.u + '<' + q.haut }, { genre: 'entiere', e: q.e, but: moins ? v(bas + 1) + '<' + q.e + '<' + v(bas) : v(bas) + '<' + q.e + '<' + v(bas + 1) }];
      } else if (numero === 5) { // (c + x)/d, avec des bornes au centième près exactes
        let a, b;
        do { a = alea.entier(2, 101); b = a + alea.entier(1, 7); q.c = alea.entier(2, 9); q.d = alea.entier(2, 9); } while ((a + 10 * q.c) * 10 % q.d || (b + 10 * q.c) * 10 % q.d);
        q.bas = D(a, 1); q.haut = D(b, 1); q.sbas = D(a + 10 * q.c, 1); q.shaut = D(b + 10 * q.c, 1);
        q.l = [{ genre: 'bornes', e: '(' + q.c + '+x)/' + q.d, but: D((a + 10 * q.c) * 10 / q.d, 2) + '<(' + q.c + '+x)/' + q.d + '<' + D((b + 10 * q.c) * 10 / q.d, 2) }];
      } else if (numero < 8) {
        const s = partie && partie.serie || { a: 5, b: 7 };
        q.a = s.a; q.b = s.b; q.c = s.b + 2;
        if (numero === 6) mot('aire', q.a * q.b, q.a * q.c); else mot('périmètre', 2 * (q.a + q.b), 2 * (q.a + q.c));
      } else if (numero === 8) mot('périmètre', D(62 * q.a, 1), D(64 * q.a, 1));
      else if (numero === 9) { const a = alea.entier(2, 101); q.bas = D(a, 1); q.haut = D(a + 1, 1); mot('périmètre', D(4 * a, 1), D(4 * a + 4, 1)); }
      else {
        let a, b;
        do { a = alea.entier(2, 101); b = a + alea.entier(1, 7); q.c = alea.entier(2, 9); } while (b >= 10 * q.c);
        q.bas = D(a, 1); q.haut = D(b, 1); q.sbas = D(a + 10 * q.c, 1); q.shaut = D(b + 10 * q.c, 1);
        mot('aire', D((a + 10 * q.c) * q.d * 5, 2), D((b + 10 * q.c) * q.d * 5, 2));
      }
      if (q.angle) q.avec = [[q.u, 'cos ' + q.angle + '°', 'cosinus de ' + q.angle + ' degrés'], ',']; else q.avec = numero < 5 ? ['π', ','] : [','];
      return q;
    },
    verifier: function (q, r) { const c = MEP.ineg.verifier(q, r); return c === 'imprecise' ? 'faux' : c; },
    fautes: function (q, r) { return MEP.ineg.fautes(q, r); },
    solution: function (q) { return MEP.ineg.solution(q); },
    explication: function (q) {
      const I = MEP.ineg, l = q.l[0], f = function (t) { return '$' + t + '$'; }, fin = function () { return 'Finalement, ' + f(l.but.replace('T', l.e)) + '.'; }, h = function (u) { return u + ' < '; };
      if (q.genre < 5) {
        const k = (q.genre === 4 ? '−' : '') + q.b, s = q.genre === 4 ? '>' : '<', o = q.genre === 3 ? '−' + q.a : '+' + q.a, ku = k + q.u;
        return I.blocs(['Si ' + f(l.but) + ', alors ' + f(k + '×' + q.bas + s + ku + s + k + '×' + q.haut) + (q.genre === 4 ? ' : on multiplie par un nombre négatif, l’ordre est inversé.' : ','), 'd’où ' + f(q.pbas + s + ku + s + q.phaut) + ', puis ' + f(q.pbas + o + s + ku + o + s + q.phaut + o) + '.',
          'Finalement, ' + f(q.genre === 4 ? I.retournee(q.l[1].but) : q.l[1].but) + '.']);
      }
      if (q.genre === 5) return I.blocs([f(q.bas + '<x<' + q.haut) + ', alors ' + f(q.c + '+' + q.bas + '<' + q.c + '+x<' + q.c + '+' + q.haut) + ',', 'd’où ' + f(q.sbas + '/' + q.d + '<' + l.e + '<' + q.shaut + '/' + q.d) + '.', fin()]);
      if (q.genre === 6) return I.blocs(['Si ' + f(q.b + '<"longueur"<' + q.c) + ', alors ' + f(q.b + '×' + q.a + '<"aire"<' + q.c + '×' + q.a) + '.', fin()]);
      if (q.genre === 7) return I.blocs(['Si ' + f(q.b + '<"longueur"<' + q.c) + ', alors ' + f('2×' + q.b + '<2×"longueur"<2×' + q.c) + ',', 'd’où ' + f(2 * q.b + '+' + 2 * q.a + '<"périmètre"<' + 2 * q.c + '+' + 2 * q.a) + '.', fin()]);
      if (q.genre === 8) return I.blocs([f('3,1<π<3,2') + ', alors ' + f('2×3,1<2π<2×3,2') + ',', 'puis ' + f(q.a + '×6,2<2×π×"rayon"<' + q.a + '×6,4') + '.', fin()]);
      if (q.genre === 9) return I.blocs([f(q.bas + '<"côté"<' + q.haut) + ', alors ' + f('4×' + q.bas + '<"périmètre"<4×' + q.haut) + '.', fin()]);
      return I.blocs([f(q.bas + '<"petite base"<' + q.haut) + ', alors ' + f(q.bas + '+' + q.c + '<"somme des bases"<' + q.haut + '+' + q.c) + ',', 'd’où ' + f(q.sbas + '×' + q.d + '÷2<"aire"<' + q.shaut + '×' + q.d + '÷2') + '.', fin()]);
    },
    consigne: function (q, champ) {
      const I = MEP.ineg, p = function (t, c) { return I.para(t, champ, c); };
      if (q.genre < 5) {
        const r = q.genre < 3 ? 'dixième' : 'centième';
        return [p('En utilisant une calculatrice, donne un encadrement au ' + r + ' de $' + q.u + '$ et déduis-en un encadrement de $' + q.e + '$.'), p('Encadrement au ' + r + ' de $' + q.u + '$ : {r0}'), p('Encadrement de $' + q.e + '$ : {r1}')];
      }
      const t = { 5: '$x$ est un nombre compris entre ' + q.bas + ' et ' + q.haut + '. Donne un encadrement de $' + q.l[0].e + '$ :',
        6: 'Un rectangle a pour largeur ' + q.a + ' cm et une longueur comprise entre ' + q.b + ' cm et ' + q.c + ' cm. Encadre au plus près l’aire de ce rectangle, en cm² :',
        7: 'Un rectangle a pour largeur ' + q.a + ' cm et une longueur comprise entre ' + q.b + ' cm et ' + q.c + ' cm. Encadre au plus près le périmètre de ce rectangle, en cm :',
        8: 'Un cercle a pour rayon ' + q.a + ' cm. En utilisant un encadrement au dixième du nombre $π$, encadre au plus près le périmètre de ce cercle, en cm :',
        9: 'Encadre le périmètre, en cm, d’un carré dont le côté est compris entre ' + q.bas + ' cm et ' + q.haut + ' cm :',
        10: 'Donne l’encadrement de l’aire d’un trapèze, en cm², sachant que sa grande base mesure ' + q.c + ' cm, que sa petite base est comprise entre ' + q.bas + ' cm et ' + q.haut + ' cm, et que sa hauteur mesure ' + q.d + ' cm :' };
      return [p(t[q.genre]), p('{g0} $' + q.l[0].e + '$ {d0}'), p('Écris un nombre et un signe de comparaison dans chaque zone de saisie.')];
    },
    saisie: function (q) { return MEP.ineg.saisie({})(q); },
    exemples: function (q) {
      const l = MEP.ineg.exemples(q), s = MEP.ineg.solution(q);
      if (q.genre < 5) l.push([{ r0: s.r0, r1: '' }, 'incomplet'], [{ r0: s.r0, r1: s.r0 }, 'equivalente'], [{ r0: '3<' + q.u + '<4', r1: s.r1 }, 'faux']);
      return l;
    },
    autresJustes: function (q) { return MEP.ineg.autresJustes(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Un encadrement au dixième utilise deux nombres à un chiffre après la virgule qui se suivent. Exemple : la calculatrice donne $√2=1,414…$, donc $1,4<√2<1,5$ au dixième et $1,41<√2<1,42$ au centième.'),
        I.para('Fais ensuite les mêmes opérations sur les trois membres : $20×1,4<20√2<20×1,5$, donc $28<20√2<30$, puis $43<20√2+15<45$.'),
        I.para('Si tu multiplies par un nombre négatif, l’ordre est inversé.'),
        I.para('Périmètre du rectangle : $2×(L+l)$ ; du carré : $4×c$ ; du cercle : $2×π×r$. Aire du rectangle : $L×l$ ; du trapèze : $(B+b)×h÷2$.'),
        I.para('Écris les signes < ou > dans les zones de saisie.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
