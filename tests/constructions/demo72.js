/*
 * tests/constructions/demo72.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => q.x ? [[{ droite: 'x=' + -q.x }, 'faux'], [{ droite: '0;' + (q.x > 0 ? 2 : -2) }, 'faux'], [{ droite: '' }, 'vide']] : [
    [{ droite: MEP.droiteRepere(q.a, q.b + 1) }, 'ordonnee'],
    [{ droite: MEP.droiteRepere(MEP.lireRepere(q.a).fois(-1), q.b) }, 'signe'],
    [{ droite: MEP.droiteRepere(MEP.lireRepere(q.a).plus(1), q.b) }, MEP.lireRepere(q.a).plus(1).egale(MEP.lireRepere(q.a).fois(-1)) ? 'signe' : 'pente'],
    [{ droite: MEP.droiteRepere(5, 4) }, 'faux'], [{ droite: '' }, 'vide']
  ]
};
