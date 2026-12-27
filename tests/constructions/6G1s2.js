/*
 * tests/constructions/6G1s2.js — cas de test : repasser, mesurer, comparer (6G1s2 et 6G1s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const trace = (avec, juste, l) => avec(juste, {}, l.map(s => ({ type: 'segment', a: s[0], b: s[1] })));
const genre = exo => exo.but ? 'repasser' : exo.saisie.type === 'choix' ? 'comparer' : 'mesurer';
module.exports = {
  depart: (q, { exo, MEP }) => genre(exo) === 'repasser' ? {} : { instruments: genre(exo) === 'comparer' ? { compas: Object.assign({ visible: true }, MEP.g1.COMPAS) } : { regle: Object.assign({ visible: true }, MEP.g1.REGLE, q.debut ? { debut: q.debut, longueur: 10, casse: true } : {}) } },
  reponse: (plan, q, { exo }) => genre(exo) === 'repasser' ? plan : { texte: plan.gestes ? exo.solution(q) : '', plan },
  cas: (q, juste, { exo, MEP, avec }) => {
    const g1 = MEP.g1, r = (texte, v) => ({ texte, plan: avec(juste.plan, v || {}) });
    if (genre(exo) === 'comparer') {
      const bon = exo.solution(q), autre = bon === 'AB' ? 'CD' : 'AB';
      return [[r(bon, { compas: { x: 201.5 } }), 'juste'], [r(autre), bon], [r(''), 'vide']];
    }
    if (q.debut) { // règle cassée : la réponse est la différence des deux graduations
      const cm = n => MEP.saisi(MEP.decimal(n, 1)), l = [[r(exo.solution(q), { regle: { x: juste.plan.instruments.regle.x + 1 } }), 'juste'], [r(cm(q.mm + 10 * q.debut)), 'cassee'], [r('5,'), 'ecriture'], [r(''), 'vide'], [r(cm(q.mm - 1)), 'proche'], [r(cm(q.mm + 2)), 'proche'], [r(cm(q.mm + 5)), 'faux']];
      if (q.mm <= 90) l.push([r(cm(q.mm + 10 * (q.debut + 1))), 'cassee']);
      if (q.mm % 10 === 0) l.push([r(q.mm / 10 + ',0'), 'juste']);
      if (q.mm > 10) l.push([r(String(q.mm)), 'unite']);
      return l;
    }
    if (genre(exo) === 'mesurer') {
      const cm = (n, d) => MEP.saisi(MEP.decimal(n, d)), l = [[r(exo.solution(q), { regle: { x: juste.plan.instruments.regle.x + 1 } }), 'juste']];
      l.push([r(String(q.mm)), 'unite'], [r('5,'), 'ecriture'], [r(','), 'ecriture'], [r(cm(q.mm + 10, 1)), 'faux'], [r(cm(q.mm - 1, 1)), 'proche']);
      if (q.mm % 10 === 0 && !q.demi) l.push([r(q.mm / 10 + ',0'), 'juste']);
      l.push(q.demi ? [r(cm(q.mm + 1, 1)), 'juste'] : [r(cm(q.mm + 1, 1)), 'proche']);
      if (q.demi) l.push([r(cm(q.mm + 2, 1)), 'proche'], [r(cm(q.mm * 10 + 5, 2)), 'juste']);
      return l;
    }
    const [a, b] = exo.but(q), l = q.lignes[q.ligne], D = g1.dist(a, b), sur = t => g1.sur(a, b, t / D), n = [-(b[1] - a[1]) / D, (b[0] - a[0]) / D];
    const cote = (p, k) => [p[0] + k * n[0], p[1] + k * n[1]], m = sur(D / 2), T = s => trace(avec, juste, s);
    const c = [[T([[b, a]]), 'juste'], [T([[a, m], [sur(D / 2 - 4), b]]), 'juste'], [T([[cote(a, 3), b]]), 'juste'], [T([[a, sur(D - 12)]]), 'court'], [T([[a, sur(D * 0.4)], [sur(D * 0.6), b]]), 'court'],
      [T([[cote(a, 40), cote(b, 40)]]), 'ligne'], [T([]), 'vide']];
    const debut = q.i > 0, fin = l.fin || q.j < l.noms.length - 1;
    c.push([T([[sur(-30), b]]), debut ? 'faux' : 'juste'], [T([[a, sur(D + 30)]]), fin ? 'faux' : 'juste']);
    return c;
  }
};
