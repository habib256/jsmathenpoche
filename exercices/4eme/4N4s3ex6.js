/*
 * 4N4s3ex6.js — « Distributivité double (niveau 2) »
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
    id: '4N4s3ex6',
    titre: 'Distributivité double (niveau 2)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, [3, 4, 8, 9].indexOf(numero) >= 0 ? 1 : 2), x = l[0], y = l[1];
      const t = M.tirer(alea, 'abcd'), a = t.a, b = t.b, c = t.c, d = t.d;
      const D = {
        1: [[[a, ''], [b, x]], [[1, y], [-1, '']]], 2: [[[a, x], [b, '']], [[c, y], [-d, '']]], 3: [[[a, x], [-b, '']], [[c, x], [d, '']]], 4: [[[a, x], [-b, '']], [[c, ''], [-d, x]]], 5: [[[a, x], [-b, y]], [[-c, y], [-d, x]]],
        6: [[[-a, ''], [-b, x]], [[-1, y], [-1, '']]], 7: [[[a, ''], [-b, x]], [[c, y], [-d, '']]], 8: [[[1, ''], [-a, x]], [[b, ''], [-c, x]]], 9: [[[a, ''], [-b, x]], [[c, ''], [-d, x]]], 10: [[[-a, x], [b, '']], [[-c, y], [d, '']]]
      }[numero], U = D[0], V = D[1];
      const depart = M.P(U) + M.P(V), etape = M.chaine(M.produits(U, V)), termes = M.S(M.dev(U, V)), nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, termes], solution: { l1: etape, res: termes }, libres: ['l1'], reduit: M.reduit(termes),
        controles: [{ n: 'res', forme: 'produits', attendue: termes }], lignes: [[nom, depart], ['', '{l1}', 'facultatif'], ['', '{res}']], phrase: 'Le calcul intermédiaire n’est pas évalué : la première ligne peut rester vide.' };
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
      non_reduite: 'Faux ! Écris chaque produit plus simplement, sans signe × !',
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe l’expression ' + q.nom + ', puis simplifie les produits :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l1: 'Calcul intermédiaire, facultatif', res: 'Produits simplifiés' }); },
    exemples: function (q) { 
      const s = q.solution, v = s.res, avec = function (e) { return Object.assign({}, s, { res: e }); };
      return [[avec(v + '+1'), 'faux'], [avec('(' + v + ')'), 'non_developpee'], [avec(v + '+'), 'ecriture'], [avec(q.correction[0]), 'non_reduite']].concat(v[0] === '−' ? [] : [[avec('+' + v), 'plus']]);
     },
    autresJustes: function (q) { return [{ l1: '', res: q.reduit }]; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Chaque terme de la première parenthèse est multiplié par chaque terme de la deuxième. Chaque terme garde son signe : dans (k − 3), le deuxième terme est −3.'),
        M.p('Deux signes identiques donnent un produit positif, deux signes contraires un produit négatif. Exemples :'),
        MEP.lignesFormules([['A', '(12k−5)(n−3)'], ['', '12k×n+12k×(−3)−5×n−5×(−3)', 'on développe'], ['', '12kn−36k−5n+15', 'on simplifie']]),
        MEP.lignesFormules([['B', '(1−11k)(−k+4)'], ['', '1×(−k)+1×4−11k×(−k)−11k×4'], ['', '−k+4+11k²−44k']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
