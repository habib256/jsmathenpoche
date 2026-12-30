/*
 * 2G3s3ex5.js — « Sommes de deux vecteurs de même origine »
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
      id: '2G3s3ex5',
      titre: 'Sommes de deux vecteurs de même origine',
      questions: 5,
      toujoursExpliquer: true, // l'original montre les flèches aussi après une réponse juste
      tirer: function (numero, alea) {
        let g; // les points sont des nœuds du quadrillage : 1, 2, 3 et 4 = 1 + 3 − 2
        do {
          g = [[alea.entier(2, 11), alea.entier(1, 5)], [alea.entier(12, 20), alea.entier(1, 5)], [alea.entier(12, 20), alea.entier(1, 5)]];
          g.push([g[0][0] + g[2][0] - g[1][0], g[0][1] + g[2][1] - g[1][1]]);
        } while (g[3][0] < 1 || g[3][0] > 20 || g[3][1] < 1 || g[3][1] > 5 || Math.abs(g[0][1] - g[3][1]) < 2 || g.some(function (a, i) { return g.some(function (b, j) { return i < j && Math.abs(a[0] - b[0]) < 4 && Math.abs(a[1] - b[1]) < 2; }); }) || Math.abs((g[1][0] - g[0][0]) * (g[2][1] - g[0][1]) - (g[1][1] - g[0][1]) * (g[2][0] - g[0][0])) < 14);
        return { l: alea.parmi(4, 'ABCDEFGHIJ'.split('')), P: g.map(function (p) { return [35 * p[0], 35 * p[1]]; }), nom: alea.un(V.noms8('1234')), numero: numero };
      },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, k = q.numero, P = V.para(q), quad = { taille: [735, 210], fond: function (svg) { let d = ''; for (let x = 0; x <= 21; x++) for (let y = 0; y <= 6; y++) d += 'M' + 35 * x + ' ' + 35 * y + 'h.01'; MEP.svg('path', { d: d, fill: 'none', stroke: '#8a97a5', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); } };
        const t = ['', 'vec(12)+vec(14) = vec(12)+vec(23) = vec({r})', 'vec(12)+vec(14) = vec(12)+vec({v}) = vec({r})', 'vec(12)+vec(14) = vec({u})+vec({v}) = vec({r})', 'vec(12)+vec(14) = vec({r})', 'vec(21)+vec(23) = vec({r})'][k];
        return {
          texte: [n(k === 5 ? 'Si on note 4 le point tel que 1234 soit un parallélogramme, alors :' : q.nom + ' est un parallélogramme. Complète :'), n('$' + t + '$')],
          items: (k === 2 ? [V.vec(P, 'v', n('23'), n('14'))] : k === 3 ? [V.equation(P, ['u', 'v'], 'vec({u})+vec({v})', n('vec(13)'), [n('12'), n('23')], [[n('12'), n('14')], [n('14'), n('12')]])] : []).concat(V.vec(P, 'r', n(k === 5 ? '24' : '13'))),
          exp: [n(k === 5 ? '1234 est un parallélogramme, donc $vec(23) = vec(14)$ : $vec(21)+vec(23) = vec(21)+vec(14) = vec(24)$.' : '1234 est un parallélogramme, donc $vec(14) = vec(23)$ : $vec(12)+vec(14) = vec(12)+vec(23) = vec(13)$.'), 'La somme de deux vecteurs de même origine est portée par la diagonale du parallélogramme qui part de cette origine.'],
          fig: V.fig(q, Object.assign({}, quad, k === 5 ? { montrer: '123' } : { tour: '1234', tirets: ['13', '24'] })),
          apres: V.fig(q, Object.assign({}, quad, { tour: '1234', fleches: k === 5 ? ['21', '23', '24'] : ['12', '14', '13'], teintes: [0, 0, 1] }))
        };
      },
      remarques: { vide: 'Il faut compléter l’égalité !', facile: 'C’est vrai, mais utilise un autre vecteur, pour pouvoir appliquer la relation de Chasles !', chasles: 'C’est vrai, mais aucun vecteur nul n’est utile ici ! Recommence !' },
      aide: function (zone) {
        V.dire(zone, 'Pour ajouter deux vecteurs de même origine, on remplace l’un d’eux par un vecteur égal qui part de l’extrémité de l’autre.');
        V.aideDessin(zone, { fleches: ['RS', 'RU', 'ST', 'RT'], teintes: [0, 1, 1, 2], titre: 'Parallélogramme RSTU : vecteurs RS, RU, ST et RT' });
        zone.append(MEP.formule('vec(RS)+vec(RU) = vec(RS)+vec(ST) = vec(RT)', null, { bloc: true }));
        V.dire(zone, 'La somme se lit sur la diagonale qui part de l’origine commune, R.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
