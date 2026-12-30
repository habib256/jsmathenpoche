/*
 * 3N3s6ex5.js — « Identités remarquables (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const R = function () { return MEP.radicaux3N3s4; };
  const exo = {
    id: '3N3s6ex5',
    titre: 'Identités remarquables (niveau 2)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    // Termes [k, n] : k√(n), ou l’entier k si n vaut 1
    preparer: function (alea) {
      const L = R().ligne, e = function () { return alea.entier(2, 10); }, simple = R().simple, serie = [], c = function (n) { return e(); };
      const deux = [1, 4, 7, 9].concat(2, 5), S = R().S;
      let vus = [];
      for (let j = 1; j <= 10; j++) {
        if (j === 6) vus = vus.slice(-1);
        const t = R().jusqua(function () { return { a: e(), b: e(), c: c(), d: c() }; }, function (t) { return vus.indexOf(t.b) < 0 && simple(t.b) && (j < 6 || t.a !== t.b && simple(t.a) && simple(t.a * t.b)); });
        vus.push(t.b);
        const entier = [t.a, 1], radical = [t.c, t.b], X = j > 6 ? [t.c, t.a] : j === 1 || j === 4 || j === 6 ? entier : radical, Y = j > 6 ? [t.d, t.b] : X === entier ? radical : entier;
        const moins = j === 2 || j === 4 || j === 9, carre = deux.indexOf(j) >= 0, nom = 'ABCDEFGHIJ'[j - 1];
        const w = function (z) { return S([z[1] === 1 ? [z[0]] : z]); }, vals = function (z) { return z[1] === 1 ? [z[0]] : z; };
        const parenthese = function (s) { return '(' + w(X) + s + w(Y) + ')'; }, x = carre ? parenthese(moins ? '−' : '+') + '²' : parenthese(j === 6 || j === 10 ? '−' : '+') + parenthese(j === 6 || j === 10 ? '+' : '−');
        // Le carré d’un terme : {}² pour un entier, {}²×(√({}))² ou (√({}))² pour un radical
        const car = function (z) { return z[1] === 1 ? '{}²' : '{}²×(√({}))²'; }, val = function (z) { return z[0] * z[0] * z[1]; };
        const lignes = [];
        if (!carre) lignes.push(L(car(X) + '−' + car(Y), vals(X).concat(vals(Y))), L('{}', [val(X) - val(Y)]));
        else {
          const s = moins ? '−' : '+', justes = [], deuxRadicaux = X[1] > 1 && Y[1] > 1;
          const milieu = deuxRadicaux ? '{}×{}×√({})×√({})' : X[1] === 1 ? '{}×{}×√({})' : '{}×{}√({})';
          const rac = Math.max(X[1], Y[1]), k = [X[0], Y[0]], n = [X[1], Y[1]];
          const milieux = deuxRadicaux ? [k.concat(n), [k[1], k[0]].concat(n), k.concat(n[1], n[0]), [k[1], k[0], n[1], n[0]]] : [k.concat(rac), [k[1], k[0], rac]];
          (deuxRadicaux ? [[X, Y], [Y, X]] : [[X, Y]]).forEach(function (o) { milieux.forEach(function (m) { justes.push(vals(o[0]).concat(m, vals(o[1]))); }); });
          lignes.push(L.apply(null, [car(X) + s + '2×' + milieu + (deuxRadicaux ? '|+' : '+') + car(Y)].concat(justes)), L('{}' + s + '{}√({})', [val(X) + val(Y), 2 * X[0] * Y[0], X[1] * Y[1]]));
        }
        const forme = carre ? '(a' + (moins ? '−' : '+') + 'b)²=a²' + (moins ? '−' : '+') + '2ab+b²' : '(a+b)(a−b)=a²−b²', q = 2 * X[0] * Y[0];
        serie.push(R().trous({ phrase: 'Complète afin de développer :', val: x, lignes: [[nom, x], ['', lignes[0]], ['', lignes[1]]], egal: 'Tes égalités sont vraies, mais ce ne sont pas les nombres attendus : suis l’identité remarquable et l’ordre des termes !',
          dire: 'On utilise $' + forme + '$, avec $a=' + w(X) + '$ et $b=' + w(Y) + '$ :', essais: [] }));
        const z = serie[j - 1], nb = z.nombre;
        if (carre) { const f = {}; f['c' + (nb - 1)] = '1'; f['c' + nb] = String(q * q * X[1] * Y[1]); z.essais.push([f, 'egal']); }
      }
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On reconnaît une identité remarquable, puis on remplace $a$ et $b$ par les nombres de l’énoncé.', '$(a+b)²=a²+2ab+b²$', '$(a−b)²=a²−2ab+b²$', '$(a+b)(a−b)=a²−b²$', 'Le carré de $3√(11)$ est $3²×(√(11))²=9×11=99$.', [['X', '(5−3√(11))²'], ['', '5²−2×5×3×√(11)+3²×(√(11))²'], ['', '25−30√(11)+99'], ['', '124−30√(11)']], [['Y', '(2√(13)+3√(11))(2√(13)−3√(11))'], ['', '2²×(√(13))²−3²×(√(11))²'], ['', '52−99'], ['', '−47']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
