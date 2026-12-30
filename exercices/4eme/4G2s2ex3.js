/*
 * 4G2s2ex3.js — « Démonstration (1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // #AB# : noms de rôles remplacés par les lettres de la figure. U est sur [AB], V sur [AC], K est le symétrique de U par rapport à V.
  const DEBUT = ['#ABC# est un triangle. #U# est le milieu de [#AB#] et #V# est le milieu de [#AC#]. On note #K# le symétrique de #U# par rapport à #V#.'];
  const ETAPES = [
    { blocs: [['On sait que', '#V# est le milieu de [#UK#] et de [#AC#].'], ['Propriété', '{p}'], ['Donc', 'le quadrilatère #AUCK# est un {m}.']], places: { p: { genre: 'propriete', juste: ['est-para-diagonales'] }, m: { genre: 'mot', juste: ['parallélogramme'] } },
      bilan: '#V# est le milieu de [#UK#] et de [#AC#], donc #AUCK# est un parallélogramme.', explication: 'Les diagonales [#UK#] et [#AC#] du quadrilatère #AUCK# ont le même milieu #V# : c’est un parallélogramme.' },
    { blocs: [['On sait que', '#AUCK# est un parallélogramme.'], ['Donc', '(#KC#) est parallèle à {d} et #KC# = {l}']], places: { d: { genre: 'droite', juste: ['AU', 'AB', 'UB'] }, l: { genre: 'longueur', juste: ['AU'], plus_tard: ['UB'] } }, autres: [{ d: 'AB' }, { d: 'BU' }, { l: 'UA' }, { d: 'UA' }],
      bilan: '(#KC#) est parallèle à (#AU#), c’est-à-dire à (#UB#), et #KC# = #AU#.', explication: 'Les côtés opposés d’un parallélogramme sont parallèles et de même longueur. Dans #AUCK#, le côté opposé à [#KC#] est [#AU#].' },
    { blocs: [['On sait que', '#KC# = #AU# et #U# est le milieu de [#AB#].'], ['Donc', 'on a aussi #KC# = {l}']], places: { l: { genre: 'longueur', juste: ['UB'], plus_tard: ['AU'] } }, autres: [{ l: 'BU' }],
      bilan: '#U# est le milieu de [#AB#], donc on a aussi #KC# = #UB#.', explication: '#U# est le milieu de [#AB#], donc #AU# = #UB#. Comme #KC# = #AU#, on a aussi #KC# = #UB#.' },
    { blocs: [['On sait que', '(#KC#) et (#BU#) sont parallèles et #KC# = #BU#.'], ['Propriété', '{p}'], ['Donc', 'le quadrilatère #BUKC# est un {m}.']], places: { p: { genre: 'propriete', juste: ['est-para-deux-cotes'] }, m: { genre: 'mot', juste: ['parallélogramme'] } },
      bilan: '(#KC#) et (#BU#) sont parallèles et #KC# = #BU#, donc #BUKC# est un parallélogramme.', explication: 'Le quadrilatère #BUKC# a deux côtés opposés, [#KC#] et [#BU#], parallèles et de même longueur : c’est un parallélogramme.' },
    { blocs: [['On sait que', '#BUKC# est un parallélogramme et #V# est le milieu de [#UK#].'], ['Conclusion', '(#UK#) est parallèle à {d1}, soit (#UV#) parallèle à {d2}, et #BC# = {l} = {n} × #UV#.']], places: { d1: { genre: 'droite', juste: ['BC'] }, d2: { genre: 'droite', juste: ['BC'] }, l: { genre: 'longueur', juste: ['UK'] }, n: { genre: 'nombre', juste: ['2'] } }, autres: [{ d1: 'CB' }, { d2: 'CB' }, { l: 'KU' }],
      bilan: '', explication: 'Les côtés opposés [#UK#] et [#BC#] du parallélogramme #BUKC# sont parallèles et de même longueur, et #UK# = 2 × #UV#. Autrement dit, #UV# est la moitié de #BC#. On vient de démontrer deux théorèmes : la droite qui passe par les milieux de deux côtés d’un triangle est parallèle au troisième côté ; le segment qui joint ces milieux mesure la moitié du troisième côté.' }
  ];
  const M = function () { return MEP.demontrer4G2; };
  const places = function (q) { return ETAPES[q.numero - 1].places; };
  const exo = {
    id: '4G2s2ex3',
    titre: 'Démonstration (1)',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s2demontrer'],
    remarques: {
      vide: 'Il faut écrire une réponse !', incomplet: 'Il faut compléter toutes les réponses !', accent: 'Il manque un accent !',
      droite: 'Une droite se note avec deux points entre parenthèses !', longueur: 'Une longueur se note avec deux lettres, sans parenthèses ni crochets !', double: 'Tu as écrit deux fois le même point !',
      plus_tard: 'C’est vrai, mais ce n’est pas ce que l’on obtient à cette étape !'
    },
    messages: { faux: 'Faux !', propriete: 'Faux ! Ce n’est pas la bonne propriété !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    preparer: function (alea) { return M().preparer(alea); },
    tirer: function (numero, alea, partie) { return M().tirer(numero, partie); },
    verifier: function (q, r) { return M().verifier(q, places(q), r); },
    fautes: function (q, r) { return M().fautes(q, places(q), r); },
    solution: function (q) { return M().solution(q, places(q)); },
    exemples: function (q) { return M().exemples(q, places(q)); },
    autresJustes: function (q) { const e = ETAPES[q.numero - 1]; return (e.autres || []).map(function (o) { const s = exo.solution(q); Object.keys(o).forEach(function (n) { s[n] = e.places[n].genre === 'droite' ? '(' + M().nom(q, o[n]) + ')' : M().nom(q, o[n]); }); return s; }); },
    explication: function (q) { return M().dire(q, ETAPES[q.numero - 1].explication); },
    consigne: function (q, champ) {
      const h = MEP.html, dire = function (t) { return M().dire(q, t); }, l = M().lignes(q, DEBUT);
      ETAPES.slice(0, q.numero - 1).forEach(function (e) { l.push(h('p', {}, [h('strong', {}, 'Étape ' + (ETAPES.indexOf(e) + 1) + ' : '), dire(e.bilan)])); });
      const e = ETAPES[q.numero - 1], morceaux = function (t) { return dire(t).split(/(\{\w+\})/).filter(Boolean).map(function (m) { return m[0] === '{' ? champ(m.slice(1, -1)) : m; }); };
      return l.concat(MEP.redaction([{ etape: 'Étape ' + q.numero }].concat(e.blocs.map(function (b) { return [b[0], b[1] === '{p}' ? '{p}' : morceaux(b[1])]; })), champ, { etroit: true }));
    },
    saisie: function (q) { return M().saisie(q, places(q)); },
    figure: function (q, zone) { M().figure(zone, q, 'milieux'); },
    aide: function (zone) { M().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
