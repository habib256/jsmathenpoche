/*
 * 6G3s1ex4.js — « Tracer le bon triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // {A}, {B}, {C} : les trois sommets demandés.
  const DEMANDES = ['trace le triangle ABC.', 'trace le triangle ABC.', 'trace le triangle dont deux côtés sont [AB] et [AC].', 'trace le triangle dont deux côtés sont [AB] et [BC].', 'trace le triangle dont deux côtés sont [AB] et [CB].',
    'trace le triangle de sommets A, B et C.', 'trace le triangle de sommets A, B et C.', 'trace le triangle de sommets A, B et C.', 'trace le triangle de base [AB] et de sommet C.', 'trace le triangle de base [AB] et de sommet C.'];

  const exo = {
    id: '6G3s1ex4',
    titre: 'Tracer le bon triangle',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G3figures', 'exercices/communs/6G3points'],
    remarques: { vide: 'Touche les trois sommets du triangle !', incomplet: 'Il faut toucher trois sommets !' },
    messages: { faux: 'Ce n’est pas le bon triangle !' },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 9, 3), p = MEP.g3.tirerPoints(alea, [], 9, function (t) { return MEP.g3.lisible(t.slice(0, 3), 0.94, -0.94); }), points = {};
      l.forEach(function (n, i) { points[n] = p[i]; });
      return { sommets: l.slice(0, 3).join(''), points: points, demande: DEMANDES[numero - 1].replace(/[ABC]/g, function (n) { return l['ABC'.indexOf(n)]; }) };
    },
    verifier: function (q, r) { return !r ? 'vide' : r.length < 3 ? 'incomplet' : MEP.g3.memesLettres(q.sommets, r) ? 'juste' : 'faux'; },
    solution: function (q) { return q.sommets; },
    autresJustes: function (q) { return [MEP.g3.retourne(q.sommets)]; },
    explication: function (q) { return 'Les trois sommets sont ' + q.sommets[0] + ', ' + q.sommets[1] + ' et ' + q.sommets[2] + ' : on les relie deux à deux.'; },
    consigne: function (q) { return 'En touchant ses sommets, ' + q.demande; },
    saisie: [],
    exemples: function (q) {
      const autre = Object.keys(q.points).filter(function (n) { return q.sommets.indexOf(n) < 0; })[0];
      return [[q.sommets.slice(0, 2) + autre, 'faux'], [q.sommets.slice(0, 2), 'incomplet'], [MEP.g3.retourne(q.sommets), 'juste']];
    },
    figure: function (q, zone) {
      const f = MEP.g3.feuillePoints(zone, q.points, 3);
      return { lire: f.lire, corriger: function () { f.corriger(q.sommets); }, bloquer: f.bloquer };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 380, 170], 'Triangle KAT tracé parmi d’autres points', 'schema');
      MEP.g3.dessiner(svg, { points: { K: [60, 130], A: [150, 35], T: [300, 120] }, polygones: ['KAT'] });
      [['D', 90, 45], ['F', 200, 155], ['J', 330, 45]].forEach(function (p) { MEP.croix(p[1], p[2], svg); MEP.lettre(p[1] + 16, p[2] - 12, p[0], svg); });
      zone.append(h('p', {}, 'Le triangle KAT a pour sommets K, A et T. On le trace en reliant ces trois points : [KA], [AT] et [TK].'),
        h('p', {}, 'Si on te donne deux côtés, [KA] et [AT], les sommets sont les lettres que tu lis : K, A et T.'),
        h('p', {}, 'Si on te donne la base [KT] et le sommet A, ce sont encore les trois points K, T et A.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
