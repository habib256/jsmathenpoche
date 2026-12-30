/*
 * 3N4s4ex1.js — « Intersections de droites »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s4ex1',
    titre: 'Intersections de droites',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'repere', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['place', 'incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['abscisse', 'ordonnee', 'inverse']); },
    // Coefficients en dixièmes, coordonnées en dixièmes, ordonnées à l'origine en centièmes : tout reste entier.
    tirer: function (numero, alea) {
      const s = S(), un = numero === 1, d = function (v, r) { return s.d(v, r); };
      const t = s.jusqua(function () {
        const x = un ? 5 * alea.entier(-8, 6) : alea.entier(-40, 39), y = un ? 5 * alea.entier(-4, 5) : alea.entier(-20, 19), a1 = 2 * alea.entier(1, 9), a2 = -2 * alea.entier(1, 9);
        return { x: x, y: y, a1: a1, a2: a2, b1: 10 * y - a1 * x, b2: 10 * y - a2 * x };
      }, function (u) { return u.x && u.y && u.x !== u.y && u.a1 !== 10 && u.a2 !== -10 && u.a1 !== -u.a2 && u.b1 && u.b2; });
      const D = [[t.a1, t.b1], [t.a2, t.b2]].map(function (v) { return s.l([[d(v[0], 1), 'x'], [d(v[1], 2), '']]); }), X = d(t.x, 1), Y = d(t.y, 1);
      const q = { numero: numero, lettres: ['x', 'y'], nombres: true, X: t.x / 10, Y: t.y / 10, droites: [[t.a1 / 10, t.b1 / 100], [t.a2 / 10, t.b2 / 100]], textes: { inverse: 'Tu as échangé l’abscisse et l’ordonnée !', abscisse: 'L’abscisse du point d’intersection est fausse !', ordonnee: 'L’ordonnée du point d’intersection est fausse !' } };
      const champs = s.champsCouple('x', 'y', X, Y); champs[0].f = 'abscisse'; champs[1].f = 'ordonnee'; champs[0].e = 'Abscisse'; champs[1].e = 'Ordonnée'; q.champs = champs;
      if (un) {
        q.depart = [Math.round(-.7 * t.x / 5) / 2, Math.round(-.7 * t.y / 5) / 2];
        q.bas = ['Les équations des deux droites sont :', { l: D.map(function (m) { return [null, 'y = ' + m]; }) }, 'Déplace le point A au point d’intersection des deux droites. Écris ensuite les coordonnées de ce point.', '{zone}', 'A ( {x} ; {y} )'];
        q.corr = ['Le point A est sur les deux droites. On lit son abscisse, ' + X + ', sur l’axe horizontal et son ordonnée, ' + Y + ', sur l’axe vertical.'];
      } else {
        const da = t.a1 - t.a2, db = t.b2 - t.b1;
        q.bas = ['Les coordonnées du point d’intersection des deux droites sont solution du système :', { s: ['y = ' + D[0], 'y = ' + D[1]] }, 'D’après le système, on a : $' + D[0] + ' = ' + D[1] + '$.', 'Donc $x =$ {x}', 'On sait que $y = ' + D[0] + '$.', 'Donc $y =$ {y}'];
        q.corr = [{ l: [[null, D[0] + ' = ' + D[1]], [null, s.mono(d(da, 1), 'x') + ' = ' + d(db, 2)], ].concat(da === 10 ? [] : [[null, 'x = (' + d(db, 2) + ')/(' + d(da, 1) + ') = ' + X]], [[null, 'y = ' + MEP.substituer(D[0], { x: X }) + ' = ' + Y]]) }, 'Le point d’intersection a pour coordonnées (' + X + ' ; ' + Y + ').'];
      }
      return q;
    },
    repere: function (q) {
      return { x: { min: q.numero === 1 ? -5 : -6, max: q.numero === 1 ? 5 : 6 }, y: { min: q.numero === 1 ? -3 : -4, max: q.numero === 1 ? 3 : 4 }, objets: q.droites.map(function (d, i) { return ['droite', d[0], d[1], 'd_' + (i + 1)]; }) };
    },
    figure: function (q, zone, champ) {
      if (q.numero === 1) { zone.append(champ('repere')); return; }
      const d = MEP.dessinerRepere(zone, exo.repere(q));
      return { corriger: function () { d.ajouter([['point', q.X, q.Y, 'M'], ['pointilles', q.X, q.Y]], 'correction'); } };
    },
    consigne: function (q, champ) {
      const c = Object.assign({}, q, { bas: q.bas.filter(function (b) { return b !== '{zone}'; }) });
      return S().consigne(c, champ);
    },
    saisie: function (q) {
      const s = S().saisie.call(exo, q);
      return q.numero > 1 ? s : [{ type: 'repere:points', points: ['A'], finesse: .5, depart: { A: q.depart }, repere: exo.repere(q), correction: [['pointilles', q.X, q.Y]] }, s];
    },
    verifier: function (q, r) {
      if (q.numero > 1) return S().verifier(q, r);
      const a = MEP.fautesPoints({ A: r.A }, { A: [q.X, q.Y] }), c = S().verifier(q, r);
      if (!r.A) return c === 'vide' ? 'vide' : 'incomplet';
      if (c === 'vide') return 'incomplet';
      if (exo.remarques[c]) return c;
      const j = exo.solution(q);
      if (r.x === j.y && r.y === j.x) return a === 'juste' ? 'inverse' : 'place';
      return a === 'juste' ? c : 'place';
    },
    fautes: function (q, r) { return (q.numero === 1 ? MEP.pointsFaux({ A: r.A }, { A: [q.X, q.Y] }) : []).concat(S().fautes(q, r)); },
    solution: function (q) { return Object.assign(q.numero === 1 ? { A: MEP.pointRepere([q.X, q.Y]) } : {}, S().solution(q)); },
    exemples: function (q) {
      const s = exo.solution(q);
      if (q.numero > 1) return S().exemples(q);
      return S().exemples(q).map(function (e) { return e[1] === 'vide' ? [Object.assign({ A: s.A }, e[0]), 'incomplet'] : [Object.assign({ A: s.A }, e[0]), e[1]]; }).concat([[Object.assign({}, s, { A: MEP.pointRepere([q.X > 0 ? q.X - 1 : q.X + 1, q.Y]) }), 'place'], [Object.assign({}, s, { A: '' }), 'incomplet'], [Object.assign({}, s, { x: s.y, y: s.x }), 'inverse'], [{ A: s.A, x: '', y: '' }, 'incomplet']]);
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -2, max: 5 }, y: { min: -2, max: 4 }, objets: [['droite', 2, -1, 'd_1'], ['droite', -1, 3.5, 'd_2'], ['point', 1.5, 2, 'M'], ['pointilles', 1.5, 2, { valeurs: true }]] });
      S().aide(zone, ['Les coordonnées du point d’intersection vérifient les deux équations. Exemple :', { s: ['y = 2x−1', 'y = −x+3,5'] }, { l: [[null, '2x−1 = −x+3,5'], [null, '3x = 4,5'], [null, 'x = 1,5'], [null, 'y = 2×1,5−1 = 2']] }, 'Le point d’intersection a pour coordonnées (1,5 ; 2).']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
