/*
 * 4N4s4ex1.js — « Produit ou somme ? »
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
    id: '4N4s4ex1',
    titre: 'Produit ou somme ?',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    // Aux questions 4 et 5, 6 et 7, 9 et 10 : une somme et un produit, dans un ordre tiré pour toute la partie.
    preparer: function (alea) { return [4, 6, 9].reduce(function (s, k) { const h = alea.entier(0, 1) === 1; s[k] = h; s[k + 1] = !h; return s; }, {}); },
    tirer: function (numero, alea, partie) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 3 || numero > 8 ? 2 : 1), x = l[0], y = l[1], somme = partie.serie[numero];
      const t = M.tirer(alea, 'ab', function (v) { return Math.abs(v.a - v.b) > 1; }), a = t.a, b = t.b;
      const s = function (u, v) { return M.S([u, v]); }, p = function (u, v) { return M.chaine([[1, u, v]]); };
      const deux = { 1: [[a, x], [b, x]], 2: [[a, ''], [b, x]], 3: [[a, x], [b, y]] }[numero];
      const E = deux ? alea.melange([s(deux[0], deux[1]), p(deux[0], deux[1])]) : [
        numero < 6 ? somme ? s([-a, x], [b, x]) : p([-a, x], [b, x])
          : numero < 8 ? somme ? s([-a, ''], [b, x]) : p([a, ''], [-b, x])
            : numero === 8 ? p([-a, x], [1, x]) : somme ? s([a, x], [-b, y]) : p([a, x], [b, y])];
      const res = E.map(function (e) { const v = MEP.comparerExpressions(e, e, { forme: 'reduite' }).code; return v === 'juste' ? e : M.reduit(e); });
      const q = { numero: numero, nom: '', lettres: l, expressions: E, solution: {}, controles: [], lignes: [] };
      E.forEach(function (e, i) { const n = 'r' + (i + 1); q.solution[n] = res[i]; q.controles.push({ n: n, forme: 'reduite', attendue: res[i], dire: (i ? 'deuxième' : 'première') + ' réponse' }); });
      return q;
    },
    remarques: {
      vide: 'Il faut compléter les zones de saisie !',
      incomplet: 'Il faut compléter toutes les zones de saisie !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_reduite: 'Faux ! On peut simplifier davantage cette écriture !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { 
      return [].concat.apply([], q.expressions.map(function (e, i) {
        const r = q.solution['r' + (i + 1)], produit = e.indexOf('×') >= 0;
        return [MEP.html('p', {}, MEP.formule(e + (e === r ? '' : ' = ' + r))), produit ? 'C’est un produit : on multiplie les nombres entre eux et les lettres entre elles.' : e === r ? 'C’est une somme de termes de natures différentes : on ne peut pas la réduire.' : 'C’est une somme de termes semblables : on ajoute les nombres placés devant la lettre.'];
      }));
     },
    consigne: function (q, champ) { 
      const M = MEP.lignesLitterales, deux = q.expressions.length > 1;
      return [M.p(deux ? 'Si c’est possible, simplifie l’écriture des expressions suivantes, en les réduisant éventuellement. Sinon, recopie-les :' : 'Si c’est possible, simplifie l’écriture de l’expression suivante, en la réduisant éventuellement. Sinon, recopie-la :'), M.quelconques(q)]
        .concat(q.expressions.map(function (e, i) { return M.p(MEP.formule(e + ' = {r' + (i + 1) + '}', champ)); }));
     },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { r1: 'Première réponse', r2: 'Deuxième réponse' }, { sans: ['(', ')'], max: 9 }); },
    exemples: function (q) { 
      const M = MEP.lignesLitterales, s = q.solution;
      return M.exemples(q).filter(function (e) { return e[1] !== 'non_reduite'; })
        .concat(q.expressions.reduce(function (l, e, i) { const r = Object.assign({}, s); r['r' + (i + 1)] = e; return e === s['r' + (i + 1)] || e.indexOf('(') >= 0 ? l : l.concat([[r, 'non_reduite']]); }, []));
     },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Regarde d’abord s’il s’agit d’une somme ou d’un produit.'),
        M.p('Une somme ne se réduit que si ses termes sont semblables (même partie littérale) :'),
        MEP.lignesFormules([[null, '12k−15k = (12−15)×k = −3k'], [null, '12k+15', 'ne se réduit pas'], [null, '12k²+15k', 'ne se réduit pas']]),
        M.p('Un produit se simplifie toujours : on multiplie les nombres entre eux et les lettres entre elles.'),
        MEP.lignesFormules([[null, '−12k×11 = −132k'], [null, '12k×11k = 132k²'], [null, '12k×11n = 132kn']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
