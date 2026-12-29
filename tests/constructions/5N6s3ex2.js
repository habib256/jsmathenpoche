/*
 * tests/constructions/5N6s3ex2.js — diagrammes à barres faux ou incomplets
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo }) => {
    const noms = Object.keys(juste), pas = exo.saisie(q).diagramme.pas, max = exo.saisie(q).diagramme.max;
    const rater = n => { const r = Object.assign({}, juste); noms.slice(0, n).forEach(b => { const v = Number(juste[b]); r[b] = String(v + pas <= max ? v + pas : v - pas); }); return r; };
    return noms.map((n, i) => [rater(i + 1), 'b' + (noms.length - i - 1)]).concat([[Object.assign({}, juste, { b0: '' }), 'incomplet']]);
  }
};
