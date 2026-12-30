/*
 * 2N8s3ex2.js — « Détermination d’images »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const brut = function (n) { return n.texte().replace(/\s/g, ''); }; // sans espace, comme au pavé
  const exo = {
    id: '2N8s3ex2',
    titre: 'Détermination d’images',
    essais: 2,
    modules: ['champs', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !' },
    toujoursExpliquer: true,
    // Ordre fixe : degré 2, produit, degré 3, degré 4, deux quotients, deux racines de ax + b, deux de ax² + bx + c
    preparer: function () { return [1, 2, 3, 8, 4, 5, 6, 6, 7, 7]; },
    tirer: function (numero, alea, partie) {
      const g = partie.serie[numero - 1], n = function (a, b) { return alea.signe() * alea.entier(a, b); };
      const q = F().jusqua(function () {
        const m = 13, d = n(2, 10), a = n(2, m), b = n(2, m), c = n(2, m), e = n(2, m), k = n(2, m);
        if (g === 1) return { P: [c, b, a], d: d, num: a * d * d + b * d + c };
        if (g === 2) return { A: [b, a], B: [e, c], d: d, num: (a * d + b) * (c * d + e) };
        if (g === 3) return { P: [a * b - c, c, b, a], d: d, num: a * d * d * d + b * d * d + c * d + a * b - c };
        if (g === 8) return a * b === c * e ? null : { P: [a * b - c * e, e, c, b, a], d: d, num: (((a * d + b) * d + c) * d + e) * d + a * b - c * e };
        if (g < 6) { // quotient de P par Q = kx + e : valeur interdite et image au centième exact
          const P = g === 4 ? [b, a] : [c, b, a], num = g === 4 ? a * d + b : a * d * d + b * d + c, den = k * d + e;
          return !den || 100 * num % den || 100 * e % k || g === 4 && a * e === b * k ? null : { P: P, Q: [e, k], d: d, num: num, den: den };
        }
        const P = g === 6 ? [b, a] : [c, b, a], num = g === 6 ? a * d + b : a * d * d + b * d + c, r = Math.round(Math.sqrt(Math.max(0, num)));
        if (num < 0 || r * r !== num) return null;
        if (g === 6) return 100 * b % a ? null : { P: P, d: d, num: num, racine: r };
        const D = b * b - 4 * a * c, s = Math.round(Math.sqrt(Math.max(0, D)));
        if (D < 0 || s * s !== D || !D && a < 0 || 100 * (s - b) % (2 * a) || 100 * (s + b) % (2 * a)) return null;
        return { P: P, d: d, num: num, racine: r, bornes: [50 * (-b - s) / a, 50 * (-b + s) / a].sort(function (u, v) { return u - v; }) };
      });
      return Object.assign(q, { g: g, f: alea.un(['f', 'g', 'h']), dire: [1, 5, 8, 9].indexOf(numero) >= 0 });
    },
    valeur: function (q) { return q.g < 4 || q.g === 8 ? MEP.nb(q.num) : q.g < 6 ? MEP.decimal(100 * q.num / q.den, 2) : MEP.nb(q.racine); },
    formule: function (q) {
      const p = function (c) { return c.length < 5 ? F().ecrirePoly({ c: c, d: 0 }) : F().ecrirePoly({ c: [0, c[4]], d: 0 }) + '^4' + F().ecrirePoly({ c: c.slice(0, 4), d: 0 }).replace(/^(−?)/, function (s) { return s ? ' − ' : ' + '; }); };
      return q.g === 2 ? '(' + p(q.A) + ')(' + p(q.B) + ')' : q.g === 4 || q.g === 5 ? '(' + p(q.P) + ')/(' + p(q.Q) + ')' : q.g === 6 || q.g === 7 ? '√(' + p(q.P) + ')' : p(q.P);
    },
    // Le calcul, x remplacé par le nombre
    calcul: function (c, d) {
      const E = function (n) { return F().ecrit(n, 0); }, x = MEP.calculs3N7.par(E(d)), x2 = ['', x, x + '²', x + '³', x + '^4'];
      let t = '';
      for (let i = c.length - 1; i >= 0; i--) if (c[i]) t += (t ? c[i] < 0 ? ' − ' : ' + ' : c[i] < 0 ? '−' : '') + (!i ? E(Math.abs(c[i])) : (Math.abs(c[i]) === 1 ? '' : E(Math.abs(c[i])) + '×') + x2[i]);
      return t;
    },
    verifier: function (q, r) { const l = F().lire(r); return l.code || (l.valeur.egale(exo.valeur(q)) ? 'juste' : 'faux'); },
    solution: function (q) { return brut(exo.valeur(q)); },
    explication: function (q) {
      const E = function (n) { return F().ecrit(n, 0); }, k = function (c) { return exo.calcul(c, q.d); }, v = function (c) { return c.reduceRight(function (s, a) { return s * q.d + a; }, 0); }, fin = exo.valeur(q).texte();
      let l;
      if (q.g === 2) l = ['(' + k(q.A) + ')×(' + k(q.B) + ')', E(v(q.A)) + '×' + MEP.calculs3N7.par(E(v(q.B)))];
      else if (q.g < 4 || q.g === 8) l = [k(q.P), q.P.map(function (c, i) { return c * Math.pow(q.d, i); }).reduceRight(function (t, n) { return n ? t + (t ? n < 0 ? ' − ' : ' + ' : n < 0 ? '−' : '') + E(Math.abs(n)) : t; }, '')];
      else if (q.g < 6) l = ['(' + k(q.P) + ')/(' + k(q.Q) + ')', '(' + E(q.num) + ')/(' + E(q.den) + ')'];
      else l = ['√(' + k(q.P) + ')', '√(' + E(q.num) + ')'];
      return MEP.lignesFormules(l.concat(fin).map(function (t, i) { return [i ? '' : q.f + '(' + E(q.d) + ')', t]; }));
    },
    exemples: function (q) { const v = exo.valeur(q); return [[brut(v.plus(1)), 'faux'], ['−', 'signes'], ['3,', 'virgule'], [brut(v.plus('0,1')), 'faux']]; },
    domaine: function (q) {
      const E = function (n) { return F().ecrit(n, 2); };
      if (q.g < 4 || q.g === 8) return '$x$ est un nombre réel.';
      if (q.g < 6) return '$x$ est un nombre réel différent de ' + E(-100 * q.Q[0] / q.Q[1]) + '.';
      if (q.g === 6) return '$x$ est un nombre réel ' + (q.P[1] < 0 ? 'inférieur' : 'supérieur') + ' ou égal à ' + E(-100 * q.P[0] / q.P[1]) + '.';
      if (q.bornes[0] === q.bornes[1]) return '$x$ est un nombre réel.';
      return q.P[2] > 0 ? '$x$ est un nombre réel inférieur ou égal à ' + E(q.bornes[0]) + ' ou supérieur ou égal à ' + E(q.bornes[1]) + '.' : '$x$ est un nombre réel compris entre ' + E(q.bornes[0]) + ' et ' + E(q.bornes[1]) + '.';
    },
    consigne: function (q, champ) {
      const d = F().ecrit(q.d, 0), f = '$' + q.f + '$';
      return F().blocs([exo.domaine(q), 'On considère la fonction ' + f + ' définie par :', MEP.formule(q.f + '(x) = ' + exo.formule(q), null, { bloc: true }),
        q.g === 3 || q.g === 5 || q.g === 8 ? '$' + q.f + '(' + d + ')$ = {reponse}' : q.dire ? 'L’image par la fonction ' + f + ' du nombre ' + d + ' est le nombre : {reponse}' : 'Le nombre ' + d + ' a pour image par la fonction ' + f + ' le nombre : {reponse}'], champ);
    },
    saisie: function () { return { type: 'champs', touches: MEP.touchesReel(',−'), max: 8 }; },
    aide: function (zone) {
      F().blocs(['Pour calculer l’image d’un nombre par une fonction, on remplace $x$ par ce nombre dans l’expression.', 'Exemple : $g(x) = 2x² − 5x + 1$. L’image de −3 par $g$ est :', MEP.lignesFormules([['g(−3)', '2×(−3)² − 5×(−3) + 1'], ['', '2×9 + 15 + 1'], ['', '34']]),
        'Un nombre négatif se met entre parenthèses. On calcule d’abord les puissances, puis les multiplications, puis les additions et les soustractions.', 'Dans une fraction, on calcule séparément le numérateur et le dénominateur. Sous une racine carrée, on calcule d’abord le nombre écrit sous le radical.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
