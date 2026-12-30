/*
 * 4N4s5ex9.js — « Divers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRES = ['', '', 'deux', 'trois', 'quatre', 'cinq'];
  // Pour chaque question : lettre, nom du résultat, énoncé, traduction, calcul (la dernière ligne est la réponse).
  const PROBLEMES = {
    1: function (q) {
      const a = q.a, b = q.b, c = q.c;
      return { x: 'x', nom: 'Recette', enonce: ['À l’entrée d’un parc d’attractions, les enfants paient ' + a + ' € de moins que les adultes. On note ', 'x', ' le prix de l’entrée pour un enfant, en euros. Aujourd’hui, le parc a accueilli ' + b + ' enfants et ' + c + ' adultes. Exprime en fonction de ', 'x', ' la recette de la journée, en euros.'],
        traduction: [['x', 'prix pour un enfant'], ['x+' + a, 'prix pour un adulte']], calcul: [b + 'x+' + c + '(x+' + a + ')', b + 'x+' + c + 'x+' + c * a, b + c + 'x+' + c * a] };
    },
    2: function (q) {
      return { x: 'n', nom: 'Nombre de bosses', enonce: ['Un troupeau de chameaux (2 bosses) et de dromadaires (1 bosse) compte ' + q.a + ' têtes. On note ', 'n', ' le nombre de dromadaires. Exprime en fonction de ', 'n', ' le nombre de bosses de ce troupeau.'],
        traduction: [['n', 'nombre de dromadaires'], [q.a + '−n', 'nombre de chameaux']], calcul: ['n+2(' + q.a + '−n)', 'n+' + 2 * q.a + '−2n', 2 * q.a + '−n'] };
    },
    3: function (q) {
      return { x: 'n', nom: 'Nombre de pattes', enonce: ['Dans la cour d’une ferme, il y a des poules et des lapins. J’ai compté ' + q.a + ' têtes. On note ', 'n', ' le nombre de poules. Exprime en fonction de ', 'n', ' le nombre de pattes de cette basse-cour.'],
        traduction: [['n', 'nombre de poules'], [q.a + '−n', 'nombre de lapins']], calcul: ['2n+4(' + q.a + '−n)', '2n+' + 4 * q.a + '−4n', 4 * q.a + '−2n'] };
    },
    4: function (q) {
      const a = q.a, b = q.b;
      return { x: 'a', nom: 'Somme des âges', enonce: ['Emma a ' + a + ' ans de moins que Charlotte, et l’âge de Corinne est ' + NOMBRES[b] + ' fois celui d’Emma. On note ', 'a', ' l’âge de Charlotte, en années. Exprime en fonction de ', 'a', ' la somme de leurs trois âges.'],
        traduction: [['a', 'âge de Charlotte'], ['a−' + a, 'âge d’Emma'], [b + '(a−' + a + ')', 'âge de Corinne']], calcul: ['a+a−' + a + '+' + b + '(a−' + a + ')', 'a+a−' + a + '+' + b + 'a−' + a * b, 2 + b + 'a−' + (a + a * b)] };
    },
    5: function (q) {
      const a = q.a, b = q.b;
      return { x: 'a', nom: 'Somme des âges', enonce: ['L’âge de Michel est ' + NOMBRES[b] + ' fois celui de Benjamin. Benjamin a ' + a + ' ans de plus que Jérôme. On note ', 'a', ' l’âge de Benjamin, en années. Exprime en fonction de ', 'a', ' la somme de leurs trois âges.'],
        traduction: [['a', 'âge de Benjamin'], [b + 'a', 'âge de Michel'], ['a−' + a, 'âge de Jérôme']], calcul: ['a+' + b + 'a+a−' + a, 2 + b + 'a−' + a] };
    }
  };
  const exo = {
    id: '4N4s5ex9',
    titre: 'Divers',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: { faux: 'Faux !', non_reduite: 'Il faut réduire le résultat !', non_developpee: 'Il reste des parenthèses : il faut développer le résultat !' },
    tirer: function (numero, alea) {
      const dix = function () { return 10 * alea.entier(2, 49); };
      if (numero === 1) return MEP.litteral.jusqua(function () { return { numero: numero, a: alea.entier(2, 9), b: dix(), c: dix() }; }, function (t) { return t.b > t.c; });
      return numero < 4 ? { numero: numero, a: dix() } : { numero: numero, a: alea.entier(2, 19), b: alea.entier(2, 5) };
    },
    probleme: function (q) { return PROBLEMES[q.numero](q); },
    lettres: function (q) { return [exo.probleme(q).x]; },
    attendu: function (q) { const c = exo.probleme(q).calcul; return c[c.length - 1]; },
    verifier: function (q, r) { return MEP.resultat4N4s5.juger(r.fin, exo.attendu(q), exo.lettres(q)); },
    fautes: function () { return ['fin']; },
    solution: function (q) { return { ligne: exo.probleme(q).calcul[0], fin: exo.attendu(q) }; },
    explication: function (q) {
      const R = MEP.resultat4N4s5, p = exo.probleme(q);
      return [R.liste(p.traduction.map(function (t, i, l) { return [R.F(t[0]), ' : ' + t[1] + (i < l.length - 1 ? ' ;' : '.')]; })), 'On écrit le calcul, on développe, puis on réduit :', R.lignes(p.nom === 'Recette' ? 'R' : p.nom === 'Somme des âges' ? 'S' : 'N', p.calcul)];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, p = exo.probleme(q);
      return [R.p(p.enonce.map(function (t, i) { return i % 2 ? R.F(t) : t; }))].concat(R.champs(p.nom, champ));
    },
    saisie: function (q) { return MEP.resultat4N4s5.saisie(exo.lettres(q), [], 16); },
    exemples: function (q) {
      const f = function (t) { return { ligne: '', fin: t }; }, c = exo.probleme(q).calcul, x = exo.lettres(q)[0], fin = exo.attendu(q);
      return [[f(fin + '+' + x + '−' + x), 'non_reduite'], [f(q.numero === 5 ? '1×(' + fin + ')' : c[0]), 'non_developpee'], [f(fin + '+'), 'ecriture'], [{ ligne: '3+', fin: fin }, 'juste'], [{ ligne: fin, fin: '' }, 'vide']];
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Écris d’abord ce que représente la lettre, puis exprime les autres nombres de l’énoncé avec cette lettre. Écris ensuite le calcul demandé.'),
        R.p(['Exemple : dans un collège, 84 élèves paient leur repas 5 €, et 36 élèves ont une réduction de ', F('k'), ' euros. Exprimer la recette ', F('R'), ' de la journée.']),
        R.liste(['Les 84 élèves paient en tout 84 × 5 = 420 euros.', ['Le prix réduit est ', F('5−k'), '. Les 36 autres élèves paient en tout ', F('36(5−k)'), ' euros.']]),
        R.lignes('R', ['420+36(5−k)', '420+180−36k', '600−36k']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
