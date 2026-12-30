/*
 * tests/constructions/4G2s2ex1.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const { point, vers, reponse } = require('./4G2-outils.js');
module.exports = {
  reponse,
  cas: (q, juste, { exo, avec }) => {
    const P = q.P, n = q.n, s = exo.solution(q);
    if (q.rang === 1) {
      const faire = (I, J) => avec(juste, {}, [point(I, n.I)].concat(J ? [point(J, n.J)] : []));
      return [[faire(vers(P.I, 2, 2), vers(P.J, 3, 0)), 'juste'], [faire(P.J, P.I), 'echange'], [faire(P.I), 'absent'], [faire(P.I, vers(P.J, 9, 0)), 'un'], [faire(P.A, P.B), 'aucun']];
    }
    const dit = (t, etat, gestes) => ({ gestes: gestes === undefined ? 4 : gestes, etat: etat || juste.etat, texte: Object.assign({}, s, t) });
    if (q.rang === 2) return [[dit({}, null, 0), 'juste'], [dit({ ij: String((q.ij + 1) / 10).replace('.', ',') }), 'juste'], [dit({ ij: String((q.ij + 2) / 10).replace('.', ',') }), 'une'], [dit({ rel: 'secantes', nom: 'AB' }), 'deux'], [dit({ rel: 'confondues', nom: 'AC', ij: '9' }), 'trois'], [dit({ ij: '3,' }), 'ecriture'], [dit({ ij: '' }), 'incomplet']];
    if (q.rang === 5) return [[dit({ w1: 'parallele', w2: 'moitie' }, null, 0), 'juste'], [dit({ w1: 'paralèles' }), 'orthographe'], [dit({ w1: 'égales' }), 'une'], [dit({ w1: 'sécantes', w2: 'longueur' }), 'deux'], [dit({ w2: '' }), 'incomplet']];
    const p = juste.etat.p, loin = { p: q.depart };
    return [[dit({}, { p: vers(p, 0.4, 0.4) }), 'juste'], [dit({}, loin), 'place'], [dit({ r1: 'non' }), 'deuxieme'], [dit({ r2: 'non' }), 'premiere'], [dit({ r1: 'non', r2: 'non' }), 'reponses'], [dit({ r2: '' }), 'coche'], [dit({}, null, 0), 'vide']];
  }
};
