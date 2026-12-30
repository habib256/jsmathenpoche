/*
 * 4N6s1ex2.js — « Compléter un tableau (produits en croix) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PREMIERS = [3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79];
  // Case cherchée (0 : tirée au sort) et facteurs possibles de chaque ligne, en centièmes. Les questions 6 à 10 suivent le même plan.
  const PLAN = [[4, [100], [100]], [3, [100, 10], [100]], [2, [100, 10], [100, 10]], [1, [100, 10, 1], [100, 10]], [0, [100, 10], [100, 10, 1]]];
  const LETTRES = 'abcde';
  const T = function (n) { return MEP.n6.T(n); };
  const cas = function (q, i) { return MEP.decimal(q.v[i - 1], 2); };
  // Les deux nombres à multiplier, puis celui par lequel on divise.
  const calcul = function (q) { return ({ 1: [2, 3, 4], 2: [1, 4, 3], 3: [1, 4, 2], 4: [2, 3, 1] })[q.trou].map(function (i) { return cas(q, i); }); };

  const exo = {
    id: '4N6s1ex2',
    titre: 'Compléter un tableau (produits en croix)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: {
      vide: function (q) { return q.lettre ? 'Il faut compléter le calcul !' : 'Il faut écrire une réponse !'; },
      incomplet: 'Réponse incomplète ! Il faut compléter les trois cases du calcul.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', zero: 'Tu ne peux pas diviser par 0 !',
      effectuer: 'Bien ! Tu vas maintenant pouvoir effectuer le calcul !', nombres: 'Ce calcul donne la bonne valeur, mais utilise les nombres du tableau !'
    },
    messages: { faux: 'Faux !', calcul: 'Le calcul à compléter est faux !', valeur: 'Le calcul est bien posé, mais son résultat est faux !' },
    tirer: function (numero, alea) {
      const p = alea.parmi(4, PREMIERS.slice(0, numero <= 5 ? numero + 3 : 4 * numero - 20)), plan = PLAN[(numero - 1) % 5], h = alea.un(plan[1]), b = alea.un(plan[2]);
      return { v: [p[0] * p[2] * h, p[0] * p[3] * h, p[1] * p[2] * b, p[1] * p[3] * b], trou: plan[0] || alea.entier(1, 4), lettre: numero <= 5 ? LETTRES[numero - 1] : '' };
    },
    verifier: function (q, r) {
      const bon = cas(q, q.trou), P = MEP.problemes6N5;
      if (!q.lettre) { const c = MEP.fractions.verifierNombre(r, bon); return c; }
      const n = calcul(q), a = P.comparer({ f1: [n[0]], f2: [n[1]], den: [n[2]] }, r), b = P.comparer({ f1: [n[1]], f2: [n[0]], den: [n[2]] }, r), v = P.comparer({ valeur: [bon] }, r).code;
      if (a.code === 'vide') return v === 'vide' ? 'vide' : 'incomplet';
      if (!/^(juste|e\d)$/.test(a.code)) return a.code;
      if (a.code !== 'juste' && b.code !== 'juste') {
        const x = ['f1', 'f2', 'den'].map(function (c) { return MEP.lireNombre(r[c]).valeur; });
        if (x[2].egale(0)) return 'zero';
        return x[0].fois(x[1]).egale(bon.fois(x[2])) ? 'nombres' : 'calcul';
      }
      return v === 'vide' ? 'effectuer' : v === 'e1' ? 'valeur' : v;
    },
    solution: function (q) {
      const v = MEP.saisi(cas(q, q.trou)), n = calcul(q);
      return q.lettre ? { f1: MEP.saisi(n[0]), f2: MEP.saisi(n[1]), den: MEP.saisi(n[2]), valeur: v } : v;
    },
    explication: function (q) {
      const n = calcul(q).map(T), nom = q.lettre || '?', v = T(cas(q, q.trou));
      return MEP.problemes6N5.blocs(['Dans un tableau de proportionnalité, les produits en croix sont égaux : ' + nom + ' × ' + n[2] + ' = ' + n[0] + ' × ' + n[1] + '.',
        ['Donc ' + nom + ' = ', MEP.fraction(n[0] + ' × ' + n[1], n[2]), ' = ' + v + '.']]);
    },
    consigne: function (q, champ) {
      const p = MEP.problemes6N5.p, c = [1, 2, 3, 4].map(function (i) { return i !== q.trou ? T(cas(q, i)) : q.lettre || champ('reponse'); });
      const l = [p(q.lettre ? 'Ce tableau est un tableau de proportionnalité. On cherche le nombre ' + q.lettre + '.' : 'Complète ce tableau de proportionnalité.'), MEP.tableauDonnees([['Première grandeur', c[0], c[1]], ['Seconde grandeur', c[2], c[3]]], { entetes: 'colonne' })];
      return q.lettre ? l.concat(p('Complète le calcul avec les nombres du tableau, puis donne la valeur de ' + q.lettre + '.'),
        p([q.lettre + ' = ', MEP.fraction(MEP.html('span', { style: 'white-space:nowrap' }, [champ('f1'), ' × ', champ('f2')]), champ('den')), ' = ', champ('valeur')])) : l;
    },
    saisie: function (q) {
      const s = { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, max: 8 };
      if (q.lettre) s.champs = { f1: { max: 8, etiquette: 'Premier nombre multiplié' }, f2: { max: 8, etiquette: 'Deuxième nombre multiplié' }, den: { max: 8, etiquette: 'Nombre par lequel on divise' }, valeur: { max: 8, etiquette: 'Valeur de ' + q.lettre } };
      return s;
    },
    autresJustes: function (q) { const s = exo.solution(q); return q.lettre ? [Object.assign({}, s, { f1: s.f2, f2: s.f1 })] : []; },
    exemples: function (q) {
      const s = exo.solution(q);
      if (!q.lettre) return MEP.fractions.exemplesNombre(s);
      const avec = function (o) { return Object.assign({}, s, o); }, n = calcul(q);
      return [[avec({ f1: s.f2, f2: s.f1, valeur: '' }), 'effectuer'], [avec({ f1: s.den, den: s.f1 }), 'calcul'], [avec({ f1: MEP.saisi(n[0].fois(2)), den: MEP.saisi(n[2].fois(2)) }), 'nombres'], [avec({ valeur: MEP.saisi(MEP.nb(s.valeur).plus(1)) }), 'valeur'],
        [avec({ den: '0' }), 'zero'], [avec({ den: '' }), 'incomplet'], [{ f1: '', f2: '', den: '', valeur: s.valeur }, 'incomplet'], [avec({ f1: '12345' }), 'ecriture'], [avec({ f1: '012' }), 'zeros']];
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Exemple : quelle est la valeur de x dans ce tableau de proportionnalité ?'),
        MEP.tableauDonnees([['Première grandeur', '35', '55'], ['Seconde grandeur', '14', 'x']], { entetes: 'colonne' }),
        liste(['Les produits en croix sont égaux : x × 35 = 14 × 55.', ['Pour trouver x, on divise donc par 35 : x = ', MEP.fraction('14 × 55', '35'), ' = 22.']]),
        p('C’est la règle de trois : on multiplie les deux nombres placés en diagonale, puis on divise par le troisième.'),
        p('Cette méthode marche quelle que soit la place du nombre cherché.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
