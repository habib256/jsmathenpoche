/*
 * 4N3s4ex2.js — « Produit de puissances négatives »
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
    id: '4N3s4ex2',
    titre: 'Produit de puissances négatives',
    questions: 10,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut écrire une réponse !', vide_choix: 'Il faut choisir une opération !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', autre: 'C’est égal, mais on attend tous les facteurs, sans rien calculer ni simplifier !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },

    // Trois découvertes de trois questions : exposant positif l'emporte, exposant négatif l'emporte, deux exposants négatifs.
    preparer: function (alea) {
      const R = MEP.reglesPuissances, s = [];
      [function (a, b) { return a > b; }, function (a, b) { return a < b; }, function (a, b) { return a !== b; }].forEach(function (ordre, i) {
        const n = R.tant(function () { return alea.entier(2, 9); }, function (x) { return i > 0 && x === s[i - 1].n; });
        const p = R.tant(function () { const a = alea.entier(3, 7); return [a, alea.entier(3, 10 - a)]; }, function (e) { return !ordre(e[0], e[1]) || e.indexOf(n) >= 0; });
        s.push({ n: n, a: i === 2 ? -p[0] : p[0], b: -p[1] });
      });
      return s;
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, pu = R.pu;
      if (numero === 10) return { genre: 'cases', touches: 'mn+−×÷', t: { reponse: 'm+n' }, corps: ['a désigne un nombre différent de 0, m et n deux entiers relatifs. Complète la formule par la bonne opération à effectuer sur les exposants :', '$a^(m)×a^(n) = a^({reponse})$'], expl: ['La règle est la même avec des exposants négatifs : $a^(m)×a^(n) = a^(m+n)$.'] };
      const s = partie.serie[Math.floor((numero - 1) / 3)], etape = (numero - 1) % 3, n = s.n, a = s.a, b = s.b, u = Math.abs(a), v = -b, deux = a < 0;
      const x = pu(n, a) + '×' + pu(n, b), y = pu(n, b) + '×' + pu(n, a), inverse = function (k) { return '$' + pu(n, -k) + ' = 1/(' + pu(n, k) + ')$'; };
      if (etape === 0) return { genre: 'facteurs', total: deux, rapport: !deux, bases: [n], f: { r1: R.repete(n, u), r2: R.repete(n, v) },
        corps: ['Complète avec des produits de facteurs égaux à ' + n + ' :'].concat(deux ? [] : ['Indice : ' + inverse(v)], '=' + x + ' = ' + y + ' = ' + (deux ? '1/({r1}×{r2})' : '({r1})/({r2})')),
        expl: [deux ? inverse(u) + ' et ' + inverse(v) + ' : les facteurs sont tous au dénominateur.' : '$' + pu(n, a) + '$ est au numérateur ; ' + inverse(v) + ', donc $' + pu(n, v) + '$ est au dénominateur.'] };
      const reste = u - v, m = Math.min(u, v);
      const frac = deux ? { n: n, haut: 0, bas: u + v, barres: 0 } : { n: n, haut: u, bas: v, barres: m };
      const compte = deux ? 'Il y a ' + u + ' + ' + v + ' = ' + (u + v) + ' facteurs égaux à ' + n + ' au dénominateur : l’exposant est ' + R.n(a + b) + '.'
        : 'On simplifie par ' + m + ' facteurs égaux à ' + n + '. Il en reste ' + Math.abs(reste) + ' au ' + (reste > 0 ? 'numérateur' : 'dénominateur') + ' : l’exposant est ' + R.n(reste) + '.';
      if (etape === 1) return { genre: 'cases', t: { reponse: R.n(a + b) }, frac: frac, corps: ['On a vu que :', '$' + x + ' = ' + y + '$ = {frac}', 'Complète alors :', '$' + x + ' = ' + y + ' = ' + n + '^({reponse})$'], expl: [compte] };
      return R.operations(alea, ['Sélectionne l’opération qui aurait permis de prévoir l’exposant du nombre ' + n + ' dans $' + x + '$ ou $' + y + '$ :'],
        deux ? [R.n(a) + '+(' + R.n(b) + ')', u + '+' + v, v + '−' + u, u + '×' + v] : [a + '+(' + R.n(b) + ')', a + '−(' + R.n(b) + ')', v + '−' + a, a + '×' + v], [compte, 'On pouvait calculer : ' + R.somme(a, b) + '.']);
    },
    temps: function (q) { return MEP.reglesPuissances.temps(q); },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['Pour tout nombre a différent de 0 et tout entier naturel n, $a^(−n) = 1/(a^(n))$.', 'Exemple avec un exposant positif et un exposant négatif :', '=11^(3)×11^(−2) = 11^(3)×1/(11^(2)) = (11×11×11)/(11×11)', 'On simplifie : un facteur 11 du numérateur s’en va avec un facteur 11 du dénominateur. Un facteur qui reste au dénominateur compte pour un exposant négatif : $1/(11×11) = 11^(−2)$.', 'Exemple avec deux exposants négatifs :', '=11^(−1)×11^(−2) = 1/11×1/(11×11) = 1/(11×11×11)', 'Trouve l’exposant de 11 dans chaque exemple, puis compare-le aux deux exposants de départ.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
