/*
 * 4G5s7ex1.js — « Repérage »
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
    id: '4G5s7ex1',
    titre: 'Repérage',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'exercices/communs/4G5s4volumes'],
    remarques: { vide: 'Il faut saisir des coordonnées !', abscisse: 'Il faut saisir une abscisse !', ordonnee: 'Il faut saisir une ordonnée !', parenthese: 'Ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !' },
    messages: { inverse: 'Attention à l’ordre des coordonnées !', unite: 'Attention aux unités du repère !', signe: 'Faux !', faux: 'Faux !' },
    // Le dessin montre 12 graduations de chaque côté sur l'axe des abscisses, de −5 à 4 sur l'axe des ordonnées.
    tirer: function (numero, alea) {
      const u = numero < 4 || numero === 7 || numero === 9 ? [1, 1] : numero === 8 ? [2, 2] : numero < 6 ? [2, 2] : [alea.entier(2, 6), alea.entier(2, 6)];
      const p = function () { return [alea.entier(-10, 9), alea.entier(-3, 3)]; }, noms = alea.parmi(2, 'ABCDEFGHKLMNPRST'.split(''));
      const vu = function (m) { return Math.abs(m[0]) <= 12 && m[1] >= -5 && m[1] <= 4; }, dedans = function (m) { return Math.abs(m[0]) <= 10 && Math.abs(m[1]) <= 3; }, pres = function (m) { return Math.abs(m[0]) <= 1 && Math.abs(m[1]) <= 1; }, egal = function (a, b) { return a[0] === b[0] && a[1] === b[1]; };
      for (;;) {
        const a = p(), b = p(), c = numero > 8 ? [alea.entier(11, 15), alea.entier(-10, -6)] : p(), d = [c[0] + b[0] - a[0], c[1] + b[1] - a[1]];
        if (egal(a, b) || egal(a, c) || egal(b, c) || egal(d, a) || egal(d, b) || pres(a) || pres(b) || pres(c) || (numero < 7 ? !dedans(d) : vu(d)) || d[0] * u[0] === d[1] * u[1]) continue;
        const f = function (m) { return [m[0] * u[0], m[1] * u[1]]; };
        return { u: u, M: noms[0], N: noms[1], a: f(a), b: f(b), c: f(c), d: f(d), dehors: numero > 8, vu: numero < 7 };
      }
    },
    nombre: function (n) { return String(n).replace('-', '−'); },
    couple: function (p) { return '(' + exo.nombre(p[0]) + ' ; ' + exo.nombre(p[1]) + ')'; },
    verifier: function (q, r) { return MEP.fautesCoordonnees([r.x, r.y], q.d, { unites: q.u }); },
    solution: function (q) { return { x: exo.nombre(q.d[0]), y: exo.nombre(q.d[1]) }; },
    exemples: function (q) {
      const s = exo.solution(q), l = [[{ x: '', y: '' }, 'vide'], [{ x: '', y: s.y }, 'abscisse'], [{ x: s.x, y: '' }, 'ordonnee'], [{ x: s.y, y: s.x }, 'inverse'], [{ x: '99', y: s.y }, 'faux']];
      if (q.u[0] > 1 && q.u[1] > 1 && q.d[0] && q.d[1]) l.push([{ x: exo.nombre(q.d[0] / q.u[0]), y: exo.nombre(q.d[1] / q.u[1]) }, 'unite']);
      if (q.d[0] && q.d[1] && q.d[0] !== -q.d[1]) l.push([{ x: exo.nombre(-q.d[0]), y: exo.nombre(-q.d[1]) }, 'signe']);
      return l;
    },
    consigne: function (q, champ) {
      const p = MEP.volumes4G5.p, l = [];
      l.push(p('Dans la translation qui transforme ' + q.M + exo.couple(q.a) + ' en ' + q.M + '’' + exo.couple(q.b) + ', l’image du point ' + q.N + exo.couple(q.c) + ' est le point ' + q.N + '’.'));
      if (q.dehors) l.push(p('Le point ' + q.N + ' n’est pas sur la figure.'));
      l.push(p('Donne les coordonnées de ' + q.N + '’.'), p([q.N + '’ ( ', champ('x'), ' ; ', champ('y'), ' )']));
      return l;
    },
    saisie: { type: 'champs', touches: '0123456789−'.split(''), champs: { x: { max: 5, etiquette: 'Abscisse' }, y: { max: 5, etiquette: 'Ordonnée' } } },
    explication: function (q) {
      const n = exo.nombre, dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], par = function (x) { return x < 0 ? '(' + n(x) + ')' : n(x); };
      return MEP.volumes4G5.blocs([q.M + exo.couple(q.a) + ' et ' + q.M + '’' + exo.couple(q.b) + ' : l’abscisse varie de ' + n(dx) + ' et l’ordonnée varie de ' + n(dy) + '.', q.N + exo.couple(q.c) + ' subit les mêmes variations.',
        'Abscisse de ' + q.N + '’ : ' + n(q.c[0]) + ' + ' + par(dx) + ' = ' + n(q.d[0]) + '.', 'Ordonnée de ' + q.N + '’ : ' + n(q.c[1]) + ' + ' + par(dy) + ' = ' + n(q.d[1]) + '.', 'Les coordonnées sont ' + exo.couple(q.d) + '.']);
    },
    repere: function (u, objets) {
      return { x: { min: -12 * u[0], max: 12 * u[0], pas: u[0], ecrire: [-10, -5, 0, 1, 5, 10].map(function (n) { return n * u[0]; }) }, y: { min: -5 * u[1], max: 4 * u[1], pas: u[1], ecrire: [-4, -2, 0, 1, 3].map(function (n) { return n * u[1]; }) }, norme: u[0] === u[1], objets: objets };
    },
    figure: function (q, zone) {
      const pts = [['point', q.a[0], q.a[1], q.M], ['point', q.b[0], q.b[1], q.M + '’']];
      if (!q.dehors) pts.push(['point', q.c[0], q.c[1], q.N]);
      const d = MEP.dessinerRepere(zone, exo.repere(q.u, pts));
      return { corriger: function () { d.ajouter([['vecteur', q.a[0], q.a[1], q.b[0], q.b[1]]].concat(q.vu ? [['vecteur', q.c[0], q.c[1], q.d[0], q.d[1]], ['point', q.d[0], q.d[1], q.N + '’']] : []), 'correction'); } };
    },
    aide: function (zone) {
      const p = MEP.volumes4G5.p;
      zone.append(p('Regarde comment on passe de A à A’ : combien l’abscisse varie, puis combien l’ordonnée varie. L’autre point varie de la même façon.'));
      MEP.dessinerRepere(zone, { x: { min: -6, max: 8, pas: 2, ecrire: [-4, 0, 2, 6] }, y: { min: -2, max: 4 }, norme: false, objets: [['point', -4, 1, 'A'], ['point', 2, 3, 'A’'], ['point', -2, -1, 'B'], ['vecteur', -4, 1, 2, 3], ['vecteur', -2, -1, 4, 1], ['point', 4, 1, 'B’']] });
      zone.append(p('Exemple : A(−4 ; 1) et A’(2 ; 3). L’abscisse augmente de 6 et l’ordonnée augmente de 2.'), p('B(−2 ; −1) devient donc B’(−2 + 6 ; −1 + 2), soit B’(4 ; 1). On écrit toujours l’abscisse en premier.'), p('Regarde bien les graduations : ici, une graduation vaut 2 sur l’axe des abscisses et 1 sur l’axe des ordonnées.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
