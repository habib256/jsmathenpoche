/*
 * 4N4s1ex5.js — « Substitution par des fractions (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function (n, d) { return MEP.quotient(n, d); };
  // Quatre formes. s vaut 1 ou -1 : signe entre les deux premiers termes ; le terme suivant a l'autre signe. v : valeur de la lettre.
  const FORMES = {
    produit: { // (cx ± d)(e ∓ fx)
      texte: function (q, S) { return '(' + q.c + q.x + S(q.s) + q.d + ')(' + q.e + S(-q.s) + q.f + q.x + ')'; },
      valeur: function (q, v) { return v.fois(q.c).plus(q.s * q.d).fois(v.fois(-q.s * q.f).plus(q.e)); },
      etapes: function (q, v, S) {
        const L = MEP.litteral, p1 = v.fois(q.c), p2 = v.fois(q.f), f1 = p1.plus(q.s * q.d), f2 = p2.fois(-q.s).plus(q.e), x = L.f(v, true);
        const l = ['(' + q.c + ' × ' + x + S(q.s) + q.d + ')(' + q.e + S(-q.s) + q.f + ' × ' + x + ')', '(' + L.f(p1) + S(q.s) + q.d + ')(' + q.e + S(-q.s) + L.f(p2, true) + ')'];
        if (f1.num !== BigInt(0) && f2.num !== BigInt(0)) {
          const a = L.memeDen(p1, F(q.d, 1)), b = L.memeDen(F(q.e, 1), p2);
          l.push('(' + a.join(S(q.s)) + ')(' + b[0] + S(-q.s) + (p2.num < BigInt(0) ? '(' + b[1] + ')' : b[1]) + ')');
        }
        return l.concat(L.f(f1) + ' × ' + L.f(f2, true));
      }
    },
    carre: { // cx² ± dx ∓ e
      texte: function (q, S) { return q.c + q.x + '²' + S(q.s) + q.d + q.x + S(-q.s) + q.e; },
      valeur: function (q, v) { return v.fois(v).fois(q.c).plus(v.fois(q.s * q.d)).plus(-q.s * q.e); },
      etapes: function (q, v, S) {
        const L = MEP.litteral, x = L.f(v, true), c = v.fois(v);
        return [q.c + ' × ' + (v.num < BigInt(0) ? x : '(' + x + ')') + '²' + S(q.s) + q.d + ' × ' + x + S(-q.s) + q.e, q.c + ' × ' + L.f(c) + S(q.s) + q.d + ' × ' + x + S(-q.s) + q.e]
          .concat(FORMES.somme([c.fois(q.c), v.fois(q.d), F(q.e, 1)], [1, q.s, -q.s], S));
      }
    },
    facteur: { // x/c (d - e/f x)
      texte: function (q) { return '{' + q.x + '/' + q.c + '}(' + q.d + ' - {' + q.e + '/' + q.f + '}' + q.x + ')'; },
      valeur: function (q, v) { return v.fois(F(1, q.c)).fois(F(q.d, 1).moins(F(q.e, q.f).fois(v))); },
      etapes: function (q, v, S) {
        const L = MEP.litteral, x = L.f(v, true), p = F(q.e, q.f).fois(v), k = v.fois(F(1, q.c)), m = F(q.d, 1).moins(p);
        const s = p.num < BigInt(0) ? 1 : -1, b = L.memeDen(F(q.d, 1), p.fois(p.num < BigInt(0) ? -1 : 1));
        return [x + ' × {1/' + q.c + '} × (' + q.d + ' - {' + q.e + '/' + q.f + '} × ' + x + ')', L.f(k) + ' × (' + q.d + ' - ' + L.f(p, true) + ')', L.f(k) + ' × (' + b.join(S(s)) + ')', L.f(k) + ' × ' + L.f(m, true)];
      }
    },
    quotients: { // c/d x² ± e/f x ∓ g
      texte: function (q, S) { return '{' + q.c + '/' + q.d + '}' + q.x + '²' + S(q.s) + '{' + q.e + '/' + q.f + '}' + q.x + S(-q.s) + q.g; },
      valeur: function (q, v) { return v.fois(v).fois(F(q.c, q.d)).plus(v.fois(F(q.s * q.e, q.f))).plus(-q.s * q.g); },
      etapes: function (q, v, S) {
        const L = MEP.litteral, x = L.f(v, true), c = v.fois(v), k = '{' + q.c + '/' + q.d + '} × ', m = S(q.s) + '{' + q.e + '/' + q.f + '} × ' + x + S(-q.s) + q.g;
        return [k + (v.num < BigInt(0) ? x : '(' + x + ')') + '²' + m, k + L.f(c) + m].concat(FORMES.somme([c.fois(F(q.c, q.d)), v.fois(F(q.e, q.f)), F(q.g, 1)], [1, q.s, -q.s], S));
      }
    },
    // Termes avec leurs signes, puis au même dénominateur.
    somme: function (termes, signes, S) {
      const L = MEP.litteral, ppcm = termes.reduce(function (m, t) { const d = Number(t.den); return m / L.pgcd(m, d) * d; }, 1);
      const ecrire = function (f) { return termes.map(function (t, i) { return (i ? S(signes[i]) : '') + (i && t.num < BigInt(0) ? '(' + f(t) + ')' : f(t)); }).join(''); };
      const l = [ecrire(function (t) { return L.f(t); })];
      return ppcm === 1 ? l : l.concat(ecrire(function (t) { return '{' + Number(t.num) * (ppcm / Number(t.den)) + '/' + ppcm + '}'; }));
    }
  };
  const S = function (s) { return s < 0 ? ' - ' : ' + '; };

  const exo = {
    id: '4N4s1ex5',
    titre: 'Substitution par des fractions (niveau 2)',
    essais: 2,
    modules: ['nombres', 'exercices/communs/4N4litteral'],
    tirer: function (numero, alea) {
      const L = MEP.litteral, g = L.pgcd, n = function () { return alea.entier(2, 9); }, s = alea.signe(), x = L.lettre(alea);
      const forme = numero < 5 ? 'produit' : numero < 7 ? 'carre' : numero < 9 ? 'facteur' : 'quotients';
      const t = L.jusqua(function () {
        const a = numero < 3 || numero === 5 ? 1 : [3, 4, 6, 8, 10].indexOf(numero) >= 0 ? -n() : n();
        return { forme: forme, s: s, a: a, b: n(), c: numero > 8 ? n() * alea.signe() : n(), d: n(), e: n(), f: n(), g: n() };
      }, function (t) {
        const v = exo.valeur(t), petit = Math.abs(Number(v.num)) < 100 && Number(v.den) < 100;
        if (g(t.a, t.b) !== 1 || !petit) return false;
        if (numero === 3) return v.num === BigInt(0) && g(t.c, t.b) !== 1 && g(t.f, t.b) !== 1 && (t.f % t.b !== 0 || t.c % t.b !== 0);
        if (numero < 5) return v.num !== BigInt(0) && g(t.c, t.b) !== 1 && g(t.f, t.b) !== 1 && t.f % t.b !== 0 && t.c % t.b !== 0;
        if (numero < 7) return g(t.c, t.b) !== 1 && g(t.d, t.b) !== 1 && t.d % t.b !== 0;
        const croise = g(t.e, t.f) === 1 && g(t.a * t.e, t.b * t.f) !== 1 && t.e * t.a % (t.f * t.b) !== 0;
        return croise && (numero < 9 ? g(t.a, t.c) !== 1 : g(t.c, t.d) === 1 && g(t.a * t.c, t.d * t.b) !== 1);
      });
      return Object.assign({ x: x, nom: L.nom(alea, [x]) }, t);
    },
    valeur: function (q) { return FORMES[q.forme].valeur(q, F(q.a, q.b)); },
    remarques: {
      vide: 'Il faut écrire ta réponse : un nombre ou une fraction !', incomplet: 'Il faut compléter le numérateur et le dénominateur !',
      deux: 'Donne une seule réponse : un nombre ou une fraction, pas les deux !', ecriture: 'Un nombre est mal écrit !',
      denominateur: 'Écris la fraction avec un dénominateur positif : le signe − se place au numérateur.', zero: 'Le dénominateur d’une fraction ne peut pas être 0 !'
    },
    messages: { faux: 'Faux !', simplifie: 'Faux ! Le résultat n’est pas simplifié !' },
    verifier: function (q, r) { return MEP.litteral.nombreOuFraction.verifier(r, exo.valeur(q)); },
    solution: function (q) { return MEP.litteral.nombreOuFraction.solution(exo.valeur(q)); },
    autresJustes: function (q) { return MEP.litteral.nombreOuFraction.autresJustes(exo.valeur(q)); },
    exemples: function (q) { return MEP.litteral.nombreOuFraction.exemples(exo.valeur(q)); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat('−', ','), champs: { ent: { max: 10, etiquette: 'Réponse sous forme de nombre' }, num: { max: 6, etiquette: 'Numérateur' }, den: { max: 6, etiquette: 'Dénominateur' } }, ordre: ['ent', 'num', 'den'] },
    explication: function (q) {
      const L = MEP.litteral, l = FORMES[q.forme].etapes(q, F(q.a, q.b), S).concat(L.f(exo.valeur(q)));
      return L.lignes(l.filter(function (t, i) { return t !== l[i - 1]; }).map(function (t) { return q.nom + ' = ' + t; }));
    },
    consigne: function (q, champ) {
      const L = MEP.litteral;
      return [L.p(['Donne la valeur de ', L.E(q.nom + ' = ' + FORMES[q.forme].texte(q, S)), ' pour ', L.E(q.x + ' = {' + q.a + '/' + q.b + '}'), '.'])].concat(L.nombreOuFraction.lignes(q.nom, champ));
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On remplace chaque fois la lettre par la fraction donnée et on écrit les signes × sous-entendus. On respecte les priorités, et on simplifie dès que possible.'),
        L.p(['Exemple 1 : ', E('E = (3k + 13)(5 - 2k)'), ' pour ', E('k = {7/3}'), '.']), L.p(L.lignes(['E = (3 × {7/3} + 13)(5 - 2 × {7/3})', 'E = (7 + 13)({15/3} - {14/3})', 'E = 20 × {1/3}', 'E = {20/3}'])),
        L.p(['Exemple 2 : ', E('H = 3n² - 4n - 2'), ' pour ', E('n = {-2/7}'), '.']), L.p(L.lignes(['H = 3 × ({-2/7})² - 4 × ({-2/7}) - 2', 'H = {12/49} + {8/7} - 2', 'H = {12/49} + {56/49} - {98/49}', 'H = {-30/49}'])),
        L.p([E('{n/5}'), ' peut s’écrire ', E('n × {1/5}'), '. Si l’un des facteurs d’un produit est égal à 0, le produit est égal à 0.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
