/*
 * 4N4s6ex4.js — « Factorisations »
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
    id: '4N4s6ex4',
    titre: 'Factorisations',
    essais: 1,
    modules: ['choix', 'exercices/communs/4N4litteral'],
    // e : expression à factoriser ; k : facteur commun ; m : les deux produits ; choix : la bonne forme, puis trois fausses.
    tirer: function (numero, alea) {
      const L = MEP.litteral, x = L.lettre(alea), M = L.monome, P = L.plus, simple = numero > 2 && numero < 9, haut = numero === 9 ? 19 : 9, impair = numero % 2 === 1;
      const t = L.jusqua(function () { return { a: alea.entier(2, haut) * alea.signe(), b: alea.entier(2, haut) }; }, function (t) {
        // Questions 1 et 2 : b(a − b + x) serait égal à l'expression pour a = 4 et b = 2.
        return (L.pgcd(t.a, t.b) === 1) === simple && Math.abs(t.a) !== t.b && !(numero < 3 && t.b * (t.a - t.b) === t.a);
      });
      const a = t.a, b = t.b, p = L.pgcd(a, b), s = impair ? 1 : -1, S = function (u) { return u < 0 ? ' - ' : ' + '; }, c = x + '²', d = x + '³';
      // Facteur commun négatif quand l'expression commence par un nombre négatif et continue par une soustraction.
      const k = !impair && a < 0 ? -p : p, u = a / k, v = s * b / k; // expression = k(u + v…)
      const suite = function (n, l) { return S(n) + M(Math.abs(n), l); };
      let e, choix, m;
      if (numero < 3) {
        e = a + suite(s * b, x);
        m = L.par(k) + ' × ' + L.par(u) + ' + ' + L.par(k) + ' × ' + (v < 0 ? '(' + M(v, x) + ')' : M(v, x));
        choix = [k + '(' + u + suite(v, x) + ')', M(a + s * b, x),
          impair ? b + '(' + (a - b) + ' + ' + x + ')' : a < 0 ? -b + '(' + (b + a) + ' + ' + x + ')' : b + '(' + (a - b) + ' - ' + x + ')', k + '(' + u + suite(-v, x) + ')'];
      } else if (numero < 5) {
        e = a + x + suite(s * b, x);
        m = a + ' × ' + x + S(s) + b + ' × ' + x;
        choix = ['(' + a + P(s * b) + ')' + x, s * a * b + c, (impair ? a < 0 : a > 0) ? (impair ? (a - b) + x : M(a - b, c)) : (a + s * b) + '(' + x + ' + ' + x + ')', '(' + a + P(-s * b) + ')' + x];
      } else if (numero < 7) {
        e = a + c + suite(s * b, x);
        m = a + x + ' × ' + x + S(s) + b + ' × ' + x;
        choix = ['(' + a + x + P(s * b) + ')' + x, s * a * b + d, '(' + a + P(s * b) + ')' + d, '(' + a + x + P(-s * b) + ')' + x];
      } else if (numero < 9) {
        e = a + x + suite(s * b, c);
        m = a + ' × ' + x + S(s) + b + x + ' × ' + x;
        choix = ['(' + a + suite(s * b, x) + ')' + x, s * a * b + d, '(' + a + P(s * b) + ')' + d, '(' + a + suite(-s * b, x) + ')' + x];
      } else if (numero === 9) {
        e = a + c + suite(b, x);
        m = k + x + ' × ' + (u < 0 ? '(' + M(u, x) + ')' : M(u, x)) + ' + ' + k + x + ' × ' + v;
        choix = [k + x + '(' + M(u, x) + P(v) + ')', a * b + d, '(' + a + P(b) + ')' + d, k + x + '(' + M(u, x) + P(-v) + ')'];
      } else {
        e = a + x + suite(-b, c);
        m = k + x + ' × ' + u + ' + ' + (k < 0 ? '(' + k + x + ')' : k + x) + ' × ' + (v < 0 ? '(' + M(v, x) + ')' : M(v, x));
        choix = [k + x + '(' + u + suite(v, x) + ')', -a * b + d, '(' + a + P(-b) + ')' + d, k + x + '(' + u + suite(-v, x) + ')'];
      }
      return { numero: numero, x: x, nom: L.nom(alea, [x]), e: e, k: numero < 3 ? String(k) : simple ? x : k + x, m: m, choix: choix, ordre: alea.melange(['juste', 'f1', 'f2', 'f3']) };
    },
    remarques: { vide: 'Il faut choisir une réponse !' },
    verifier: function (q, r) { return !r ? 'vide' : r === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      const L = MEP.litteral;
      return ['On met ', L.E(q.k), ' en facteur :'].concat(L.lignes([q.e, q.m, q.choix[0]].map(function (t) { return q.nom + ' = ' + t; })));
    },
    consigne: function (q) {
      const L = MEP.litteral;
      return [L.p([L.E(q.x), ' désigne un nombre quelconque.']), L.p('Sélectionne la forme factorisée de l’expression proposée :'), L.p(MEP.html('strong', {}, L.E(q.nom + ' = ' + q.e)))];
    },
    saisie: function (q) {
      const rangs = { juste: 0, f1: 1, f2: 2, f3: 3 };
      return { type: 'choix', choix: q.ordre.map(function (n) { return [n, MEP.litteral.E(q.nom + ' = ' + q.choix[rangs[n]])]; }) };
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('Factoriser, c’est écrire une somme ou une différence sous la forme d’un produit. On cherche un facteur commun à tous les termes.'),
        L.p(L.lignes(['k × a + k × b = k × (a + b)', 'k × a - k × b = k × (a - b)'])),
        L.liste([
          ['On met 11 en facteur : ', E('22n + 33 = 11 × 2n + 11 × 3 = 11(2n + 3)'), '.'],
          ['On met ', E('n'), ' en facteur : ', E('-12n + 17n = (-12 + 17)n'), '.'],
          ['Un carré se décompose : ', E('13n² - n = 13n × n - 1 × n = (13n - 1)n'), '.']
        ]),
        L.p('Pour vérifier, développe la forme choisie : tu dois retrouver l’expression de départ.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
