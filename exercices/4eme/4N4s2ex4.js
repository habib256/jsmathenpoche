/*
 * 4N4s2ex4.js — « Suppression de parenthèses (application) »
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
    id: '4N4s2ex4',
    titre: 'Suppression de parenthèses (application)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero % 2 ? 1 : 3), x = l[0], y = l[1], z = l[2], x2 = x + '²', un = '';
      const t = M.tirer(alea, 'abcdefgh'), a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f, g = t.g, h = t.h;
      // Morceaux : [termes, 0] hors parenthèses, [termes, 1] après un signe +, [termes, -1] après un signe −.
      const morceaux = {
        1: [[[[a, x], [b, un]], 0], [[[c, x2], [-d, x], [e, un]], 1]],
        2: [[[[a, x], [b, y], [-1, z]], 0], [[[-c, x], [-d, y], [1, z]], 1]],
        3: [[[[a, x], [b, un]], 0], [[[c, x2], [-d, x], [e, un]], -1]],
        4: [[[[a, x], [1, y], [-b, z]], 0], [[[-c, x], [-1, y], [d, z]], -1], [[[-e, un]], 0]],
        5: [[[[a, x2], [-b, x], [c, un]], 1], [[[d, x2], [-e, x], [f, un]], -1]],
        6: [[[[-a, x], [-b, y], [1, z]], -1], [[[-c, y], [1, z]], 1]],
        7: [[[[a, x2], [-b, x], [c, un]], 0], [[[d, x2], [-e, x], [f, un]], -1], [[[-g, x], [h, un]], 1]],
        8: [[[[-a, x], [1, y]], -1], [[[-b, x], [-c, y], [1, z]], -1]]
      }[numero];
      let depart, res;
      if (numero === 9) { // crochets
        depart = M.S([[a, x], [b, x2], [c, un]]) + '−[' + d + '−' + M.P([[e, x2], [-f, x], [-g, un]]) + ']';
        res = M.S([[a, x], [b, x2], [c, un], [-d, un], [e, x2], [-f, x], [-g, un]]);
      } else if (numero === 10) {
        depart = M.S([[a, x], [-b, y]]) + '+[' + c + '+' + M.P([[1, x], [-d, z]]) + '−' + M.P([[-e, z], [f, y]]) + ']+' + g;
        res = M.S([[a, x], [-b, y], [c, un], [1, x], [-d, z], [e, z], [-f, y], [g, un]]);
      } else {
        const m = M.enlever(morceaux);
        depart = m.depart; res = m.termes;
      }
      const nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [res], solution: { res: res }, controles: [{ n: 'res', forme: 'identique', attendue: res }], lignes: [[nom, depart], ['', '{res}']] };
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
      ordre: 'Faux ! Il ne faut pas changer l’ordre des termes !',
      effectue: 'Faux ! Il ne faut pas réduire : supprime seulement les parenthèses !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'Après un signe +, on recopie les termes de la parenthèse. Après un signe −, on change le signe de chacun :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Simplifie l’écriture de ' + q.nom + ' en appliquant les règles qui permettent de supprimer les parenthèses. Il ne faut ni changer l’ordre des termes, ni réduire :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { res: 'Expression sans parenthèses' }); },
    exemples: function (q) { const l = MEP.lignesLitterales.exemples(q), v = q.solution.res, m = /^(−?[^+−]+)(\+)([^+−]+)(.*)$/.exec(v); return l.concat(m && m[1] !== m[3] && m[1][0] !== '−' ? [[{ res: m[3] + '+' + m[1] + m[4] }, 'ordre']] : []); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Parenthèses précédées d’un signe + : on enlève ce signe et les parenthèses, et on recopie chaque terme avec son signe.'),
        MEP.lignesFormules([['A', '12k+(5−3k+n)'], ['', '12k+5−3k+n']]),
        M.p('Parenthèses précédées d’un signe − : on enlève ce signe et les parenthèses, et on change le signe de chaque terme.'),
        MEP.lignesFormules([['B', '12k−(5−3k+n)'], ['', '12k−5+3k−n']]),
        M.p('Le premier terme d’une parenthèse a un signe +, même s’il n’est pas écrit. Avec des crochets, on commence par les parenthèses intérieures :'),
        MEP.lignesFormules([['C', '7−[4k−(n−6)]'], ['', '7−[4k−n+6]'], ['', '7−4k+n−6']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
