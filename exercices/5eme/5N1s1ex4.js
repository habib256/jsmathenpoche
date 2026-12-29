/*
 * 5N1s1ex4.js — « Successions de multiplications »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Trois ou quatre nombres : on regroupe le 1er et le 3e, puis le 2e et le 4e. L'ordre d'écriture est changé au hasard dans chaque paire.
  const question = function (l, op, alea) {
    const C = MEP.calculs, r = l.slice();
    for (let i = 0; i < l.length - 2; i++) if (alea.entier(0, 1)) { r[i] = l[i + 2]; r[i + 2] = l[i]; }
    const x = '(' + r[0] + op + r[2] + ')', y = r.length < 4 ? r[1] : '(' + r[1] + op + r[3] + ')';
    const a = C.operer(r[0], op, r[2]), b = r.length < 4 ? r[1] : C.operer(r[1], op, r[3]);
    return { expr: r.join(op), detail: [r.join(op), x + op + y, a + op + b, C.operer(a, op, b)] };
  };

  const exo = {
    id: '5N1s1ex4',
    titre: 'Successions de multiplications',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier, e = C.ec, l = [];
      const fois = function (t) { l.push(question(t, '×', alea)); };
      const paires = alea.melange([[4, 25], [8, 125]]);
      paires.forEach(function (f) { fois([e(f[0]), e(R(10, 99)), e(f[1])]); });
      let n = R(2, 5), k = R(1, 2), d, b;
      fois([k === 1 ? '10' : '100', e(R(10, Math.round(100 / n))), e(n, k)]);
      do { d = alea.un([2, 4, 5]); n = R(2, 9); } while (n % d === 0);
      do b = d === 5 ? R(3, 9) : R(2, 9); while (d === 2 && b === 5);
      const deux = alea.melange([e(d), MEP.nb(n).divise(d).texte(0, false)]).join('×'); // les deux premiers facteurs vont ensemble
      l.push({ expr: deux + '×' + b, detail: [deux + '×' + b, '(' + deux + ')×' + b, n + '×' + b, e(n * b)] });
      const f = alea.un(paires);
      k = R(2, 3);
      fois([e(f[0]), k === 2 ? '100' : '1000', e(f[1], R(1, 2)), e(10 * R(1, 9) + R(1, 9), k)]);
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne('Calcule astucieusement.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Quand il n’y a que des multiplications, on peut changer l’ordre des facteurs et les regrouper : le résultat ne change pas. On cherche les facteurs dont le produit est facile.',
        ['A', ['5×37×2', '(5×2)×37', '10×37', '370']],
        ['B', ['4,2×1000×5×0,003', '(1000×0,003)×(4,2×5)', '3×21', '63']],
        'À retenir : 2 × 5 = 10, 4 × 25 = 100 et 8 × 125 = 1 000.'
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
