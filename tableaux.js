/*
 * tableaux.js — tableaux à lire ou à compléter, tableaux de proportionnalité
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.tableauDonnees(lignes, options)       lignes de cellules : texte, nombre, nœud, ou champ('nom')
//   options : entetes 'ligne' (la première), 'colonne', 'deux' (défaut) ou 'aucun' ; titre ; grises [[ligne, colonne], …] ;
//             debout: true : lignes et colonnes échangées, pour un tableau trop large à côté d'une figure (380 px)
// MEP.tableauProportionnel(lignes, options) deux lignes de grandeurs, avec leurs flèches :
//   options : gauche (de haut en bas), droite (de bas en haut) : ce qui multiplie, texte ou nœud (MEP.fraction, champ…)
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.tableauDonnees = function (lignes, options) {
    const h = MEP.html, o = options || {}, e = o.entetes || 'deux', gris = (o.grises || []).map(String);
    if (o.debout) {
      const inverse = { ligne: 'colonne', colonne: 'ligne' };
      return MEP.tableauDonnees(lignes[0].map(function (c, j) { return lignes.map(function (l) { return l[j]; }); }),
        { titre: o.titre, entetes: inverse[e] || e, grises: (o.grises || []).map(function (g) { return [g[1], g[0]]; }) });
    }
    return h('table', { 'class': 'tableau donnees' }, (o.titre ? [h('caption', {}, o.titre)] : []).concat(lignes.map(function (l, i) {
      return h('tr', {}, l.map(function (c, j) {
        const titre = i === 0 && (e === 'ligne' || e === 'deux') || j === 0 && (e === 'colonne' || e === 'deux');
        const attributs = { 'class': gris.indexOf(i + ',' + j) >= 0 ? 'grise' : '' };
        if (titre) attributs.scope = i === 0 && e !== 'colonne' ? 'col' : 'row';
        return h(titre ? 'th' : 'td', attributs, typeof c === 'number' ? String(c) : c);
      }));
    })));
  };

  const fleche = function (haut) { // courbe d'une ligne à l'autre ; haut : la pointe est en haut
    const s = MEP.svg('svg', { viewBox: '0 0 30 100', 'class': 'fleche-tableau', 'aria-hidden': 'true' });
    MEP.svg('path', { d: 'M4 20Q34 50 4 80' + (haut ? 'M14 18L4 20L9 29' : 'M14 82L4 80L9 71') }, s);
    return s;
  };
  MEP.tableauProportionnel = function (lignes, options) {
    const h = MEP.html, o = options || {}, morceaux = [];
    const cote = function (contenu, gauche) {
      const f = fleche(!gauche), texte = h('span', { 'class': 'coefficient', 'aria-label': gauche ? 'de la première ligne à la seconde' : 'de la seconde ligne à la première' }, ['× '].concat(contenu));
      if (gauche) f.setAttribute('class', 'fleche-tableau inverse');
      return h('div', { 'class': 'cote' }, gauche ? [texte, f] : [f, texte]);
    };
    if (o.gauche) morceaux.push(cote(o.gauche, true));
    morceaux.push(MEP.tableauDonnees(lignes, { entetes: 'colonne', grises: o.grises }));
    if (o.droite) morceaux.push(cote(o.droite, false));
    return h('div', { 'class': 'proportionnel' }, morceaux);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
