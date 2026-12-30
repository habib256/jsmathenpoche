/*
 * 4N3s7ex2.js — « Comparaison »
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
    id: '4N3s7ex2',
    titre: 'Comparaison',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    get remarques() { return Object.assign({ comparer: 'Il faut comparer les deux nombres !' }, MEP.ecritures4N3.REMARQUES); },
    get messages() { return MEP.ecritures4N3.erreurs(5); },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3;
      let a = ['1,44', '4,08', '', '9,6', '1,6726'][numero - 1], b = ['8,75', '8,2', '', '8,5', '9,1094'][numero - 1];
      if (numero === 3) { const v = E.chercher(function () { return [alea.entier(250, 400), alea.entier(250, 400)]; }, function (x) { return Math.abs(x[0] - x[1]) > 30; }); a = E.v(v[0], -2); b = E.v(v[1], -2); }
      const e = [[9, 8], [13, 13], [13, 13], [6, 6], [-27, -31]][numero - 1];
      const p = E.chercher(function () { return numero === 1 ? [alea.entier(1, 3), alea.entier(1, 3)] : [alea.un([-2, -1, 1, 2, 3]), alea.un([-2, -1, 1, 2, 3])]; }, function (x) { return e[0] - x[0] !== e[1] - x[1]; });
      const x = E.ecrire(E.fois(a, p[0]), e[0] - p[0]), y = E.ecrire(E.fois(b, p[1]), e[1] - p[1]), f = e[0] !== e[1] ? e[0] > e[1] : MEP.nb(a).compare(b) > 0, X = '$' + x + '$', Y = '$' + y + '$';
      const texte = [
        'En 1996, les États-Unis ont émis environ ' + X + ' tonnes de carbone, contenu dans des gaz à effet de serre, et la Chine environ ' + Y + ' tonnes. Donne les écritures scientifiques de ces deux nombres, puis compare-les.',
        'L’étoile Alpha du Centaure se trouve à environ ' + X + ' km de notre Soleil et l’étoile Sirius à environ ' + Y + ' km. Donne les écritures scientifiques de ces deux nombres, puis trouve laquelle de ces deux étoiles est la plus proche de nous.',
        'Luc a calculé qu’il possédait environ ' + X + ' globules rouges et Mathieu qu’il en possédait environ ' + Y + '. Donne les écritures scientifiques de ces deux nombres, puis compare-les.',
        'La superficie de la Chine est d’environ ' + X + ' km² et celle du Brésil d’environ ' + Y + ' km². Donne les écritures scientifiques de ces deux nombres, puis trouve lequel de ces deux pays a la plus grande superficie.',
        'La masse d’un proton est d’environ ' + X + ' kg et celle d’un électron d’environ ' + Y + ' kg. Donne les écritures scientifiques de ces deux nombres, puis trouve laquelle de ces deux particules a la plus grande masse.'][numero - 1];
      const suite = ['Les États-Unis en ont émis plus que la Chine.', 'Alpha du Centaure est la plus proche de nous.', (f ? 'Luc' : 'Mathieu') + ' en possède le plus.', 'La Chine a la plus grande superficie.', 'Le proton a la plus grande masse.'][numero - 1], s = f ? ' > ' : ' < ';
      return { corps: [texte], apres: ['$' + x + ' = {m1}×10^({e1})$', '$' + y + ' = {m2}×10^({e2})$', 'Donc ' + X + ' {signe} ' + Y], t: { m1: a, e1: P.n(e[0]), m2: b, e2: P.n(e[1]), signe: f ? 'gt' : 'lt' },
        expl: ['=' + x + ' = ' + E.ecrire(a, e[0]), '=' + y + ' = ' + E.ecrire(b, e[1]), e[0] !== e[1] ? 'On compare d’abord les exposants : $' + P.n(e[0]) + ' > ' + P.n(e[1]) + '$. ' : 'Les exposants sont égaux, on compare les nombres décimaux : $' + a + s + b + '$. ', 'Donc ' + X + (f ? ' est plus grand que ' : ' est plus petit que ') + Y + '. ' + suite] };
    },
    aide: function (zone) {
      const P = MEP.puissances4N3, E = MEP.ecritures4N3;
      zone.append(P.p(E.DEFINITION), P.p('Exemple : $253 000×10^(−2) = 2,53×10^(5)×10^(−2) = 2,53×10^(3)$.'), P.p('Pour comparer deux nombres positifs donnés en écriture scientifique, on compare d’abord les exposants : le plus grand nombre est celui qui a le plus grand exposant.'), P.liste(['$2,3×10^(5) > 9,75×10^(3)$ car 5 est plus grand que 3 ;', '$3,01×10^(−15) < 1,78×10^(−11)$ car −15 est plus petit que −11.']), P.p('Si les exposants sont égaux, on compare les nombres décimaux :'), P.liste(['$6,75×10^(8) > 6,08×10^(8)$ ;', '$5,31×10^(−9) < 5,9×10^(−9)$.']));
    }
  };

  // Calcul à compléter : voir MEP.ecritures4N3.grille.
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.ecritures4N3.grille; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
