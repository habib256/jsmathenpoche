/*
 * 4G2s3ex5.js — « Appliquer puis calculer »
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
    1: [[['AI', 'AB', 'AC'], ['AJ']], [['AI', 'AB', 'BC'], ['IJ']]],
    2: [[['IJ', 'BC', 'AI'], ['AB']], [['IJ', 'BC', 'AJ'], ['AC']]],
    3: [[['AJ', 'AC', 'AB', 'BC'], ['AI', 'IJ']], [['AJ', 'AC', 'AI', 'IJ'], ['AB', 'BC']]],
    4: [[['AI', 'AB', 'AJ', 'BC'], ['AC', 'IJ']], [['AI', 'AB', 'AC', 'IJ'], ['AJ', 'BC']]],
    5: [[['IJ', 'BC', 'AB', 'AJ'], ['AI', 'AC']], [['IJ', 'BC', 'AI', 'AC'], ['AB', 'AJ']]]
  };
  const exo = {
    id: '4G2s3ex5',
    titre: 'Appliquer puis calculer',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', remplacer: 'Remplace les longueurs connues par leur valeur !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    preparer: function (alea) { return [1, 2, 3].concat(alea.melange([4, 5])); },
    tirer: function (numero, alea, partie) { const c = alea.un(CAS[partie.serie[numero - 1]]); return Object.assign({ donnees: c[0], cherche: c[1] }, H().tirer(alea)); },
    places: function (q) { return [{ genre: 'paralleles', noms: ['p1', 'p2'] }, { genre: 'rapports', pose: H().PAIRES }, { genre: 'rapports', p: 'v', pose: H().PAIRES, valeurs: q.donnees }].concat(q.cherche.map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; })); },
    croise: function (q) { const s = exo.solution(q), x = s.d3; s.d3 = s.d2; s.d2 = x; return [s, 'rapports']; },
    explication: function (q) { return H().lignes(H().calcul(q, q.cherche, q.donnees)); },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, l = exo.places(q);
      return [T.p('On souhaite calculer ' + T.liste(q.cherche.map(n)) + ' en utilisant la propriété de Thalès.'), T.p(H().donnees(q, q.donnees)),
        H().situation(q, champ, { p1: true, p2: true }),
        T.p('Donc, d’après la propriété de Thalès, on a :'), H().rapports(q, l[1], champ), T.p('En remplaçant par les données, on a :'), H().rapports(q, l[2], champ), H().resultats(q, champ, q.cherche.map(function (r, i) { return ['r' + (i + 1), r]; }))];
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) { H().aide(zone, ['Écris d’abord les trois quotients avec les noms des longueurs, puis recopie-les en remplaçant les longueurs connues par leur valeur.', 'Le quotient entièrement connu sert à calculer les longueurs qui manquent. Exemple : RU = 2 cm, RS = 5 cm et RT = 6 cm. Alors 2/5 = RV/6, donc RV = 6 × 2 ÷ 5 = 2,4 cm.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat([exo.croise(q)]); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
