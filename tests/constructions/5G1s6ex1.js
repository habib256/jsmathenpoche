/*
 * tests/constructions/5G1s6ex1.js — cas de test : colorier les cases symétriques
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
    const l = [[avec(s.slice(1).concat(libres[0])), 'faux'], [avec(s.slice(1).concat(libres[7])), 'faux'], [avec(s.concat(libres[5])), 'trop'], [avec(s.concat(deja[0])), 'juste'], [avec([]), 'vide']];
    if (s.length > 1) l.push([avec(s.slice(1)), 'peu'], [avec(s.slice(1).concat(deja[0])), 'peu']);
    // Bonne méthode, mais avec un autre point ou une autre droite.
    if (q.qui) ['A', 'B', 'd1', 'd2'].filter(n => n !== q.qui).forEach(n => {
      const i = q.cases.map(c => n.length > 1 ? MEP.g6.imageCase(c, MEP.g6.droite(n, q[n])) : MEP.gc.imageCase(c, q[n]));
      if (i.every(c => c[0] >= 0 && c[1] >= 0 && c[0] < 14 && c[1] < 8 && !deja.includes(c.join(';')))) l.push([{ cases: MEP.ecrireCases(i) }, 'autre']);
    });
    return l;
  }
};
