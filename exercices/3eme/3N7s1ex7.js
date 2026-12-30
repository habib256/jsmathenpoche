/*
 * 3N7s1ex7.js — « Représentation graphique point par point »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const POINTS = ['P1', 'P2', 'P3', 'P4', 'P5'];
  const nombre = function (v) { return Number(v.texte(0, false).replace('−', '-').replace(',', '.')); }; // toujours un multiple de 1/8 : exact

  const exo = {
    id: '3N7s1ex7',
    titre: 'Représentation graphique point par point',
    questions: 5,
    essais: 2,
    modules: ['repere', 'tableaux', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Aucun point n’a été placé !', incomplet: 'Il faut placer tous les points du tableau !' },
    messages: { faux: 'Faux !', signe: 'Attention aux signes des coordonnées !', inverse: 'Tu as échangé l’abscisse et l’ordonnée !' },
    // Coefficients en dixièmes, multiples de 0,5 ; ordonnées multiples de 1/8, entre −5 et 5
    tirer: function (numero, alea) {
      const G = F(), demi = function (m) { return 5 * alea.entier(-2 * m, 2 * m); };
      return G.jusqua(function () {
        const c = numero === 1 ? [demi(4), G.nonNul(alea, -8, 8) * 5] : numero < 5 ? [demi(3), demi(4), 10 * G.nonNul(alea, -2, 2)] : [demi(3), demi(3), demi(3), 10 * alea.signe()], P = { c: c, d: 1 }, f = G.js(P);
        const bons = [];
        for (let x = -8; x <= 8; x++) if (Math.abs(f(x / 2)) <= 5) bons.push(5 * x);
        const n = numero === 1 ? 3 : 5;
        return bons.length < n ? null : { f: alea.un(['f', 'g', 'h']), P: P, xs: alea.parmi(n, bons).sort(function (a, b) { return a - b; }) };
      });
    },
    couples: function (q) { return q.xs.map(function (x) { return [MEP.decimal(x, 1), F().image(q.P, x, 1)]; }); },
    buts: function (q) { const b = {}; exo.couples(q).forEach(function (c, i) { b[POINTS[i]] = c.map(nombre); }); return b; },
    verifier: function (q, r) { return MEP.fautesPoints(r, exo.buts(q)); },
    fautes: function (q, r) { return MEP.pointsFaux(r, exo.buts(q)); },
    solution: function (q) { const b = exo.buts(q); Object.keys(b).forEach(function (n) { b[n] = MEP.pointRepere(b[n]); }); return b; },
    explication: function (q) { const c = exo.couples(q)[0]; return F().blocs(['Chaque colonne du tableau donne un point : $' + q.f + '(' + c[0].texte() + ') = ' + c[1].texte() + '$, donc la courbe passe par le point de coordonnées (' + c[0].texte() + ' ; ' + c[1].texte() + ').', q.P.c.length === 2 ? '$' + q.f + '$ est une fonction affine : sa courbe est une droite.' : 'On relie les points par une courbe régulière.']); },
    consigne: function (q) { return F().blocs(['La fonction $' + q.f + '$ est définie par $' + q.f + '(x) = ' + F().ecrirePoly(q.P) + '$. Voici un tableau de valeurs de $' + q.f + '$.', 'Place dans le repère les points correspondants de la courbe : touche une colonne, puis pose le point.']); },
    saisie: function (q) {
      const colonnes = {};
      exo.couples(q).forEach(function (c, i) { colonnes[POINTS[i]] = [c[0].texte(), c[1].texte()]; });
      return { type: 'repere:points', points: Object.keys(colonnes), colonnes: colonnes, entetes: ['x', q.f + '(x)'], sansNoms: true, projections: true, finesse: .125, precis: true,
        repere: { x: { min: -6, max: 6, pas: 1, nom: 'x' }, y: { min: -5.5, max: 5.5, pas: 1, nom: 'y' }, norme: true, quadrillage: true }, correction: [['courbe', F().js(q.P), 'C_' + q.f]] };
    },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      const G = F(), d = MEP.html('div', { style: 'max-width:300px;margin:0 auto' });
      zone.append(G.p('Exemple : la fonction $k$ est définie par $k(x) = x² − 2$.'), MEP.tableauDonnees([['x', '−2', '1'], ['k(x)', '2', '−1']], { entetes: 'colonne' }),
        G.p('$k(−2) = (−2)² − 2 = 2$ : on place le point d’abscisse −2 et d’ordonnée 2. $k(1) = 1² − 2 = −1$ : on place le point d’abscisse 1 et d’ordonnée −1.'), d);
      MEP.dessinerRepere(d, { x: { min: -3, max: 3, nom: 'x' }, y: { min: -3, max: 3, nom: 'y' }, objets: [['courbe', function (x) { return x * x - 2; }, '', { style: 1 }], ['point', -2, 2], ['pointilles', -2, 2], ['point', 1, -1], ['pointilles', 1, -1]] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
