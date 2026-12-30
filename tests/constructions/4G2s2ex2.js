/*
 * tests/constructions/4G2s2ex2.js — cas de test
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
  cas: (q, juste, { exo, avec, geo }) => {
    const P = q.P, n = q.n;
    if (q.rang === 1) {
      const c = geo.cap(P.B, P.C), droite = (p, d) => ({ type: 'droite', a: p, b: geo.polaire(p, 100, c + (d || 0)) }), faire = (...l) => avec(juste, {}, l);
      return [[faire(point(vers(P.I, 2, 2), n.I), droite(vers(P.I, 2, 2), 1)), 'juste'], [faire(point(P.I, n.I), { type: 'droite', a: P.A, b: P.B }, droite(P.I)), 'juste'], [faire(droite(P.I)), 'absent'], [faire(point(P.I, n.I)), 'aucune'],
        [faire(point(vers(P.I, 10, 0), n.I), droite(vers(P.I, 10, 0))), 'point'], [faire(point(P.I, n.I), droite(P.I, 9)), 'parallele'], [faire(point(P.I, n.I), droite(vers(P.I, 0, 12))), 'passe'], [faire(point(P.I, n.I), { type: 'droite', a: P.B, b: P.C }), 'parallele']];
    }
    const dit = (t, etat, gestes) => ({ gestes: gestes === undefined ? 4 : gestes, etat: etat || juste.etat, texte: { r1: t } });
    if (q.rang === 2) return [[dit('milieu', null, 0), 'juste'], [dit('centre'), 'mot'], [dit('moitie'), 'mot'], [dit(''), 'vide']];
    if (q.rang === 5) return [[dit('milieux', null, 0), 'orthographe'], [dit('milieu', null, 0), 'juste'], [dit('centre'), 'faux'], [dit(''), 'vide']];
    return [[dit('oui', { p: vers(juste.etat.p, 0.4, 0.4) }), 'juste'], [dit('oui', { p: q.depart }), 'place'], [dit('non'), 'faux'], [dit(''), 'coche'], [dit('oui', null, 0), 'vide']];
  }
};
