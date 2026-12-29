/*
 * tests/constructions/5G6s2ex1.js — désigner sur une figure à mesurer : cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const LETTRES = 'AB'.split('');
module.exports = {
  // Rien de fait : aucun choix. Sinon la correction animée, complétée par le bon choix.
  reponse: (plan, q) => plan.gestes ? { choix: LETTRES[q.rang], plan } : { choix: '', plan },
  cas: (q, juste, { avec }) => [[{ choix: '', plan: juste.plan }, 'vide'], [{ choix: juste.choix, plan: avec(juste.plan, { regle: { visible: false } }) }, 'juste']].concat(LETTRES.map((l, i) => [{ choix: l, plan: juste.plan }, i === q.rang ? 'juste' : q.defaut === 'cote' ? 'cote' : 'faux']))
};
