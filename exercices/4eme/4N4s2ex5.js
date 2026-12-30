/*
 * 4N4s2ex5.js — « Réductions avec parenthèses »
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
    id: '4N4s2ex5',
    titre: 'Réductions avec parenthèses',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero % 2 ? 1 : 3), x = l[0], y = l[1], z = l[2], x2 = x + '²', un = '', A = Math.abs;
      const t = M.tirer(alea, 'abcdefgh', function (v) {
        if (numero === 2) return A(v.a - v.c) > 1 && A(v.b - v.d) > 1;
        if (numero === 5) return v.e === v.b && A(v.c - v.f) > 1 && A(v.a - v.d) > 1; // les termes en x s'annulent
        if (numero === 7) return v.a > v.d + 1 && v.e < v.b + v.g - 1 && v.c + v.h > v.f;
        if (numero === 9) return v.f > v.a + 1 && v.c + 1 < v.d + v.g;
        return numero !== 10 || v.e > v.d + 1;
      });
      const a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f, g = t.g, h = t.h;
      // Morceaux : [termes, 0] hors parenthèses, [termes, 1] après un signe +, [termes, -1] après un signe −.
      const morceaux = {
        1: [[[[a, x], [b, un]], 0], [[[c, x2], [-d, x], [e, un]], 1]],
        2: [[[[a, x], [b, y], [-1, z]], 0], [[[-c, x], [-d, y], [1, z]], 1]],
        3: [[[[a, x], [b, un]], 0], [[[c, x2], [-d, x], [-e, un]], -1]],
        4: [[[[a, x], [1, y], [-b, z]], 0], [[[-c, x], [-1, y], [d, z]], -1]],
        5: [[[[a, x2], [-b, x], [c, un]], 1], [[[d, x2], [-e, x], [f, un]], -1]],
        6: [[[[-a, x], [-b, y], [1, z]], -1], [[[-c, y], [1, z]], 1]],
        7: [[[[a, x2], [-b, x], [c, un]], 0], [[[d, x2], [-e, x], [f, un]], -1], [[[-g, x], [h, un]], 1]],
        8: [[[[-a, x], [1, y]], -1], [[[-b, x], [-c, y], [1, z]], -1]]
      }[numero];
      let depart, etape;
      if (numero === 9) { // crochets
        depart = M.S([[a, x], [b, x2], [c, un]]) + '−[' + d + '−' + M.P([[e, x2], [-f, x], [-g, un]]) + ']';
        etape = M.S([[a, x], [b, x2], [c, un], [-d, un], [e, x2], [-f, x], [-g, un]]);
      } else if (numero === 10) {
        depart = M.S([[a, x], [-b, y]]) + '+[' + c + '+' + M.P([[1, x], [-d, z]]) + '−' + M.P([[-e, z], [f, y]]) + ']−' + c;
        etape = M.S([[a, x], [-b, y], [c, un], [1, x], [-d, z], [e, z], [-f, y], [-c, un]]);
      } else {
        const m = M.enlever(morceaux);
        depart = m.depart; etape = m.termes;
      }
      const nom = MEP.litteral.nom(alea, l), res = M.reduit(etape);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, res], solution: { l1: etape, res: res },
        controles: [{ n: 'l1', forme: 'termes', attendue: etape, dire: 'première ligne' }, { n: 'res', forme: 'reduite', attendue: res, dire: 'deuxième ligne' }],
        lignes: [[nom, depart], ['', '{l1}'], ['', '{res}']] };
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
      non_reduite: 'Faux ! Tu peux encore réduire le résultat final !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); },
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); },
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !',
      simplifier: 'Faux ! Écris chaque terme plus simplement, sans signe × !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On supprime les parenthèses, puis on regroupe les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Simplifie l’écriture de ' + q.nom + ' en appliquant les règles qui permettent de supprimer les parenthèses, puis réduis l’expression obtenue :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l1: 'Expression sans parenthèses', res: 'Expression réduite' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Première ligne : on supprime les parenthèses. Après un signe +, chaque terme garde son signe ; après un signe −, chaque terme change de signe. On ne réduit pas encore.'),
        M.p('Deuxième ligne : on regroupe les termes semblables.'),
        MEP.lignesFormules([['A', '12k+5−(3k−n+11)'], ['', '12k+5−3k+n−11', 'sans parenthèses'], ['', '9k+n−6', 'réduite']]),
        M.p('Avec des crochets, on commence par les parenthèses intérieures :'),
        MEP.lignesFormules([['B', '7−[4k−(n−6)]'], ['', '7−4k+n−6'], ['', '−4k+n+1']]),
        M.p('On n’écrit ni 1 devant une lettre, ni un terme égal à 0.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
