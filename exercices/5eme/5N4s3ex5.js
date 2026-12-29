/*
 * 5N4s3ex5.js — « Réductions d’écritures littérales »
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
    id: '5N4s3ex5',
    titre: 'Réductions d’écritures littérales',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', facteur: 'Faux ! Dans la parenthèse, on écrit des nombres ; la lettre est le facteur commun.', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'Tu peux encore réduire !', un: 'On n’écrit pas le facteur 1 !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = function () { return alea.entier(2, 19); }, l = alea.un(L.LETTRES), E = alea.un('ABCDEFGHKLNPQRSTUVYZ'.split('')), k = numero % 5;
      const t = L.jusqua(function () { return { a: n(), b: n(), c: k === 0 ? 1 : n() }; }, function (t) {
        return k === 1 ? true : k === 2 ? t.a > t.b : k === 3 ? t.a !== t.b && t.a + t.b - t.c >= 2 : k === 4 ? t.a > t.b && t.c !== t.b : t.a > t.b;
      });
      const s = k === 1 ? [t.a, t.b] : k === 2 ? [t.a, -t.b] : k === 3 ? [t.a, t.b, -t.c] : [t.a, -t.b, t.c], total = s.reduce(function (x, y) { return x + y; }, 0), v = L.somme([[total, l]]);
      const dedans = s.map(function (x, i) { return i ? L.plus(x) : String(x); }).join(''), depart = L.somme(s.map(function (x) { return [x, l]; })), aide = numero < 6;
      const q = {
        enonce: aide ? 'Factorise ' + E + ', puis donne une écriture simplifiée :' : 'Réduis l’écriture de ' + E + ' afin de la simplifier :', lettres: [l], sans: ['×', '(', ')', '²'], note: L.designe([l]), k: total,
        champs: {}, correction: [aide ? 'Le facteur commun est _' + l + '_ :' : 'On fait mentalement :', '$' + E + ' = (' + dedans + ')×' + l, '$' + E + ' = ' + v]
      };
      if (aide) {
        const noms = s.map(function (x, i) { q.champs['s' + (i + 1)] = { v: String(Math.abs(x)), genre: 'facteur', titre: 'Nombre ' + (i + 1) }; return (i ? (x < 0 ? '−' : '+') : '') + '{s' + (i + 1) + '}'; }).join('');
        q.champs.s4 = { v: l, genre: 'facteur', titre: 'Facteur commun' }; q.champs.s5 = { v: v, titre: 'Écriture simplifiée' };
        q.ensemble = [{ noms: Object.keys(q.champs).slice(0, -1), calcul: '(' + noms + ')×{s4}', v: depart }];
        q.lignes = [E + ' = ' + depart, E + ' = (' + noms + ')×{s4}', E + ' = {s5}'];
      } else { q.champs.reponse = { v: v }; q.lignes = [E + ' = ' + depart, E + ' = {reponse}']; }
      return q;
    },
    verifier: function (q, r) {
      const code = MEP.litteral5N4.verifier(q, r), l = q.lettres[0];
      return q.champs.s4 && (code === 'juste' || code === 'faux') && [r.s1, r.s2, r.s3 || ''].some(function (t) { return t.indexOf(l) >= 0; }) ? 'facteur' : code;
    },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { const v = q.champs; return v.s1 && !v.s3 && q.ensemble[0].calcul.indexOf('+') > 0 ? [MEP.litteral5N4.avec(q, { s1: v.s2.v, s2: v.s1.v })] : []; },
    exemples: function (q) {
      const L = MEP.litteral5N4, l = q.lettres[0], n = q.champs.s5 ? 's5' : 'reponse', avec = function (n, t) { const c = {}; c[n] = t; return L.avec(q, c); };
      const fin = [[avec(n, (q.k + 1) + l), 'faux'], [avec(n, String(q.k)), 'faux'], [avec(n, l + '2'), 'envers'], [avec(n, q.k + l + '+' + l + '−' + l), 'non_reduite'], [avec(n, q.champs[n].v + '+0'), 'zero'], [avec(n, q.k + l + '−'), 'ecriture']].concat(q.k === 1 ? [[avec(n, '1' + l), 'un']] : []);
      return n === 's5' ? fin.concat([[avec('s1', q.champs.s1.v + l), 'facteur'], [avec('s4', '1'), 'faux'], [avec('s2', ''), 'incomplet']]) : fin;
    },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['Pour réduire une somme de termes qui contiennent la même lettre, on met cette lettre en facteur.', 'Exemple : R = 8_t_ − 5_t_ signifie R = 8 × _t_ − 5 × _t_. Le facteur commun est _t_.']);
      zone.append(MEP.lignesFormules([['R', '8t−5t'], ['', '(8−5)×t'], ['', '3×t'], ['', '3t']]));
      L.aide(zone, ['Attention : _t_ = 1 × _t_, donc 8_t_ + _t_ = (8 + 1) × _t_ = 9_t_.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
