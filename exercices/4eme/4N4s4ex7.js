/*
 * 4N4s4ex7.js — « Synthèse (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const derniere = function (q, r) { return MEP.lignesDe((r || {})[q.nom] || '').filter(function (l) { return l; }).pop() || ''; };
  const juger = function (q, r) { // seule la dernière ligne écrite est évaluée
    const res = derniere(q, r);
    return res ? MEP.lignesLitterales.juger(q, { res: res }).code : 'vide';
  };
  const ecrire = function (q, lignes) { const r = {}; r[q.nom] = lignes.join(' ; '); return r; };
  const exo = {
    id: '4N4s4ex7',
    titre: 'Synthèse (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'demonstration', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, 1), x = l[0], un = '', A = Math.abs, P = M.P, dev = M.dev;
      const t = M.tirer(alea, 'abcdefghk', function (v) {
        const a = v.a, b = v.b, c = v.c, d = v.d, e = v.e, f = v.f, g = v.g, h = v.h, k = v.k, entre = function (u) { return A(u) > 1 && A(u) < 100; };
        return [
          A(e * f - g * k) > 1 && entre(a + b * d - e + g + h * k) && b * c + h < 100,
          A(a * a - d) > 1 && entre(c + d - 2 * a * b) && b * b !== c,
          A(b * b - d) > 1 && entre(c + d - 2 * a * b) && a * a !== c,
          a * b * d + e * e < 100 && a * b + a * c * d + 2 * e < 100,
          a * b * e === f * g * g && a * c * d + f < 100 && a * b * e < 100 && entre(a * b * d - a * c * e + 2 * f * g)
        ][numero - 1];
      }), a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f, g = t.g, h = t.h, k = t.k;
      const U = function (n) { return [n, un]; }, Y = function (n) { return [n, x]; };
      let depart, etape, T; // énoncé, produits développés entre parenthèses, puis tous les termes
      if (numero === 1) {
        const debut = [Y(a), U(-b * c), Y(b * d), Y(-e), [e * f, x + '²']], G = [Y(g), U(-h)], K = [Y(k), U(-1)], u = dev(G, K);
        depart = M.mono(Y(a)) + '−' + b + P([U(c), Y(-d)]) + '−' + e + x + P([U(1), Y(-f)]) + '−' + P(G) + P(K);
        etape = M.S(debut) + '−' + P(u); T = debut.concat(M.oppose(u));
      } else if (numero < 4) {
        const B = numero === 2 ? [Y(a), U(-b)] : [U(a), Y(-b)], K = numero === 2 ? [U(1), Y(-1)] : [Y(-1), U(1)], V = [U(c), Y(-d)], s = dev(B, B), u = dev(K, V);
        depart = P(B) + '²−' + P(K) + P(V);
        etape = M.S(s) + '−' + P(u); T = s.concat(M.oppose(u));
      } else {
        const B = [Y(b), U(-c)], V = numero === 4 ? [U(1), Y(-d)] : [U(d), Y(e)], C = [Y(numero === 4 ? e : g), U(-1)], n = numero === 4 ? 1 : f, u = dev(B, V), s = dev(C, C), devant = '−' + (n > 1 ? n : '');
        depart = a + P(B) + P(V) + devant + P(C) + '²';
        etape = a + P(u) + devant + P(s); T = dev([U(a)], u).concat(dev([U(-n)], s));
      }
      const termes = M.S(T), res = M.reduit(termes);
      return { numero: numero, nom: MEP.litteral.nom(alea, l), lettres: l, depart: depart, correction: [etape, termes, res], solution: { res: res }, controles: [{ n: 'res', forme: 'reduite', attendue: res }] };
    },
    remarques: {
      vide: 'Il faut compléter la dernière ligne !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !',
      non_reduite: 'Correct, mais il faut réduire l’expression lors de la dernière étape !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return juger(q, r); },
    fautes: function (q, r) { return juger(q, r) === 'juste' ? [] : [q.nom]; },
    solution: function (q) { return ecrire(q, [q.solution.res]); }, // les lignes du calcul sont dans l'explication
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On développe chaque produit en gardant des parenthèses, on supprime ces parenthèses, puis on réduit :'); },
    consigne: function (q, champ) { 
      const M = MEP.lignesLitterales;
      return [M.p('Développe, puis réduis :'), M.quelconques(q), M.p('Écris une, deux ou trois lignes de calcul. Seule la dernière est évaluée.')];
     },
    saisie: function (q) { return { type: 'demonstration:lignes', nom: q.nom, depart: q.depart, min: 1, max: 3, longueur: 60, lettres: q.lettres }; },
    exemples: function (q) { const s = q.solution.res; return [[ecrire(q, [q.correction[1]]), 'non_reduite'], [ecrire(q, [q.correction[0]]), 'non_developpee'], [ecrire(q, [s, s + '+1']), 'faux'], [ecrire(q, [s + '+0' + q.lettres[0]]), 'zero'], [ecrire(q, [s + '+']), 'ecriture'], [ecrire(q, [s + '+−1']), 'signes']].concat(s[0] === '−' ? [] : [[ecrire(q, ['+' + s]), 'plus']]); },
    autresJustes: function (q) { return [ecrire(q, q.correction)]; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Conseils : commence par développer chaque produit, en gardant des parenthèses après un signe − ou un facteur. Supprime ensuite les parenthèses, puis réduis. Exemple :'),
        MEP.lignesFormules([['A', '−(8−3t)²+(5t−2)(8−3t)'], ['', '−(64−48t+9t²)+(40t−15t²−16+6t)', 'on développe'], ['', '−64+48t−9t²+40t−15t²−16+6t', 'sans parenthèses'], ['', '−24t²+94t−80', 'on réduit']]),
        M.p('Un carré est un produit : (8 − 3t)² = (8 − 3t)(8 − 3t).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
