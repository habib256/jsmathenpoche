/*
 * tableau-unites.js — outils : tableau des nombres décimaux et tableaux de conversion à remplir
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.outils : 'tableau-decimaux', 'conversion-longueurs', 'conversion-masses' (et capacités), 'conversion-capacites',
// 'conversion-aires' (deux colonnes par unité), 'conversion-volumes' (trois colonnes, avec les capacités).
// L'élève y écrit les chiffres ; rien n'est vérifié, c'est un brouillon.
// Conversion : la touche « , » met la virgule après le chiffre touché ou qui vient d'être écrit ; il n'y en a qu'une, elle se déplace.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const FENETRE = 15; // colonnes montrées à la fois : au-delà, deux boutons font défiler les groupes de colonnes
  const TROIS = String.fromCharCode(179), DEUX = String.fromCharCode(178);
  MEP.outils = MEP.outils || {};

  // t.groupes : [nombre de colonnes, titres (un par ligne d'en-tête), noms des colonnes]
  const outil = function (nom, t) {
    t.colonnes = t.groupes.reduce(function (n, g) { return n + g[0]; }, 0);
    MEP.outils[nom] = { titre: t.titre, tableau: t, creer: function (zone) { return creer(zone, t); } };
  };

  function creer(zone, t) {
    const h = MEP.html, champs = {}, ordre = [], cellules = t.groupes.map(function () { return []; });
    t.groupes.forEach(function (g, i) { for (let j = 0; j < g[0]; j++) {
      const n = 'c' + ordre.length;
      ordre.push(n);
      champs[n] = { max: 1, classe: 'chiffre', virgule: !t.fixe, etiquette: g[2][j] };
      cellules[i].push(n);
    } });
    let ou = '';
    const saisie = MEP.saisies.champs({ touches: t.fixe ? MEP.TOUCHES.entier : MEP.TOUCHES.decimal, champs: champs, ordre: ordre, avance: true }, null, function () {
      const r = saisie.lire(), avec = ordre.filter(function (n) { return r[n].indexOf(',') >= 0; });
      if (avec.length > 1) saisie.ecrire(ou, r[ou].replace(',', '')); // la virgule se déplace
      ou = avec.filter(function (n) { return avec.length < 2 || n !== ou; })[0] || '';
    });
    const parGroupe = t.groupes.map(function () { return []; }); // cellules à cacher ensemble
    const ligne = function (faire) { return h('tr', {}, [].concat.apply([], t.groupes.map(function (g, i) { const l = faire(g, i); parGroupe[i] = parGroupe[i].concat(l); return l; }))); };
    const table = h('table', { 'class': 'numeration unites' }, t.groupes[0][1].map(function (x, k) {
      return ligne(function (g) { return [h('th', { colspan: g[0], 'class': 'fin-classe' }, g[1][k])]; });
    }).concat(t.capacites ? ligne(function (g, i) { return CDU.map(function (r, j) { return h('th', { 'class': j === 2 ? 'fin-classe' : '' }, t.capacites[3 * i + j - 11] || ''); }); }) : [], t.fixe ? ligne(function (g) { return g[2].map(function (n, j) { return h('th', { 'class': 'debout' + (j === g[0] - 1 ? ' fin-classe' : '') }, h('span', {}, n)); }); }) : [],
      ligne(function (g, i) { return cellules[i].map(function (n, j) { return h('td', { 'class': (j === g[0] - 1 ? 'fin-classe' : '') + (n === t.fixe ? ' virgule-fixe' : '') }, saisie.elements[n]); }); })));

    /* Colonnes montrées */
    let debut = t.debut || 0, fin = 0;
    const etendue = function (d) { let n = 0, f = d; while (f < t.groupes.length && n + t.groupes[f][0] <= FENETRE) n += t.groupes[f++][0]; return f; };
    const bouton = function (texte, nom, sens) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': nom, clic: function () { montrer(debut + sens); suivre(true); } }, texte); };
    const gauche = bouton('◄', 'Colonnes de gauche', -1), droite = bouton('►', 'Colonnes de droite', 1);
    const montrer = function (d) {
      debut = d;
      fin = etendue(d);
      parGroupe.forEach(function (l, i) { l.forEach(function (c) { c.hidden = i < debut || i >= fin; }); });
      gauche.disabled = !debut;
      droite.disabled = fin === t.groupes.length;
    };
    const groupeDe = function (n) { return cellules.findIndex(function (l) { return l.indexOf(n) >= 0; }); };
    // La case active reste visible : on montre ses colonnes, ou (après ◄ ►) on active une case montrée.
    const suivre = function (boutons) {
      const e = table.querySelector('.champ.actif'), g = e ? groupeDe(e.getAttribute('data-champ')) : -1;
      if (g < 0 || g >= debut && g < fin) return;
      if (boutons === true) { saisie.elements[cellules[g < debut ? debut : fin - 1][0]].firstChild.focus(); return; }
      let d = debut;
      if (g < debut) d = g; else while (etendue(d) <= g) d++;
      montrer(d);
    };
    montrer(debut);
    zone.append(table, h('div', { 'class': 'commandes', style: 'align-items:center' }, (t.colonnes > FENETRE ? [gauche, droite] : []).concat(
      h('span', { 'class': 'mode' }, t.fixe ? 'Touche une case, puis écris un chiffre. La virgule est après les unités.' : 'Un chiffre par case. La touche « , » place la virgule après le chiffre choisi.'))), saisie.bloc);
    if (saisie.bloc) saisie.bloc.addEventListener('click', function () { suivre(); });
    saisie.elements[cellules[debut][0]].firstChild.focus();
    return function (e) { const pris = saisie.clavier(e); suivre(); return pris; };
  }

  /* ---------- Les tableaux ---------- */

  const CDU = ['centaines', 'dizaines', 'unités'];
  const classe = function (nom, de) { return [3, [nom], CDU.map(function (r) { return de ? r + ' de ' + de : r; })]; };
  outil('tableau-decimaux', { titre: 'Tableau des nombres décimaux', fixe: 'c11', debut: 1, groupes: [classe('milliards', 'milliards'), classe('millions', 'millions'), classe('mille', 'mille'), classe('unités', ''),
    [3, ['partie décimale'], ['dixièmes', 'centièmes', 'millièmes']], [3, ['partie décimale'], ['dix-millièmes', 'cent-millièmes', 'millionièmes']], [2, ['(suite)'], ['dix-millionièmes', 'cent-millionièmes']]] });

  // Une colonne par unité ; des colonnes sans nom, à gauche et à droite, pour les nombres qui dépassent.
  const simple = function (titre, lignes) {
    const vide = function (nom) { return [1, lignes.map(function () { return ''; }), [nom]]; }, plus = vide('colonne plus grande'), moins = vide('colonne plus petite');
    return { titre: titre, groupes: [plus].concat(lignes[0].map(function (u, i) {
      const noms = lignes.map(function (l) { return l[i]; });
      return [1, noms, [noms.filter(Boolean).join(' ou ') || 'colonne sans nom']];
    }), [moins, moins, moins]) };
  };
  const METRES = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], LITRES = ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'];
  outil('conversion-longueurs', simple('Tableau de conversion des longueurs', [METRES]));
  outil('conversion-capacites', simple('Tableau de conversion des capacités', [LITRES]));
  outil('conversion-masses', simple('Tableau de conversion des masses et des capacités', [['t', 'q', '', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['', '', ''].concat(LITRES)]));
  outil('conversion-aires', { titre: 'Tableau de conversion des aires', groupes: METRES.map(function (u) { return [2, [u + DEUX], ['dizaines de ' + u + DEUX, 'unités de ' + u + DEUX]]; }) });
  // 1 m³ = 1 kL, 1 dm³ = 1 L, 1 cm³ = 1 mL : les capacités ont une colonne chacune, sous les volumes.
  outil('conversion-volumes', { titre: 'Tableau de conversion des volumes', debut: 2, groupes: METRES.map(function (u, i) {
    return [3, [u + TROIS], CDU.map(function (r, j) { const k = 3 * i + j - 11, l = LITRES[k]; return r + ' de ' + u + TROIS + (l ? ', ' + l : ''); })];
  }), capacites: LITRES });

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
