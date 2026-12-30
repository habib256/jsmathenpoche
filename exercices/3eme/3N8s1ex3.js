/*
 * 3N8s1ex3.js — « Expressions de fonctions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s1ex3',
    titre: 'Expressions de fonctions',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['expressions', 'champs', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    get remarques() { return D().remarques({ vide: 'Il faut saisir une expression !', parenthese: 'Vérifie les parenthèses !' }); },
    messages: { faux: 'Faux !', x_puis_nombre: 'Ton expression est mal écrite : le nombre se place avant x !' },
    MOTS: { 1: 'sa moitié', 2: 'son double', 3: 'son triple', 4: 'son quadruple' },
    preparer: function (alea) {
      const u = alea.entier(2, 3), v = alea.un([1, 4]), m = [u, 5 - u, v, 5 - v, u]; // questions 5 et 7 toujours différentes
      return { m: m.concat(m), n: alea.parmi(10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), s: alea.signe() };
    },
    // m : 1 moitié, 2 double, 3 triple, 4 quadruple ; n : nombre ajouté (ou enlevé), une question sur deux
    tirer: function (numero, alea, partie) { const s = partie.serie; return { ecrite: numero > 1, m: s.m[numero - 1], n: numero % 2 ? 0 : (numero % 4 ? 1 : -1) * s.s * s.n[numero - 1] }; },
    coef: function (q) { return q.m === 1 ? '0,5' : String(q.m); },
    attendue: function (q) { return exo.coef(q) + 'x' + (q.n ? (q.n > 0 ? '+' : '−') + Math.abs(q.n) : ''); },
    phrase: function (q) { return exo.MOTS[q.m] + (q.n ? ' ' + (q.n > 0 ? 'augmenté' : 'diminué') + (q.m === 1 ? 'e' : '') + ' de ' + MEP.enLettres(Math.abs(q.n)) : ''); },
    verifier: function (q, r) {
      if (!q.ecrite) return D().verifier({ reponse: exo.coef(q) }, r);
      if (/x\d/.test(r)) return 'x_puis_nombre';
      return MEP.comparerExpressions(r, exo.attendue(q)).code;
    },
    solution: function (q) { return q.ecrite ? exo.attendue(q) : exo.coef(q); },
    exemples: function (q) {
      const c = exo.coef(q), s = q.n > 0 ? '+' : '−', n = Math.abs(q.n);
      if (!q.ecrite) return [['5', 'faux'], ['−', 'signes']];
      return [['x' + exo.attendue(q).replace('x', ''), 'x_puis_nombre'], [exo.attendue(q) + '+', 'ecriture'], ['x+' + c, 'faux'], [q.n ? c + 'x' + (q.n > 0 ? '−' : '+') + n : 'x', 'faux']]
        .concat([['x×' + c + (q.n ? s + n : ''), 'juste']], q.n ? [[(q.n < 0 ? '−' : '') + n + '+' + c + 'x', 'juste'], [c + '(x' + s + n + ')', 'faux']] : [], q.m === 1 ? [['x/2' + (q.n ? s + n : ''), 'juste']] : []);
    },
    explication: function (q) {
      const e = D().expr(exo.coef(q), q.n);
      return MEP.fonctions3N7.blocs(['On dit que le nombre $' + e + '$ est l’image du nombre $x$ par la fonction $f$. On note $f(x) = ' + e + '$, ou aussi :', MEP.html('p', { style: 'white-space:nowrap' }, [MEP.formule('f'), ' : ', MEP.formule('x'), MEP.fonctions3N7.fleche(), MEP.formule(e)])]);
    },
    consigne: function (q, champ) { return MEP.fonctions3N7.blocs(['$f$ est la fonction qui, à tout nombre, fait correspondre ' + exo.phrase(q) + '.', 'Complète l’expression de $f(x)$ :', q.ecrite ? '$f(x) = {reponse}$' : '$f(x) = {reponse}x$'], champ); },
    saisie: function (q) { return q.ecrite ? { type: 'expressions', lettres: ['x'], avec: [',', '/'], sans: ['²'], max: 10 } : D().champs(['reponse']); },
    aide: function (zone) {
      D().blocs(zone, ['On note $x$ le nombre de départ. $f(x)$ est le nombre que la fonction lui fait correspondre.', 'Exemple : $g$ est la fonction qui, à tout nombre, fait correspondre son quintuple augmenté de sept. Le quintuple de $x$ est $5 × x$, que l’on écrit $5x$. On ajoute 7 : $g(x) = 5x + 7$.', '« Augmenté de » veut dire que l’on ajoute ; « diminué de » veut dire que l’on soustrait.', 'La moitié d’un nombre s’obtient en le divisant par 2, ou en le multipliant par 0,5.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
