/*
 * tests/constructions/5N6s3ex4.js — diagrammes faux ou non réglés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo }) => {
    const pb = exo.liste[q.rang], noms = pb.secteurs(q).parts.map(p => p[0]), code = Object.keys(pb.reponses(q)).length ? 'diagramme' : 'faux';
    const avec = o => Object.assign({}, juste, o), rater = (i, j) => avec({ [noms[i]]: String(Number(juste[noms[i]]) - 1), [noms[j]]: String(Number(juste[noms[j]]) + 1) }), rien = {};
    noms.forEach(n => { rien[n] = ''; });
    return [[rater(0, 1), code], [rater(2, 1), code], [avec(rien), code === 'faux' ? 'vide' : 'regler']];
  }
};
