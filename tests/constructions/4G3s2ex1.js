'use strict';
const source = '../../exercices/4eme/4G3s2ex1.js';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const exo = require(source), avec = o => Object.assign({}, juste, o);
    if (q.numero < 3) return [[avec({ longueur: '9,9' }), 'longueur'], [avec({ angle: String(180 - Number(juste.angle) + 8) }), 'angle'], [{ angle: '1', longueur: '1' }, 'faux'], [avec({ angle: '' }), 'incomplet'], [avec({ longueur: '3,' }), 'ecriture']];
    if (q.numero === 3) return [[avec({ a2: '175' }), 'second'], [avec({ a1: '5' }), 'premier'], [avec({ a1: '10', a2: '20' }), 'faux'], [avec({ a1: juste.a2 }), 'egaux'], [avec({ a1: String(Number(juste.a2) + 1) }), 'memes'], [avec({ a1: juste.a2, a2: juste.a1 }), 'juste']];
    if (q.numero === 4) return [[avec({ angle: '80' }), 'faux'], [avec({ droites: 'secantes' }), 'faux'], [avec({ droites: '' }), 'cases']];
    const f = s => ({ figure: MEP.ecrireFigure(exo.dynamique(q), { P: exo.sur(q, s) }) });
    return [[f(40), 'faux'], [f(-40), 'faux'], [{ figure: '' }, 'deplacer']];
  }
};
