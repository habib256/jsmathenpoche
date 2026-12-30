/*
 * tests/constructions/4N4s5ex10.js — positions de l’élastique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const e = C => ({ figure: MEP.ecrireFigure(exo.saisie, { C: C }) });
    return [[e([180, 270]), 'tension'], [e([210, 240]), 'deux'], [e([180, 120]), 'casse'], [e([180, 219]), 'casse'], [e([336, 177]), 'angle'], [{ figure: '' }, 'vide']];
  }
};
