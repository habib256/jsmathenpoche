/*
 * 5G4s3ex4.js — « Calcul d’aire »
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
    id: '5G4s3ex4',
    titre: 'Calcul d’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'Tu as oublié de diviser par 2 !', autre: 'Cette hauteur n’est pas relative à cette base !' },
    // paire : 0 pour [AB], 1 pour [AC], 2 pour [BC] ; bases : les trois côtés sont donnés avec une seule hauteur, sinon l'inverse.
    tirer: function (numero, alea) { return Object.assign(MEP.aires5.tirerObtus(alea), { paire: [1, 0, 2][numero % 3], bases: numero < 6 }); },
    mesures: function (q) { const m = MEP.aires5.obtus(q); return { b: m.cotes, h: m.hauteurs }; },
    aire: function (q, i, j) { const m = exo.mesures(q); return MEP.decimal(m.b[i === undefined ? q.paire : i] * m.h[j === undefined ? q.paire : j] * 5, 3); },
    pieges: function (q) {
      const l = [[exo.aire(q).fois(2), 'moitie']];
      [0, 1, 2].forEach(function (i) { if (i !== q.paire) l.push([q.bases ? exo.aire(q, i, q.paire) : exo.aire(q, q.paire, i), 'autre']); });
      return l;
    },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, P = MEP.aires5, m = exo.mesures(q), b = P.mm(m.b[q.paire]), h = P.mm(m.h[q.paire]);
      return 'La base de ' + A.cm(b) + ' et la hauteur de ' + A.cm(h) + ' sont perpendiculaires : elles vont ensemble. Aire = b × h ÷ 2 = ' + b.texte() + ' × ' + h.texte() + ' ÷ 2 = ' + b.fois(h).texte() + ' ÷ 2 = ' + exo.aire(q).texte() + '. L’aire est ' + A.cm2(exo.aire(q)) + '.';
    },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire de ce triangle ?'), p('La figure n’est pas en vraie grandeur.', 'mode'), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const m = exo.mesures(q), cm = MEP.aires5.cm, un = function (l, toutes, rien) { return l.map(function (n, i) { return toutes || i === q.paire ? cm(n) : rien; }); };
      MEP.aires5.dessinerObtus(zone, q, { cotes: un(m.b, q.bases, ''), hauteurs: un(m.h, !q.bases, null) }, 'Triangle avec des longueurs de côtés et de hauteurs');
    },
    aide: function (zone) { MEP.aires5.aideTriangle(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
