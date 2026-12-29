/*
 * 5N4s2ex2.js — « Simplifier le produit précédant une parenthèse »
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
    id: '5N4s2ex2',
    titre: 'Simplifier le produit précédant une parenthèse',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète ! Il faut compléter les deux cases.', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la parenthèse.', signe: 'Il reste un signe × à supprimer !', non_factorisee: 'On te demande de ne pas développer !', non_reduite: 'Garde les nombres et les parenthèses de l’énoncé !', un: 'On n’écrit pas le facteur 1 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = alea.parmi(2, L.LETTRES), a = alea.entier(2, 12), b = alea.entier(2, 12), q = { enonce: 'Donne une écriture simplifiée de ce produit, sans le développer :', sans: ['²'] };
      let depart;
      if (numero < 3) q.convention = 'On convient, dans une multiplication écrite en ligne, de ne plus noter le signe × quand il est placé juste avant une parenthèse.';
      if (numero === 1) { q.lettres = ['L', 'l']; depart = '2×(L+l)'; q.v = '2(L+l)'; q.developpe = '2L+2l'; }
      if (numero === 2) { q.lettres = ['k', 'a', 'b']; depart = 'k×(a+b)'; q.v = 'k(a+b)'; q.developpe = 'ka+kb'; }
      if (numero === 3) { q.lettres = l; depart = '(' + l[0] + '+' + a + ')×(' + b + '−' + l[1] + ')'; q.v = depart.replace('×', ''); q.developpe = b + l[0] + '−' + l[0] + l[1] + '+' + a * b + '−' + a + l[1]; }
      if (numero === 4) { q.lettres = [l[0]]; depart = '(' + l[0] + '+' + a + ')×' + b; q.v = b + '(' + l[0] + '+' + a + ')'; q.developpe = b + l[0] + '+' + a * b; q.enonce = 'Complète afin d’obtenir une écriture simplifiée de ce produit, sans le développer :'; }
      if (numero === 5) { q.lettres = [l[0]]; depart = '(' + a + '−' + l[0] + ')×' + b; q.v = b + '(' + a + '−' + l[0] + ')'; q.developpe = a * b + '−' + b + l[0]; }
      q.note = L.designe(q.lettres);
      q.lignes = [depart + ' = ' + (numero === 4 ? '{s1}×(' + l[0] + '+' + a + ') = {s2}' : '{reponse}')];
      q.champs = numero === 4 ? { s1: { v: String(b), genre: 'nombre', titre: 'Nombre' }, s2: { v: q.v, genre: 'produit', titre: 'Écriture simplifiée' } } : { reponse: { v: q.v, genre: 'produit' } };
      q.correction = numero < 4 ? ['On n’écrit pas le signe × devant une parenthèse :', '$' + depart + ' = ' + q.v] : ['On écrit le nombre avant la parenthèse, puis on supprime le signe × :', '$' + depart + ' = ' + q.v.replace('(', '×(') + ' = ' + q.v];
      return q;
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    exemples: function (q) {
      const L = MEP.litteral5N4, n = Object.keys(q.champs).pop(), avec = function (t) { const c = {}; c[n] = t; return L.avec(q, c); };
      const m = /^(\d+)(\(.*\))$/.exec(q.v);
      return [[avec(q.developpe), 'non_factorisee'], [avec(q.v.replace(/(.)\(/, '$1×(')), 'signe'], [avec(q.v.slice(0, -1)), 'parenthese'], [avec(q.v.replace(/[()]/g, '')), 'faux'], [avec(q.lettres[0]), 'faux'], [avec(q.v.replace(')', '+1−1)')), 'non_reduite']]
        .concat(q.v[0] === 'k' ? [[avec('1' + q.v), 'un']] : [])
        .concat(m ? [[avec(m[2] + m[1]), 'envers']] : [], q.champs.s1 ? [[L.avec(q, { s1: '40' }), 'faux'], [L.avec(q, { s1: '' }), 'incomplet']] : []);
    },
    aide: function (zone) {
      MEP.litteral5N4.aide(zone, ['Devant une parenthèse, on n’écrit pas le signe ×.', ['19×(13+s) = 19(13+s)'], ['d×(r+m) = d(r+m)'], ['(s+9)×(h+j) = (s+9)(h+j)'], 'On écrit le nombre avant la parenthèse.', ['(f+g)×48 = 48×(f+g) = 48(f+g)'], 'Les parenthèses restent : on ne développe pas.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
