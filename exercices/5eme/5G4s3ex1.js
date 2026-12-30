/*
 * 5G4s3ex1.js — « Triangle rectangle »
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
    id: '5G4s3ex1',
    titre: 'Triangle rectangle',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'Tu as oublié de diviser par 2 !' },
    // Quadrillage (questions 1 à 3), longueurs entières, longueurs décimales, puis longueurs à mesurer.
    tirer: function (numero, alea) { return Object.assign(exo.tirage(numero, alea), { numero: numero }); },
    tirage: function (numero, alea) {
      const e = alea.entier, c = function (l, L) { let a, b; do { a = l(); b = L(); } while (MEP.nb(a).compare(b) >= 0); return { forme: 'triangle', mode: numero < 4 ? 'quadrillage' : 'cotes', larg: String(a), long: String(b) }; };
      if (numero < 4) return c(function () { return alea.un([3, 5]); }, function () { return 2 * e(3, 6); });
      if (numero < 7) return c(function () { return 2 * e(1, 4); }, function () { return e(1, 15); });
      if (numero < 9) { const d = function () { return MEP.decimal(e(15, 114), 1).texte(); }; return c(d, d); }
      return Object.assign(MEP.aires.tirerMesure(alea, 'triangle'), { mode: 'mesure' });
    },
    regle: function (q) { return q.mode === 'mesure'; },
    verifier: function (q, r) { return MEP.aires5.mixte.verifier(q, r); },
    solution: function (q) { return MEP.saisi(MEP.aires5.mixte.aire(q)); },
    textes: function (q) { return MEP.aires5.mixte.textes(q); },
    etapes: function (q) { return MEP.aires5.mixte.etapes(q); },
    explication: function (q) { return MEP.aires5.mixte.explication(q); },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire de ce triangle rectangle ?'), MEP.aires5.mixte.note(q), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 6 ? ['calculatrice'] : []; }, // comme dans l’original
    figure: function (q, zone) { return MEP.aires5.mixte.figure(q, zone); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Un triangle rectangle est la moitié d’un rectangle. Les deux côtés de l’angle droit sont la longueur et la largeur de ce rectangle.'));
      MEP.aires5.schema(zone, 'Triangle rectangle, moitié d’un rectangle', { contour: [[0, 0], [9, 4], [0, 4]], droits: [[[0, 4], [0, 0], [9, 4]]], pointilles: [[[0, 0], [9, 0]], [[9, 0], [9, 4]]], cotes: [{ a: [0, 4], b: [9, 4], texte: 'b' }, { a: [0, 0], b: [0, 4], texte: 'h' }] });
      zone.append(A.liste(['Aire du triangle rectangle = b × h ÷ 2.', 'Exemple : b = 13 cm et h = 4 cm. 13 × 4 ÷ 2 = 52 ÷ 2 = 26, donc 26 cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
