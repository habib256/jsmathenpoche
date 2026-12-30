/*
 * 4N3s4ex3.js — « Quotient de puissances »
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
    id: '4N3s4ex3',
    titre: 'Quotient de puissances',
    questions: 10,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut écrire une réponse !', vide_choix: 'Il faut choisir une opération !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', autre: 'C’est égal, mais on attend tous les facteurs, sans rien calculer ni simplifier !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },

    preparer: function (alea) {
      const R = MEP.reglesPuissances, n = alea.entier(2, 9);
      return { n: n, p: R.tant(function () { const a = alea.entier(3, 7); return [a, alea.entier(3, 10 - a)]; }, function (e) { return e[0] <= e[1] || e.indexOf(n) >= 0; }) };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, s = partie.serie, n = s.n, a = s.p[0], b = s.p[1], pu = R.pu, x = '(' + pu(n, a) + ')/(' + pu(n, b) + ')', u = 'a^(m)', q = '(a^(m))/(a^(n))';
      const compte = 'On simplifie par ' + b + ' facteurs égaux à ' + n + ' : il en reste ' + a + ' − ' + b + ' = ' + (a - b) + ' au numérateur.';
      if (numero === 1) return { genre: 'facteurs', rapport: true, bases: [n], f: { r1: R.repete(n, a), r2: R.repete(n, b) }, corps: ['Écris chaque puissance sous la forme d’un produit de facteurs égaux à ' + n + ' :', '=' + x + ' = ({r1})/({r2})'], expl: ['L’exposant donne le nombre de facteurs : ' + a + ' au numérateur et ' + b + ' au dénominateur.'] };
      if (numero === 2) return { genre: 'cases', t: { reponse: String(a - b) }, frac: { n: n, haut: a, bas: b, barres: b }, corps: ['On a vu que :', '$' + x + '$ = {frac}', 'Complète alors :', '$' + x + ' = ' + n + '^({reponse})$'], expl: [compte] };
      if (numero === 3) return R.operations(alea, ['Sélectionne l’opération qui aurait permis de prévoir l’exposant du nombre ' + n + ' dans $' + x + '$ :'], [a + '−' + b, a + '+' + b, b + '−' + a, a + '×' + b], [compte]);
      if (numero === 4) return { genre: 'cases', t: { reponse: String(b) }, corps: ['Complète :', '=' + x + ' = ' + pu(n, a) + '×1/(' + n + '^({reponse}))'], expl: ['Diviser par $' + pu(n, b) + '$, c’est multiplier par son inverse, $1/(' + pu(n, b) + ')$.'] };
      if (numero === 5) return { genre: 'cases', t: { reponse: R.n(-b) }, corps: ['Complète :', '=' + x + ' = ' + pu(n, a) + '×1/(' + pu(n, b) + ') = ' + pu(n, a) + '×' + n + '^({reponse})'], expl: ['L’inverse d’une puissance s’écrit avec l’exposant opposé : $1/(' + pu(n, b) + ') = ' + pu(n, -b) + '$.'] };
      if (numero === 6) return { genre: 'cases', touches: '+−×÷', t: { r1: '+', r2: '−' }, corps: ['Complète avec les opérations qui conviennent :', '=' + x + ' = ' + pu(n, a) + '×1/(' + pu(n, b) + ') = ' + pu(n, a) + '×' + pu(n, -b), '$= ' + n + '^(' + a + '{r1}(' + R.n(-b) + ')) = ' + n + '^(' + a + '{r2}' + b + ')$'], expl: ['Pour un produit, on additionne les exposants : ' + a + ' + (' + R.n(-b) + '). Ajouter ' + R.n(-b) + ', c’est soustraire ' + b + ' : ' + a + ' − ' + b + '.'] };
      if (numero === 7) return { genre: 'cases', touches: 'mn−', t: { reponse: 'n' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers relatifs. Complète :', '=' + q + ' = ' + u + '×1/(a^({reponse}))'], expl: ['Diviser par $a^(n)$, c’est multiplier par son inverse, $1/(a^(n))$.'] };
      if (numero === 8) return { genre: 'cases', touches: 'mn−', t: { reponse: '−n' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers relatifs. Complète :', '=' + q + ' = ' + u + '×1/(a^(n)) = ' + u + '×a^({reponse})'], expl: ['L’inverse de $a^(n)$ s’écrit avec l’exposant opposé : $1/(a^(n)) = a^(−n)$.'] };
      if (numero === 9) return { genre: 'cases', touches: '+−×÷', t: { r1: '+', r2: '−' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers relatifs. Complète avec les opérations qui conviennent :', '=' + q + ' = ' + u + '×1/(a^(n)) = ' + u + '×a^(−n)', '$= a^(m{r1}(−n)) = a^(m{r2}n)$'], expl: ['Pour un produit, on additionne les exposants : $m+(−n)$. Ajouter l’opposé de n, c’est soustraire n : $m−n$.'] };
      return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm−n' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers relatifs. Complète la formule par la bonne opération à effectuer sur les exposants :', '$' + q + ' = a^({reponse})$'], expl: ['On soustrait l’exposant du dénominateur de celui du numérateur : $' + q + ' = a^(m−n)$.'] };
    },
    temps: function (q) { return MEP.reglesPuissances.temps(q); },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['$a^(n)$ est le produit de n facteurs égaux à a. Exemple :', '=(11^(4))/(11^(2)) = (11×11×11×11)/(11×11)', 'On simplifie : un facteur 11 du numérateur s’en va avec un facteur 11 du dénominateur. Compte les facteurs qui restent et compare avec les exposants 4 et 2.', 'Rappels : diviser par un nombre différent de 0, c’est multiplier par son inverse ; pour a différent de 0, $a^(−2)$ est l’inverse de $a^(2)$.', 'Pour un produit de puissances d’un même nombre, on additionne les exposants. Exemple : $11^(6)×11^(−1) = 11^(6+(−1))$. Ajouter un nombre, c’est soustraire son opposé.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
