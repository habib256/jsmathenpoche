/*
 * 4N4s3ex2.js — « Distributivité simple (niveau 1) »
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
    id: '4N4s3ex2',
    titre: 'Distributivité simple (niveau 1)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 5 || numero === 9 ? 2 : 1), x = l[0], y = l[1];
      const t = M.tirer(alea, 'abcd'), a = t.a, b = t.b, c = t.c, d = t.d, apres = numero === 2 || numero === 7;
      const D = {
        1: [a, [[1, x], [b, '']]], 2: [b, [[a, ''], [1, x]]], 3: [a, [[b, ''], [-1, x]]], 4: [a, [[c, x], [b, '']]], 5: [a, [[b, x], [-c, y]]],
        6: [a, [[1, x], [b, '']]], 7: [b, [[a, x], [1, '']]], 8: [a, [[c, x], [-b, '']]], 9: [a, [[b, x], [-c, y], [d, '']]], 10: [a, [[b, x + '²'], [-1, x], [d, '']]]
      }[numero], k = D[0], T = D[1];
      const depart = apres ? M.P(T) + '×' + k : k + M.P(T), res = M.S(M.dev([[k, '']], T)), nom = MEP.litteral.nom(alea, l);
      const signes = T.slice(1).map(function (v) { return v[0] < 0 ? '−' : '+'; }), paires = T.map(function (v) { return [String(k), M.mono([Math.abs(v[0]), v[1]])]; });
      const etape = paires.map(function (p, i) { return (i ? signes[i - 1] : '') + p[0] + '×' + p[1]; }).join('');
      const q = { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, res], solution: { l1: etape, res: res }, libres: ['l1'],
        controles: [{ n: 'res', forme: 'reduite', attendue: res, dire: 'deuxième ligne' }], lignes: [[nom, depart], ['', '{l1}', 'facultatif'], ['', '{res}']], phrase: 'Le calcul intermédiaire n’est pas évalué : la première ligne peut rester vide.' };
      if (numero < 6) { // les facteurs sont demandés
        const s = { p1: paires[0][0], p2: paires[0][1], p3: paires[1][0], p4: paires[1][1] };
        q.solution = Object.assign({}, s, { res: res });
        q.controles.unshift({ genre: 'produits', noms: Object.keys(s), signes: signes, attendus: paires, strict: true, solution: s, dire: 'première ligne' });
        q.lignes[1] = ['', '{p1}×{p2}' + signes[0] + '{p3}×{p4}'];
        q.libres = []; q.phrase = '';
      }
      return q;
    },
    remarques: {
      vide: 'Il faut compléter les zones de saisie !',
      incomplet: 'Il faut compléter toutes les zones de saisie !',
      facteurs: 'C’est égal, mais écris chaque produit avec les facteurs de l’énoncé !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_reduite: 'Faux ! Tu peux encore réduire le résultat final !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On multiplie chaque terme de la parenthèse par le facteur placé devant ou derrière :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe ' + q.nom + (q.numero < 6 ? ', puis donne un résultat simplifié :' : ' :')); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { p1: 'Premier produit, premier facteur', p2: 'Premier produit, deuxième facteur', p3: 'Deuxième produit, premier facteur', p4: 'Deuxième produit, deuxième facteur', l1: 'Calcul intermédiaire, facultatif', res: 'Résultat simplifié' }); },
    exemples: function (q) { 
      const M = MEP.lignesLitterales, s = q.solution;
      return M.exemples(q).concat(q.numero === 4 ? [[Object.assign({}, s, { p1: '1', p2: M.reduit(s.p1 + '×' + s.p2), }), 'facteurs']] : []);
     },
    autresJustes: function (q) { return q.libres.length ? [{ l1: '', res: q.solution.res }] : [Object.assign({}, q.solution, { p1: q.solution.p2, p2: q.solution.p1 })]; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Pour développer, on multiplie chaque terme de la parenthèse par le facteur commun, puis on simplifie chaque produit. Exemples :'),
        MEP.lignesFormules([['A', '12(2k+5)'], ['', '12×2k+12×5', 'on développe'], ['', '24k+60', 'on simplifie']]),
        MEP.lignesFormules([['B', '(k−11)×10'], ['', '10×k−10×11'], ['', '10k−110']]),
        M.p('Même règle avec trois termes :'),
        MEP.lignesFormules([['C', '11(3k−n+4)'], ['', '11×3k−11×n+11×4'], ['', '33k−11n+44']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
