/*
 * 4N4s2ex2.js — « Réduire (avec relatifs) »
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
    id: '4N4s2ex2',
    titre: 'Réduire (avec relatifs)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 6 || numero === 7 ? 2 : 1), x = l[0], y = l[1], s = alea.signe();
      const A = Math.abs, bon = function (u, v) { return u < -1 && A(v) > 1 || A(u) > 1 && v < -1; };
      const t = M.tirer(alea, 'abcdefg', function (v) { // s = 1 : + b − c + d − e + f ; s = −1 : les signes contraires
        const a = (v.g || 1) * v.a, b = s * v.b, c = -s * v.c, d = s * v.d, e = -s * v.e, f = s * v.f;
        if (numero === 1) return a + b < -1;
        if (numero === 2) return a + b === -1;
        if (numero === 3) return a + b + c < -1 && (s > 0 ? a !== v.c : a !== v.b) && v.b !== v.c;
        if (numero < 6) return a + b < -1 && v.c !== v.d;
        if (numero < 8) return (s > 0 ? a !== v.e : a !== v.d) && v.d !== v.e && v.b !== v.c && v.f !== v.c && bon(a + d + e, b + c + f);
        if (numero === 8) return v.c !== v.f && v.b === v.e && A(a + d) > 1;
        return v.c !== v.f && bon(a + d, b + e);
      }, { g: [-1, 0] });
      const a = (t.g || 1) * t.a, b = s * t.b, c = -s * t.c, d = s * t.d, e = -s * t.e, f = s * t.f, x2 = x + '²';
      const T = numero < 3 ? [[a, x], [b, x]] : numero === 3 ? [[a, x], [b, x], [c, x]] : numero < 6 ? [[a, x], [b, x], [c, ''], [d, '']]
        : numero < 8 ? [[a, x], [b, y], [c, y], [d, x], [e, x], [f, y]] : [[a, x2], [b, x], [c, ''], [d, x2], [e, x], [f, '']];
      const groupes = [x2, x, y, ''].map(function (n) { return T.filter(function (v) { return v[1] === n; }); }).filter(function (g) { return g.length; });
      const etape = groupes.map(function (g) { return g[0][1] ? M.P(g.map(function (v) { return [v[0], '']; })) + '×' + g[0][1] : M.S(g); }).reduce(function (u, v) { return u + (v[0] === '−' ? '' : '+') + v; });
      const depart = M.S(T), res = M.reduit(depart), nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, res], solution: { res: res }, controles: [{ n: 'res', forme: 'reduite', attendue: res }], lignes: [[nom, depart], ['', '{res}']] };
    },
    remarques: {
      vide: 'Il faut compléter la zone de saisie !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_reduite: 'Faux ! Tu peux encore réduire le résultat final !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); },
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On regroupe les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Propose une écriture simplifiée de ' + q.nom + ' :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { res: 'Écriture simplifiée' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('On regroupe les termes qui ont la même partie littérale, puis on calcule avec les nombres relatifs. Exemple :'),
        MEP.lignesFormules([['A', '−14k+3k'], ['', '(−14+3)×k'], ['', '−11k']]),
        M.p('On n’écrit pas le nombre 1 devant une lettre, et un produit par 0 vaut 0 :'),
        MEP.lignesFormules([['B', '−12t+11t'], ['', '(−12+11)×t'], ['', '−t']]),
        MEP.lignesFormules([['C', '6n−6n+4'], ['', '(6−6)×n+4'], ['', '4']]),
        M.p('Avec plusieurs sortes de termes, on réduit séparément :'),
        MEP.lignesFormules([['D', 'k²−11k−13+4k²−k+10'], ['', '(1+4)×k²+(−11−1)×k−13+10'], ['', '5k²−12k−3']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
