/*
 * 3N7s3ex3.js — « Antécédents, équations »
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
  const C = function () { return MEP.calculs3N7; };
  const exo = {
    id: '3N7s3ex3',
    titre: 'Antécédents, équations',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'champs', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    get remarques() { return Object.assign({}, F().remarques(F().NOMBRE), C().MAL, { ecriture: 'Ta réponse est mal écrite !' }); },
    messages: { faux: 'Faux !' },
    toujoursExpliquer: function (q) { return q.numero > 5; }, // comme l'original : la correction suit une réponse juste aux questions 6 à 10
    // Questions 1 à 3 : la fonction ; 4 et 5 : le nombre ; 6 à 10 : le premier membre de l'équation (= d, puis = 0)
    tirer: function (numero, alea) {
      const n = function (a, b) { return C().relatif(alea, a, b); }, f = { f: alea.un(['f', 'g', 'h']), numero: numero };
      if (numero === 1 || numero === 4 || numero === 6) return Object.assign(C().affine(alea), f);
      if (numero === 2 || numero === 5) { const a = n(2, 13), b = n(2, 13), d = n(2, 13); return Object.assign({ a: a, b: b, d: d, c: [d, b, a] }, f); }
      if (numero === 3) { const a = n(2, 13), b = n(2, 13); return Object.assign({ a: a, b: b, d: n(2, 13), c: [b, 0, a] }, f); }
      if (numero === 7) return Object.assign(C().facteur(alea), f);
      if (numero !== 9) return Object.assign(C().carre(alea), f);
      return F().jusqua(function () {
        const a = n(2, 13), b = n(2, 13), d = n(2, 100), c = d + b * b;
        return 100 * b % a || Math.abs(c) > 100 || Math.abs(c) < 2 ? null : Object.assign({ sorte: 'double', a: a, b: b, d: d, c: [c, 2 * a * b, a * a] }, f);
      });
    },
    membre: function (q) { return q.numero < 8 ? q.d : 0; },          // deuxième membre de l'équation à écrire
    attendu: function (q) { return C().serre({ c: q.c.map(function (c, i) { return i ? c : c - (q.numero < 8 ? 0 : q.d); }), d: 0 }); },
    verifier: function (q, r) {
      if (q.numero === 4 || q.numero === 5) { const l = F().lire(r); return l.code || (l.valeur.egale(q.d) ? 'juste' : 'faux'); }
      const a = exo.attendu(q), code = MEP.comparerExpressions(r, a, { lettres: ['x'] }).code;
      if (code !== 'faux') return code;
      // Une équation équivalente convient aussi : r − k proportionnel à l'attendu − k (et ax + b = 0 pour (ax + b)² = 0)
      const k = '−(' + F().ecrit(exo.membre(q), 0) + ')', meme = function (t) { return MEP.comparerExpressions('(' + r + ')' + k, t, { proportionnelle: true }).code === 'juste'; };
      return meme('(' + a + ')' + k) || q.sorte === 'double' && meme(C().serre({ c: [q.b, q.a], d: 0 })) ? 'juste' : 'faux';
    },
    solution: function (q) { return q.numero === 4 || q.numero === 5 ? F().ecrit(q.d, 0) : exo.attendu(q); },
    autresJustes: function (q) { return q.numero > 7 ? ['2(' + exo.attendu(q) + ')'] : []; },
    exemples: function (q) {
      if (q.numero === 4 || q.numero === 5) return [[F().ecrit(q.d + 1, 0), 'faux'], ['−', 'signes']];
      const a = exo.attendu(q);
      return [[a + '+3', 'faux'], [a + '+(', 'ecriture'], ['5', 'faux']];
    },
    explication: function (q) {
      if (q.numero > 5) return F().blocs(C().resoudre(q));
      const d = F().ecrit(q.d, 0);
      return F().blocs(['Les antécédents de ' + d + ' par $' + q.f + '$ sont les nombres $x$ tels que $' + q.f + '(x) = ' + d + '$, avec $' + q.f + '(x) = ' + C().formule(q) + '$.']);
    },
    consigne: function (q, champ) {
      const p = C().formule(q), d = F().ecrit(q.d, 0), f = '$' + q.f + '$';
      const l = q.numero < 4 ? ['Résoudre l’équation $' + p + ' = ' + d + '$ revient à déterminer les antécédents éventuels du nombre ' + d + ' par la fonction ' + f + ' définie par :', '$' + q.f + '(x) =$ {reponse}']
        : q.numero < 6 ? ['Résoudre l’équation $' + p + ' = ' + d + '$ revient à déterminer les antécédents éventuels du nombre {reponse} par la fonction ' + f + ' définie par $' + q.f + '(x) = ' + p + '$.']
          : ['$x$ désigne un nombre quelconque. La fonction ' + f + ' est définie par $' + q.f + '(x) = ' + p + '$.', 'Déterminer le ou les antécédents éventuels par ' + f + ' du nombre ' + d + ' revient à résoudre l’équation :', '{reponse} $= ' + F().ecrit(exo.membre(q), 0) + '$'];
      return F().blocs(l, champ);
    },
    saisie: function (q) { return q.numero === 4 || q.numero === 5 ? { type: 'champs', touches: MEP.touchesReel(',−'), max: 5 } : { type: 'expressions', lettres: ['x'], avec: [','], max: 22 }; },
    aide: function (zone) {
      F().blocs(['Chercher les antécédents du nombre $k$ par la fonction $g$, c’est chercher les nombres $x$ tels que $g(x) = k$, donc résoudre une équation.', 'Exemple : $g(x) = 4x − 9$. Les antécédents de 7 par $g$ sont les solutions de l’équation $4x − 9 = 7$.', 'Cette équation peut aussi s’écrire avec un second membre nul : on soustrait 7 aux deux membres et on obtient $4x − 16 = 0$.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
