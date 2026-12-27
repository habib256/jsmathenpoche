/*
 * 6G8s5ex2.js — « Calculer une longueur avec le périmètre ou l’aire »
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
    id: '6G8s5ex2',
    titre: 'Calculer une longueur avec le périmètre ou l’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', double: 'As-tu pensé à diviser par 2 ?', carre: 'Cherche le nombre qui, multiplié par lui-même, donne l’aire !' },
    // [nom, longueur cherchée, donnée]. Dimensions entières de 2 à 10 mètres.
    questionsPosees: [['MNOP', 'long', 'P'], ['MNOP', 'larg', 'A'], ['QRST', 'larg', 'P'], ['QRST', 'long', 'A'], ['IJKL', 'long', 'P'], ['IJKL', 'larg', 'A'], ['ABCD', 'cote', 'P'], ['ABCD', 'cote', 'A'], ['EFGH', 'cote', 'P'], ['EFGH', 'cote', 'A']],
    tirer: function (numero, alea) {
      const m = exo.questionsPosees[numero - 1], e = function () { return MEP.nb(alea.entier(2, 10)); };
      const d = m[1] === 'cote' ? { long: e().texte() } : MEP.aires.deux(e);
      return Object.assign({ nom: m[0], cherche: m[1], donnee: m[2] }, d, m[1] === 'cote' ? { larg: d.long } : {});
    },
    attendu: function (q) { return q.cherche === 'larg' ? q.larg : q.long; },
    connue: function (q) { return q.cherche === 'larg' ? q.long : q.larg; },
    pieges: function (q) {
      if (q.cherche !== 'cote') return q.donnee === 'P' ? [[MEP.nb(exo.attendu(q)).fois(2), 'double']] : [];
      return q.donnee === 'A' ? [[MEP.aires.aire(q).divise(4), 'carre'], [MEP.aires.aire(q).divise(2), 'carre']] : [];
    },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return exo.attendu(q); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, a = A.aire(q).texte(), p = A.tour(q), x = exo.attendu(q), c = exo.connue(q), nom = q.cherche === 'larg' ? 'La largeur' : q.cherche === 'long' ? 'La longueur' : 'Le côté', fin = ' ' + nom + ' mesure ' + x + ' m.';
      if (q.cherche === 'cote') return q.donnee === 'P' ? 'Les quatre côtés sont égaux : ' + p.texte() + ' ÷ 4 = ' + x + '.' + fin : 'On cherche le nombre qui, multiplié par lui-même, donne ' + a + ' : ' + x + ' × ' + x + ' = ' + a + '.' + fin;
      if (q.donnee === 'A') return 'Longueur × largeur = ' + a + ', donc on divise : ' + a + ' ÷ ' + c + ' = ' + x + '.' + fin;
      return 'Longueur + largeur = moitié du périmètre = ' + p.texte() + ' ÷ 2 = ' + p.divise(2).texte() + '. Puis ' + p.divise(2).texte() + ' − ' + c + ' = ' + x + '.' + fin;
    },
    consigne: function (q, champ) {
      const A = MEP.aires, carre = q.cherche === 'cote', nom = { cote: 'côté', larg: 'largeur', long: 'longueur' };
      const donnee = q.donnee === 'P' ? 'de périmètre ' + A.tour(q).texte() + ' m' : 'd’aire ' + A.aire(q).texte() + ' m²';
      return [A.p((carre ? 'Le carré ' : 'Le rectangle ') + q.nom + ' a ' + (carre ? 'un côté inconnu. Il est ' + donnee + '.' : 'pour ' + (q.cherche === 'larg' ? 'longueur ' : 'largeur ') + exo.connue(q) + ' m. Il est ' + donnee + '.')),
        A.p([(carre ? 'Son côté mesure ' : 'Sa ' + nom[q.cherche] + ' mesure '), champ('reponse'), ' m.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Longueur en mètres' },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Écris la formule, puis remplace ce que tu connais.'), A.liste(['Périmètre du rectangle : la longueur et la largeur ajoutées font la moitié du périmètre. Périmètre 46 m et largeur 11 m : 46 ÷ 2 = 23, puis 23 − 11 = 12. La longueur est 12 m.',
        'Aire du rectangle : Longueur × largeur = aire. Aire 132 m² et largeur 11 m : 132 ÷ 11 = 12. La longueur est 12 m.', 'Périmètre du carré : 4 × côté = périmètre. On divise donc le périmètre par 4.', 'Aire du carré : côté × côté = aire. Exemple : 144 = 12 × 12, donc le côté mesure 12 m.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
