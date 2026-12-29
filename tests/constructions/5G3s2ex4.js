'use strict';
// Réponses fausses : figures mal réglées, mots faux ou mal écrits.
module.exports = {
  cas: (q, juste, { exo }) => {
    const v = o => Object.assign({}, juste, o);
    if (juste.m1) return [[v({ m1: 'sécants' }), 'faux'], [v({ m2: 'axe' }), 'faux'], [v({ m2: 'parallélograme' }), 'orthographe'], [v({ m1: '' }), 'incomplet'], [v({ m2: 'parallelogramme' }), 'orthographe']];
    const f = q.f.v, d = {};
    Object.keys(f).forEach(n => { d[n] = String(f[n]); });
    const l = [[d, 'faux']];
    if (juste.CD && juste.BC) l.push([v({ CD: d.CD }), 'longueur'], [v({ AD: d.AD }), 'longueur']);
    else if (juste.t) l.push([v({ AB: d.AB }), 'trapeze'], [v({ t: d.t }), 'longueur']);
    else if (juste.OA) l.push([v({ OC: d.OC }), 'milieu'], [v({ OD: d.OD }), 'milieu']);
    else l.push([v({ C: d.C }), 'parallele'], [v({ B: d.B }), 'faux']);
    return l;
  }
};
