/*
 * 4N3s4ex6.js — « Puissance de quotient »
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
    id: '4N3s4ex6',
    titre: 'Puissance de quotient',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: function (q) { return q.genre === 'facteurs' ? 'Il faut compléter par des quotients !' : 'Il faut compléter chaque exposant !'; }, incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', etranger: function (q) { return 'Complète chaque quotient avec les nombres ' + q.bases.join(' ou ') + ' uniquement !'; } },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', e7: 'Sept erreurs !', e8: 'Huit erreurs !', e9: 'Neuf erreurs !', e10: 'Dix erreurs !', e11: 'Onze erreurs !', e12: 'Douze erreurs !' },
    preparer: function (alea) {
      const R = MEP.reglesPuissances, p = alea.entier(3, 5);
      return { p: p, n: R.tant(function () { return R.fraction(alea); }, function (n) { return n[0] === 1 || n[1] === p; }) };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, s = partie.serie, p = s.p, a = s.n[0], b = s.n[1], x = '(' + a + '/' + b + ')^(' + p + ')', NUL = 'a et b désignent des nombres différents de 0 et n un entier ', t = {};
      if (numero === 1) {
        const f = {}, cases = [], uns = [];
        for (let i = 1; i <= p; i++) { f['n' + i] = [a]; f['d' + i] = [b]; uns.push('n' + i, 'd' + i); cases.push('{n' + i + '}/{d' + i + '}'); }
        f.num = R.repete(a, p); f.den = R.repete(b, p);
        return { genre: 'facteurs', bases: [a, b], uns: uns, f: f, corps: ['Écris sans utiliser la notation puissance, d’abord avec un produit de quotients, puis avec un seul quotient :', '$' + x + ' = ' + cases.join('×') + '$', '$ = ({num})/({den})$'], expl: ['Il y a ' + p + ' facteurs, tous égaux à $' + a + '/' + b + '$. On multiplie les numérateurs entre eux et les dénominateurs entre eux.'] };
      }
      for (let i = 1; i <= [0, 0, 2, 4, 6, 2][numero]; i++) t['r' + i] = numero === 2 ? String(p) : i > 4 ? '−n' : 'n';
      if (numero === 2) return { genre: 'cases', t: t, corps: ['Observe le résultat précédent :', '=' + x + ' = (' + R.produit(a, p) + ')/(' + R.produit(b, p) + ')', 'Complète alors :', '$' + x + ' = (' + a + '^({r1}))/(' + b + '^({r2}))$'], expl: ['On compte ' + p + ' facteurs ' + a + ' au numérateur et ' + p + ' facteurs ' + b + ' au dénominateur.'] };
      if (numero === 3) return { genre: 'cases', touches: 'abn−', t: t, corps: [NUL + 'naturel.', 'Le produit de quotients $(a/b)^(n)$ comporte {r1} facteurs a au numérateur', 'et aussi {r2} facteurs b au dénominateur,', 'donc $(a/b)^(n) = (a^({r3}))/(b^({r4}))$'], expl: ['$(a/b)^(n)$ est le produit de n facteurs égaux à $a/b$ : $(a/b)^(n) = (a^(n))/(b^(n))$.'] };
      if (numero === 4) return { genre: 'cases', touches: 'abn−', t: t, corps: [NUL + 'naturel. Complète :', '$(a/b)^(−n) = 1/((a/b)^(n))$ $ = 1/((a^({r1}))/(b^({r2})))$ $ = (b^({r3}))/(a^({r4}))$ $ = (a^({r5}))/(b^({r6}))$'], expl: ['$(a/b)^(n) = (a^(n))/(b^(n))$ et son inverse est $(b^(n))/(a^(n))$. Puis $1/(a^(n)) = a^(−n)$ et $b^(n) = 1/(b^(−n))$.'] };
      return { genre: 'cases', touches: 'abn−', t: t, corps: [NUL + 'relatif.', 'Complète : $(a/b)^(n) = (a^({r1}))/(b^({r2}))$'], expl: ['Le numérateur et le dénominateur sont élevés à la puissance n : $(a/b)^(n) = (a^(n))/(b^(n))$.'] };
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['$a^(3)$ est le produit de 3 facteurs égaux à a. Ici, le nombre a peut être un quotient. Exemple :', '=(11/12)^(3) = 11/12×11/12×11/12 = (11×11×11)/(12×12×12)', 'Compte séparément les facteurs du numérateur et ceux du dénominateur.', 'Pour un exposant négatif, on prend l’inverse :', '=(11/12)^(−3) = 1/((11/12)^(3)) = (12×12×12)/(11×11×11)', 'Rappel : $11^(−3) = 1/(11^(3))$ et $1/(12^(−3)) = 12^(3)$.']));
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
