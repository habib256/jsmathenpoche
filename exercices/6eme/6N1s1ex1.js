/*
 * 6N1s1ex1.js — « Entiers et espaces »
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
    id: '6N1s1ex1',
    titre: 'Entiers et espaces',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    remarques: {
      vide: 'Il faut réécrire le nombre !',
      double: 'Un seul espace suffit pour séparer deux classes !',
      chiffres: 'Je ne retrouve pas les chiffres du nombre de départ !'
    },
    messages: {
      gauche: 'Tu as groupé les chiffres en partant de la gauche !',
      sans: 'Tu n’as placé aucun espace !',
      faux: 'Les groupes ne sont pas les bons !'
    },
    tirer: function (numero, alea) {
      // 4 à 6 chiffres, puis 7 à 9, puis 10 à 12 ; la dernière question est un piège : aucun espace.
      const longueur = numero < 4 ? alea.entier(4, 6) : numero < 7 ? alea.entier(7, 9) : numero < 10 ? alea.entier(10, 12) : alea.entier(2, 3);
      const c = [];
      while (c.length < longueur - 1) c.push(alea.entier(0, 9));
      return { nombre: MEP.numeration.coller(c.concat(alea.entier(1, 9))), rempli: numero < 6 };
    },
    verifier: function (q, reponse) {
      const t = reponse.trim(), juste = MEP.numeration.espacer(q.nombre);
      if (!t) return 'vide';
      if (/ {2}/.test(t)) return 'double';
      if (t.replace(/ /g, '') !== q.nombre) return 'chiffres';
      if (t === juste) return 'juste';
      if (t === q.nombre) return 'sans';
      return /^(\d{3} )+\d{1,3}$/.test(t) ? 'gauche' : 'faux';
    },
    solution: function (q) { return MEP.numeration.espacer(q.nombre); },
    explication: function (q) {
      const n = MEP.numeration.insecable(exo.solution(q));
      return q.nombre.length > 3 ? 'On groupe les chiffres par trois en partant de la droite : ' + n + '.' : n + ' a moins de quatre chiffres : aucun espace.';
    },
    consigne: function (q) {
      return (q.rempli ? 'Place des espaces dans le nombre ' : 'Réécris le nombre ') + q.nombre + ' pour qu’il soit plus facile à lire. {reponse}';
    },
    saisie: function (q) {
      return { type: 'champs', curseur: true, touches: MEP.TOUCHES.espaces, champs: { reponse: { max: 18, initial: q.rempli ? q.nombre : '' } } };
    },
    exemples: function (q) {
      const n = q.nombre, e = [[n + '1', 'chiffres'], [n.slice(0, 1) + '  ' + n.slice(1), 'double']];
      if (n.length > 3) e.push([n, 'sans']);
      if (n.length > 3 && n.length % 3) e.push([n.replace(/(\d{3})(?=\d)/g, '$1 '), 'gauche']);
      return e.concat([[n.replace(/\B(?=(\d{2})+$)/g, ' ').replace(/^(\d)(\d)$/, '$1 $2'), 'faux']]);
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ol', {}, [
        'Pars du chiffre des unités, tout à droite.',
        'Compte trois chiffres vers la gauche et place un espace.',
        'Recommence. Le dernier groupe, à gauche, peut avoir un, deux ou trois chiffres.'
      ].map(function (t) { return h('li', {}, t); })),
      h('p', {}, ['Exemple : 7201458 devient ', h('strong', {}, MEP.nb(7201458).texte()), '.']),
      h('p', {}, 'Pour placer un espace, touche l’endroit voulu dans le nombre, ou utilise les flèches, puis la touche « espace ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
