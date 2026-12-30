'use strict';
const path = '../../exercices/4eme/4G1s4ex1.js';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const avec = o => Object.assign({}, juste, o), plus = (t, n) => MEP.saisi(MEP.nb(t).plus(n));
    if (q.numero === 1) return [[avec({ c3: plus(juste.c3, 5) }), 'somme'], [avec({ c0: plus(juste.c0, 9) }), 'faux'], [avec({ c2: MEP.saisi(MEP.decimal(q.c * 2, 1)) }), 'faux'], [avec({ c1: '' }), 'incomplet'], [avec({ c0: '1,,2' }), 'ecriture'],
      [{ c0: MEP.saisi(MEP.decimal((q.b + 1) * (q.b + 1), 2)), c1: juste.c1, c2: MEP.saisi(MEP.decimal((q.c - 1) * (q.c - 1), 2)), c3: MEP.saisi(MEP.decimal((q.b + 1) * (q.b + 1) + q.a * q.a, 2)) }, 'juste']];
    if (q.numero === 2) { const f = p => ({ figure: MEP.ecrireFigure(require(path).figures.deplacer(q), { C: p }) }); return [[f([360, 40]), 'faux'], [f([360, q.y - 60]), 'faux'], [f([200, 60]), 'faux']]; }
    if (q.numero === 3) return [[{ AB: '' }, 'vide'], [{ AB: String((q.but + 2) / 10) }, 'faux'], [{ AB: String((q.but - 4) / 10) }, 'faux']];
    if (q.numero === 4) return [[avec({ releves: '' }), 'releves'], [avec({ mesure: '' }), 'phrase'], [avec({ mesure: String(180 - q.angle) }), 'plat'], [avec({ mesure: '80' }), 'faux'], [avec({ mesure: '180' }), 'faux']];
    return [['isocele', 'faux'], ['equilateral', 'faux'], ['quelconque', 'faux'], ['', 'vide']];
  }
};
