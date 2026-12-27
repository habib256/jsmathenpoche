/*
 * tests/constructions/6G7s2.js — associer pavé et patron : cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const LETTRES = ['A', 'B', 'C'];
module.exports = {
  // Rien de fait : aucun choix. Sinon la correction animée, complétée par le bon choix.
  reponse: (plan, q) => plan.gestes ? { choix: LETTRES[q.types.indexOf(q.type)], plan } : { choix: '', plan },
  cas: (q, juste, { avec }) => {
    const plan = avec(juste.plan, { regle: { visible: false } });
    return [[{ choix: juste.choix, plan }, 'juste'], [{ choix: '', plan: juste.plan }, 'vide']]
      .concat(q.types.map((t, i) => [t, LETTRES[i]]).filter(x => x[0] !== q.type).map(x => [{ choix: x[1], plan: juste.plan }]).map(c => c.concat(codeAttendu(q, c[0].choix))));
  }
};
// Longueurs en centimètres des dix pavés, recopiées ici pour ne pas comparer l'exercice à lui-même.
const CM = [[3, 2, 1], [2, 2, 3], [1.5, 2.5, 3], [2.5, 2.5, 3], [2, 2.5, 3.5], [1.8, 2.5, 3.5], [1.8, 3, 3], [1.8, 3, 3.2], [1.5, 1.8, 2.7], [1.8, 2.2, 2.7]];
function codeAttendu(q, lettre) {
  const autre = CM[q.types[LETTRES.indexOf(lettre)]];
  return CM[q.type].some(l => autre.includes(l)) ? 'partiel' : 'faux';
}
