/*
 * 5G3s6ex3.js — « Synthèse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Dernière question : deux droites perpendiculaires à une même droite.
  const derniere = function (q) {
    const n = q.n, R = MEP.rediger5, nom = n.slice(0, 4).join(''), ab = n[0] + n[1], cd = n[2] + n[3], fg = n[5] + n[6], P = {};
    const h = q.b * Math.sin(q.angle * Math.PI / 180), d = q.b * Math.cos(q.angle * Math.PI / 180), f = (d + q.a) / 2;
    P[n[0]] = [0, 0]; P[n[1]] = [q.a, 0]; P[n[2]] = [q.a + d, h]; P[n[3]] = [d, h]; P[n[5]] = [f, 0]; P[n[6]] = [f, h];
    const Q = R.cadrer(P), marques = {};
    marques[ab] = 1; marques[cd] = 1;
    return {
      nom: nom, lettres: n.slice(0, 4).concat(n.slice(5)).join(''), livre: R.LIVRE(), egaux: [['g1', 'g2']],
      juste: { m1: 'parallèles', g1: ab, g2: cd, p: 'est-para-deux-cotes', m2: 'parallélogramme' },
      enonce: [nom + ' est un quadrilatère non croisé. Les droites (' + ab + ') et (' + cd + ') sont perpendiculaires à la droite (' + fg + ') et ' + ab + ' = ' + cd + '.', 'Démontre que ' + nom + ' est un parallélogramme.'],
      blocs: [{ titre: 'Données', partie: 'd', lignes: ['On sait que les droites (' + ab + ') et (' + cd + ') sont perpendiculaires à la même droite (' + fg + ').', 'Donc les droites (' + ab + ') et (' + cd + ') sont {m1}.', 'Or {g1} = {g2}.'] }, { titre: 'Propriété', partie: 'p', lignes: ['{p}'] }, { titre: 'Conclusion', partie: 'c', lignes: ['Donc ' + nom + ' est un {m2}.'] }],
      fig: { points: Q, polygones: [nom], segments: [fg], marques: marques, droits: [n[1] + n[5] + n[6], n[3] + n[6] + n[5]], centre: [180, 130] },
      dire: 'Deux droites perpendiculaires à une même droite sont parallèles. Les côtés opposés [' + ab + '] et [' + cd + '] sont donc parallèles et de même longueur.'
    };
  };
  const fiche = function (q) {
    const R = MEP.rediger5;
    return q.suite === 3 ? derniere(q) : q.suite === 1 ? R.ficheUtiliser(q.n, q.m, q.genre, q.k, 'tout') : R.fichePreuve(q.n, q.m, q.genre, q.k, 'tout');
  };
  const exo = {
    id: '5G3s6ex3',
    titre: 'Synthèse',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger'],
    // Deux déductions et deux preuves, mélangées, puis la question avec les perpendiculaires.
    preparer: function (alea) {
      const u = alea.melange([1, 2, 3, 4]), p = alea.melange([1, 2, 3, 4, 5]);
      return alea.melange([[1, u[0]], [1, u[1]], [2, p[0]], [2, p[1]]]);
    },
    tirer: function (numero, alea, partie) {
      if (numero === 5) { const d = alea.entier(65, 84); return { suite: 3, n: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return String.fromCharCode(d + i); }), a: alea.entier(7, 9), b: alea.entier(4, 6), angle: alea.un([alea.entier(58, 75), alea.entier(105, 122)]) }; }
      const s = partie.serie[numero - 1];
      return { suite: s[0], genre: s[1], n: MEP.rediger5.lettres(alea), m: MEP.rediger5.tirerMesures(alea, s[0] === 1 || s[1] === 2 ? s[1] : 1), k: alea.entier(0, s[0] === 1 ? 3 : 1) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), 'Complète les données, la propriété et la conclusion.'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Si l’on sait déjà que le quadrilatère est un parallélogramme, cherche dans « ses propriétés ». Si on veut le prouver, cherche dans « Prouver un parallélogramme ».'));
      zone.append(MEP.html('p', {}, 'Rappel de 6e : si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles.'));
      MEP.rediger5.aide(zone, MEP.rediger5.LIVRE());
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
