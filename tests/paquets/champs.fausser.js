/*
 * tests/paquets/champs.fausser.js — réponses fausses fabriquées pour les champs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Comme dans tests/commun.js ; en plus, un champ caché par un choix (selon) n'est pas faussé, et le choix lui-même non plus :
// ses cas s'écrivent dans exemples(q), avec des réponses que l'on peut donner à l'écran.
'use strict';
const champs = (d, q, juste, { MEP }) => {
  const definis = (typeof d.champs === 'function' ? d.champs(q) : d.champs) || { reponse: {} }, r = {}, garde = n => { r[n] = [juste[n]]; };
  Object.keys(definis).forEach(n => {
    if (definis[n].facultatif) garde(n);
    else if (definis[n].choix) r[n] = definis[n].choix.map(c => c[0]);
  });
  selon(d, juste, MEP).forEach(garde);
  return r;
};
// Noms à ne pas fausser : le choix, et les champs que la bonne réponse cache.
function selon(d, juste, MEP) {
  return [].concat(d.selon || []).reduce((l, s) => {
    const vus = MEP.champsSelon(s, juste[s.champ] || '');
    return l.concat(s.champ, Object.keys(s.valeurs).reduce((t, v) => t.concat(MEP.champsSelon(s, v)), []).filter(n => !vus.includes(n)));
  }, []);
}
module.exports = { champs, pave: champs, selon };
