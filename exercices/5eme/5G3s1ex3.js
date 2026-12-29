/*
 * 5G3s1ex3.js — « Tracer en fonction du nom »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // A et B sont à gauche, C et D à droite : ABCD n'est pas croisé, ACBD l'est. [phrase, ordre des sommets]
  const DEMANDES = [
    ['trace le quadrilatère ABCD.', 'ABCD'], ['trace le quadrilatère ABCD.', 'ABCD'], ['trace le quadrilatère croisé ACBD.', 'ACBD'],
    ['trace le quadrilatère de sommets consécutifs A, B, C et D.', 'ABCD'], ['trace le quadrilatère de sommets consécutifs A, B, C et D.', 'ABCD'],
    ['trace le quadrilatère croisé de sommets consécutifs A, C, B et D.', 'ACBD'],
    ['trace le quadrilatère dont trois côtés sont [AB], [BC] et [CD].', 'ABCD'], ['trace le quadrilatère dont trois côtés sont [AB], [BC] et [CD].', 'ABCD'],
    ['trace le quadrilatère croisé dont trois côtés sont [AC], [CB] et [BD].', 'ACBD'], ['trace le quadrilatère de diagonales [AC] et [BD]. Attention, les segments nommés ne sont pas des côtés !', 'ABCD']
  ];

  const exo = {
    id: '5G3s1ex3',
    titre: 'Tracer en fonction du nom',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G3figures', 'exercices/communs/6G3points'],
    remarques: { vide: 'Touche les quatre sommets du quadrilatère !', incomplet: 'Il faut toucher quatre sommets !' },
    messages: { ordre: 'Ce sont les bons sommets, mais pas dans le bon ordre !', faux: 'Ce n’est pas le bon quadrilatère !' },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 9, 4), points = {}, t = DEMANDES[numero - 1];
      const changer = function (s) { return s.replace(/[ABCD]/g, function (n) { return l['ABCD'.indexOf(n)]; }); };
      const p = MEP.g3.tirerPoints(alea, [[60, 330, 50, 150], [60, 330, 250, 370], [400, 660, 250, 370], [400, 660, 50, 150]], 9, function (t) { const f = t.slice(0, 4); return MEP.g3.convexe(f) && MEP.g3.lisible(f, 0.75, -0.85); });
      l.forEach(function (n, i) { points[n] = p[i]; });
      return { nom: changer(t[1]), points: points, demande: changer(t[0]) };
    },
    verifier: function (q, r) { return !r ? 'vide' : r.length < 4 ? 'incomplet' : MEP.g3.memePolygone(q.nom, r) ? 'juste' : MEP.g3.memesLettres(q.nom, r) ? 'ordre' : 'faux'; },
    solution: function (q) { return q.nom; },
    explication: function (q) { const n = q.nom; return 'Les côtés sont [' + n[0] + n[1] + '], [' + n[1] + n[2] + '], [' + n[2] + n[3] + '] et [' + n[3] + n[0] + '].'; },
    consigne: function (q) { return 'En touchant ses sommets dans l’ordre, ' + q.demande; },
    saisie: [],
    exemples: function (q) {
      const n = q.nom, autre = Object.keys(q.points).filter(function (x) { return n.indexOf(x) < 0; })[0], justes = [];
      for (let i = 0; i < 4; i++) { const t = n.slice(i) + n.slice(0, i); justes.push([t, 'juste'], [MEP.g3.retourne(t), 'juste']); }
      return justes.concat([[n[0] + n[2] + n[1] + n[3], 'ordre'], [n[0] + n[1] + n[3] + n[2], 'ordre'], [n.slice(0, 3) + autre, 'faux'], [n.slice(0, 3), 'incomplet']]);
    },
    figure: function (q, zone) {
      const f = MEP.g3.feuillePoints(zone, q.points, 4);
      return { lire: f.lire, corriger: function () { f.corriger(q.nom); }, bloquer: f.bloquer };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 560, 180], 'Quadrilatère KLMN et quadrilatère croisé KMLN', 'schema');
      const P = { K: [45, 45], L: [30, 145], M: [205, 150], N: [225, 40] }, Q = {};
      Object.keys(P).forEach(function (n) { Q[n] = [P[n][0] + 290, P[n][1]]; });
      MEP.g3.dessiner(svg, { points: P, polygones: ['KLMN'] });
      MEP.g3.dessiner(svg, { points: Q, polygones: ['KMLN'] });
      zone.append(h('p', {}, 'Le nom d’un quadrilatère donne l’ordre des sommets. À gauche, KLMN a pour côtés [KL], [LM], [MN] et [NK].'),
        h('p', {}, 'À droite, KMLN a pour côtés [KM], [ML], [LN] et [NK] : deux côtés se coupent, il est croisé.'),
        h('p', {}, 'Si l’on te donne les diagonales, rappelle-toi qu’une diagonale relie deux sommets opposés, qui ne se suivent pas dans le nom. Avec les diagonales [KM] et [LN], L est entre K et M : c’est KLMN.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
