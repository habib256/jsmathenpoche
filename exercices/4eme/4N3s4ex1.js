/*
 * 4N3s4ex1.js — « Produit de puissances »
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
    id: '4N3s4ex1',
    titre: 'Produit de puissances',
    questions: 5,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut écrire une réponse !', vide_choix: 'Il faut choisir une opération !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', autre: 'C’est égal, mais on attend tous les facteurs, sans rien calculer ni simplifier !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },

    // Les trois premières questions suivent le même produit, n^p × n^r.
    preparer: function (alea) {
      const R = MEP.reglesPuissances, n = alea.entier(2, 9), k = alea.entier(2, 9);
      const p = R.tant(function () { const a = alea.entier(3, 7); return [a, alea.entier(3, 10 - a)]; }, function (e) { return e[0] === e[1] || e.indexOf(n) >= 0; });
      const t = R.tant(function () { return [alea.entier(2, 12), alea.entier(2, 12), alea.entier(2, 12)]; }, function (e) { return e[0] === e[1] || e[1] === e[2] || e.indexOf(k) >= 0; });
      return { n: n, p: p, k: k, t: t };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, s = partie.serie, n = s.n, a = s.p[0], b = s.p[1], pu = R.pu, x = pu(n, a) + '×' + pu(n, b), y = pu(n, b) + '×' + pu(n, a);
      const compte = 'Il y a ' + a + ' facteurs, puis ' + b + ' facteurs, tous égaux à ' + n + ' : en tout, ' + a + ' + ' + b + ' = ' + (a + b) + ' facteurs.';
      if (numero === 1) return { genre: 'facteurs', total: true, bases: [n], f: { r1: R.repete(n, a), r2: R.repete(n, b) }, corps: ['Écris chaque puissance sous la forme d’un produit de facteurs égaux à ' + n + ' :', '=' + x + ' = ' + y + ' = {r1}×{r2}'],
        expl: ['L’exposant donne le nombre de facteurs :', '$' + pu(n, a) + ' = ' + R.produit(n, a) + '$ et $' + pu(n, b) + ' = ' + R.produit(n, b) + '$.'] };
      if (numero === 2) return { genre: 'cases', t: { reponse: String(a + b) }, corps: ['On a vu que :', '=' + x + ' = ' + y + ' = ' + R.produit(n, a + b), 'Complète alors :', '$' + x + ' = ' + y + ' = ' + n + '^({reponse})$'], expl: [compte] };
      if (numero === 3) return R.operations(alea, ['En effectuant quelle opération avec ' + a + ' et ' + b + ' pouvait-on prévoir le nombre de facteurs ' + n + ' dans $' + x + '$ ou $' + y + '$ ?'], [a + '+' + b, a + '−' + b, a + '×' + b, a + '÷' + b, pu(a, b)], [compte]);
      if (numero === 4) return { genre: 'cases', t: { reponse: String(s.t[0] + s.t[1] + s.t[2]) }, corps: ['Pour écrire $' + s.t.map(function (e) { return pu(s.k, e); }).join('×') + '$ sans utiliser la notation puissance, il faut {reponse} facteurs, tous égaux à ' + s.k + '.'], expl: [s.t.join(' + ') + ' = ' + (s.t[0] + s.t[1] + s.t[2]) + '.'] };
      return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm+n' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers naturels. Complète la formule par la bonne opération à effectuer sur les exposants :', '$a^(m)×a^(n) = a^({reponse})$'], expl: ['Il y a m facteurs, puis n facteurs égaux à a : $a^(m)×a^(n) = a^(m+n)$.'] };
    },
    temps: function (q) { return MEP.reglesPuissances.temps(q); },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['Pour tout nombre a et tout entier naturel n supérieur ou égal à 2, $a^(n)$ est le produit de n facteurs égaux à a.', 'Exemples :', '$11^(2) = 11×11$ : 2 facteurs ; $11^(4) = 11×11×11×11$ : 4 facteurs.', '=11^(2)×11^(4) = (11×11)×(11×11×11×11)', 'Compte tous les facteurs égaux à 11 de ce produit, puis compare ce nombre avec les exposants 2 et 4. Cherche ensuite si cela marche avec d’autres exposants.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
