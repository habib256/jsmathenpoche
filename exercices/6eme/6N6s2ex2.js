/*
 * 6N6s2ex2.js — « Compléter un tableau »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Cases du tableau : ligne puis colonne ; ligne 3 et colonne 3 : les totaux.
  const CASES = ['11', '12', '13', '21', '22', '23', '31', '32', '33'];
  const TABLEAUX = [
    { lignes: ['Externes', 'Demi-pensionnaires', 'Total'], colonnes: ['6e1', '6e2', 'Total'], fixe: 'colonnes',
      quoi: { 11: 'd’élèves externes en 6e1', 12: 'd’élèves externes en 6e2', 13: 'total d’élèves externes', 21: 'd’élèves demi-pensionnaires en 6e1', 22: 'd’élèves demi-pensionnaires en 6e2', 23: 'total d’élèves demi-pensionnaires', 31: 'total d’élèves en 6e1', 32: 'total d’élèves en 6e2', 33: 'total d’élèves dans ces deux classes' } },
    { lignes: ['Bords arrondis', 'Bords droits', 'Total'], colonnes: ['Bleus', 'Rouges', 'Total'], fixe: 'colonnes',
      quoi: { 11: 'd’objets bleus à bords arrondis', 12: 'd’objets rouges à bords arrondis', 13: 'total d’objets à bords arrondis', 21: 'd’objets bleus à bords droits', 22: 'd’objets rouges à bords droits', 23: 'total d’objets à bords droits', 31: 'total d’objets bleus', 32: 'total d’objets rouges', 33: 'total d’objets' } },
    { lignes: ['6e1', '6e2', 'Total'], colonnes: ['Filles', 'Garçons', 'Total'], fixe: 'lignes',
      quoi: { 11: 'de filles en 6e1', 12: 'de garçons en 6e1', 13: 'total d’élèves en 6e1', 21: 'de filles en 6e2', 22: 'de garçons en 6e2', 23: 'total d’élèves en 6e2', 31: 'total de filles', 32: 'total de garçons', 33: 'total d’élèves dans ces deux classes' } },
    { lignes: ['Entreprise A', 'Entreprise B', 'Total'], colonnes: ['Hommes', 'Femmes', 'Total'], fixe: 'colonnes',
      quoi: { 11: 'd’hommes dans l’entreprise A', 12: 'de femmes dans l’entreprise A', 13: 'total d’employés dans l’entreprise A', 21: 'd’hommes dans l’entreprise B', 22: 'de femmes dans l’entreprise B', 23: 'total d’employés dans l’entreprise B', 31: 'total d’hommes', 32: 'total de femmes', 33: 'total d’employés dans ces deux entreprises' } }
  ];
  // Six sommes : deux cases et leur total.
  const SOMMES = [['11', '12', '13'], ['21', '22', '23'], ['31', '32', '33'], ['11', '21', '31'], ['12', '22', '32'], ['13', '23', '33']];
  // Plus courte suite de calculs qui mène des cases connues à la case cherchée : [[case, somme], …], ou null.
  const chemin = function (connues, cible) {
    let etats = [{ c: connues, l: [] }];
    for (let n = 0; n < 5; n++) {
      const suite = [];
      for (let k = 0; k < etats.length; k++) for (let j = 0; j < 6; j++) {
        const s = SOMMES[j], m = s.filter(function (x) { return etats[k].c.indexOf(x) < 0; });
        if (m.length !== 1) continue;
        const l = etats[k].l.concat([[m[0], s]]);
        if (m[0] === cible) return l;
        suite.push({ c: etats[k].c.concat(m[0]), l: l });
      }
      etats = suite;
    }
    return null;
  };
  // Tous les départs de quatre cases qui permettent de remplir le tableau, rangés par nombre de calculs : { 1: [[cases, cible], …], 2: …, 3: … }
  let departs = null;
  const ranger = function () {
    if (departs) return departs;
    departs = { 1: [], 2: [], 3: [] };
    for (let m = 0; m < 512; m++) {
      const c = CASES.filter(function (x, i) { return m >> i & 1; });
      if (c.length !== 4) continue;
      const vides = CASES.filter(function (x) { return c.indexOf(x) < 0; }), l = vides.map(function (v) { return chemin(c, v); });
      if (l.every(Boolean)) vides.forEach(function (v, i) { if (departs[l[i].length]) departs[l[i].length].push([c, v]); });
    }
    return departs;
  };

  const exo = {
    id: '6N6s2ex2',
    titre: 'Compléter un tableau',
    essais: 2,
    modules: ['nombres', 'champs', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    remarques: { vide: 'Tu n’as pas répondu à la question !', ailleurs: 'Écris ta réponse dans la case demandée !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(3, [0, 1, 2, 3]).concat([0, 1, 2, 3], [1, 2, 3]); },
    tirer: function (numero, alea, partie) {
      const t = partie.serie[numero - 1], d = alea.un(ranger()[numero < 4 ? 1 : numero < 8 ? 2 : 3]), l = [8, 9, 10, 11, 12, 13, 14, 15];
      const a = alea.parmi(2, l), b = [alea.entier(25, 29), alea.entier(25, 29)], c = [b[0] - a[0], b[1] - a[1]]; // a et c : les deux parts des totaux b
      const v = TABLEAUX[t].fixe === 'colonnes' ? [[a[0], a[1]], [c[0], c[1]]] : [[a[0], c[0]], [a[1], c[1]]];
      return { t: t, v: v, donnees: d[0], cible: d[1] };
    },
    valeur: function (q, c) {
      const i = Number(c[0]) - 1, j = Number(c[1]) - 1, l = function (k) { return j < 2 ? q.v[k][j] : q.v[k][0] + q.v[k][1]; };
      return i < 2 ? l(i) : l(0) + l(1);
    },
    vides: function (q) { return CASES.filter(function (c) { return q.donnees.indexOf(c) < 0; }); },
    // Seule la case demandée compte ; les autres servent aux calculs intermédiaires.
    verifier: function (q, r) {
      if (!r['c' + q.cible].trim()) return exo.vides(q).some(function (c) { return r['c' + c].trim(); }) ? 'ailleurs' : 'vide';
      return MEP.fractions.verifierNombre(r['c' + q.cible], exo.valeur(q, q.cible));
    },
    solution: function (q) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = String(exo.valeur(q, c)); }); return s; },
    fautes: function (q) { return ['c' + q.cible]; },
    exemples: function (q) {
      const avec = function (v, autre) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = c === q.cible ? v : autre; }); return s; }, n = exo.valeur(q, q.cible);
      return [[avec(String(n + 1), ''), 'faux'], [avec('', '12'), 'ailleurs'], [avec('0' + n, ''), 'zeros'], [avec('1,,2', ''), 'ecriture']];
    },
    autresJustes: function (q) {
      return ['', '1'].map(function (autre) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = c === q.cible ? String(exo.valeur(q, c)) : autre; }); return s; });
    },
    explication: function (q) {
      const t = TABLEAUX[q.t], n = function (c) { return exo.valeur(q, c); };
      return MEP.problemes6N5.blocs(chemin(q.donnees, q.cible).map(function (e, i) {
        const c = e[0], s = e[1], autre = s[0] === c ? s[1] : s[0], l = t.lignes[c[0] - 1], k = t.colonnes[c[1] - 1];
        return (i ? 'Ensuite, ' : 'On calcule ') + (c === '33' ? 'le total général' : 'la case « ' + l + ', ' + (k === 'Total' ? 'total' : k) + ' »') + ' : ' + (c === s[2] ? n(s[0]) + ' + ' + n(s[1]) : n(s[2]) + ' − ' + n(autre)) + ' = ' + n(c) + '.';
      }));
    },
    consigne: function (q) {
      const p = MEP.problemes6N5.p;
      return [p('Calcule le nombre ' + TABLEAUX[q.t].quoi[q.cible] + ', puis écris-le dans la bonne case du tableau.'), p('Les autres cases vides peuvent servir pour tes calculs : elles ne sont pas corrigées.')];
    },
    saisie: function (q) {
      const champs = {}, t = TABLEAUX[q.t];
      exo.vides(q).forEach(function (c) { champs['c' + c] = { max: 4, facultatif: true, etiquette: t.lignes[c[0] - 1] + ', ' + t.colonnes[c[1] - 1] }; });
      return { type: 'champs', champs: champs };
    },
    figure: function (q, zone, champ) {
      const t = TABLEAUX[q.t];
      zone.append(MEP.tableauDonnees([[''].concat(t.colonnes)].concat(t.lignes.map(function (l, i) {
        return [l].concat([1, 2, 3].map(function (j) { const c = i + 1 + '' + j; return q.donnees.indexOf(c) < 0 ? champ('c' + c) : String(exo.valeur(q, c)); }));
      }))));
      return null;
    },
    aide: function (zone) {
      const p = MEP.problemes6N5.p;
      zone.append(p('Dans chaque ligne et dans chaque colonne, le total est la somme des deux autres nombres.'), MEP.tableauDonnees([['', 'Chats', 'Chiens', 'Total'], ['Petits', '7', '?', '11'], ['Grands', '2', '', ''], ['Total', '', '13', '']]),
        MEP.problemes6N5.liste(['Petits chiens : on connaît le total de la ligne. 11 − 7 = 4.', 'Total des chats : on ajoute les nombres de la colonne. 7 + 2 = 9.', 'Grands chiens : il faut d’abord trouver le nombre de petits chiens, 4. Ensuite, 13 − 4 = 9.']),
        p('Repère une ligne ou une colonne où il ne manque qu’un seul nombre : c’est par là qu’on commence.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
