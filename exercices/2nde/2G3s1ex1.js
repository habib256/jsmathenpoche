/*
 * 2G3s1ex1.js — « Translation et parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    return V.exercice({
      id: '2G3s1ex1',
      titre: 'Translation et parallélogramme',
      questions: 10,
      essais: 1,
      toujoursExpliquer: true, // l'original montre la justification aussi après une réponse juste
      tirer: function (numero, alea) { return { l: V.lettres(alea, 4), P: V.tirerPara(alea).slice(0, 4), nom: alea.un(V.noms8('1234')), numero: numero }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, l = q.l, k = q.numero, p = function (noms, bon, facile) { return V.points(l, noms, bon.split('').map(n), facile ? [facile.split('').map(n)] : []); };
        const c = ['12', '12', '14', '12', '14', '21', '12', '12', '12', '12', '12'][k], d = { 12: '43', 14: '23', 21: '34' }[c]; // les deux déplacements de la question
        const mot = function () { return V.mot('mot', ['parallélogramme'], 'parallélogrammes', 'rectangle'); };
        return {
          texte: [k < 6 ? n('1234 est un parallélogramme.') : null, n([null,
            'Dans la translation qui transforme 1 en 2, l’image du point 4 est le point {b}.', 'Dans la translation qui transforme 1 en 4, l’image du point {a} est le point 3.',
            'Dans la translation qui transforme 1 en 2, l’image du point {a} est le point {b}.', 'Dans la translation qui transforme 1 en 4, l’image du point {a} est le point {b}.',
            'Dans la translation qui transforme {a} en {b}, l’image du point 3 est le point 4.',
            'Si, dans la translation qui transforme 1 en 2, l’image du point {a} est le point {b}, alors ' + q.nom + ' est un parallélogramme.', 'Si, dans la translation qui transforme {a} en {b}, l’image du point 4 est le point 3, alors ' + q.nom + ' est un parallélogramme.',
            'Si, dans la translation qui transforme 1 en 2, l’image du point 4 est le point 3, alors {nom} est un {mot}.', 'Si ' + q.nom + ' est un parallélogramme, alors 3 est l’image de 4 dans la translation qui transforme {a} en {b}.',
            'Si {nom} est un {mot}, alors 3 est l’image de 4 dans la translation qui transforme 1 en 2.'][k])].filter(Boolean),
          items: [null, [p(['b'], '3')], [p(['a'], '2')], [p(['a', 'b'], '43', '12')], [p(['a', 'b'], '23', '14')], [p(['a', 'b'], '21', '34')], [p(['a', 'b'], '43', '12')], [p(['a', 'b'], '12', '43')], [V.nom('nom', n('1234')), mot()], [p(['a', 'b'], '12', '43')], [V.nom('nom', n('1234')), mot()]][k],
          exp: [n('Les droites (' + c + ') et (' + d + ') sont parallèles, ' + c + ' = ' + d + ', et on va dans le même sens de ' + c[0] + ' vers ' + c[1] + ' et de ' + d[0] + ' vers ' + d[1] + ' : ' + d[1] + ' est l’image de ' + d[0] + ' dans la translation qui transforme ' + c[0] + ' en ' + c[1] + '.')].concat(k > 5 ? n('On se trouve bien dans la configuration où 1234 est un parallélogramme.') : []),
          fig: k < 6 ? V.fig(q, { tour: '1234', fleches: k < 3 ? [c] : [] }) : null,
          apres: V.fig(q, { tour: '1234', fleches: [c, d] })
        };
      },
      aide: V.aideTranslation
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
