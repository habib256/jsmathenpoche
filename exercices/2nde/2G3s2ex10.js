/*
 * 2G3s2ex10.js — « Milieu (application) »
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
      id: '2G3s2ex10',
      titre: 'Milieu (application)',
      questions: 10,
      toujoursExpliquer: true, // l'original montre la figure et les flèches aussi après une réponse juste
      tirer: function (numero, alea) {
        const x = alea.entier(70, 270), y = alea.signe() * alea.entier(25, 60);
        return { l: V.lettres(alea, 3), P: [[x, 80 + y], [370, 80], [740 - x, 80 - y]], cas: alea.entier(1, 4), numero: numero };
      },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, P = V.milieu(q), droite = q.cas < 3, vecteurs = q.cas % 2 ? ['12', '23'] : ['23', '21'];
        return {
          texte: [n(['', 'Si le point 2 est le milieu du segment [13], alors $vec({v}) = vec({w})$.', 'Si le point 2 est le milieu du segment [13], alors les vecteurs $vec({v})$ et $vec({w})$ sont opposés.',
            'Si $vec(12) = vec(23)$, alors {m} est le milieu du segment {s}.', 'Si les vecteurs $vec(23)$ et $vec(21)$ sont opposés, alors {m} est le milieu du segment {s}.'][q.cas])],
          items: droite ? [q.cas === 1 ? V.egal(P, 'v', 'w', [n('12'), n('23')]) : V.opposes(P, 'v', 'w', [n('23'), n('21')])] : [V.points(q.l, ['m'], [n('2')]), V.segment('s', n('13'), q.l)],
          exp: [n('2 est le milieu de [13] : les points 1, 2 et 3 sont alignés et 12 = 23. ' + (q.cas % 2 ? '$vec(12)$ et $vec(23)$ ont la même direction, la même longueur et le même sens : ils sont égaux.' : '$vec(23)$ et $vec(21)$ ont la même direction, la même longueur et des sens contraires : ils sont opposés.'))],
          fig: q.numero < 6 ? V.fig(q, Object.assign({ taille: [740, 160] }, droite ? { traits: ['12', '23'], codes: { 12: 2, 23: 2 } } : { fleches: vecteurs, teintes: [0, 1] })) : null,
          apres: V.fig(q, { taille: [740, 160], codes: { 12: 2, 23: 2 }, fleches: vecteurs, teintes: [0, 1] })
        };
      },
      aide: V.aideMilieu
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
