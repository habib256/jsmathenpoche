/*
 * 6G7volumes.js — conversions de volumes et de capacités (6G7, série 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « exercices/communs/6N1decimaux », qui vérifie et corrige les conversions.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, D = MEP.decimaux, C = D.conversion;
  const CUBE = '³';

  // [symbole, rang] : un rang vaut dix fois le précédent ; le mètre cube (ou le kilolitre) est au rang 0.
  const VOLUMES = ['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'].map(function (u, i) { return [u + CUBE, 3 * i - 9]; });
  const CAPACITES = ['mL', 'cL', 'dL', 'L', 'daL', 'hL', 'kL'].map(function (u, i) { return [u, i - 6]; });

  const V = MEP.volumes = {
    VOLUMES: VOLUMES, CAPACITES: CAPACITES,
    // Entier de n chiffres dont le premier et le dernier ne sont pas nuls ; ceux du milieu peuvent l'être.
    chiffres: function (n, alea) {
      if (n === 1) return alea.entier(1, 9);
      let t = String(alea.entier(1, 9));
      for (let i = 2; i < n; i++) t += n === 4 && alea.entier(0, 1) ? '0' : alea.entier(0, 9); // quatre chiffres : zéros plus fréquents
      return Number(t + alea.entier(1, 9));
    },
    question: function (entier, puissance, de, vers) { return { nombre: D.decaler(entier, puissance).texte(0, false), de: de, vers: vers }; },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    // Même unité de part et d'autre (1 mL = 1 cm³) : recopier le nombre est juste.
    exemples: function (q) { return D.malEcrits(C.resultat(q)).concat([[MEP.saisi(D.decaler(C.resultat(q), 1)), 'faux'], [MEP.saisi(D.decaler(C.resultat(q), -1)), 'faux']]); },
    explication: function (q) { return q.de[1] === q.vers[1] ? 'On a ' + MEP.nb(q.nombre).texte() + ' ' + q.de[0] + ' = ' + MEP.nb(q.nombre).texte() + ' ' + q.vers[0] + ' : le nombre ne change pas.' : C.explication(q); },

    // Tableau d'exemple. entetes : [[[texte, colonnes], …], …] ; un chiffre par colonne, virgule après la colonne indiquée.
    tableau: function (entetes, chiffres, virgule) {
      const h = MEP.html, bord = 'border:2px solid #1c4f78;padding:4px 0;text-align:center;', debuts = [];
      entetes[0].reduce(function (s, c) { debuts.push(s); return s + c[1]; }, 0);
      return h('table', { style: 'border-collapse:collapse;table-layout:fixed;width:100%;max-width:540px;margin:10px 0' }, entetes.map(function (l) {
        return h('tr', {}, l.map(function (c) { return h('th', { colspan: c[1], style: bord + 'background:#dce9f5' }, c[0]); }));
      }).concat(h('tr', {}, chiffres.map(function (c, i) {
        return h('td', { style: bord + (debuts.indexOf(i) < 0 ? 'border-left:1px dashed #1c4f78;' : '') + 'font-weight:bold;height:1.6em' }, c + (i === virgule ? ',' : ''));
      }))));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
