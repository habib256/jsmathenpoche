'use strict';
// Réponses fausses : angle différent de 90°, longueurs différentes, mauvais choix.
module.exports = {
  cas: (q, juste, { exo }) => {
    if (!q.f || q.numero % 2 === 0) return exo.exemples(q);
    const v = o => Object.assign({}, juste, o), f = q.f.v;
    if (f.a) return [[{ a: String(f.a) }, 'faux'], [{ a: '89' }, 'faux'], [{ a: '91' }, 'faux']];
    return f.AC ? [[v({ BD: String(f.BD) }), 'faux'], [v({ AC: String(f.BD), BD: String(f.AC) }), 'faux']] : [[v({ AD: String(f.AD) }), 'faux'], [v({ AB: String(f.AD), AD: String(f.AB) }), 'faux']];
  }
};
