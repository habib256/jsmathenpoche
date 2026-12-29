/*
 * tests/constructions/demo74.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => [[{ lecture: MEP.ecrireRepere(q.v + (q.v > 0 ? -.4 : .4)) }, 'faux'], [{ lecture: MEP.ecrireRepere(q.v + (q.v > 0 ? -.1 : .1)) }, 'proche'], [{ lecture: '' }, 'vide']]
};
