/*
 * tests/constructions/4G2s3ex1.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const { vers, reponse } = require('./4G2-outils.js');
module.exports = {
  reponse,
  cas: (q, juste, { exo, avec, geo }) => {
    const P = q.P, s = exo.solution(q), n = r => r.split('').map(x => q.n[x]).join('');
    if (q.rang === 1) {
      const c = geo.cap(P.B, P.C), droite = (p, d) => ({ type: 'droite', a: p, b: geo.polaire(p, 100, c + (d || 0)) }), faire = (...l) => avec(juste, {}, l);
      return [[faire(droite(vers(P.I, 1, 1), 0.5)), 'juste'], [faire({ type: 'droite', a: P.A, b: P.C }, droite(P.I)), 'juste'], [faire(droite(P.I, 9)), 'parallele'], [faire(droite(vers(P.I, 0, 14))), 'passe'], [faire({ type: 'droite', a: P.B, b: P.C }), 'parallele'], [faire({ type: 'droite', a: P.I, b: P.C }), 'parallele']];
    }
    const dit = (t, etat, gestes) => ({ gestes: gestes === undefined ? 4 : gestes, etat: etat || juste.etat, texte: Object.assign({}, s, t) });
    const plus = (x, d) => String((Math.round(Number(x.replace(',', '.')) * 10) + d) / 10).replace('.', ',');
    if (q.rang === 2) return [[dit({ AB: plus(s.AB, 1), IJ: plus(s.IJ, -1) }, null, 0), 'juste'], [dit({ AB: plus(s.AB, 3) }), 'mesures'], [dit({ AI: s.AB, AJ: s.AC, IJ: s.BC }), 'mesures'], [dit({ AB: '' }), 'incomplet'], [dit({ AB: ',' }), 'ecriture']];
    if (q.rang === 3) return [[dit({ mot: 'proportionnelle' }), 'juste'], [dit({ mot: 'proportionelles' }), 'orthographe'], [dit({ mot: 'proportionnels' }), 'orthographe'], [dit({ mot: 'égales' }), 'mot'], [dit({ mot: 'parallèles' }), 'mot'], [dit({ mot: '' }), 'phrase'], [dit({}, null, 0), 'vide']];
    if (q.rang === 4) return [[dit({}, { k: q.vise / 100 + 0.009 }), 'juste'], [dit({}, { k: q.k }), 'place'], [dit({}, { k: q.vise / 100 + 0.02 }), 'place'], [dit({}, null, 0), 'vide']];
    const inverse = { n1: s.d1, d1: s.n1, n2: s.d2, d2: s.n2, n3: s.d3, d3: s.n3 };
    return [[dit(inverse, null, 0), 'juste'], [dit({ n1: s.n3, d1: s.d3, n3: s.n1, d3: s.d1 }, null, 0), 'juste'], [dit({ n1: s.d1, d1: s.n1 }), 'renverse'], [dit({ n2: s.n1, d2: s.d1 }), 'double'], [dit({ d2: s.d3, d3: s.d2 }), 'rapports'], [dit({ n1: n('AA') }), 'lettres'], [dit({ d3: '' }), 'incomplet']];
  }
};
