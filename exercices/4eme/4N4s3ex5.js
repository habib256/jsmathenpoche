/*
 * 4N4s3ex5.js — « Distributivité double (niveau 1) »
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
    id: '4N4s3ex5',
    titre: 'Distributivité double (niveau 1)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, { 2: 3, 5: 3, 8: 1, 9: 1 }[numero] || 2), x = l[0], y = l[1], z = l[2];
      const t = M.tirer(alea, 'abcd'), a = t.a, b = t.b, c = t.c, d = t.d;
      const D = {
        1: [[[1, x], [a, '']], [[1, y], [b, '']]], 2: [[[1, x], [1, y]], [[1, z], [a, '']]], 3: [[[a, x], [b, '']], [[c, ''], [1, y]]], 4: [[[a, x], [1, y]], [[b, y], [c, '']]], 5: [[[a, x], [b, y]], [[c, z], [d, x]]],
        6: [[[a, ''], [b, x]], [[1, y], [1, '']]], 7: [[[a, x], [b, '']], [[c, y], [d, '']]], 8: [[[a, x], [b, '']], [[c, x], [d, '']]], 9: [[[a, x], [b, '']], [[c, ''], [d, x]]], 10: [[[a, x], [b, y]], [[c, y], [d, x]]]
      }[numero], U = D[0], V = D[1], triplets = M.produits(U, V);
      const depart = M.P(U) + M.P(V), etape = M.chaine(triplets), termes = M.S(M.dev(U, V)), reduit = M.reduit(termes), nom = MEP.litteral.nom(alea, l);
      const q = { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, termes], solution: { l1: etape, res: termes }, libres: ['l1'], reduit: reduit,
        controles: [{ n: 'res', forme: 'produits', attendue: termes, dire: 'deuxième ligne' }], lignes: [[nom, depart], ['', '{l1}', 'facultatif'], ['', '{res}']], phrase: 'Le calcul intermédiaire n’est pas évalué : la première ligne peut rester vide.' };
      if (numero < 6) { // les facteurs sont demandés
        const s = {}, paires = triplets.map(function (p) { return [M.mono(p[1]), M.mono(p[2])]; });
        paires.forEach(function (p, i) { s['p' + (2 * i + 1)] = p[0]; s['p' + (2 * i + 2)] = p[1]; });
        q.solution = Object.assign({}, s, { res: termes });
        q.controles.unshift({ genre: 'produits', noms: Object.keys(s), signes: ['+', '+', '+'], attendus: paires, solution: s, dire: 'première ligne' });
        q.lignes[1] = ['', '{p1}×{p2}+{p3}×{p4}+{p5}×{p6}+{p7}×{p8}'];
        q.libres = []; q.phrase = '';
      }
      return q;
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
      non_reduite: 'Faux ! Écris chaque produit plus simplement, sans signe × !',
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe l’expression ' + q.nom + ', puis simplifie les produits :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { p1: 'Premier produit, premier facteur', p2: 'Premier produit, deuxième facteur', p3: 'Deuxième produit, premier facteur', p4: 'Deuxième produit, deuxième facteur', p5: 'Troisième produit, premier facteur', p6: 'Troisième produit, deuxième facteur', p7: 'Quatrième produit, premier facteur', p8: 'Quatrième produit, deuxième facteur', l1: 'Calcul intermédiaire, facultatif', res: 'Produits simplifiés' }); },
    exemples: function (q) { 
      const s = q.solution, v = s.res, avec = function (e) { return Object.assign({}, s, { res: e }); };
      return [[avec(v + '+1'), 'faux'], [avec('(' + v + ')'), 'non_developpee'], [avec(v + '+'), 'ecriture'], [avec('+' + v), 'plus']].concat(q.libres.length ? [[avec(q.correction[0]), 'non_reduite']] : [[Object.assign({}, s, { p1: '13' }), 'faux'], [Object.assign({}, s, { p1: '' }), 'incomplet']]);
     },
    autresJustes: function (q) { return [Object.assign({}, q.solution, q.libres.length ? { l1: '' } : {}, { res: q.reduit })]; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Chaque terme de la première parenthèse est multiplié par chaque terme de la deuxième : on obtient quatre produits.'),
        MEP.lignesFormules([[null, '(a+b)(c+d) = ac+ad+bc+bd']]),
        M.p('Exemples :'),
        MEP.lignesFormules([['A', '(10k+3)(n+12)'], ['', '10k×n+10k×12+3×n+3×12', 'on développe'], ['', '10kn+120k+3n+36', 'on simplifie']]),
        MEP.lignesFormules([['B', '(k+11)(12+k)'], ['', 'k×12+k×k+11×12+11×k'], ['', '12k+k²+132+11k']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
