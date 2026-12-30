/*
 * 3N8s4ex4.js — « Tracer la représentation graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const exo = {
    id: '3N8s4ex4',
    titre: 'Tracer la représentation graphique',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'tableaux', 'expressions', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return Object.assign(A().remarques(), { vide: 'Il faut commencer par remplir le tableau de valeurs !', incomplet: 'Le tableau de valeurs est incomplet !' }); },
    get messages() { return A().messages(['t1', 't2', 'trace']); },
    // Questions 1 et 2 : x est donné ; ensuite, l'élève choisit deux valeurs de x. Questions 6 à 10 : coefficient fractionnaire.
    preparer: function (alea) { return A().preparerDroites(alea); },
    tirer: function (numero, alea, partie) { return A().tirerDroite(numero, alea, partie, false); },
    aide: function (zone) {
      const s = MEP.systemes3N4, d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      s.aide(zone, ['La représentation graphique d’une fonction linéaire est une droite qui passe par l’origine du repère : deux points suffisent pour la tracer.', 'Exemple : $g(x) = 3/4x$. On choisit des valeurs de $x$ qui donnent des images faciles à placer, par exemple 0 et 4 :', '$g(0) = 3/4×0 = 0$ et $g(4) = 3/4×4 = 3$']);
      zone.append(MEP.tableauDonnees([[MEP.formule('x'), '0', '4'], [MEP.formule('g(x)'), '0', '3']], { entetes: 'colonne' }), d);
      MEP.dessinerRepere(d, { x: { min: -2, max: 6, nom: 'x' }, y: { min: -4, max: 4, nom: 'y' }, norme: true, objets: [['droite', '3/4', 0, '(d)'], ['point', 0, 0, 'A'], ['point', 4, 3, 'B']] });
      zone.append(MEP.html('p', {}, 'On place les points A(0 ; 0) et B(4 ; 3), puis on trace la droite (AB). Pour une fraction, essaie comme valeur de x un multiple du dénominateur.'));
    }
  };
  // Le reste est commun aux deux exercices « Tracer la représentation graphique » : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'consigne', 'explication', 'saisie', 'figure'].forEach(function (nom) {
    exo[nom] = function () { return MEP.affines3N8s4.droite[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
