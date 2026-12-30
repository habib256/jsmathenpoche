'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    const autre = juste.prop === 'oui' ? 'non' : 'oui', p = exo.positions(q), rel = l => MEP.releverFigure(exo.dynamique(q), l), m = Object.keys(p[0])[0];
    return [[Object.assign({}, juste, { prop: autre }), 'faux'], [{ figure: '', releves: rel(p.concat([{ [m]: (p[0][m] + p[1][m]) / 2 }])), prop: autre }, 'faux'], [Object.assign({}, juste, { releves: rel(p.slice(0, 3)) }), 'releves'], [Object.assign({}, juste, { prop: '' }), 'vide']];
  }
};
