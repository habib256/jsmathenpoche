'use strict';
const exo = require('../../exercices/4eme/4G1s5ex2.js');
module.exports = {
  cas: (q, juste, { MEP }) => {
    const avec = o => Object.assign({}, juste, o), d = exo.dynamique(q);
    if (q.genre === 'triangle') return [[avec({ sommet: juste.triangle[0] }), 'e1'], [avec({ triangle: juste.triangle.replace(juste.sommet, juste.triangle[0]) }), 'e1'], [{ triangle: juste.triangle[0].repeat(3), sommet: juste.triangle[0] }, 'e2'], [avec({ sommet: '' }), 'incomplet'], [avec({ triangle: juste.triangle.split('').reverse().join('') }), 'juste']];
    if (q.genre === 'final') return [[MEP.saisi(MEP.nb(juste).plus('0,02')), 'faux'], [String(q.c * 2), 'faux'], ['', 'vide'], [juste.split(',')[0] + ',', 'ecriture']];
    const l = Object.keys(juste).filter(c => !/figure|releves/.test(c)), rate = k => avec(l.slice(0, k).reduce((o, c) => { o[c] = '99'; return o; }, {}));
    const r = l.map((c, i) => [rate(i + 1), 'e' + (i + 1)]).concat([[avec({ [l[1]]: '' }), 'incomplet'], [avec({ [l[1]]: '1,,' }), 'ecriture']]);
    if (q.genre === 'releve') r.push([avec({ releves: MEP.releverFigure(d, [{ [d.mobiles[0]]: 0.5 }]) }), 'releves'], [avec({ k0: MEP.saisi(MEP.nb(juste.k0).plus(MEP.decimal(1, MEP.saisi(MEP.nb(juste.k0)).split(',')[1].length))) }), 'e1']);
    return r;
  }
};
