/*
 * 4N2s4ex1.js — « Règle du produit »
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
    id: '4N2s4ex1',
    titre: 'Règle du produit',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'champs', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    remarques: { videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !', vide: 'Il faut compléter les cases !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases !' },
    messages: {
      faux: 'Faux !', num: 'Le produit des numérateurs n’a pas été correctement réécrit !', den: 'Le produit des dénominateurs n’a pas été correctement réécrit !', deux: 'Les produits des numérateurs et des dénominateurs n’ont pas été correctement réécrits !',
      numFin: 'Le produit des numérateurs est faux !', denFin: 'Le produit des dénominateurs est faux !', deuxFin: 'Les produits des numérateurs et des dénominateurs sont faux !', effectuer: 'Il faut effectuer le produit des dénominateurs !'
    },
    // Deux produits : l'un des deux au moins a deux dénominateurs égaux.
    preparer: function (alea) {
      const S = MEP.sommes4N2, tirer = function (bon) {
        return S.jusqua(function () { return [[alea.entier(1, 12), alea.entier(2, 12)], [alea.entier(1, 12), alea.entier(2, 12)]]; }, function (t) { return S.pgcd(t[0][0] * t[1][0], t[0][1] * t[1][1]) === 1 && bon(t[0][1] === t[1][1]); });
      };
      const un = tirer(function () { return true; }), egaux = un[0][1] === un[1][1];
      return [un, tirer(function (memes) { return memes !== egaux; })];
    },
    // Question 1 : la règle ; 2 et 4 : écrire les produits ; 3 et 5 : les effectuer.
    tirer: function (numero, alea, partie) {
      return numero === 1 ? { genre: 'phrase', ordre: alea.melange(Object.keys(MEP.fractions5.NOMS)) } : { genre: numero % 2 ? 'finir' : 'ecrire', l: partie.serie[numero < 4 ? 0 : 1] };
    },
    noms: function (q) { return q.genre === 'finir' ? ['num', 'den'] : ['a', 'b', 'c', 'd']; },
    produits: function (q) { return [q.l[0][0] * q.l[1][0], q.l[0][1] * q.l[1][1]]; },
    verifier: function (q, r) {
      if (q.genre === 'phrase') { const c = MEP.fractions5.verifierPhrase(r, { x: 'num', y: 'den' }); return c === 'faux' && r.x === 'den' && r.y === 'num' ? 'juste' : c; }
      const noms = exo.noms(q), vides = noms.filter(function (n) { return !r[n]; }).length, t = exo.produits(q), fin = q.genre === 'finir';
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const h = fin ? Number(r.num) : r.a * r.b, b = fin ? Number(r.den) : r.c * r.d;
      if (fin && b !== 0 && h * t[1] === b * t[0]) return 'juste';
      if (fin && h === t[0] && b === q.l[0][1] && b === q.l[1][1]) return 'effectuer';
      return h === t[0] ? b === t[1] ? 'juste' : fin ? 'denFin' : 'den' : b === t[1] ? fin ? 'numFin' : 'num' : fin ? 'deuxFin' : 'deux';
    },
    fautes: function (q, r) {
      if (q.genre === 'phrase') return r.x === 'num' ? ['y'] : r.y === 'den' ? ['x'] : ['x', 'y'];
      const t = exo.produits(q);
      if (q.genre === 'finir') return (Number(r.num) === t[0] ? [] : ['num']).concat(Number(r.den) === t[1] ? [] : ['den']);
      return (r.a * r.b === t[0] ? [] : ['a', 'b']).concat(r.c * r.d === t[1] ? [] : ['c', 'd']);
    },
    solution: function (q) {
      if (q.genre === 'phrase') return { x: 'num', y: 'den' };
      const t = exo.produits(q);
      return q.genre === 'finir' ? { num: String(t[0]), den: String(t[1]) } : { a: String(q.l[0][0]), b: String(q.l[1][0]), c: String(q.l[0][1]), d: String(q.l[1][1]) };
    },
    autresJustes: function (q) {
      if (q.genre === 'phrase') return [{ x: 'den', y: 'num' }];
      return q.genre === 'finir' ? [] : [{ a: String(q.l[1][0]), b: String(q.l[0][0]), c: String(q.l[1][1]), d: String(q.l[0][1]) }];
    },
    saisie: function (q) {
      if (q.genre === 'phrase') return MEP.fractions5.etiquettes(q.ordre, { x: true, y: true });
      const dits = { a: 'Premier facteur du numérateur', b: 'Deuxième facteur du numérateur', c: 'Premier facteur du dénominateur', d: 'Deuxième facteur du dénominateur', num: 'Numérateur', den: 'Dénominateur' }, c = {};
      exo.noms(q).forEach(function (n) { c[n] = { max: 4, etiquette: dits[n] }; });
      return { type: 'champs', touches: '1234567890'.split(''), champs: c };
    },
    consigne: function (q, champ) {
      const S = MEP.sommes4N2;
      if (q.genre === 'phrase') return [S.p('Complète la phrase suivante à l’aide des étiquettes :'), S.p('Pour multiplier deux fractions :'), MEP.html('p', { 'class': 'phrase' }, ['on multiplie les ', champ('x'), ' entre eux et les ', champ('y'), ' entre eux.'])];
      const f = S.fr(q.l[0][0], q.l[0][1]) + ' × ' + S.fr(q.l[1][0], q.l[1][1]);
      return q.genre === 'finir' ? [S.p('Termine le calcul :'), S.lignes('A×B', [f, exo.reecrit(q), '{num}/{den}'], champ)]
        : [S.p(['Complète le calcul du produit de ', MEP.formule('A = ' + S.fr(q.l[0][0], q.l[0][1])), ' par ', MEP.formule('B = ' + S.fr(q.l[1][0], q.l[1][1])), '. N’effectue pas encore les multiplications.']), S.lignes('A×B', [f, '({a}×{b})/({c}×{d})'], champ)];
    },
    reecrit: function (q) { return '(' + q.l[0][0] + '×' + q.l[1][0] + ')/(' + q.l[0][1] + '×' + q.l[1][1] + ')'; },
    explication: function (q) {
      const S = MEP.sommes4N2, t = q.genre === 'phrase' ? null : exo.produits(q);
      if (!t) return S.p(['Exemple : ', MEP.formule('9/31 × 7/5 = (9×7)/(31×5) = 63/155'), '.']);
      return q.genre === 'finir' ? S.lignes('A×B', [exo.reecrit(q), t[0] + '/' + t[1]]) : [S.p('On écrit le produit des numérateurs en haut, et le produit des dénominateurs en bas :'), S.lignes('A×B', [exo.reecrit(q)])];
    },
    exemples: function (q) {
      if (q.genre === 'phrase') return [[{ x: 'num', y: '' }, 'incompletPhrase'], [{ x: 'num', y: 'reste' }, 'faux']];
      const s = exo.solution(q), t = exo.produits(q), avec = function (o) { return Object.assign({}, s, o); };
      if (q.genre === 'ecrire') return [[avec({ a: '0' }), 'num'], [avec({ c: '0' }), 'den'], [avec({ a: '0', c: '0' }), 'deux'], [avec({ d: '' }), 'incomplet']];
      return [[avec({ num: String(t[0] + 1) }), 'numFin'], [avec({ den: String(t[1] + 1) }), 'denFin'], [{ num: '0', den: '0' }, 'deuxFin'], [avec({ den: '' }), 'incomplet']].concat(q.l[0][1] === q.l[1][1] ? [[avec({ den: String(q.l[0][1]) }), 'effectuer']] : []);
    },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Dans un produit de deux fractions, le numérateur se calcule avec les nombres du haut, et le dénominateur avec les nombres du bas.'), S.p('Exemple :'), S.lignes('P', ['3/8 × 5/7', '(3×5)/(8×7)', '15/56']),
        S.p('Même si les deux dénominateurs sont égaux, il faut les multiplier :'), S.lignes('R', ['2/9 × 4/9', '(2×4)/(9×9)', '8/81']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
