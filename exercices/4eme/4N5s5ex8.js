/*
 * 4N5s5ex8.js — « Encadrements »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Encadrement donné : [valeur, rang] en dixièmes (questions 1, 2, 3, 7, 8), centièmes (4, 5, 6) ou entiers (9, 10) ; sens < ou >.
  const exo = {
    id: '4N5s5ex8',
    titre: 'Encadrements',
    essais: 1,
    modules: ['expressions', 'formules', 'nombres', 'exercices/communs/4N5inegalites'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : chaque borne doit être un seul nombre !' },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens des inégalités !', equivalente: 'Faux ! Ce n’est pas l’expression demandée !' },
    tirer: function (numero, alea) {
      const I = MEP.ineg, rang = [1, 1, 1, 2, 2, 2, 1, 1, 0, 0][numero - 1], s = numero > 3 && numero < 7 || numero === 8 || numero === 10 ? '>' : '<';
      const a = rang === 1 ? alea.entier(2, 101) : rang === 2 ? alea.entier(2, 1001) : alea.entier(0, 19) * alea.signe() + 0, b = s === '<' ? a + 1 : a - 1;
      const n = function (v) { return I.n(MEP.decimal(v, rang)); }, u = Math.pow(10, rang), x = I.lettre(alea), c = alea.entier(2, 9), d = alea.entier(2, 9);
      // Ce que l'on calcule : k x + m (écrit m − x à la question 10).
      const k = [c, 1, 1, c, 1, 1, c, c, -c, -1][numero - 1], m = [0, -c, c, 0, -c, c, d, -d, d, d][numero - 1];
      const e = numero === 10 ? d + '−' + x : (k === 1 ? '' : I.n(k)) + x + (m ? I.op(m) : ''), t = k < 0 ? (s === '<' ? '>' : '<') : s;
      return { x: x, k: k, m: m, a: n(a), b: n(b), s: s, t: t, ka: n(k * a + 0), kb: n(k * b + 0), lettres: [x], donnee: n(a) + s + x + s + n(b), l: [{ genre: 'entiere', e: e, but: n(k * a + m * u + 0) + t + e + t + n(k * b + m * u + 0) }] };
    },
    verifier: function (q, r) { const c = MEP.ineg.verifier(q, { r0: r }); return c === 'imprecise' ? 'faux' : c; },
    solution: function (q) { return q.l[0].but; },
    explication: function (q) {
      const I = MEP.ineg, l = ['Si $' + q.donnee + '$, alors'], e = q.l[0].e, kx = (q.k === 1 ? '' : q.k === -1 ? '−' : I.n(q.k)) + q.x, ch = function (g, c, d, s) { return '$' + g + s + c + s + d + '$'; };
      const p = function (t) { return t[0] === '−' ? '(' + t + ')' : t; };
      if (q.k !== 1) l.push(ch(I.n(q.k) + '×' + p(q.a), kx, I.n(q.k) + '×' + p(q.b), q.t) + (q.k < 0 ? ' : on multiplie par un nombre négatif, l’ordre est inversé.' : ' : on multiplie par un nombre positif.'));
      if (q.k !== 1 && q.m) l.push('Donc ' + ch(q.ka, kx, q.kb, q.t) + ', puis');
      if (q.m) l.push(q.k === -1 ? ch(q.m + '+' + p(q.ka), e, q.m + '+' + p(q.kb), q.t) + ',' : ch(q.ka + I.op(q.m), e, q.kb + I.op(q.m), q.t) + ',');
      l.push('d’où $' + q.l[0].but + '$.');
      return I.blocs(l);
    },
    consigne: function (q, champ) {
      const I = MEP.ineg;
      return [I.para('Sachant que $' + q.donnee + '$, donne un encadrement de $' + q.l[0].e + '$ :'), I.para('{reponse}', champ, 'bilan')];
    },
    saisie: { type: 'expressions', lettres: function (q) { return q.lettres; }, avec: ['<', '>', ','], sans: ['×', '(', ')', '²'], max: 18 },
    exemples: function (q) {
      const but = q.l[0].but, faux = but.replace(/^[^<>]*/, /</.test(but) ? '−999' : '999'); // vrai, mais ce n'est pas l'encadrement demandé
      return MEP.ineg.exemples(q).map(function (c) { return [c[0].r0, c[1]]; }).concat([[faux, 'faux']], q.k === 1 ? [[q.donnee, 'equivalente']] : []);
    },
    autresJustes: function (q) { return [MEP.ineg.retournee(q.l[0].but)]; },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On part de l’encadrement donné et on fait la même opération sur les trois membres.'), I.liste(['Ajouter ou soustraire un même nombre ne change pas l’ordre.', 'Multiplier par un même nombre positif ne change pas l’ordre.', 'Multiplier par un même nombre négatif inverse l’ordre.']),
        I.para('Exemple : si $1,2<t<1,3$, alors $20×1,2<20t<20×1,3$, donc $24<20t<26$. En ajoutant 15 : $39<20t+15<41$.'), I.para('Avec un nombre négatif : si $−4<t<5$, alors $40>−10t>−50$.'), I.para('Écris l’encadrement en entier : une borne, un signe, l’expression, un signe, l’autre borne.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
