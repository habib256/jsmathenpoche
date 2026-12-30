/*
 * 4N4s2ex1.js — « Réduire (sans relatifs) »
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
    id: '4N4s2ex1',
    titre: 'Réduire (sans relatifs)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 8 || numero === 9 ? 2 : 1), x = l[0], y = l[1], s = alea.signe(), trois = [2, 5, 6].indexOf(numero) >= 0;
      const t = M.tirer(alea, 'abcde', function (v) {
        if (numero > 6 || s > 0 && !trois) return true;
        if (!trois) return v.a - v.b > 1;
        return s > 0 ? v.a + v.b - v.c > 1 : v.a >= v.b && v.a - v.b + v.c > 1;
      });
      const T = numero > 6 ? {
        7: [[t.a, x], [t.c, ''], [t.b, x], [t.d, '']],
        8: [[t.a, x], [t.b, y], [t.d, x], [t.c, y]],
        9: [[t.a, x], [t.b, y], [t.c, ''], [1, y], [t.d, x], [1, '']],
        10: [[t.a, x + '²'], [1, x], [t.b, ''], [t.c, x + '²'], [t.d, x], [t.e, '']]
      }[numero] : [[t.a, x], [s * t.b, x]].concat(trois ? [[-s * t.c, x]] : []);
      const q = { numero: numero, nom: MEP.litteral.nom(alea, l), lettres: l, depart: M.S(T), solution: {} }, res = M.reduit(q.depart);
      const somme = function (a, b) { return '(' + a + '+' + b + ')×'; };
      const etape = {
        7: somme(t.a, t.b) + x + '+' + t.c + '+' + t.d,
        8: somme(t.a, t.d) + x + '+' + somme(t.b, t.c) + y,
        9: somme(t.a, t.d) + x + '+' + somme(t.b, 1) + y + '+' + t.c + '+1',
        10: somme(t.a, t.c) + x + '²+' + somme(1, t.d) + x + '+' + t.b + '+' + t.e
      }[numero] || M.P(T.map(function (v) { return [v[0], '']; })) + '×' + x;
      q.correction = [etape, res];
      q.controles = [{ n: 'res', forme: 'reduite', attendue: res, dire: 'deuxième ligne' }];
      q.solution.res = res;
      q.lignes = [[q.nom, q.depart], ['', '{res}']];
      if (numero < 3) { // la factorisation est demandée : (□ + □) × □
        const noms = ['f1', 'f2', 'f3'].slice(0, T.length).concat('g'), signes = T.slice(1).map(function (v) { return v[0] < 0 ? '−' : '+'; }), s0 = {};
        noms.forEach(function (n, i) { s0[n] = T[i] ? String(Math.abs(T[i][0])) : x; });
        q.solution = Object.assign({}, s0, { res: res });
        q.controles.unshift({ genre: 'facteur', noms: noms, signes: signes, termes: T.map(M.mono), solution: s0, dire: 'première ligne' });
        q.lignes.splice(1, 0, ['', '(' + noms.slice(0, -1).map(function (n, i) { return (i ? signes[i - 1] : '') + '{' + n + '}'; }).join('') + ')×{g}']);
      }
      return q;
    },
    remarques: {
      vide: 'Il faut compléter les zones de saisie !',
      incomplet: 'Il faut compléter toutes les zones de saisie !',
      facteurs: 'C’est égal, mais garde les termes de l’énoncé et mets la lettre en facteur !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_reduite: 'Faux ! Tu peux encore réduire le résultat final !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On met la lettre en facteur dans les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, (q.numero < 3 ? 'Factorise ' + q.nom + ', puis propose une écriture simplifiée :' : 'Propose une écriture simplifiée de ' + q.nom + ' :')); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { f1: 'Première ligne, premier nombre', f2: 'Première ligne, deuxième nombre', f3: 'Première ligne, troisième nombre', g: 'Première ligne, facteur commun', res: 'Écriture simplifiée' }); },
    exemples: function (q) { // (10 + 0) × x : égal, mais ce ne sont pas les termes de l'énoncé
      const s = q.solution, l = MEP.lignesLitterales.exemples(q);
      return q.numero === 1 ? l.concat([[{ f1: s.f1 + s.g, f2: s.f2 + s.g, g: '1', res: s.res }, 'facteurs']]) : l;
    },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Quand plusieurs termes ont la même partie littérale, on peut mettre cette lettre en facteur, puis calculer la parenthèse. Exemple :'),
        MEP.lignesFormules([['A', '12k−7k'], ['', '(12−7)×k', 'k est le facteur commun'], ['', '5k']]),
        M.p('Quand aucun nombre n’est écrit devant la lettre, il y en a une seule :'),
        MEP.lignesFormules([['B', 't+11t'], ['', '(1+11)×t'], ['', '12t']]),
        M.p('Des termes de natures différentes ne se regroupent pas : on réduit séparément les carrés, les lettres et les nombres.'),
        MEP.lignesFormules([['C', '15k²+k+6+3k²+11k'], ['', '(15+3)×k²+(1+11)×k+6'], ['', '18k²+12k+6']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
