/*
 * 3N2s1ex2.js — « Réduction de sommes »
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
    id: '3N2s1ex2',
    titre: 'Réduction de sommes',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['incomplet', 'un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'non_reduite', 'non_developpee', 'produit', 'suppression', 'ligne1', 'final', 'effectue']); },

    tirer: function (numero, alea) {
      const I = MEP.identites3N2, M = MEP.lignesLitterales, S = M.S, e = function (a, b) { return alea.entier(a, b); }, J = I.jusqua, n = function () { return e(2, 9); };
      const x = 'xaxbxaxxbx'[numero - 1], x2 = x + '²', nom = 'ABCDEFGHIJ'[numero - 1];
      let t, u = null, v, groupes = null; // t : termes de l'énoncé ; groupes : termes rangés
      if (numero === 1) { v = J(function () { return [n(), n()]; }, function (w) { return w[0] !== w[1]; }); t = [[v[0], x], [v[1], x]]; }
      else if (numero === 2) { v = J(function () { return [-n(), n()]; }, function (w) { return w[0] + w[1] !== 0; }); t = [[v[0], x], [v[1], x]]; }
      else if (numero === 3) { v = J(function () { return [-n(), n(), n()]; }, function (w) { return w[1] !== w[2] && w[0] - w[1] + w[2] !== 0; }); t = [[v[0], x], [-v[1], x], [v[2], x]]; }
      else if (numero === 4) { v = J(function () { return [n(), n()]; }, function (w) { return w[0] !== w[1]; }); t = [[v[0], x], [-e(1, 9), ''], [-v[1], x], [e(1, 9), '']]; groupes = [0, 2, 1, 3]; }
      else if (numero === 5) { v = J(function () { return [n(), n()]; }, function (w) { return w[0] !== w[1]; }); t = [[-n(), x2], [v[0], ''], [-1, x2], [-v[1], '']]; groupes = [0, 2, 1, 3]; }
      else if (numero === 6) { t = [[n(), 'a'], [-1, 'b'], [-n(), 'a'], [n(), 'b']]; groupes = [0, 2, 1, 3]; }
      else if (numero === 7) { t = [[n(), x2], [-1, x], [1, x2], [-n(), x]]; groupes = [0, 2, 1, 3]; }
      else if (numero === 8) { t = e(1, 2) === 1 ? [[n(), x2], [1, x], [-n(), ''], [-n(), x2], [n(), x], [n(), '']] : [[-n(), x2], [n(), x], [-n(), ''], [-1, x2], [n(), x], [n(), '']]; groupes = [0, 3, 1, 4, 2, 5]; }
      else if (numero === 9) { v = J(function () { return [n(), n()]; }, function (w) { return w[0] !== w[1]; }); t = [[v[0], x], [e(1, 9), '']]; u = [[v[1], x], [-e(1, 9), '']]; }
      else { t = [[n(), x2], [n(), x], [-n(), '']]; u = [[n(), x2], [-1, x], [n(), '']]; }
      const lettres = numero === 6 ? ['a', 'b'] : [x], q = { nom: nom, lettres: lettres };
      if (u) {
        const tous = t.concat(M.oppose(u)), k = t.length, sans = S(tous), res = M.reduit(sans), piege = S(t.concat([[-u[0][0], u[0][1]]], u.slice(1)));
        const depart = S(t) + '−' + M.P(u), ranges = t.reduce(function (l, w, i) { return l.concat([w, tous[k + i]]); }, []);
        return Object.assign(q, { phrase: 'Supprime les parenthèses, puis réduis l’écriture de $' + nom + '$.', lignes: [[nom, depart], ['', '{l1}', 'sans parenthèses'], ['', '{r}', 'réduite']], champs: { l1: 'Expression sans parenthèses', r: 'Expression réduite' },
          controles: [{ n: 'l1', genre: 'dev', attendue: sans, faux: 'ligne1', direct: 'effectue', sansFois: false, pieges: [['suppression', piege]] }, { n: 'r', genre: 'reduite', attendue: res, faux: 'final', pieges: [['suppression', piege]] }],
          solution: { l1: sans, r: res }, justes: [{ l1: S(ranges) }], textes: { suppression: 'Attention à la règle de suppression des parenthèses !' },
          dire: 'Il y a un signe − devant les parenthèses : on les supprime en changeant le signe de chaque terme. Ensuite, on regroupe les termes semblables :', correction: [[nom, depart], ['', sans], ['', S(ranges)], ['', res]] });
      }
      const depart = S(t), res = M.reduit(depart), milieu = groupes ? S(groupes.map(function (i) { return t[i]; })) : '(' + S(t.map(function (w) { return [w[0], '']; })) + ')' + x;
      return Object.assign(q, { phrase: 'Réduis le plus possible l’écriture de $' + nom + '$.', lignes: [[nom, depart], ['', '{r}']], champs: { r: 'Expression réduite' },
        controles: [{ n: 'r', genre: 'reduite', attendue: res, pieges: numero < 3 ? [['produit', S([[v[0] * v[1], x2]])]] : [] }], solution: { r: res }, essais: [[{ r: depart }, 'non_reduite']],
        textes: numero < 3 ? { produit: 'Tu as calculé le produit ' + M.mono(t[0]) + '×' + M.mono(t[1]) + ' !' } : {}, dire: groupes ? 'On regroupe les termes semblables, puis on les réduit :' : 'On met $' + x + '$ en facteur, puis on calcule :', correction: [[nom, depart], ['', milieu], ['', res]] });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On ne réduit ensemble que les termes semblables : les termes en $n²$ entre eux, les termes en $n$ entre eux, les nombres entre eux.', [['M', '10n+3n²−4−12n+n²'], ['', '3n²+n²+10n−12n−4', 'on regroupe'], ['', '4n²−2n−4', 'on réduit']],
        'Rappel : $n=1n$ et $−n=−1n$. On ne peut pas réduire $4n²−2n$.', 'Pour supprimer des parenthèses précédées du signe −, on change le signe de chaque terme qu’elles contiennent.', [['N', '11n−(5n−13)'], ['', '11n−5n+13'], ['', '6n+13']]]);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
