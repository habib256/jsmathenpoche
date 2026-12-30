/*
 * 3G1s1ex2.js — « Configuration intérieure »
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
  // Questions 3 à 5 : [données], [longueurs cherchées]
  const CAS = { 1: [['AB', 'AC', 'BC', 'AI'], ['AJ', 'IJ']], 2: [['AC', 'BC', 'AJ', 'AI'], ['AB', 'IJ']], 3: [['AB', 'BC', 'AJ', 'IJ'], ['AI', 'AC']], 4: [['AB', 'AI', 'AJ', 'IJ'], ['AC', 'BC']], 5: [['AB', 'AC', 'AJ', 'IJ'], ['AI', 'BC']] };
  const exo = {
    id: '3G1s1ex2',
    titre: 'Configuration intérieure',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', remplacer: 'Remplace les longueurs connues par leur valeur !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { triangle: 'Faux ! Ce n’est pas le nom du grand triangle !', cotes: 'Faux ! Regarde bien sur quel côté se trouve chaque point !', paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    preparer: function (alea) { return [0, 0].concat(alea.parmi(3, [1, 2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) { const c = CAS[partie.serie[numero - 1]] || []; return Object.assign({ donnees: c[0] || null, cherche: c[1] || [] }, H().tirer(alea)); },
    places: function (q) {
      if (q.donnees) return U().places(q, q.donnees, q.cherche, []);
      return [{ genre: 'triangle', nom: 't' }, { genre: 'cote', nom: 'c1', juste: 'AB' }, { genre: 'cote', nom: 'c2', juste: 'AC' }, { genre: 'paralleles', noms: ['p1', 'p2'] }, { genre: 'rapports', pose: H().PAIRES }];
    },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); };
      return q.donnees ? H().lignes(H().calcul(q, q.cherche, q.donnees)) : 'Le petit triangle ' + n('AIJ') + ' et le grand triangle ' + n('ABC') + ' ont le sommet ' + n('A') + ' en commun. [' + n('AI') + '] correspond à [' + n('AB') + '], [' + n('AJ') + '] à [' + n('AC') + '] et [' + n('IJ') + '] à [' + n('BC') + ']. On peut aussi renverser les trois quotients.';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, l = exo.places(q), donc = 'Donc, d’après la propriété de Thalès, on a : ', debut = T.p('Complète cette application de la propriété de Thalès.');
      if (!q.donnees) return [debut, H().situation(q, champ, { t: true, c1: true, c2: true, p1: true, p2: true }), T.p(donc), H().rapports(q, l[4], champ)];
      return [debut, T.p(H().donnees(q, q.donnees)), H().situation(q, champ), T.p([donc, U().egaux(q)]), T.p('En remplaçant par les données, on a :'), H().rapports(q, l[0], champ), U().resultats(q, champ)];
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) { H().aide(zone, ['Dans chaque quotient, on compare un côté du petit triangle avec le côté du grand triangle qui lui correspond. On peut renverser les quotients, à condition de les renverser tous les trois.', 'Remplace ensuite chaque longueur connue par sa valeur. Le quotient entièrement connu sert à calculer les autres longueurs.', 'Exemple : RU = 2 cm, RS = 5 cm et RT = 6 cm. Alors 2/5 = RV/6, donc RV = 6 × 2 ÷ 5 = 2,4 cm.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(q.donnees ? U().pieges(exo.solution(q)).slice(1) : U().pieges(exo.solution(q))); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
