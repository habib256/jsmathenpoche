/*
 * 2G3s2ex7.js — « Synthèse égalité »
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
    const CHAMPS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], CAS = { 3: ['34', '21'], 4: ['23', '14'], 5: ['43', '12'] };
    return V.exercice({
      id: '2G3s2ex7',
      titre: 'Synthèse égalité',
      questions: 5,
      toujoursExpliquer: true, // les flèches se montrent aussi après une réponse juste
      preparer: function (alea) { return alea.melange([1, 2, 3, 4]).concat(5); },
      tirer: function (numero, alea, partie) { return { l: V.lettres(alea, 4), P: V.tirerPara(alea).slice(0, 4), cas: partie.serie[numero - 1], nom: alea.un(V.noms8('1234')) }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, c = CAS[q.cas];
        return {
          texte: [n(c ? 'Si ' + c[0][1] + ' est l’image de ' + c[0][0] + ' dans la translation de vecteur $vec(' + c[1] + ')$, alors {nom} est un parallélogramme et on a les quatre égalités vectorielles suivantes :' : 'Si ' + q.nom + ' est un parallélogramme, alors on a les quatre égalités vectorielles suivantes :'),
            '$vec({a}) = vec({b})$', '$vec({c}) = vec({d})$', '$vec({e}) = vec({f})$', '$vec({g}) = vec({h})$'],
          items: (c ? [V.nom('nom', n('1234'))] : []).concat(V.egalites(V.para(q), CHAMPS, [['12', '43'], ['21', '34'], ['23', '14'], ['32', '41']].map(function (e) { return e.map(n); }))),
          exp: [n('Dans le parallélogramme 1234, les côtés [12] et [43] donnent deux égalités, une par sens ; les côtés [23] et [14] en donnent deux autres.')],
          fig: q.cas === 5 ? null : V.fig(q, c ? { fleches: c } : { tour: '1234' }),
          apres: V.fig(q, { tour: '1234', fleches: ['12', '43', '23', '14'], teintes: [0, 0, 1, 1] })
        };
      },
      remarques: { facile: 'Ne donne pas d’égalités évidentes, ce serait trop facile !' },
      aide: V.aideEgalite
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
