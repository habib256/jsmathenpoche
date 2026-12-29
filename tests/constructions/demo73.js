/*
 * tests/constructions/demo73.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => [[{ droite: MEP.droiteRepere(q.a + .3, q.b) }, 'faux'], [{ droite: MEP.droiteRepere(q.a - .3, q.b) }, 'faux'], [{ droite: '' }, 'vide'], [{ droite: MEP.droiteRepere(q.a + (q.x > 4 ? .4 / q.x : .1), q.b) }, 'proche']]
};
