/*
 * 3G1s1ex1.js — « Produits en croix »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; };
  const exo = {
    id: '3G1s1ex1',
    titre: 'Produits en croix',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'],
    remarques: { vide: 'Il faut saisir les deux réponses !', incomplet: 'Il faut saisir les deux réponses !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { une: 'Faux ! Il y a une erreur !', deux: 'Faux ! Il y a deux erreurs !' },
    // Le quotient connu est c/a (premiers entre eux) ; x/b et d/y lui sont égaux. Questions 1 à 3 : x et y s'écrivent au dixième ; 4 et 5 : non.
    preparer: function (alea) { return alea.melange([0, 1, 2]).concat(alea.parmi(2, [0, 1, 2])); },
    tirer: function (numero, alea, partie) {
      const exact = numero < 4;
      for (;;) {
        const n = function () { return alea.entier(2, 59); }, a = n(), c = n(), b = n(), d = n();
        if (pgcd(a, c) !== 1 || a === b || c === d || c * b >= 100 * a || a * d >= 100 * c) continue;
        if ((10 * c * b % a === 0) !== exact || (10 * a * d % c === 0) !== exact) continue;
        return { a: a, b: b, c: c, d: d, exact: exact, connu: partie.serie[numero - 1], croise: alea.entier(0, 1) };
      }
    },
    x: function (q) { return MEP.quotient(q.c * q.b, q.a); },
    y: function (q) { return MEP.quotient(q.a * q.d, q.c); },
    juger: function (q, r) {
      const f = [], T = MEP.t4;
      let approche = false, mal = false;
      ['x', 'y'].forEach(function (k) {
        const lu = MEP.lireNombre(r[k]).valeur, v = exo[k](q);
        if (!lu) { mal = true; return; }
        if (MEP.quotient(lu, 1).egale(v)) return;
        if (!T.proche(lu, v, 1)) f.push(k); else if (q.exact) approche = true;
      });
      return { code: mal ? 'ecriture' : f.length ? ['', 'une', 'deux'][f.length] : approche ? 'approche' : 'juste', fautes: mal ? [] : f };
    },
    verifier: function (q, r) { return !r.x && !r.y ? 'vide' : !r.x || !r.y ? 'incomplet' : exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return { x: MEP.saisi(MEP.t4.arrondir(exo.x(q), 1)), y: MEP.saisi(MEP.t4.arrondir(exo.y(q), 1)) }; },
    explication: function (q) {
      const T = MEP.t4, i = function (t) { return MEP.html('i', {}, t); }, s = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
      return ['Les produits en croix sont égaux : ', s([i('x'), ' × ' + q.a + ' = ' + q.b + ' × ' + q.c]), ' et ', s([i('y'), ' × ' + q.c + ' = ' + q.d + ' × ' + q.a]), '. Donc ',
        s([i('x'), ' = ', MEP.fraction(q.b + ' × ' + q.c, String(q.a)), ' ' + T.valeur(exo.x(q), 1)]), ' et ', s([i('y'), ' = ', MEP.fraction(q.d + ' × ' + q.a, String(q.c)), ' ' + T.valeur(exo.y(q), 1)]), '.'];
    },
    consigne: function (q, champ) {
      const T = MEP.t4, i = function (t) { return MEP.html('i', {}, t); }, s = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
      const f = [MEP.fraction(i('x'), String(q.b)), MEP.fraction(String(q.d), i('y'))], signe = q.exact ? ' = ' : ' ≈ ';
      if (q.croise) f.reverse();
      f.splice(q.connu, 0, MEP.fraction(String(q.c), String(q.a)));
      return [T.p('On donne les égalités de rapports :'), T.p(s([f[0], ' = ', f[1], ' = ', f[2]])), T.p(['Calcule les valeurs de ', i('x'), ' et de ', i('y'), '.' + (q.exact ? '' : ' Donne des valeurs approchées à 0,1 près.')]),
        T.p([s([i('x'), signe, champ('x')]), ' et ', s([i('y'), signe, champ('y')])])];
    },
    saisie: function () { return { type: 'champs', touches: MEP.t4.DECIMAL, max: 6, champs: { x: { etiquette: 'Valeur de x' }, y: { etiquette: 'Valeur de y' } } }; },
    exemples: function (q) {
      const s = exo.solution(q), plus = function (t, k) { return MEP.saisi(MEP.lireNombre(t).valeur.plus(k)); };
      const l = [[{ x: plus(s.x, '1'), y: s.y }, 'une'], [{ x: plus(s.x, '0,3'), y: plus(s.y, '0,3') }, 'deux'], [{ x: s.x, y: '' }, 'incomplet'], [{ x: s.x, y: ',' }, 'ecriture']];
      return l.concat(q.exact ? [[{ x: plus(s.x, '0,05'), y: s.y }, 'approche']] : []);
    },
    autresJustes: function (q) { // au centième, un peu au-dessus, ou un dixième au-dessus ou au-dessous
      if (q.exact) return [];
      const a = exo.solution(q), l = [], v = function (k) {
        const d = MEP.lireNombre(a[k]).valeur;
        return [d, MEP.t4.arrondir(exo[k](q), 2), d.plus('0,07'), d.plus('0,1'), d.moins('0,1')].filter(function (e) { return MEP.t4.proche(e, exo[k](q), 1); }).map(MEP.saisi);
      };
      v('x').forEach(function (x) { v('y').forEach(function (y) { l.push({ x: x, y: y }); }); });
      return l;
    },
    aide: function (zone) {
      const T = MEP.t4, f = MEP.fraction, i = function (t) { return MEP.html('i', {}, t); };
      zone.append(T.p('Si deux quotients sont égaux, alors leurs produits en croix sont égaux.'),
        T.p(['Exemple : ', f('35', '49'), ' = ', f(i('x'), '84'), '. Alors ', i('x'), ' × 49 = 35 × 84, donc ', i('x'), ' = ', f('35 × 84', '49'), ' = 60.']),
        T.p('Quand il y a trois quotients égaux, repère d’abord celui dont on connaît le numérateur et le dénominateur. Compare ensuite chacun des deux autres avec lui.'));
    },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
