/*
 * tests/constructions/6G6s1ex3.js — cas de test : colorier les cases symétriques
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const s = juste.cases.split(' '), deja = MEP.ecrireCases(q.cases).split(' '), libres = [];
    for (let x = 0; x < 14; x++) for (let y = 0; y < 8; y++) if (!s.concat(deja).includes(x + ';' + y)) libres.push(x + ';' + y);
    const avec = l => ({ cases: l.slice().sort().join(' ') });
    return [[avec(s.slice(1).concat(libres[0])), 'faux'], [avec(s.slice(3).concat(libres.slice(-3))), 'faux'], [avec(s.slice(1)), 'peu'], [avec(s.concat(libres[5])), 'trop'],
      [avec(s.concat(deja[0])), 'juste'], [avec(s.slice(1).concat(deja[0])), 'peu'], [avec([]), 'vide']];
  }
};
