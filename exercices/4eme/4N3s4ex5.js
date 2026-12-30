/*
 * 4N3s4ex5.js — « Puissance de produit »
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
    id: '4N3s4ex5',
    titre: 'Puissance de produit',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: function (q) { return q.genre === 'facteurs' ? 'Il faut compléter le produit !' : 'Il faut compléter chaque exposant !'; }, incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', etranger: function (q) { return 'Complète par des produits composés de facteurs ' + q.bases.join(' ou ') + ' uniquement !'; } },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    preparer: function (alea) {
      const R = MEP.reglesPuissances, p = alea.entier(3, 4);
      return { p: p, n: R.tant(function () { return [alea.entier(2, 9), alea.entier(2, 9)]; }, function (n) { return n[0] === n[1] || n[0] === p; }) };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, s = partie.serie, p = s.p, a = s.n[0], b = s.n[1], x = '(' + a + '×' + b + ')^(' + p + ')', f = {}, cases = [], NUL = 'a et b désignent des nombres différents de 0 et n un entier ', t = {};
      if (numero === 1) {
        for (let i = 1; i <= p; i++) { f['r' + i] = [a, b]; cases.push('{r' + i + '}'); }
        return { genre: 'facteurs', total: true, bases: [a, b], f: f, corps: ['Écris sans utiliser la notation puissance :', '=' + x + ' = ' + cases.join('×')], expl: ['Il y a ' + p + ' facteurs, tous égaux à $' + a + '×' + b + '$.'] };
      }
      for (let i = 1; i <= [0, 0, 2, 4, 6, 2][numero]; i++) t['r' + i] = numero === 2 ? String(p) : i > 4 ? '−n' : 'n';
      if (numero === 2) return { genre: 'cases', t: t, corps: ['Observe le résultat précédent :', '=' + x + ' = ' + R.produit(a + '×' + b, p), 'Complète alors :', '$' + x + ' = ' + a + '^({r1})×' + b + '^({r2})$'], expl: ['On compte ' + p + ' facteurs ' + a + ' et ' + p + ' facteurs ' + b + ' : $' + x + ' = ' + R.pu(a, p) + '×' + R.pu(b, p) + '$.'] };
      if (numero === 3) return { genre: 'cases', touches: 'abn+−×÷', t: t, corps: [NUL + 'naturel.', 'Le produit $(a×b)^(n)$ comporte {r1} facteurs a', 'et aussi {r2} facteurs b,', 'donc $(a×b)^(n) = a^({r3})×b^({r4})$'], expl: ['$(a×b)^(n)$ est le produit de n facteurs égaux à $a×b$ : il y a n facteurs a et n facteurs b.'] };
      if (numero === 4) return { genre: 'cases', touches: 'abn+−×÷', t: t, corps: [NUL + 'naturel. Complète :', '$(a×b)^(−n) = 1/((a×b)^(n))$ $ = 1/(a^({r1})×b^({r2}))$ $ = 1/(a^({r3}))×1/(b^({r4}))$ $ = a^({r5})×b^({r6})$'], expl: ['Au dénominateur, $(a×b)^(n) = a^(n)×b^(n)$. Puis $1/(a^(n)) = a^(−n)$ et $1/(b^(n)) = b^(−n)$.'] };
      return { genre: 'cases', touches: 'abn+−×÷', t: t, corps: [NUL + 'relatif.', 'Complète : $(a×b)^(n) = a^({r1})×b^({r2})$'], expl: ['Chaque facteur du produit est élevé à la puissance n : $(a×b)^(n) = a^(n)×b^(n)$.'] };
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['$a^(3)$ est le produit de 3 facteurs égaux à a. Ici, le nombre a peut être un produit. Exemple :', '=(11×12)^(3) = (11×12)×(11×12)×(11×12)', 'Dans un produit, on peut changer l’ordre des facteurs :', '=(11×12)^(3) = 11×11×11×12×12×12', 'Compte séparément les facteurs 11 et les facteurs 12.', 'Pour un exposant négatif : $a^(−3) = 1/(a^(3))$ et $1/(a^(3)×b^(3)) = 1/(a^(3))×1/(b^(3))$.']));
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
