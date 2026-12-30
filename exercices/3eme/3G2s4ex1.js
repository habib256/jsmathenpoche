/*
 * 3G2s4ex1.js — « Écrire la relation (assisté) »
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
  const exo = {
    id: '3G2s4ex1',
    titre: 'Écrire la relation (assisté)',
    questions: 10,
    essais: 2,
    modules: MODULES,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    preparer: function (alea) { return { fn: alea.melange(['cos', 'cos', 'sin', 'sin', 'sin', 'sin', 'tan', 'tan', 'tan', 'tan']) }; }, // le cosinus, déjà vu en 4e, deux fois seulement
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = R.poser({ rang: numero, fn: R.serie(partie, 'fn', numero, alea, R.FONCTIONS), degres: R.angleFigure(alea) }, alea), haut = R.HAUT[q.fn], bas = R.BAS[q.fn];
      q.att = { a: K.longueur(q, haut, 'Premier côté'), b: K.longueur(q, bas, 'Deuxième côté'), n: K.longueur(q, haut, 'Numérateur'), d: K.longueur(q, bas, 'Dénominateur') };
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, majuscule = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
      return [R.p('Dans le triangle ' + q.t + ' rectangle en ' + q.n.C + ', pour l’angle ', R.chapeau(q, 'ABC'), ' :'),
        R.p(majuscule(R.COTE[R.HAUT[q.fn]]) + ' est [ ', champ('a'), ' ].'), R.p(majuscule(R.COTE[R.BAS[q.fn]]) + ' est [ ', champ('b'), ' ].'),
        R.p('Donc : ', R.egalite(q.fn, R.chapeau(q, 'ABC'), champ('n'), champ('d')))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, n = function (s) { return R.nom(q, s); };
      return R.lignes([['L’hypoténuse, opposée à l’angle droit, est [' + n('AB') + '].'], ['Pour l’angle ', R.chapeau(q, 'ABC'), ', le côté adjacent est [' + n('BC') + '] et le côté opposé est [' + n('AC') + '].'], [R.f(q.fn + '(' + R.ang(q, 'ABC') + ') = ' + R.quotientDe(q.fn, q)), '.']]);
    },
    // L'angle étudié n'est marqué d'emblée que pour les cinq premières questions.
    figure: function (q, zone) { const R = MEP.trigo3G2s4; return R.montrer(zone, function (z, o) { R.triangle(z, q, o); }, { arc: q.rang < 6 }, { arc: true }); },
    aide: function (zone) { MEP.trigo3G2s4.aideRapports(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
