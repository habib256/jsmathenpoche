/*
 * 3G1s2ex4.js — « Appliquer (à trous, niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  // Cas 1 et 2 : triangles emboîtés ; cas 3 à 5 : papillon. [données], [longueurs cherchées]
  const A = [[['IB', 'AB', 'AC', 'IJ'], ['AJ', 'BC']], [['JC', 'AC', 'AI', 'BC'], ['AB', 'IJ']], [['IB', 'AB', 'AJ', 'BC'], ['AC', 'IJ']], [['JC', 'AC', 'AB', 'IJ'], ['AI', 'BC']]];
  const B = [[['IB', 'AB', 'AC', 'IJ'], ['JC', 'BC']], [['JC', 'AC', 'AB', 'BC'], ['IB', 'IJ']]];
  const exo = {
    id: '3G1s2ex4',
    titre: 'Appliquer (à trous, niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    tirer: function (numero, alea, partie) { const k = partie.serie[numero - 1], c = alea.un(k < 4 ? A : B); return Object.assign({ donnees: c[0], cherche: c[1] }, U().tirer(alea, k > 2)); },
    places: function (q) { return U().places(q, null, q.cherche, [{ genre: 'paralleles', noms: ['p1', 'p2'] }, { genre: 'rapports', pose: H().PAIRES }]); },
    explication: function (q) { return H().lignes(U().calcul(q, q.cherche, q.donnees)); },
    consigne: function (q, champ) {
      const T = MEP.t4, l = exo.places(q);
      return [T.p('On souhaite calculer ' + T.liste(q.cherche.map(function (r) { return T.nom(q, r); })) + ' en utilisant la propriété de Thalès.'), T.p(H().donnees(q, q.donnees))].concat(U().situation(q, champ, true),
        T.p('Donc, d’après la propriété de Thalès, on a :'), H().rapports(q, l[1], champ), T.p('Une longueur utile n’est pas donnée : calcule-la d’abord au brouillon. Seul le résultat final est à écrire.'), U().resultats(q, champ));
    },
    figure: function (q, zone) { U().figure(q, zone); },
    aide: function (zone) { U().aide(zone, ['Une longueur donnée ou cherchée n’est pas toujours dans les quotients : c’est le cas de US. Pense à une addition ou à une soustraction, en regardant bien l’ordre des points sur la droite.', 'Figure de gauche, avec RS = 5 cm et US = 3 cm : RU = 5 − 3 = 2 cm.', 'Figure de droite, avec RS = 5 cm et US = 8 cm : RU = 8 − 5 = 3 cm. Si de plus RT = 6 cm, alors 3/5 = RV/6, donc RV = 6 × 3 ÷ 5 = 3,6 cm.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(U().pieges(exo.solution(q))); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
