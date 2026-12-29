/*
 * 5N6s2ex2.js — « Tableau (compléter) »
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
  // quoi : ce que représente chaque case ; departs : [cases données, cases demandées] ; genre : effectifs, fréquences (en centièmes) ou pourcentages
  const TABLEAUX = [
    { intro: 'Ce tableau donne une partie des effectifs des élèves externes et demi-pensionnaires de deux classes.', lignes: ['Externes', 'Demi-pensionnaires', 'Total'], colonnes: ['5e1', '5e2', 'Total'],
      departs: [[['11', '12', '21', '23'], ['13', '22', '31']], [['21', '22', '12', '13'], ['11', '32', '23']]],
      quoi: { 11: 'l’effectif des élèves externes en 5e1', 12: 'l’effectif des élèves externes en 5e2', 13: 'l’effectif des élèves externes', 21: 'l’effectif des élèves demi-pensionnaires en 5e1', 22: 'l’effectif des élèves demi-pensionnaires en 5e2', 23: 'l’effectif des élèves demi-pensionnaires', 31: 'l’effectif des élèves en 5e1', 32: 'l’effectif des élèves en 5e2' } },
    { intro: 'Ce tableau donne une partie des effectifs d’un lot de pièces, suivant leur couleur et leur forme.', lignes: ['Pièces carrées', 'Pièces rondes', 'Total'], colonnes: ['Bleues', 'Rouges', 'Total'],
      departs: [[['12', '13', '21', '32'], ['11', '22']], [['22', '23', '11', '32'], ['21', '12']]],
      quoi: { 11: 'l’effectif des pièces carrées bleues', 12: 'l’effectif des pièces carrées rouges', 21: 'l’effectif des pièces rondes bleues', 22: 'l’effectif des pièces rondes rouges' } },
    { genre: 'frequence', intro: 'Ce tableau donne une partie des fréquences des filles et des garçons, calculées sur l’ensemble de deux classes.', lignes: ['5e1', '5e2', 'Total'], colonnes: ['Filles', 'Garçons', 'Total'],
      departs: [[['11', '13', '22', '33'], ['12', '23', '21', '32']], [['21', '23', '12', '33'], ['22', '13', '32', '11']]],
      quoi: { 11: 'la fréquence des filles de 5e1', 12: 'la fréquence des garçons de 5e1', 13: 'la fréquence des élèves de 5e1', 21: 'la fréquence des filles de 5e2', 22: 'la fréquence des garçons de 5e2', 23: 'la fréquence des élèves de 5e2', 32: 'la fréquence des garçons' } },
    { genre: 'pourcent', intro: 'Ce tableau donne une partie des pourcentages d’hommes et de femmes, ouvriers ou cadres, calculés sur l’ensemble des salariés d’une entreprise.', lignes: ['Ouvriers', 'Cadres', 'Total'], colonnes: ['Hommes', 'Femmes', 'Total'],
      departs: [[['12', '13', '23', '31'], ['32', '21']], [['11', '13', '23', '32'], ['31', '22']]],
      quoi: { 21: 'le pourcentage des hommes cadres', 22: 'le pourcentage des femmes cadres', 31: 'le pourcentage des hommes', 32: 'le pourcentage des femmes' } },
    { genre: 'pourcent', intro: 'Ce tableau donne une partie des pourcentages d’ouvriers et de cadres, calculés sur l’ensemble des employés de deux entreprises.', lignes: ['Entreprise A', 'Entreprise B', 'Total'], colonnes: ['Ouvriers', 'Cadres', 'Total'],
      departs: [[['21', '23', '13', '32'], ['12', '31', '11']], [['22', '23', '13', '31'], ['32', '11', '12']]],
      quoi: { 11: 'le pourcentage des ouvriers de l’entreprise A', 12: 'le pourcentage des cadres de l’entreprise A', 31: 'le pourcentage des ouvriers', 32: 'le pourcentage des cadres' } }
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

  const exo = {
    id: '5N6s2ex2',
    titre: 'Tableau (compléter)',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'champs', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Tu n’as pas répondu à la question !', ailleurs: 'Écris ta réponse dans la case demandée !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const t = numero - 1, d = alea.un(TABLEAUX[t].departs);
      const v = MEP.fractions.jusqua(function () {
        if (t < 2) { const a = [alea.entier(3, 15), alea.entier(3, 15)]; return [a, [alea.entier(20, 30) - a[0], alea.entier(20, 30) - a[1]]]; }
        const a = alea.entier(10, 50), b = alea.entier(5, 25), c = alea.entier(10, 40);
        return [[a, b], [c, 100 - a - b - c]];
      }, function (l) { return l[1][1] > 3; });
      return { t: t, v: v, donnees: d[0], cible: alea.un(d[1]) };
    },
    entier: function (q, c) { // les fréquences sont comptées en centièmes
      const i = Number(c[0]) - 1, j = Number(c[1]) - 1, l = function (k) { return j < 2 ? q.v[k][j] : q.v[k][0] + q.v[k][1]; };
      return i < 2 ? l(i) : l(0) + l(1);
    },
    valeur: function (q, c) { return MEP.decimal(exo.entier(q, c), TABLEAUX[q.t].genre === 'frequence' ? 2 : 0); },
    vides: function (q) { return CASES.filter(function (c) { return q.donnees.indexOf(c) < 0; }); },
    // Seule la case demandée compte ; les autres servent aux calculs intermédiaires.
    verifier: function (q, r) {
      if (!r['c' + q.cible].trim()) return exo.vides(q).some(function (c) { return r['c' + c].trim(); }) ? 'ailleurs' : 'vide';
      return MEP.fractions.verifierNombre(r['c' + q.cible], exo.valeur(q, q.cible));
    },
    solution: function (q) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = exo.valeur(q, c).texte(); }); return s; },
    fautes: function (q) { return ['c' + q.cible]; },
    exemples: function (q) {
      const avec = function (v, autre) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = c === q.cible ? v : autre; }); return s; }, n = exo.valeur(q, q.cible);
      return [[avec(n.plus(MEP.decimal(1, 2)).texte(), ''), 'faux'], [avec('', '12'), 'ailleurs'], [avec('0' + n.texte(), ''), 'zeros'], [avec('1,,2', ''), 'ecriture']];
    },
    autresJustes: function (q) {
      return ['', '1'].map(function (autre) { const s = {}; exo.vides(q).forEach(function (c) { s['c' + c] = c === q.cible ? exo.valeur(q, c).texte() : autre; }); return s; });
    },
    explication: function (q) {
      const t = TABLEAUX[q.t], n = function (c) { return exo.valeur(q, c).texte(); };
      return MEP.problemes6N5.blocs(chemin(q.donnees, q.cible).map(function (e, i) {
        const c = e[0], s = e[1], autre = s[0] === c ? s[1] : s[0], l = t.lignes[c[0] - 1], k = t.colonnes[c[1] - 1];
        return (i ? 'Ensuite, ' : 'On calcule ') + (c === '33' ? 'le total général' : 'la case « ' + l + ', ' + (k === 'Total' ? 'total' : k) + ' »') + ' : ' + (c === s[2] ? n(s[0]) + ' + ' + n(s[1]) : n(s[2]) + ' − ' + n(autre)) + ' = ' + n(c) + '.';
      }));
    },
    consigne: function (q) {
      const p = MEP.problemes6N5.p, t = TABLEAUX[q.t];
      return [p(t.intro), p('Calcule ' + t.quoi[q.cible] + ', puis écris ' + (t.genre === 'frequence' ? 'cette fréquence' : 'ce nombre') + ' dans la bonne case du tableau.'), p('Les autres cases vides peuvent servir pour tes calculs : elles ne sont pas corrigées.')];
    },
    saisie: function (q) {
      const champs = {}, t = TABLEAUX[q.t];
      exo.vides(q).forEach(function (c) { champs['c' + c] = { max: 6, facultatif: true, etiquette: t.lignes[c[0] - 1] + ', ' + t.colonnes[c[1] - 1] }; });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    figure: function (q, zone, champ) {
      const t = TABLEAUX[q.t];
      zone.append(MEP.tableauDonnees([[''].concat(t.colonnes)].concat(t.lignes.map(function (l, i) {
        return [l].concat([1, 2, 3].map(function (j) { const c = i + 1 + '' + j; return q.donnees.indexOf(c) < 0 ? (t.genre === 'pourcent' ? [champ('c' + c), ' %'] : champ('c' + c)) : exo.valeur(q, c).texte() + (t.genre === 'pourcent' ? ' %' : ''); }));
      }))));
      return null;
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p;
      zone.append(p('Dans chaque ligne et dans chaque colonne, le total est la somme des deux autres nombres.'), MEP.tableauDonnees([['', 'Chats', 'Chiens', 'Total'], ['Petits', '7', '?', '11'], ['Grands', '2', '', ''], ['Total', '', '13', '']]),
        MEP.problemes6N5.liste(['Petits chiens : on connaît le total de la ligne. 11 − 7 = 4.', 'Total des chats : on ajoute les nombres de la colonne. 7 + 2 = 9.', 'Grands chiens : il faut d’abord trouver le nombre de petits chiens, 4. Ensuite, 13 − 4 = 9.']),
        p('Pour des fréquences, le total général est 1. En pourcentages, c’est 100 %.'), p('Repère une ligne ou une colonne où il ne manque qu’un seul nombre : c’est par là qu’on commence.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
