/*
 * 6G8s4ex2.js — « Longueur du cercle »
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
    id: '6G8s4ex2',
    titre: 'Longueur du cercle',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', dixieme: 'Il faut arrondir au mm le plus proche, c’est-à-dire au dixième de centimètre !' },
    messages: { faux: 'Faux !', arrondi: 'Oui, mais ce n’est pas le bon arrondi !', double: 'As-tu confondu le rayon et le diamètre ?' },
    // Diamètre ou rayon donné, entier puis décimal.
    tirer: function (numero, alea) {
      const rayon = numero > 2 && numero < 6 || numero > 7;
      return { rayon: rayon, donne: (numero < 6 ? MEP.nb(alea.entier(1, 10)) : MEP.decimal(alea.entier(15, rayon ? 64 : 114), 1)).texte() };
    },
    diametre: function (q) { return MEP.nb(q.donne).fois(q.rayon ? 2 : 1).texte(); },
    verifier: function (q, r) { return MEP.aires.verifierCercle(r, exo.diametre(q), q.rayon); },
    solution: function (q) { return MEP.saisi(MEP.aires.cercle(exo.diametre(q))); },
    exemples: function (q) { return MEP.aires.exemplesCercle(exo.diametre(q), q.rayon); },
    explication: function (q) { return MEP.aires.calculCercle(exo.diametre(q), q.rayon ? q.donne : ''); },
    consigne: function (q, champ) {
      const A = MEP.aires;
      return [A.p('Quelle est la longueur de ce cercle, de ' + (q.rayon ? 'rayon ' : 'diamètre ') + A.cm(q.donne) + ' ?'), A.p('Prends π ≈ ' + A.PI + ' et arrondis au millimètre le plus proche.'), A.p(['Longueur ≈ ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Longueur du cercle en centimètres' },
    // Le dessin grandit avec le cercle, sans être à l'échelle.
    dessiner: function (zone, rayon, texte, r, classe) {
      const A = MEP.aires, svg = A.feuille(zone, 400, 330, 'Cercle de ' + (rayon ? 'rayon ' : 'diamètre ') + texte, classe), c = [200, 165], a = [rayon ? 200 : 200 - r, 165];
      MEP.svg('circle', { 'class': 'forme', cx: c[0], cy: c[1], r: r }, svg);
      A.trait(svg, a, [200 + r, 165]);
      MEP.svg('path', { 'class': 'trait', d: 'M194 159l12 12M206 159l-12 12' }, svg);
      A.cartouche(svg, (a[0] + 200 + r) / 2, 143, texte);
      return svg;
    },
    figure: function (q, zone) { exo.dessiner(zone, q.rayon, MEP.aires.cm(q.donne), 75 + 6 * Number(MEP.nb(exo.diametre(q)).arrondi(0).entier) * .6); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.liste(['Longueur du cercle = π × diamètre.', 'Le diamètre est le double du rayon : longueur du cercle = 2 × π × rayon.', 'Le nombre π a une infinité de décimales. On calcule avec une valeur approchée : π ≈ ' + A.PI + '.',
        'Exemple : le diamètre mesure 15 cm. ' + A.PI + ' × 15 = ' + MEP.nb(A.PI).fois(15).texte() + '. Au millimètre le plus proche, la longueur est ≈ 47,1 cm.',
        'Un millimètre est un dixième de centimètre : on garde un seul chiffre après la virgule. Regarde le chiffre suivant : à partir de 5, on arrondit au-dessus.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
