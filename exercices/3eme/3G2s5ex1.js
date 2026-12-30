/*
 * 3G2s5ex1.js — « Triangle complet »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  // Triangles rectangles à côtés entiers : hypoténuse, puis les deux autres côtés. Les mesures arrondies à l'unité y sont les mêmes
  // par tous les chemins, dans les deux sens (sinus, cosinus, tangente, Pythagore, valeur exacte ou arrondie).
  const TRIPLETS = [[5, 4, 3], [10, 8, 6], [17, 15, 8], [26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16], [40, 32, 24]];
  const exo = {
    id: '3G2s5ex1',
    titre: 'Triangle complet',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    // AB : hypoténuse. Données : 1 : AB et BC ; 2 : AC et BC ; 3 : AB et l'angle en B ; 4 : BC et l'angle en B ; 5 : AC et l'angle en B.
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4;
      return R.nouveau(partie, function () {
        const p = alea.un(TRIPLETS), c = alea.entier(0, 1) ? p : [p[0], p[2], p[1]], m = MEP.saisi(MEP.reel('acos(' + c[1] + '/' + c[0] + ')').arrondi(0));
        const q = R.poser({ cle: c[0], rang: numero, c: c, m: Number(m), degres: Math.acos(c[1] / c[0]) * 180 / Math.PI }, alea), att = {};
        const longueur = function (s, v) { att[s] = K.resultat(String(v), 0, 'Longueur ' + R.nom(q, s)); };
        if (numero === 2 || numero > 3) longueur('AB', c[0]);
        if (numero === 3 || numero === 5) longueur('BC', c[1]);
        if (numero === 1 || numero === 3 || numero === 4) longueur('AC', c[2]);
        if (numero < 3) att.B = K.resultat('acos(' + c[1] + '/' + c[0] + ')', 0, 'Angle de sommet ' + q.n.B);
        att.A = K.resultat(numero < 3 ? 'asin(' + c[1] + '/' + c[0] + ')' : String(90 - q.m), 0, 'Angle de sommet ' + q.n.A);
        q.att = att;
        return q;
      });
    },
    connus: function (q) { return ['AB', 'BC', 'AC', 'A', 'B'].filter(function (s) { return !q.att[s]; }); },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, nom = function (s) { return s.length === 1 ? R.ang(q, s === 'A' ? 'BAC' : 'ABC') : R.nom(q, s); }, valeur = exo.valeurs(q);
      const donnees = exo.connus(q).map(function (s) { return R.f(nom(s) + ' = ' + valeur[s] + (s.length === 1 ? '"°"' : ' "cm"')); });
      return [R.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + ', avec ', donnees[0], ' et ', donnees[1], '. Trouve toutes les mesures qui manquent, à l’unité près.')]
        .concat(Object.keys(q.att).map(function (s) { return R.p(s.length === 1 ? R.chapeau(q, s === 'A' ? 'BAC' : 'ABC') : R.nom(q, s), ' : ', champ(s), s.length === 1 ? '°' : ' cm'); }));
    },
    valeurs: function (q) { return { AB: q.c[0], BC: q.c[1], AC: q.c[2], B: q.m, A: 90 - q.m }; },
    explication: function (q) {
      const R = MEP.trigo3G2s4, n = function (s) { return R.nom(q, s); }, c = q.c, m = q.m, v = exo.valeurs(q), A = R.ang(q, 'BAC'), B = R.ang(q, 'ABC'), l = [], pythagore = function (x, y, signe) { return ['Théorème de Pythagore : ', R.f(n(x) + '² = ' + n(y) + '²' + signe + n('BC') + '² = ' + v[y] + '²' + signe + v.BC + '² = ' + v[x] * v[x]), ', donc ', R.f(n(x) + ' = ' + v[x]), '.']; };
      if (q.rang === 1) l.push(pythagore('AC', 'AB', '−'), [R.f('cos(' + B + ') = ' + n('BC') + '/' + n('AB') + ' = ' + c[1] + '/' + c[0]), ', donc ', R.f(B + ' ≈ ' + m + '"°"'), '.']);
      if (q.rang === 2) l.push(pythagore('AB', 'AC', '+'), [R.f('tan(' + B + ') = ' + n('AC') + '/' + n('BC') + ' = ' + c[2] + '/' + c[1]), ', donc ', R.f(B + ' ≈ ' + m + '"°"'), '.']);
      if (q.rang === 3) l.push([R.f(n('BC') + ' = ' + n('AB') + '×cos(' + m + ') = ' + c[0] + '×cos(' + m + ') ≈ ' + c[1]), '.'], [R.f(n('AC') + ' = ' + n('AB') + '×sin(' + m + ') = ' + c[0] + '×sin(' + m + ') ≈ ' + c[2]), '.']);
      if (q.rang === 4) l.push([R.f(n('AB') + ' = ' + n('BC') + '/cos(' + m + ') = ' + c[1] + '/cos(' + m + ') ≈ ' + c[0]), '.'], [R.f(n('AC') + ' = ' + n('BC') + '×tan(' + m + ') = ' + c[1] + '×tan(' + m + ') ≈ ' + c[2]), '.']);
      if (q.rang === 5) l.push([R.f(n('AB') + ' = ' + n('AC') + '/sin(' + m + ') = ' + c[2] + '/sin(' + m + ') ≈ ' + c[0]), '.'], [R.f(n('BC') + ' = ' + n('AC') + '/tan(' + m + ') = ' + c[2] + '/tan(' + m + ') ≈ ' + c[1]), '.']);
      l.push(['Les angles aigus sont complémentaires : ', R.f(A + (q.rang < 3 ? ' ≈ ' : ' = ') + '90−' + m + ' = ' + (90 - m)), ' (en degrés).']);
      return R.lignes(l);
    },
    // Les mesures cherchées sont remplacées par « ? » ; elles apparaissent à la correction.
    figure: function (q, zone) {
      const R = MEP.trigo3G2s4, v = exo.valeurs(q);
      return R.montrer(zone, function (z, tout) {
        const dire = function (s) { return tout || !q.att[s] ? s.length === 1 ? v[s] + '°' : v[s] + ' cm' : '?'; };
        MEP.cos4G4.figure(z, q, { titre: 'Triangle ' + q.t + ' rectangle en ' + q.n.C, points: MEP.cos4G4.rectangle(q.degres, 10), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote,
          angles: [['ABC', dire('B')], ['BAC', dire('A')]], mesures: [['AB', dire('AB'), 'C'], ['BC', dire('BC'), 'A'], ['AC', dire('AC'), 'B']] });
      }, false, true);
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        'Deux côtés connus : le théorème de Pythagore donne le troisième, et un cosinus, un sinus ou une tangente donne un angle.',
        'Un côté et un angle connus : cherche une relation où un seul nombre est inconnu.',
        ['Les deux angles aigus sont complémentaires. Exemple : si ', R.f('ang(DFG) = 35"°"'), ', alors ', R.f('ang(DGF) = 90−35 = 55'), ' (en degrés).']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
