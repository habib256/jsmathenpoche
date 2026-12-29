/*
 * 5N4s3ex6.js — « Regrouper puis réduire »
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
    id: '5N4s3ex6',
    titre: 'Regrouper puis réduire',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'Correct, mais tu n’as pas réduit l’expression !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    gratuites: { non_reduite: 2, zero: 2 },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'L’expression n’est pas réduite !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = function () { return alea.entier(2, 13); }, l = alea.parmi(3, L.LETTRES), x = l[0], y = l[1], z = l[2], E = L.nom(alea);
      const t = L.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), e: numero === 10 ? n() + 1 : n(), f: n() }; }, function (t) {
        return numero < 3 || numero === 6 ? true : numero < 6 ? t.a > t.b + 1 && t.d !== t.e : numero === 7 ? t.a + t.c > t.b + 1 && t.d !== t.e + t.f : numero === 8 ? t.a > t.b && t.e < t.f : t.d > t.c + 2;
      });
      const a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f;
      const termes = [
        [[a, x], [b, x], [d, ''], [e, '']], [[a, x], [d, ''], [e, ''], [b, x]], [[a, x], [-b, x], [d, ''], [-e, '']], [[-e, ''], [-b, x], [a, x], [d, '']], [[d, ''], [-b, x], [a, x], [-e, '']],
        [[a, x], [d, ''], [e, ''], [b, x], [c, x], [f, '']], [[a, x], [d, ''], [c, x], [-b, x], [-e, ''], [-f, '']],
        [[c, y], [a, x], [-e, ''], [d, y], [-b, x], [f, ''], [1, x]], [[a, x], [-c, y], [e, ''], [d, y], [-1, y], [b, x], [f, '']], [[a, x], [-c, y], [e, z], [d, y], [b, x], [-1, z]]
      ][numero - 1];
      const lettres = numero < 8 ? [x] : numero < 10 ? [x, y] : l, groupes = lettres.concat(numero < 10 ? [''] : []);
      const range = groupes.map(function (g) { return termes.filter(function (m) { return m[1] === g; }); }), somme = range.map(function (g) { return [g.reduce(function (s, m) { return s + m[0]; }, 0), g[0][1]]; });
      return {
        enonce: 'Regroupe des termes si c’est utile, puis réduis l’écriture de ' + E + ' afin de la simplifier le plus possible :', lignes: [E + ' = ' + L.somme(termes), E + ' = {reponse}'], champs: { reponse: { v: L.somme(somme) } },
        lettres: lettres, sans: ['×', '(', ')', '²'], max: 26, note: L.designe(lettres), somme: somme,
        correction: ['On regroupe les termes semblables, avec leur signe, puis on réduit :', '$' + E + ' = ' + L.somme([].concat.apply([], range)), '$' + E + ' = ' + L.somme(somme)]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { return [MEP.litteral5N4.somme(q.somme.slice().reverse())]; },
    exemples: function (q) {
      const L = MEP.litteral5N4, v = q.champs.reponse.v, l = q.lettres[0], k = q.somme[0][0];
      return [[q.lignes[0].split(' = ')[1], 'non_reduite'], [v + '+1', 'faux'], [k + q.somme[1][0] + l, 'faux'], [v + '+0', 'zero'], [l + '2', 'envers'], [v + '−', 'ecriture'], [L.somme([[k + 1, l]].concat(q.somme.slice(1))), 'faux']];
    },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['On peut changer l’ordre des termes d’une somme, à condition de garder le signe placé devant chaque terme. On regroupe les termes qui ont la même lettre, et les nombres seuls entre eux.', 'Exemple :']);
      zone.append(MEP.lignesFormules([['R', '9t+4−2t+6+s'], ['', '9t−2t+s+4+6', 'on regroupe'], ['', '(9−2)t+s+4+6', 'on factorise'], ['', '7t+s+10', 'on réduit']]));
      L.aide(zone, ['On ne peut pas aller plus loin : 7_t_, _s_ et 10 ne sont pas des termes semblables. Et _s_ s’écrit _s_, pas 1_s_.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
