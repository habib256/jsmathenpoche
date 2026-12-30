/*
 * 4G2s3ex6.js — « Appliquer puis calculer (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; };
  const CAS = {
    1: [[['AI', 'AB', 'AC'], ['JC']], [['AJ', 'AC', 'AB'], ['IB']], [['IJ', 'BC', 'AB'], ['IB']], [['IJ', 'BC', 'AC'], ['JC']]],
    2: [[['IB', 'AB', 'AJ'], ['AC']], [['IB', 'AB', 'IJ'], ['BC']], [['JC', 'AC', 'AI'], ['AB']], [['JC', 'AC', 'IJ'], ['BC']]],
    3: [[['IB', 'AB', 'AC'], ['JC']], [['JC', 'AC', 'AB'], ['IB']]],
    4: [[['IB', 'AB', 'AC', 'IJ'], ['AJ', 'BC']], [['JC', 'AC', 'AI', 'BC'], ['AB', 'IJ']], [['IB', 'AB', 'AJ', 'BC'], ['AC', 'IJ']], [['JC', 'AC', 'AB', 'IJ'], ['AI', 'BC']]],
    5: [[['IB', 'AB', 'AC', 'IJ'], ['JC', 'BC']], [['JC', 'AC', 'AB', 'BC'], ['IB', 'IJ']]]
  };
  const exo = {
    id: '4G2s3ex6',
    titre: 'Appliquer puis calculer (bis)',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    tirer: function (numero, alea) { const c = alea.un(CAS[numero]); return Object.assign({ donnees: c[0], cherche: c[1] }, H().tirer(alea)); },
    places: function (q) { return [{ genre: 'paralleles', noms: ['p1', 'p2'] }, { genre: 'rapports', pose: H().PAIRES }].concat(q.cherche.map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; })); },
    croise: function (q) { const s = exo.solution(q), x = s.d3; s.d3 = s.d2; s.d2 = x; return [s, 'rapports']; },
    explication: function (q) { return H().lignes(H().calcul(q, q.cherche, q.donnees)); },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, l = exo.places(q);
      return [T.p('On souhaite calculer ' + T.liste(q.cherche.map(n)) + ' en utilisant la propriété de Thalès.'), T.p(H().donnees(q, q.donnees)),
        H().situation(q, champ, { p1: true, p2: true }),
        T.p('Donc, d’après la propriété de Thalès, on a :'), H().rapports(q, l[1], champ), T.p('Fais les calculs intermédiaires au brouillon.'), H().resultats(q, champ, q.cherche.map(function (r, i) { return ['r' + (i + 1), r]; }))];
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) { H().aide(zone, ['Une longueur donnée ou cherchée n’est pas toujours dans les quotients : [US] n’est pas un côté du triangle RUV. Pense à une addition ou à une soustraction : RU = RS − US.', 'Exemple : RS = 5 cm, US = 3 cm et RT = 6 cm. RU = 5 − 3 = 2 cm. Alors 2/5 = RV/6, donc RV = 6 × 2 ÷ 5 = 2,4 cm et VT = 6 − 2,4 = 3,6 cm.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat([exo.croise(q)]); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
