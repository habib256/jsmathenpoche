/*
 * 2G3s3ex2.js — « Somme de deux vecteurs (découverte) »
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
    const PTS = { 'A': [0, 0], 'A’': [7, 1], 'A’’': [10, 12], 'B': [3, 11] }, NOMS = Object.keys(PTS), PAS = 33;
    const NOTE = ['', '', 'On note $vec(u)+vec(v)$ le vecteur $vec(AA’’)$ de cette translation.', 'Donc $vec(u)+vec(v) = vec(AA’’) = vec(v)+vec(u)$ : l’ordre ne compte pas.', 'On note $vec(AB)+vec(BC) = vec(AC)$. Cette relation s’appelle la relation de Chasles.', 'C’est la relation de Chasles : $vec(EF)+vec(FG) = vec(EG)$.'];
    return V.essaisSelon(V.exercice({
      id: '2G3s3ex2',
      titre: 'Somme de deux vecteurs (découverte)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      toujoursExpliquer: true, // l'original donne la notation et la relation aussi après une réponse juste
      tirer: function (numero, alea) {
        const loin = function (l) { return l.every(function (p, i) { return p[0] >= 1 && p[0] <= 21 && p[1] >= 1 && p[1] <= 7 && l.every(function (r, j) { return i === j || Math.abs(p[0] - r[0]) > 2 || Math.abs(p[1] - r[1]) > 1; }); }); };
        const plus = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
        for (;;) { // à gauche les vecteurs u et v, à droite les points
          const u = [alea.entier(-5, 5), alea.entier(-4, 4)], v = [alea.entier(-5, 5), alea.entier(-4, 4)], p = [alea.entier(1, 21), alea.entier(1, 7)], r = [alea.entier(1, 8), alea.entier(1, 7)], t = [alea.entier(1, 8), alea.entier(1, 7)];
          const a = plus(p, u), somme = plus(a, v), b = plus(p, v), gauche = [r, plus(r, u), t, plus(t, v)], droite = [p, a, somme, b];
          if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 6 || !loin(droite) || !loin(gauche)) continue;
          const maxi = Math.max.apply(null, gauche.map(function (x) { return x[0]; })), mini = Math.min.apply(null, droite.map(function (x) { return x[0]; }));
          const separes = Math.max(gauche[0][0], gauche[1][0]) + 1 < Math.min(gauche[2][0], gauche[3][0]) || Math.max(gauche[0][1], gauche[1][1]) + 1 < Math.min(gauche[2][1], gauche[3][1]);
          if (maxi + 2 <= mini && separes) return { l: numero === 5 ? ['E', 'F', 'G'] : ['A', 'B', 'C'], numero: numero, droite: droite, gauche: gauche, ordre: alea.melange([0, 1, 2]) };
        }
      },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, k = q.numero, l = q.l, P = { u1: 0, u2: 0, v1: 0, v2: 0 }, seul = function (c, x, facile) { return V.points(l, [c], [n(x)], facile ? [[n(facile)]] : []); };
        const mettre = function (nom, p) { P[nom] = [PAS * p[0], PAS * p[1]]; }, noms = k < 4 ? NOMS.slice(0, k < 3 ? 3 : 4) : l;
        ['u1', 'u2', 'v1', 'v2'].forEach(function (nom, i) { mettre(nom, q.gauche[i]); });
        noms.forEach(function (nom, i) { mettre(nom, q.droite[i]); });
        const dessin = function (fleches, teintes) {
          return { P: P, montrer: noms, taille: [22 * PAS, 8 * PAS], fond: V.quadrille(22, 8, PAS), fleches: [['u1', 'u2'], ['v1', 'v2']].concat(fleches), teintes: [0, 1].concat(teintes), noms: ['u', 'v'], titre: 'Vecteurs u et v, points ' + noms.join(', ') };
        };
        if (k === 1) return {
          texte: ['La composée d’une translation de vecteur $vec(u)$ suivie d’une translation de vecteur $vec(v)$ est une…'], items: [V.choix('reponse', 'translation', q.ordre.map(function (i) { return V.TRANSFORMATIONS[i]; }).map(function (c) { return [c[0], { translation: 'translation', centrale: 'symétrie centrale', axiale: 'symétrie axiale' }[c[0]]]; }), { groupes: undefined })],
          exp: ['Deux translations l’une après l’autre : la figure glisse, puis glisse encore. En tout, elle a glissé, sans tourner ni se retourner : c’est une translation.']
        };
        if (k === 2) return {
          texte: ['Pour représenter cette translation à partir d’un point A, on construit le point A’, image de A dans la translation de vecteur $vec(u)$, puis A’’, image de A’ dans la translation de vecteur $vec(v)$.', 'Alors le point {a} est l’image du point {b}', 'dans la composée de la translation de vecteur $vec(u)$ suivie de la translation de vecteur $vec(v)$.'],
          items: [V.points(NOMS.slice(0, 3), ['a', 'b'], ['A’’', 'A'])], touches: NOMS.slice(0, 3), max: 3,
          fig: dessin([['A', 'A’'], ['A’', 'A’’']], [0, 1]), apres: dessin([['A', 'A’'], ['A’', 'A’’'], ['A', 'A’’']], [0, 1, 2]), exp: ['On part de A et on arrive en A’’.', NOTE[2]]
        };
        if (k === 3) return {
          texte: ['On a $vec(u) = vec(AA’) = vec({a})$ et $vec(v) = vec(A’A’’) = vec({b})$.', 'Donc l’image du point A dans la translation de vecteur $vec(v)$ suivie de la translation de vecteur $vec(u)$', 'est le point {c}.'],
          items: [V.vec(PTS, 'a', 'BA’’', 'AA’'), V.vec(PTS, 'b', 'AB', 'A’A’’'), V.points(NOMS, ['c'], ['A’’'])], touches: NOMS, max: 6,
          fig: dessin([['A', 'A’'], ['A’', 'A’’']], [0, 1]), apres: dessin([['A', 'A’'], ['A’', 'A’’'], ['A', 'B'], ['B', 'A’’'], ['A', 'A’’']], [0, 1, 1, 0, 2]), exp: ['AA’A’’B est un parallélogramme : $vec(AA’) = vec(BA’’)$ et $vec(A’A’’) = vec(AB)$. De A, on va en B, puis en A’’.', NOTE[3]]
        };
        return {
          texte: [n('L’image du point 1 dans la translation de vecteur $vec(12)$ est le point {a}'), n('et celle du point 2 dans la translation de vecteur $vec(23)$ est le point {b}.'), n('Donc l’image du point 1 dans la composée de la translation de vecteur $vec(12)$ suivie de la translation de vecteur $vec(23)$'), n('est le point {c}.')].concat(k === 5 ? n('Donc $vec(12)+vec(23) = vec({v})$.') : []),
          items: [seul('a', '2'), seul('b', '3'), seul('c', '3')].concat(k === 5 ? V.vec(V.libres(q), 'v', n('13')) : []),
          fig: { P: P, montrer: noms, taille: [22 * PAS, 8 * PAS], fond: V.quadrille(22, 8, PAS), titre: 'Points ' + l.join(', ') },
          apres: Object.assign(dessin([], []), { fleches: [[l[0], l[1]], [l[1], l[2]], [l[0], l[2]]], teintes: [0, 1, 2], noms: [] }), exp: [n('De 1 on va en 2, puis de 2 on va en 3 : en tout, on est allé de 1 à 3.'), NOTE[k]]
        };
      },
      remarques: { vide: function (q) { return q && q.numero === 1 ? 'Il faut choisir une réponse !' : 'Il faut compléter la phrase !'; }, facile: 'Oui, mais ce vecteur est déjà écrit ! Utilise le point B !' },
      aide: function (zone) { V.aideChasles(zone, ['La translation de vecteur $vec(RS)$ transforme R en S ; celle de vecteur $vec(ST)$ transforme S en T. L’une après l’autre, elles transforment R en T.', 'Dans un parallélogramme, les côtés opposés donnent des vecteurs égaux.']); }
    }), function (q) { return q.numero === 1 ? 1 : 2; }); // question 1 : un seul essai, comme dans l'original
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
