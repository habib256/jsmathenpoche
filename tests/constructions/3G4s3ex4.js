/*
 * tests/constructions/3G4s3ex4.js — constructions fausses, justes à l’œil ou incomplètes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = { cas: (q, juste, { MEP, exo }) => q.numero === 1 || q.numero === 3 ? exo.exemples(q) : MEP.cercle3G4.casPolygone(exo.tache(q), juste) };
