/*
 * 5G4s4ex1.js — « Rectangle, carré »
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
    id: '5G4s4ex1',
    titre: 'Rectangle, carré',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { perimetre: 'Tu confonds avec le périmètre !' },
    tirer: function (numero, alea) { return Object.assign(exo.tirage(numero, alea), { numero: numero }); },
    tirage: function (numero, alea) {
      const e = alea.entier, carre = numero % 2 === 1;
      if (numero > 6) return Object.assign(MEP.aires.tirerMesure(alea, carre ? 'carre' : 'rectangle'), { mode: 'mesure' });
      const d = numero < 5 ? function () { return e(1, 10); } : function () { return MEP.decimal(e(15, 114), 1).texte(); };
      let l = numero < 3 ? alea.un([3, 5, 7]) : d(), L = l;
      if (!carre) do { if (numero > 2) l = d(); L = numero < 3 ? 2 * e(2, 5) : d(); } while (MEP.nb(l).compare(L) >= 0);
      return { forme: carre ? 'carre' : 'rectangle', mode: numero < 3 ? 'quadrillage' : 'cotes', larg: String(l), long: String(L) };
    },
    regle: function (q) { return q.mode === 'mesure'; },
    verifier: function (q, r) { return MEP.aires5.mixte.verifier(q, r); },
    solution: function (q) { return MEP.saisi(MEP.aires5.mixte.aire(q)); },
    textes: function (q) { return MEP.aires5.mixte.textes(q); },
    etapes: function (q) { return MEP.aires5.mixte.etapes(q); },
    explication: function (q) { return MEP.aires5.mixte.explication(q); },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire de ce ' + (q.forme === 'carre' ? 'carré' : 'rectangle') + ' ?'), MEP.aires5.mixte.note(q), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 4 ? ['calculatrice'] : []; }, // comme dans l’original
    figure: function (q, zone) { return MEP.aires5.mixte.figure(q, zone); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.liste(['Aire du rectangle = Longueur × largeur. Exemple : 13 × 4 = 52, donc 52 cm².', 'Aire du carré = côté × côté. Exemple : 12 × 12 = 144, donc 144 cm².', 'Le périmètre est la longueur du tour, en cm. L’aire est la mesure de la surface, en cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
