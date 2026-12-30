/*
 * 5N5s2ex3.js — « Compléter un tableau (passage à l’unité) »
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
    id: '5N5s2ex3',
    titre: 'Compléter un tableau (passage à l’unité)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter toutes les cases !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', signe: 'N’oublie pas le signe opératoire !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !' },
    // Tableau : a, 1, c et, dessous, b, u, r. b ÷ a a toujours une décimale. Les opérateurs sont demandés aux deux premières questions.
    tirer: function (numero, alea) {
      const pas = numero < 4 ? 5 : 4;
      for (;;) {
        const a = pas * (numero < 3 ? alea.entier(2 * numero - 1, 2 * numero) : alea.entier(1, 3)), b = alea.entier(3, 14), c = alea.entier(5, 19);
        if (b % a !== 0 && a % b !== 0 && 10 * b % a === 0 && c % a !== 0 && a % c !== 0) return { a: a, b: b, c: c, u: 10 * b / a, op: numero < 3 };
      }
    },
    valeurs: function (q) { return { u: [MEP.decimal(q.u, 1), 'Case sous le nombre 1'], r: [MEP.decimal(q.u * q.c, 1), 'Case sous le nombre ' + q.c] }; },
    analyser: function (q, r) {
      const op = q.op ? [['o1', '÷' + q.a], ['o2', '×' + q.c]] : [], noms = op.map(function (o) { return o[0]; }).concat('u', 'r'), vides = noms.filter(function (n) { return !r[n].trim(); }).length;
      if (vides) return { code: vides === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const ops = op.map(function (o) { return MEP.comparerOperateur(r[o[0]], [o[1]]).code; }), c = MEP.problemes6N5.comparer(exo.valeurs(q), MEP.grandeurs.lisser({ u: r.u, r: r.r }));
      if (ops.indexOf('ecriture') >= 0 || c.code === 'ecriture') return { code: 'ecriture', fautes: [] };
      if (c.code === 'zeros' || op.some(function (o) { return /^\D?0\d/.test(r[o[0]]) || /,\d*0$/.test(r[o[0]]); })) return { code: 'zeros', fautes: [] };
      if (ops.indexOf('sans_operation') >= 0) return { code: 'signe', fautes: [] };
      const fautes = op.filter(function (o, i) { return ops[i] !== 'juste' && ops[i] !== 'equivalent'; }).map(function (o) { return o[0]; }).concat(c.fautes);
      return { code: fautes.length ? 'e' + fautes.length : 'juste', fautes: fautes };
    },
    verifier: function (q, r) { return exo.analyser(q, r).code; },
    fautes: function (q, r) { return exo.analyser(q, r).fautes; },
    solution: function (q) {
      const v = exo.valeurs(q), s = { u: MEP.saisi(v.u[0]), r: MEP.saisi(v.r[0]) };
      return q.op ? { o1: '÷' + q.a, o2: '×' + q.c, u: s.u, r: s.r } : s;
    },
    explication: function (q) {
      const s = exo.solution(q);
      return MEP.problemes6N5.blocs(['Première ligne : ' + q.a + ' ÷ ' + q.a + ' = 1, puis 1 × ' + q.c + ' = ' + q.c + '.', 'On fait la même chose sur la seconde ligne : ' + q.b + ' ÷ ' + q.a + ' = ' + s.u + ', puis ' + s.u + ' × ' + q.c + ' = ' + s.r + '.']);
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, l = [[avec({ u: '77' }), 'e1'], [avec({ u: '77', r: '78' }), 'e2'], [avec({ u: '' }), 'incomplet'], [avec({ u: '0' + s.u }), 'zeros'], [avec({ u: '1,' }), 'ecriture']];
      return q.op ? l.concat([[avec({ o1: '×' + q.a }), 'e1'], [avec({ o1: '−' + (q.a - 1) }), 'e1'], [avec({ o1: '×3', o2: '÷3', u: '77' }), 'e3'], [avec({ o1: '×3', o2: '÷3', u: '77', r: '78' }), 'e4'], [avec({ o2: String(q.c) }), 'signe'], [avec({ o1: '÷' }), 'ecriture'], [avec({ o2: '×' + q.c + '+1' }), 'ecriture']]) : l;
    },
    autresJustes: function (q) { return q.op ? [Object.assign(exo.solution(q), { o1: { 5: '×0,2', 10: '×0,1', 20: '×0,05' }[q.a] || '÷' + q.a })] : []; },
    consigne: function (q, champ) {
      const p = function (c) { return MEP.html('p', {}, c); }, t = MEP.tableauDonnees([[String(q.a), '1', String(q.c)], [String(q.b), champ('u'), champ('r')]], { entetes: 'aucun' });
      return [p('Complète ce tableau de proportionnalité' + (q.op ? ' et les deux opérations.' : '.')), t].concat(q.op ? [p(['Pour passer de ' + q.a + ' à 1 : ', champ('o1')]), p(['Pour passer de 1 à ' + q.c + ' : ', champ('o2')]), p('Écris chaque opération avec son signe, par exemple « +3 ».')] : []);
    },
    saisie: function (q) {
      const v = exo.valeurs(q), champs = {}, ops = '1234567890'.split('').concat(',', '+', '−', '×', '÷');
      if (q.op) { champs.o1 = { max: 6, touches: ops, etiquette: 'Opération pour passer de ' + q.a + ' à 1' }; champs.o2 = { max: 6, touches: ops, etiquette: 'Opération pour passer de 1 à ' + q.c }; }
      champs.u = { max: 6, etiquette: v.u[1] }; champs.r = { max: 6, etiquette: v.r[1] };
      return { type: 'champs', touches: '1234567890'.split('').concat(','), champs: champs };
    },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(p('Quelles sont les valeurs de a et de b dans ce tableau de proportionnalité ?'), MEP.tableauDonnees([['5', '1', '9'], ['16', 'a', 'b']], { entetes: 'aucun' }),
        p('1 = 5 ÷ 5. Le tableau est un tableau de proportionnalité : on divise aussi par 5 pour passer de 16 à a. 16 ÷ 5 = 3,2, donc a = 3,2.'), p('Pour passer de 1 à 9, on multiplie par 9. On fait de même pour passer de 3,2 à b. 3,2 × 9 = 28,8, donc b = 28,8.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
