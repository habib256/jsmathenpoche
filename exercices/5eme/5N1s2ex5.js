/*
 * 5N1s2ex5.js — « Calculer dans l’ordre (+ et −) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Question à étapes : après le premier calcul, il reste les nombres l, séparés par les signes s.
  // Toute ligne égale est acceptée : 9 + 5 ou 5 + 9, 20 − 3 − 4 ou 20 − 4 − 3, puis 17 − 4, 16 − 3 ou 20 − 7.
  const etapes = function (expr, l, s) {
    const C = MEP.calculs, ecrire = function (t) { return t[0] + s[0] + t[1] + s[1] + t[2]; };
    const suivante = function (t) { return [C.operer(t[0], s[0], t[1]), t[2]]; };
    const total = C.resultat(expr), sol = {}, autres = [];
    const cas = function (lignes) { const r = {}; [].concat.apply([], lignes).concat(total).forEach(function (x, i) { r['n' + (i + 1)] = x; }); return r; };
    if (l.length === 2) {
      Object.assign(sol, cas([l]));
      if (l[0] !== l[1]) autres.push(cas([[l[1], l[0]]])); // une somme
      return { expr: expr, lignes: ['{n1}' + s[0] + '{n2}', '{n3}'], sol: sol, autres: autres };
    }
    const ordres = [[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 1, 0], [1, 2, 0], [2, 0, 1]].map(function (o) { return o.map(function (i) { return l[i]; }); })
      .filter(function (t) { return C.valeur(ecrire(t)).egale(MEP.quotient(MEP.nb(total), 1)) && C.valeur(t[0] + s[0] + t[1]).compare(0) >= 0; });
    const secondes = ordres.map(suivante);
    if (s[0] === '−' && s[1] === '−') ordres.forEach(function (t) { secondes.push([t[0], C.operer(t[1], '+', t[2])]); }); // 20 − 3 − 4 = 20 − 7
    if (s[1] === '+') secondes.slice().forEach(function (t) { secondes.push([t[1], t[0]]); });
    Object.assign(sol, cas([l, suivante(l)]));
    const vus = [JSON.stringify(sol)];
    ordres.forEach(function (o) {
      secondes.forEach(function (d) { const r = cas([o, d]), t = JSON.stringify(r); if (vus.indexOf(t) < 0) { vus.push(t); autres.push(r); } });
    });
    return { expr: expr, lignes: ['{n1}' + s[0] + '{n2}' + s[1] + '{n3}', '{n4}' + s[1] + '{n5}', '{n6}'], sol: sol, autres: autres };
  };

  const exo = {
    id: '5N1s2ex5',
    titre: 'Calculer dans l’ordre (+ et −)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      incomplet: 'Réponse incomplète !',
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier, d = C.demi, l = [];
      const autre = function (n) { return (n + R(1, 2)) % 3; }; // une autre forme que la précédente
      // Les nombres sont comptés en moitiés : 15 pour 7,5.
      let a, b, c, e, f, forme = R(0, 2);
      b = R(2, 10); c = R(2, 10); a = b + (forme ? 0 : c) + R(2, 10);
      l.push(etapes(a + '−' + b + '+' + c, [C.ec(a - b), C.ec(c)], ['+']));
      forme = R(0, 2);
      if (forme === 0) {
        b = 2 * R(2, 10); c = b + R(1, 20); a = b + c + 2 * R(2, 10); e = 2 * R(2, 10);
        l.push(etapes(d(a) + '−' + d(b) + '−' + d(c) + '+' + d(e), [d(a - b), d(c), d(e)], ['−', '+']));
      } else if (forme === 1) {
        b = 2 * R(2, 10); e = 2 * R(2, 10); a = b + R(1, 20); c = e + 2 * R(2, 10);
        l.push(etapes(d(a) + '−' + d(b) + '+' + d(c) + '−' + d(e), [d(a - b), d(c), d(e)], ['+', '−']));
      } else {
        do { a = R(2, 20); c = 2 * R(1, 10); b = c + 2 * R(1, 9); e = 2 * R(1, 10); } while (a + b - c - e <= 0);
        l.push(etapes(d(a) + '+' + d(b) + '−' + d(c) + '−' + d(e), [d(a + b), d(c), d(e)], ['−', '−']));
      }
      forme = autre(forme);
      if (forme === 0) {
        b = 2 * R(2, 10); c = b + R(1, 19); a = b + c + 2 * R(1, 10); e = 2 * R(2, 20);
        l.push(d(a) + '−' + d(b) + '−' + d(c) + '+' + d(e));
      } else if (forme === 1) {
        b = R(1, 19); e = 2 * R(1, 9); a = b + 2 * R(1, 10); c = e + R(1, 10);
        l.push(d(a) + '−' + d(b) + '+' + d(c) + '−' + d(e));
      } else {
        do { a = 2 * R(10, 20); c = R(1, 19); b = c + 2 * R(1, 10); e = 2 * R(1, 10); } while (a + b - c - e <= 0);
        l.push(d(a) + '+' + d(b) + '−' + d(c) + '−' + d(e));
      }
      forme = R(0, 2);
      for (let n = 4; n < 6; n++) {
        if (forme === 0) {
          f = 2 * R(1, 20); e = 2 * R(2, 10); c = 2 * R(1, 10); b = 2 * R(1, 10); a = b + c + e + 2 * R(10, 20);
          l.push(d(a) + '−' + d(b) + '−' + d(c) + '−' + d(e) + '+' + d(f));
        } else if (forme === 1) {
          do { f = 2 * R(1, 10); e = 2 * R(1, 10); c = e + R(1, 20); b = c + 2 * R(2, 10); a = 2 * R(1, 10); } while (a + b - c - e <= 0);
          l.push(d(a) + '+' + d(b) + '−' + d(c) + '−' + d(e) + '+' + d(f));
        } else {
          do { c = R(1, 10); f = R(1, 20); e = f + 2 * R(1, 10); b = 2 * R(2, 10); a = b + 2 * R(1, 10); } while (a - b + c - e - f <= 0);
          l.push(d(a) + '−' + d(b) + '+' + d(c) + '−' + d(e) + '−' + d(f));
        }
        forme = autre(forme);
      }
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne(q.sol.n1 ? 'Complète le calcul ci-dessous.' : 'Effectue le calcul ci-dessous. Écris les calculs intermédiaires au brouillon.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Dans un calcul sans parenthèses où il n’y a que des additions et des soustractions, on calcule de gauche à droite.',
        ['A', '37+25−14,2−4,2', 'On commence par le calcul le plus à gauche : 37 + 25.'],
        ['B', '30,6−15+8', 'La soustraction est à gauche : on la fait avant l’addition.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
