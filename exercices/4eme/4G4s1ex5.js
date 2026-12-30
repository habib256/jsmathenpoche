/*
 * 4G4s1ex5.js — « Nommer dans le triangle rectangle (bis) »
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
    id: '4G4s1ex5',
    titre: 'Nommer dans le triangle rectangle (bis)',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() { return MEP.g44.remarques; },
    get messages() { return MEP.g44.messages; },
    tirer: function (numero, alea) { return MEP.g44.vocabulaire(numero, alea); },
    verifier: function (q, r) { return MEP.g44.jugerCote(q, r); },
    solution: function (q) { return '[' + MEP.g44.cherche(q) + ']'; },
    autresJustes: function (q) { return MEP.g3.autresNoms([MEP.g44.cherche(q)]); },
    exemples: function (q) {
      const G = MEP.g44, k = function (s) { return '[' + s + ']'; };
      return [[G.cherche(q), 'ecriture'], [k(q.l[0] + q.l[0]), 'double']].concat(q.hyp ? [[k(G.adjacent(q)), 'droit']] : [[k(G.hypotenuse(q)), 'hyp'], [k(G.oppose(q)), 'oppose']]);
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Le triangle ' + MEP.g44.triangle(q) + ' est rectangle en ' + q.l[q.droit] + '. La figure apparaîtra après ta réponse.'), MEP.g44.demande(q, 'Nomme ', ' de ce triangle.'), MEP.html('p', {}, ['Réponse : ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort().concat('[', ']'); }, max: 4, majuscules: true },
    figure: function (q, zone) { // sans figure pendant la question ; elle apparaît une fois la question finie, réussie ou non
      zone.hidden = true;
      return { bloquer: function () { if (!zone.hidden) return; zone.hidden = false; MEP.g44.dessiner(zone, q, MEP.g44.cherche(q)); } };
    },
    explication: function (q) { return MEP.g44.expliquer(q); },
    aide: function (zone) {
      const t = MEP.g44.texte;
      zone.append(t('Sans figure, l’énoncé suffit. Tu peux aussi faire un dessin à main levée au brouillon.'), t('Exemple : KLM est un triangle rectangle en L.'),
        t('1. L’angle droit a pour sommet L. L’hypoténuse est le côté opposé : son nom ne contient pas la lettre L. C’est [KM].'),
        t('2. L’angle ^LMK^ a pour sommet M, la lettre du milieu. Ses côtés sont portés par [ML] et [MK]. [MK] est l’hypoténuse, donc le côté adjacent à l’angle ^LMK^ est [ML].'));
      MEP.g44.schema(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
