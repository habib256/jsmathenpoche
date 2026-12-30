/*
 * 4N4s3ex7.js — « Développement : synthèse »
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
    id: '4N4s3ex7',
    titre: 'Développement : synthèse',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, [5, 6, 7, 9].indexOf(numero) >= 0 ? 2 : 1), x = l[0], y = l[1];
      const t = M.tirer(alea, 'abcde', function (v) { return numero !== 8 && numero !== 10 || Math.max(v.b, v.c) * v.a * Math.max(v.d, v.e) < 101; }), a = t.a, b = t.b, c = t.c, d = t.d, e = t.e;
      const D = {
        1: [[[a, '']], [[b, x], [-c, '']]], 2: [[[-a, '']], [[-b, x], [c, '']]], 3: [[[a, x], [b, '']], [[c, x], [d, '']]], 4: [[[a, ''], [-b, x]], [[c, x], [-d, '']]], 5: [[[a, x], [b, y]], [[c, x], [d, y]]], 6: [[[a, x], [-b, y]], [[c, y], [-d, x]]],
        7: [[[b, ''], [c, x]], [[1, y], [1, '']]], 8: [[[b, ''], [c, x]], [[d, x], [e, '']]], 9: [[[b, ''], [-c, x]], [[1, y], [-1, '']]], 10: [[[b, x], [-c, '']], [[d, ''], [-e, x]]]
      }[numero], U = D[0], V = D[1], simple = numero < 3, triple = numero > 6;
      const depart = simple ? M.mono(U[0]) + M.P(V) : (triple ? a : '') + M.P(U) + M.P(V);
      const etape = triple ? a + M.P(M.dev(U, V)) : M.chaine(M.produits(U, V)), termes = M.S(triple ? M.dev([[a, '']], M.dev(U, V)) : M.dev(U, V)), nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, termes], solution: { l1: etape, res: termes }, libres: ['l1'], reduit: M.reduit(termes),
        controles: [{ n: 'res', forme: 'produits', attendue: termes }], lignes: [[nom, depart], ['', '{l1}', 'facultatif'], ['', '{res}']],
        phrase: 'Le calcul intermédiaire n’est pas évalué : la première ligne peut rester vide.' + (numero === 7 || numero === 8 ? ' Tu peux y écrire un calcul de la forme (…+…)(…+…), ou de la forme …(…+…+…+…).' : '') };
    },
    remarques: {
      vide: 'Il faut compléter la dernière zone de saisie !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_developpee: 'Faux ! Il reste des parenthèses à développer !',
      non_reduite: 'Faux ! Écris chaque produit plus simplement, sans signe × !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, q.numero < 3 ? 'On multiplie chaque terme de la parenthèse par le facteur :' : q.numero < 7 ? 'On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième :' : 'On développe d’abord le produit des deux parenthèses, puis on multiplie chaque terme par le facteur placé devant :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe l’expression ' + q.nom + ', puis simplifie les produits :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l1: 'Calcul intermédiaire, facultatif', res: 'Produits simplifiés' }); },
    exemples: function (q) { 
      const s = q.solution, v = s.res, avec = function (e) { return Object.assign({}, s, { res: e }); };
      return [[avec(v + '+1'), 'faux'], [avec(v + '+'), 'ecriture'], [avec(q.depart), 'non_developpee']].concat(q.numero < 7 ? [[avec(q.correction[0]), 'non_reduite']] : [], v[0] === '−' ? [] : [[avec('+' + v), 'plus']]);
     },
    autresJustes: function (q) { return [{ l1: '', res: q.reduit }]; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Un facteur devant une parenthèse : on multiplie chaque terme par ce facteur.'),
        MEP.lignesFormules([['A', '−12(2k−5)'], ['', '−12×2k−12×(−5)'], ['', '−24k+60']]),
        M.p('Deux parenthèses : on multiplie chaque terme de la première par chaque terme de la deuxième.'),
        MEP.lignesFormules([['B', '(12k−5)(n−3)'], ['', '12k×n+12k×(−3)−5×n−5×(−3)'], ['', '12kn−36k−5n+15']]),
        M.p('Un facteur devant deux parenthèses : on développe les deux parenthèses, puis on multiplie tout par le facteur.'),
        MEP.lignesFormules([['C', '10(k+3)(n−2)'], ['', '10(kn−2k+3n−6)'], ['', '10kn−20k+30n−60']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
