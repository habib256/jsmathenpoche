/*
 * 2N8s4ex9.js — « Construire le tableau de variations »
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
    id: '2N8s4ex9',
    titre: 'Construire le tableau de variations',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Choisis d’abord le nombre de variations !', incomplet: 'Tu dois compléter toutes les zones de saisie !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: 'Faux ! Il y a plusieurs erreurs.', sens: 'Faux ! Vérifie les flèches.', abscisses: 'Faux ! Vérifie la ligne des x.', images: 'Faux ! Vérifie les images.', colonnes: 'Le nombre de variations est incorrect !' },
    tirer: function (numero, alea) {
      return E().variations([0, 'droite', 'ligne', 'palier', 'parabole', 'bosse'][numero], alea, Object.assign({ numero: numero, f: alea.un(['f', 'g', 'h']) }, E().unites7(numero, alea)));
    },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    solution: function (q) {
      const s = { nb: String(q.sens.length) };
      for (let i = 0; i < 4; i++) { s['x' + i] = q.X[i] || ''; s['i' + i] = q.Y[i] || ''; }
      for (let i = 0; i < 3; i++) s['v' + i] = q.sens[i] || '';
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, v = { v0: s.v0 === 'monte' ? 'descend' : 'monte' }, u = {}, n = s.nb === '1' ? 2 : 1;
      Object.keys(s).forEach(function (c) { u[c] = ''; });
      u.nb = String(n);
      for (let i = 0; i <= n; i++) { u['x' + i] = String(i); u['i' + i] = '1'; if (i < n) u['v' + i] = 'monte'; }
      return [[u, 'colonnes'], [a(v), 'sens'], [a({ x0: '777' }), 'abscisses'], [a({ i0: '777' }), 'images'], [a(Object.assign({ i0: '777' }, v)), 'faux'], [a({ x0: '' }), 'incomplet'], [a({ i0: '−' }), 'ecriture']];
    },
    consigne: function (q) { return E().presentation(q) + 'Certaines valeurs peuvent être arrondies au centième. Choisis le nombre de variations de la fonction ' + q.f + ', puis complète son tableau de variations.'; },
    saisie: function (q) { return { type: 'fonctions-et-donnees:variations', colonnes: 'libre', max: 3, fonction: q.f + '(x)' }; },
    figure: function (q, zone, champ) {
      zone.append(champ('variations'));
      const l = MEP.creerLecture(zone, { repere: E().repere(q, E().reperes(q, E().illisibles(q))), finesse: q.kx / 10, depart: -5 * q.kx });
      E().reduire(l.svg, 420);
      return { corriger: function () { l.corriger(E().reperes(q, q.X.map(function (v, i) { return i; }))); }, bloquer: l.bloquer };
    },
    explication: function (q) { return E().phrases(q); },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-1, 2], [2, 1], [5, 3]], 'C_k'], ['pointilles', -4, -1], ['pointilles', -1, 2], ['pointilles', 2, 1], ['pointilles', 5, 3]] });
      zone.append(MEP.tableauVariations({ x: ['−4', '−1', '2', '5'], nom: 'k(x)', images: ['−1', '2', '1', '3'], sens: ['monte', 'descend', 'monte'] }),
        E().p('On suit la courbe de gauche à droite. Une flèche qui monte : la fonction est croissante. Une flèche qui descend : elle est décroissante. Une flèche horizontale : elle est constante.'),
        E().p('Première ligne : les abscisses des points où le sens change, et les bornes de l’intervalle. Deuxième ligne : les ordonnées de ces points. Attention à la valeur d’une graduation !'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
