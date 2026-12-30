/*
 * 3N7s2ex2.js — « Points de la courbe représentative »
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
  const nombre = function (n) { return Number(MEP.decimal(n, 1).texte(0, false).replace('−', '-').replace(',', '.')); };

  const exo = {
    id: '3N7s2ex2',
    titre: 'Points de la courbe représentative',
    questions: 10,
    essais: 2,
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut placer le point !' },
    messages: { faux: 'Faux !', inverse: 'Tu as échangé l’abscisse et l’ordonnée !', signe: 'Attention aux signes des coordonnées !' },
    // Une seule fonction pour toute la partie ; dix abscisses, une dans chaque dixième de l'intervalle
    preparer: function (alea) {
      const G = F();
      return G.jusqua(function () {
        const c = [alea.entier(-20, 40), alea.entier(-10, 10), alea.entier(-20, 20), alea.entier(-15, 15)];
        if (c.indexOf(0) >= 0 || c[3] === 1) return null;
        const P = { c: c, d: 1 }, v = G.visible(P, 29, 10);
        if (!v || v[1] - v[0] < 50) return null;
        const xs = [], pas = (v[1] - v[0]) / 10;
        for (let i = 0; i < 10; i++) xs.push(alea.entier(Math.ceil(v[0] + i * pas), Math.ceil(v[0] + (i + 1) * pas) - 1));
        const points = xs.map(function (x) { return [x, Number(G.image(P, x, 1).arrondi(1).fois(10).texte(0, false).replace('−', '-'))]; });
        if (points.some(function (p) { return !p[0] || !p[1] || p[0] === p[1]; })) return null;
        return { f: alea.un(['f', 'g', 'h']), P: P, de: v[0], a: v[1], points: alea.melange(points) };
      });
    },
    tirer: function (numero, alea, partie) { const s = partie.serie; return { f: s.f, P: s.P, de: s.de, a: s.a, numero: numero, points: s.points.slice(0, numero), tour: alea.entier(1, 3) }; },
    but: function (q) { return q.points[q.numero - 1].map(nombre); },
    verifier: function (q, r) { return MEP.fautesPoints(r, { M: exo.but(q) }); },
    solution: function (q) { return { M: MEP.pointRepere(exo.but(q)) }; },
    dire: function (q) { return q.points[q.numero - 1].map(function (n) { return F().ecrit(n, 1); }); },
    explication: function (q) { const d = exo.dire(q); return F().blocs(['$' + q.f + '(' + d[0] + ') = ' + d[1] + '$ : le nombre ' + d[0] + ' est l’abscisse du point et son image ' + d[1] + ' est son ordonnée. Le point a pour coordonnées (' + d[0] + ' ; ' + d[1] + ').'].concat(q.numero === 10 ? 'Voici la courbe représentative de $' + q.f + '$ : elle passe par les dix points.' : [])); },
    consigne: function (q) {
      const d = exo.dire(q), f = '$' + q.f + '$';
      return F().blocs([F().definition(q), 'On sait que ' + ['$' + q.f + '(' + d[0] + ') = ' + d[1] + '$.', d[1] + ' est l’image de ' + d[0] + ' par ' + f + '.', d[0] + ' est un antécédent de ' + d[1] + ' par ' + f + '.'][q.tour - 1], 'Place le point correspondant dans le repère. (Les valeurs sont arrondies à 0,1 près.)']);
    },
    saisie: function (q) {
      return { type: 'repere:points', points: ['M'], finesse: .1, coordonnees: true, projections: true, precis: true,
        repere: { x: { min: -3, max: 3, pas: 1, petit: .1, nom: 'x' }, y: { min: -10.5, max: 10.5, pas: 1, ecrire: 2, nom: 'y' }, norme: false, objets: q.points.slice(0, -1).map(function (p) { return ['point', nombre(p[0]), nombre(p[1]), '', { style: 3 }]; }) },
        correction: q.numero === 10 ? [['courbe', F().js(q.P), 'C_' + q.f, { de: q.de / 10, a: q.a / 10 }]] : [] };
    },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      const G = F(), d = MEP.html('div', { style: 'max-width:320px;margin:0 auto' });
      zone.append(G.p('La courbe représentative d’une fonction $k$ est formée de tous les points dont les coordonnées sont $(x ; k(x))$ : l’abscisse est un nombre, l’ordonnée est son image.'), d,
        G.p('Exemple : $k(2) = 5$. 5 est l’image de 2 et 2 est un antécédent de 5. Le point de coordonnées (2 ; 5) appartient à la courbe représentative de $k$.'));
      MEP.dessinerRepere(d, { x: { min: -1, max: 4, nom: 'x' }, y: { min: -1, max: 6, nom: 'y' }, objets: [['point', 2, 5], ['pointilles', 2, 5, { valeurs: true }]] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
