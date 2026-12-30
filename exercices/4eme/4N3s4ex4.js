/*
 * 4N3s4ex4.js — « Puissance de puissances »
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
    id: '4N3s4ex4',
    titre: 'Puissance de puissances',
    questions: 10,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut écrire une réponse !', vide_choix: 'Il faut choisir une opération !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', parenthese: 'Il manque une parenthèse !', signes: 'Il manque une paire de parenthèses !', autre: 'C’est égal, mais on attend tous les facteurs, sans rien calculer ni simplifier !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },

    preparer: function (alea) {
      const n = alea.entier(3, 9);
      return { n: n, p: MEP.reglesPuissances.tant(function () { return alea.entier(3, 5); }, function (p) { return p === n; }) };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, n = partie.serie.n, p = partie.serie.p, x = '(' + R.pu(n, p) + ')^(2)', x4 = '(a^(m))^(n)', d = '1/((a^(m))^(n))';
      const naturel = 'a désigne un nombre différent de 0, m un entier relatif et n un entier naturel différent de 0.', relatif = 'a désigne un nombre différent de 0, m et n deux entiers relatifs.';
      const compte = 'Il y a 2 fois ' + p + ' facteurs égaux à ' + n + ' : ' + p + ' × 2 = ' + 2 * p + ' facteurs.';
      if (numero === 1) return { genre: 'facteurs', total: true, bases: [n], f: { r1: R.repete(n, p), r2: R.repete(n, p) }, corps: ['Complète avec des produits de facteurs égaux à ' + n + ' :', '$' + x + ' =$ $ {r1}×{r2}$'], expl: ['$' + x + ' = ' + R.pu(n, p) + '×' + R.pu(n, p) + '$ et $' + R.pu(n, p) + ' = ' + R.produit(n, p) + '$.'] };
      if (numero === 2) return { genre: 'cases', t: { reponse: String(2 * p) }, corps: ['Observe le résultat précédent :', '=' + x + ' = ' + R.produit(n, 2 * p), 'Complète alors :', '$' + x + ' = ' + n + '^({reponse})$'], expl: [compte] };
      if (numero === 3) return R.operations(alea, ['En effectuant quelle opération avec ' + p + ' et 2 pouvait-on prévoir l’exposant de ' + n + ' dans $' + x + '$ ?'], [p + '×2', p + '+2', p + '−2', p + '÷2', p + '^(2)'], [compte]);
      if (numero === 4) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'n' }, corps: [naturel, '=' + x4 + ' = a^(m)×a^(m)×…×a^(m)×a^(m)', 'Ce produit comporte {reponse} facteurs, tous égaux à $a^(m)$.'], expl: ['L’exposant placé après la parenthèse, n, donne le nombre de facteurs.'] };
      if (numero === 5) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'n' }, corps: [naturel, '=' + x4 + ' = a^(m)×a^(m)×…×a^(m)×a^(m) = a^(m+…+m)', 'La somme $m+…+m$ comporte {reponse} termes, tous égaux à m.'], expl: ['Il y a un terme m pour chaque facteur $a^(m)$ : n termes.'] };
      if (numero === 6) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm×n' }, corps: [naturel + ' Complète avec m et n :', '$' + x4 + ' = a^({reponse})$'], expl: ['La somme de n termes égaux à m est $m×n$, donc $' + x4 + ' = a^(m×n)$.'] };
      if (numero === 7) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'n' }, corps: [naturel + ' Complète :', '$(a^(m))^(−n) = 1/((a^(m))^({reponse}))$'], expl: ['Un exposant négatif donne l’inverse : $(a^(m))^(−n) = ' + d + '$.'] };
      if (numero === 8) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm×n' }, corps: [naturel + ' Complète avec m et n :', '$(a^(m))^(−n) = ' + d + ' = 1/(a^({reponse}))$'], expl: ['On a vu que $' + x4 + ' = a^(m×n)$.'] };
      if (numero === 9) return { genre: 'cases', touches: 'mn+−×÷()', t: { reponse: '−m×n' }, corps: [naturel + ' Complète avec m et n :', '=(a^(m))^(−n) = ' + d + ' = 1/(a^(m×n)) = a^({reponse})'], expl: ['L’inverse de $a^(m×n)$ s’écrit avec l’exposant opposé : $a^(−m×n)$. On peut aussi l’écrire $a^(m×(−n))$.'] };
      return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm×n' }, corps: [relatif + ' Complète la formule par la bonne opération à effectuer sur les exposants :', '$' + x4 + ' = a^({reponse})$'], expl: ['On multiplie les exposants : $' + x4 + ' = a^(m×n)$.'] };
    },
    temps: function (q) { return MEP.reglesPuissances.temps(q); },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['$a^(n)$ est le produit de n facteurs égaux à a. Ici, le nombre a peut lui-même être une puissance. Exemple :', '=(11^(2))^(3) = 11^(2)×11^(2)×11^(2) = (11×11)×(11×11)×(11×11)', 'Pour un produit de puissances d’un même nombre, on additionne les exposants : l’exposant de 11 est 2 + 2 + 2. Quelle opération plus rapide remplace cette addition ?', 'Pour un exposant négatif, $a^(−3) = 1/(a^(3))$ : c’est l’inverse. Exemple : $(11^(2))^(−3) = 1/((11^(2))^(3))$.', 'Deux signes ne se suivent jamais : on écrit 5 × (−3), avec des parenthèses.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
