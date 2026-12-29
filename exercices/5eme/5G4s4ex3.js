/*
 * 5G4s4ex3.js — « Calcul d’aire »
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
    id: '5G4s4ex3',
    titre: 'Calcul d’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'Tu as oublié de diviser par 2 !', trop: 'Pour un parallélogramme, on ne divise pas par 2 !', cote: 'Cette longueur est celle d’un côté penché, pas d’une hauteur !' },
    // Losange : demi-diagonales et côté dans un triangle de longueurs entières. cote : longueur d'un côté, donnée inutile.
    tirer: function (numero, alea) {
      const g = MEP.aires5.genre(numero, alea);
      if (g % 3 === 0) { const t = alea.un([[10, 8, 6], [17, 15, 8], [20, 16, 12], [13, 12, 5]]), q = { forme: 'losange', x: 2 * t[g === 3 ? 2 : 1], y: 2 * t[g === 3 ? 1 : 2] }; return g === 6 ? Object.assign(q, { cote: t[0] }) : q; }
      const q = MEP.aires5.tirerQuadrilatere(g, alea);
      if (g === 5) { const k = alea.entier(1, 3), d = Math.sqrt(k * (2 * q.h + k)), s = alea.entier(0, 1); q.cote = q.h + k; q.a = s ? d : 0; q.b = s ? 0 : d; }
      return q;
    },
    aire: function (q) { return MEP.decimal(MEP.aires5.double(q) * 5, 1); },
    pieges: function (q) {
      const l = q.forme === 'parallelogramme' ? [[exo.aire(q).fois('0,5'), 'trop']] : [[exo.aire(q).fois(2), 'moitie']];
      return q.cote && q.forme === 'parallelogramme' ? l.concat([[q.cote * q.g, 'cote']]) : l;
    },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      return MEP.aires5.calcul(q) + ' = ' + MEP.aires.texte(exo.aire(q)) + '. L’aire est ' + MEP.aires.cm2(exo.aire(q)) + '.' + (q.cote ? ' La longueur du côté penché, ' + MEP.aires.cm(q.cote) + ', ne sert pas.' : '');
    },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire de ce ' + MEP.aires5.NOMS[q.forme] + ' ?'), p('La figure n’est pas en vraie grandeur.', 'mode'), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const P = MEP.aires5, cm = MEP.aires.cm, c = P.contour(q), titre = P.NOMS[q.forme] + ' avec ses longueurs';
      const cote = q.cote ? [{ a: c[1], b: c[2], texte: cm(q.cote) }] : [];
      if (q.x) { P.feuille(zone, titre, Object.assign(P.losange(q, cm(q.x), cm(q.y)), { cotes: cote })); return; }
      const h = P.uneHauteur(c), cotes = [{ a: c[0], b: c[1], texte: cm(q.g) }];
      if (q.forme === 'trapeze') cotes.push({ a: c[2], b: c[3], texte: cm(q.p) });
      P.feuille(zone, titre, { contour: c, hauteurs: [Object.assign(h, { texte: cm(q.h) })], cotes: cotes.concat(cote) });
    },
    aide: function (zone) { MEP.aires5.aideQuadrilateres(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
