/*
 * tests/constructions/demo11.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => ({
    compter: () => [['', 'vide'], ['1', 'faux'], ['40', 'faux']],
    colorier: () => [[{ figure: '0;0' }, 'aire'], [{ figure: juste.figure + ' 9;4;hg' }, 'aire'], [{ figure: '' }, 'vide'],
      [{ figure: juste.figure.replace('0;0;hg', '9;4;bd') }, 'juste']], // la même aire, autrement
    symetrie: () => [[{ figure: juste.figure.split(' ').slice(1).join(' ') }, 'faux'], [{ figure: MEP.ecrireDemis(MEP.lireDemis(juste.figure).map(d => [d[0], d[1]])) }, 'faux']],
    aligner: () => [[{ haut: 'a:2', milieu: 'b:3', bas: 'c:3' }, 'aligne'], [{ haut: 'a:3', milieu: 'b:3', bas: 'c:4' }, 'aligne'], [{ haut: 'a:3', milieu: '', bas: 'c:3' }, 'incomplet'],
      [{ haut: 'c:4', milieu: 'a:4', bas: 'b:4' }, 'juste']]
  })[q.genre]()
};
