/*
 * 3N1s2ex3.js — « Soustractions successives »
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
    id: '3N1s2ex3',
    titre: 'Soustractions successives',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les opérations !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Trois couples de nombres, à 5, 4 et 6 soustractions : questions 1 à 6, 7 et 8, 9 et 10.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1;
      return [5, 4, 6].map(function (k) {
        let n, m;
        do { n = alea.entier(101, 549); m = alea.entier(101, 549); } while (n <= m || A.divise(n, m) || A.soustractions(n, m).length !== k);
        return [n, m];
      });
    },
    tirer: function (numero, alea, partie) {
      const c = partie.serie[numero < 7 ? 0 : numero < 9 ? 1 : 2];
      return { numero: numero, n: c[0], m: c[1], genre: numero < 6 ? 'une' : numero === 7 || numero === 9 ? 'toutes' : 'pgcd' };
    },
    attendu: function (q) {
      const A = MEP.arithmetique3N1, l = A.soustractions(q.n, q.m), o = {};
      if (q.genre === 'pgcd') o.g = [A.pgcd(q.n, q.m), 'PGCD'];
      else if (q.genre === 'une') o.d = [l[q.numero - 1][2], 'Différence'];
      else l.forEach(function (x, i) { o['a' + i] = [x[0], 'Soustraction ' + (i + 1) + ', premier nombre', { max: 3 }]; o['b' + i] = [x[1], 'Soustraction ' + (i + 1) + ', second nombre', { max: 3 }]; o['d' + i] = [x[2], 'Soustraction ' + (i + 1) + ', différence', { max: 3 }]; });
      return o;
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, l = A.soustractions(q.n, q.m), t = 'le PGCD de ' + q.n + ' et de ' + q.m + ' par la méthode des soustractions successives', petit = function (n) { return A.petit(champ, n); };
      if (q.genre === 'toutes') return [A.p('Complète les soustractions successives qui permettent de calculer le PGCD de ' + q.n + ' et de ' + q.m + '. Continue jusqu’à obtenir une différence égale à 0.')].concat(l.map(function (x, i) { return MEP.html('div', { style: 'margin:6px 0;white-space:nowrap' }, A.contenu('{a' + i + '} − {b' + i + '} = {d' + i + '}', petit)); }));
      if (q.genre === 'pgcd') return [A.p('On a calculé ' + t + ' :'), A.ul(l.map(A.texteSoustraction)), A.p('On peut en déduire que PGCD(' + q.n + ' ; ' + q.m + ') = {g}', champ)];
      const i = q.numero - 1;
      return [A.p('On souhaite calculer ' + t + '.')].concat(i ? [A.p('Soustractions déjà effectuées :'), A.ul(l.slice(0, i).map(A.texteSoustraction))] : [], A.p(i ? 'Effectue maintenant la soustraction suivante :' : 'Effectue d’abord la soustraction suivante :'), A.p(l[i][0] + ' − ' + l[i][1] + ' = {d}', champ));
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).code; },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, l = A.soustractions(q.n, q.m), g = A.pgcd(q.n, q.m);
      if (q.genre === 'une') return A.ps([A.texteSoustraction(l[q.numero - 1]) + '.']);
      if (q.genre === 'pgcd') return A.ps(['Le PGCD est la dernière différence autre que 0 : PGCD(' + q.n + ' ; ' + q.m + ') = ' + g + '.']);
      return [A.p('À chaque ligne, on soustrait le plus petit nombre du plus grand, puis on garde les deux plus petits des trois nombres :'), A.ul(l.map(A.texteSoustraction))];
    },
    aide: function (zone) { MEP.arithmetique3N1.aideSoustractions(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
