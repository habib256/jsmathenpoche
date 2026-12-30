/*
 * 2N8s4ex4.js — « Construire le tableau de signes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };

  const exo = {
    id: '2N8s4ex4',
    titre: 'Construire le tableau de signes',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Choisis d’abord le nombre de signes !', incomplet: 'Tu dois compléter toutes les zones de saisie !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: 'Faux ! Vérifie les nombres et les signes.', signe: 'Faux ! Vérifie les signes.', abscisses: 'Faux ! Vérifie la ligne des x.', colonnes: 'Faux ! Ce n’est pas le bon nombre de signes.' },
    tirer: function (numero, alea) {
      return Object.assign({ f: alea.un(['f', 'g', 'h']), F: E().tirer([0, 'aff', 'quad', 'sin', 'cub', 'cub'][numero], alea) }, E().unites(numero, alea));
    },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    solution: function (q) {
      const b = E().bornes(q), g = E().signes(q.F), s = { nb: String(g.length) };
      for (let i = 0; i < 6; i++) s['x' + i] = b[i] || '';
      for (let i = 0; i < 5; i++) s['s' + i] = g[i] || '';
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, v = { s0: s.s0 === '+' ? '−' : '+' }, u = {};
      Object.keys(s).forEach(function (c) { u[c] = ''; });
      return [[Object.assign(u, { nb: '1', x0: s.x0, x1: s['x' + s.nb], s0: '+' }), 'colonnes'], [a(v), 'signe'], [a({ x1: '999' }), 'abscisses'], [a(Object.assign({ x1: '999' }, v)), 'faux'], [a({ x0: '' }), 'incomplet'], [a({ x1: '−' }), 'ecriture']];
    },
    consigne: function (q) { return E().presentation(q) + 'Choisis le nombre de signes du tableau, puis complète le tableau de signes de la fonction ' + q.f + '.'; },
    saisie: function (q) { return { type: 'fonctions-et-donnees:signes', colonnes: 'libre', max: 5, fonction: q.f + '(x)' }; },
    explication: function (q) {
      const b = E().bornes(q), s = E().signes(q.F), z = E().zeros(q);
      return 'La courbe coupe l’axe des abscisses en ' + (z.length > 1 ? z.slice(0, -1).join(', en ') + ' et en ' + z[z.length - 1] : z[0]) + '. ' + s.map(function (t, i) { return 'De ' + b[i] + ' à ' + b[i + 1] + ', elle est ' + (t === '+' ? 'au-dessus de l’axe : signe +.' : 'en dessous de l’axe : signe −.'); }).join(' ');
    },
    figure: function (q, zone, champ) {
      zone.append(champ('signes'));
      const d = MEP.dessinerRepere(zone, E().repere(q));
      E().reduire(d.svg);
      return { corriger: function () { d.ajouter(q.F.z.map(function (z) { return ['point', z * q.kx / 2, 0]; }), 'correction'); } };
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, 2], [-1, 0], [1, -1.5], [3, 0], [5, 2.5]], 'C_k'], ['point', -1, 0], ['point', 3, 0]] });
      zone.append(MEP.tableauSignes({ x: ['−4', '−1', '3', '5'], lignes: [{ nom: 'k(x)', signes: ['+', '−', '+'] }] }),
        E().p('Sur la première ligne, on écrit les bornes de l’intervalle d’étude et les nombres où la courbe coupe l’axe des abscisses. En dessous, on écrit + quand la courbe est au-dessus de l’axe, − quand elle est en dessous.'),
        E().p('Attention à la valeur d’une graduation : si l’on lit 10 sur la première graduation, la troisième correspond à 30.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
