/*
 * 4N4s4ex5.js — « Carrés »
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
    id: '4N4s4ex5',
    titre: 'Carrés',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, 1), x = l[0];
      const t = M.tirer(alea, 'ab', function (v) { return 2 * v.a * v.b < 100 && (v.a * v.b > 9 || numero === 1 && v.a * v.a > 9 || (numero === 2 || numero === 4) && v.b * v.b > 9); }), a = t.a, b = t.b;
      const U = { 1: [[a, ''], [b, x]], 2: [[a, x], [b, '']], 3: [[a, x], [-b, '']], 4: [[a, x], [b, '']], 5: [[a, ''], [-b, x]] }[numero];
      const base = M.S(U), depart = M.P(U) + '²', produit = M.P(U) + M.P(U), termes = M.S(M.dev(U, U)), res = M.reduit(termes), nom = MEP.litteral.nom(alea, l), libre = numero > 3;
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [produit, termes, res], solution: Object.assign(libre ? { a1: base, a2: base } : {}, { l1: termes, res: res }),
        controles: (libre ? [{ n: 'a1', forme: 'reduite', attendue: base, dire: 'première parenthèse' }, { n: 'a2', forme: 'reduite', attendue: base, dire: 'deuxième parenthèse' }] : [])
          .concat({ n: 'l1', forme: 'termes', attendue: termes, dire: 'ligne développée' }, { n: 'res', forme: 'reduite', attendue: res, dire: 'dernière ligne' }),
        lignes: [[nom, depart], ['', libre ? '({a1})({a2})' : produit], ['', '{l1}'], ['', '{res}']] };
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
      effectue: function (q, r) { return MEP.lignesLitterales.effectue(q, r); },
      non_reduite: 'Faux ! Il faut réduire à la dernière ligne !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); },
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !',
      simplifier: 'Faux ! Écris chaque terme plus simplement, sans signe × !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); }
    },
    // (5 − 2x)² = (2x − 5)(2x − 5) : les deux parenthèses peuvent être remplacées par leurs opposées.
    juger: function (q, r) {
      const M = MEP.lignesLitterales, base = q.solution.a1;
      const opposee = function (e) { return e && MEP.comparerExpressions(e, M.reduit('−(' + base + ')'), { forme: 'reduite' }).code === 'juste'; };
      return M.juger(q, base && opposee(r.a1) && opposee(r.a2) && r.a1[0] !== '+' && r.a2[0] !== '+' ? Object.assign({}, r, { a1: base, a2: base }) : r);
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On écrit le carré comme un produit, on développe, puis on réduit :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe, puis réduis :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { a1: 'Première parenthèse', a2: 'Deuxième parenthèse', l1: 'Développement, sans réduire', res: 'Expression réduite' }); },
    exemples: function (q) {
      const s = q.solution, l = MEP.lignesLitterales.exemples(q);
      return s.a1 ? l.concat([[Object.assign({}, s, { a1: MEP.lignesLitterales.reduit('−(' + s.a1 + ')') }), 'faux']]) : l;
    },
    autresJustes: function (q) {
      const s = q.solution, e = s.a1 && MEP.lignesLitterales.reduit('−(' + s.a1 + ')');
      return e ? [Object.assign({}, s, { a1: e, a2: e })] : [];
    },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Le carré d’un nombre est le produit de ce nombre par lui-même. On écrit donc deux parenthèses identiques, puis on développe. Exemples :'),
        MEP.lignesFormules([['A', '(10k+3)²'], ['', '(10k+3)(10k+3)'], ['', '100k²+30k+30k+9', 'on développe'], ['', '100k²+60k+9', 'on réduit']]),
        MEP.lignesFormules([['B', '(11−2k)²'], ['', '(11−2k)(11−2k)'], ['', '121−22k−22k+4k²'], ['', '4k²−44k+121']]),
        M.p('Attention : le carré d’une somme n’est pas la somme des carrés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
