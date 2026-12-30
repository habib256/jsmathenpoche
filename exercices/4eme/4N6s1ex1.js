/*
 * 4N6s1ex1.js — « Proportionnalité ou pas ? (produits en croix) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const FACTEURS = [3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const PAS = [10, 1, 5]; // une unité, un dixième ou cinq dixièmes, comptés en dixièmes
  const T = function (n) { return MEP.n6.T(n); };
  // Les cases sont en dixièmes, les produits en centièmes : calculs sur des entiers.
  const lu = function (n) { return MEP.decimal(n, 1); };
  const produits = function (q) { return [q.a[0] * q.a[3], q.a[1] * q.a[2]].map(function (n) { return MEP.decimal(n, 2); }); };
  const CONCLUSIONS = [['oui', 'C’est un tableau de proportionnalité'], ['non', 'Ce n’est pas un tableau de proportionnalité']];

  const exo = {
    id: '4N6s1ex1',
    titre: 'Proportionnalité ou pas ? (produits en croix)',
    questions: 5,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: {
      vide: function (q) { return q.produits ? 'Il faut calculer les deux produits !' : 'Il faut choisir une réponse !'; },
      incomplet: 'Réponse incomplète ! Il faut les deux produits.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !',
      conclure: 'Bien ! Tu vas maintenant pouvoir conclure !',
      produit: 'Un des deux produits est faux ! Multiplie les nombres placés en diagonale.', deuxProduits: 'Les deux produits sont faux ! Multiplie les nombres placés en diagonale.'
    },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.fractions.jusqua, debut = numero <= 2, max = debut ? 5 : 6, oui = alea.entier(0, 1) === 1;
      const c = jusqua(function () { return alea.parmi(2, debut ? FACTEURS.slice(0, 7 * numero + 1) : FACTEURS); }, function (p) { return p[0] * p[1] < (debut ? 500 : 1000); });
      const pas = function () { return debut && numero !== 2 ? 10 : alea.un(PAS); };
      const v = jusqua(function () {
        const p = pas(), n = alea.entier(1, max);
        return [alea.entier(1, max) * pas(), n * p, oui ? n * p : (n + alea.entier(1, 3) * alea.signe()) * p];
      }, function (t) { return t[2] > 0 && t[0] !== t[1] && t[0] !== t[2]; });
      return { a: [c[0] * v[0], c[1] * v[0], c[0] * v[1], c[1] * v[2]], produits: debut };
    },
    bonne: function (q) { return q.a[0] * q.a[3] === q.a[1] * q.a[2] ? 'oui' : 'non'; },
    // Codes des deux produits, dans un ordre ou dans l'autre.
    lireProduits: function (q, r) {
      const p = produits(q), C = MEP.problemes6N5.comparer, a = C({ p1: [p[0]], p2: [p[1]] }, r), b = C({ p1: [p[1]], p2: [p[0]] }, r);
      return b.fautes.length < a.fautes.length ? b.code : a.code;
    },
    verifier: function (q, r) {
      const bon = exo.bonne(q);
      if (!q.produits) return !r ? 'vide' : r === bon ? 'juste' : 'faux';
      const code = exo.lireProduits(q, r);
      if (code === 'vide') return r.conclusion ? 'incomplet' : 'vide';
      if (/^e\d$/.test(code)) return code === 'e1' ? 'produit' : 'deuxProduits'; // remarque gratuite, même si l'élève a déjà conclu
      if (code !== 'juste') return code;
      return !r.conclusion ? 'conclure' : r.conclusion === bon ? 'juste' : 'faux';
    },
    solution: function (q) { const p = produits(q); return q.produits ? { p1: MEP.saisi(p[0]), p2: MEP.saisi(p[1]), conclusion: exo.bonne(q) } : exo.bonne(q); },
    explication: function (q) {
      const p = produits(q), a = q.a.map(function (n) { return T(lu(n)); }), oui = exo.bonne(q) === 'oui';
      return MEP.problemes6N5.blocs(['Premier produit : ' + a[0] + ' × ' + a[3] + ' = ' + T(p[0]) + ' ;', 'Deuxième produit : ' + a[1] + ' × ' + a[2] + ' = ' + T(p[1]) + ' ;',
        oui ? 'Les produits en croix sont égaux : c’est un tableau de proportionnalité.' : 'Les produits en croix ne sont pas égaux : ce n’est pas un tableau de proportionnalité.']);
    },
    consigne: function (q, champ) {
      const p = MEP.problemes6N5.p, a = q.a.map(function (n) { return T(lu(n)); });
      return [p('Ce tableau est-il un tableau de proportionnalité ?'), MEP.tableauDonnees([['Première grandeur', a[0], a[1]], ['Seconde grandeur', a[2], a[3]]], { entetes: 'colonne' })]
        .concat(q.produits ? [p('Calcule d’abord les deux produits en croix. Tu peux valider avant de conclure.'), p('Premier produit : {p1}', champ), p('Deuxième produit : {p2}', champ), p('Conclusion :')] : [p('Tu peux utiliser la calculatrice.')]);
    },
    saisie: function (q) {
      if (!q.produits) return { type: 'choix', choix: CONCLUSIONS, colonnes: 1 };
      return [{ type: 'choix', choix: CONCLUSIONS, colonnes: 1, groupes: { conclusion: { etiquette: 'Conclusion' } } },
        { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: { p1: { max: 9, etiquette: 'Premier produit' }, p2: { max: 9, etiquette: 'Deuxième produit' } } }];
    },
    autresJustes: function (q) { const s = exo.solution(q); return q.produits ? [Object.assign({}, s, { p1: s.p2, p2: s.p1 })] : []; },
    exemples: function (q) {
      const s = exo.solution(q), non = exo.bonne(q) === 'oui' ? 'non' : 'oui';
      if (!q.produits) return [[non, 'faux']];
      const avec = function (o) { return Object.assign({}, s, o); }, x = MEP.saisi(produits(q)[0].plus('0,01'));
      const l = [[avec({ conclusion: non }), 'faux'], [avec({ conclusion: '' }), 'conclure'], [avec({ p1: s.p2, p2: s.p1, conclusion: '' }), 'conclure'], [avec({ p1: x, conclusion: '' }), 'produit'], [avec({ p1: x }), 'produit'], [avec({ p1: x, conclusion: non }), 'produit'],
        [avec({ p1: '1', p2: '2', conclusion: '' }), 'deuxProduits'], [avec({ p1: '' }), 'incomplet'], [avec({ p1: '', p2: '' }), 'incomplet'], [avec({ p1: '12345' }), 'ecriture'], [avec({ p1: '012' }), 'zeros']];
      return l;
    },
    regles: function (zone) { zone.append(MEP.n6.p('Pour calculer les produits en croix, on multiplie les nombres deux par deux, en diagonale.')); MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste, t = function (a, b, c, d) { return MEP.tableauDonnees([['Première grandeur', a, b], ['Seconde grandeur', c, d]], { entetes: 'colonne' }); };
      zone.append(p('Pour savoir si un tableau est un tableau de proportionnalité, on peut calculer les produits en croix : on multiplie les nombres deux par deux, en diagonale.'),
        p('Exemple 1 :'), t('21', '33', '9,1', '14,3'), liste(['21 × 14,3 = 300,3', '33 × 9,1 = 300,3', 'Les produits en croix sont égaux : c’est un tableau de proportionnalité.']),
        p('Exemple 2 :'), t('2', '5', '6', '13,5'), liste(['2 × 13,5 = 27', '5 × 6 = 30', 'Les produits en croix sont différents : ce n’est pas un tableau de proportionnalité.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
