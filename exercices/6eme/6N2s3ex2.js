/*
 * 6N2s3ex2.js — « Soustractions à trous (de tête) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : bornes du nombre enlevé, puis bornes du résultat.
  const TIRAGES = [[1, 10, 1, 10], [1, 10, 1, 10], [1, 10, 1, 50], [1, 50, 1, 10], [10, 100, 1, 10], [1, 20, 10, 100],
  [1, 20, 10, 100], [10, 100, 1, 20], [100, 1000, 1, 20], [1, 20, 100, 1000]];

  const exo = {
    id: '6N2s3ex2',
    titre: 'Soustractions à trous (de tête)',
    essais: 2,
    modules: ['nombres', 'exercices/communs/numeration', 'exercices/communs/6N2calcul'],
    // enleve + reste = depart ; aux questions impaires on cherche le nombre enlevé, aux questions paires le nombre de départ.
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], enleve = alea.entier(t[0], t[1]), reste = alea.entier(t[2], t[3]);
      return { depart: enleve + reste, enleve: enleve, reste: reste, place: numero % 2 };
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie les espaces entre les classes.', zeros: 'Supprime les zéros inutiles !' },
    attendu: function (q) { return q.place ? q.enleve : q.depart; },
    verifier: function (q, reponse) { return MEP.numeration.verifier(reponse, exo.attendu(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    explication: function (q) {
      const t = MEP.calcul.texte, d = t(q.depart), e = t(q.enleve), r = t(q.reste);
      return q.place ? 'On cherche le nombre à enlever à ' + d + ' pour obtenir ' + r + ' : ' + d + ' − ' + r + ' = ' + e + '.'
        : 'On cherche le nombre auquel on enlève ' + e + ' pour obtenir ' + r + ' : ' + r + ' + ' + e + ' = ' + d + '.';
    },
    consigne: function (q, champ) { return MEP.calcul.trous('Calcule le terme manquant dans la différence.', [q.depart, q.enleve], q.place, '−', q.reste, champ); },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 7 },
    regles: function (zone) { MEP.numeration.regles(zone); },
    exemples: function (q) { return MEP.calcul.exemplesEspaces(exo.attendu(q)); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Demande-toi d’abord si le nombre manquant est le plus grand des trois.'),
        h('p', {}, ['Exemple 1 : ', h('strong', {}, '? − 120 = 35')]),
        h('p', {}, 'On enlève 120 à un nombre et il reste 35. Ce nombre est plus grand que 120 : on fait une addition. 35 + 120 = 155.'),
        h('p', {}, ['Exemple 2 : ', h('strong', {}, '145 − ? = 110')]),
        h('p', {}, 'Le nombre enlevé est plus petit que 145 : on fait une soustraction. 145 − 110 = 35.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
