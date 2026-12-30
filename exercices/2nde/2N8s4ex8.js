/*
 * 2N8s4ex8.js — « Compléter le tableau de variations »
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
  const vide = function (q, i) { return q.numero > 7 || q.numero > 4 && (!i || i === q.X.length - 1); }; // cases à remplir

  const exo = {
    id: '2N8s4ex8',
    titre: 'Compléter le tableau de variations',
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Tu dois compléter le tableau !', incomplet: 'Tu dois compléter toutes les zones de saisie !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: 'Faux ! Il y a plusieurs erreurs.', sens: 'Faux ! Vérifie les flèches.', abscisses: 'Faux ! Vérifie la ligne des x.', images: 'Faux ! Vérifie les images.' },
    tirer: function (numero, alea) {
      return E().variations([0, 'droite', 'ligne', 'parabole', 'bosse', 'ligne', 'parabole', 'bosse', 'ligne', 'parabole', 'bosse'][numero], alea, Object.assign({ numero: numero, f: alea.un(['f', 'g', 'h']) }, E().unites7(numero, alea)));
    },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    solution: function (q) {
      const s = {};
      q.sens.forEach(function (v, i) { s['v' + i] = v; });
      q.X.forEach(function (v, i) { if (vide(q, i)) { s['x' + i] = v; s['i' + i] = q.Y[i]; } });
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, v = { v0: s.v0 === 'monte' ? 'descend' : 'monte' }, l = [[a(v), 'sens']];
      return q.numero < 5 ? l : l.concat([[a({ x0: '777' }), 'abscisses'], [a({ i0: '777' }), 'images'], [a(Object.assign({ i0: '777' }, v)), 'faux'], [a({ x0: '' }), 'incomplet'], [a({ i0: '−' }), 'ecriture']]);
    },
    consigne: function (q) { return E().presentation(q) + 'Certaines valeurs sont arrondies au centième. Complète son tableau de variations. Chaque appui sur une flèche change son sens.'; },
    saisie: function (q) { return { type: 'fonctions-et-donnees:variations', colonnes: q.sens.length, fonction: q.f + '(x)', x: q.X.map(function (v, i) { return vide(q, i) ? null : v; }), images: q.Y.map(function (v, i) { return vide(q, i) ? null : v; }) }; },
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
