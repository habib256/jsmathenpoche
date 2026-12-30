'use strict';
const point = p => [{ type: 'point', p, nom: 'M’' }];
module.exports = {
  depart: () => ({ instruments: {} }),
  cas: (q, correction, { avec }) => {
    const p = correction.objets.find(o => o.nom === 'M’').p, m = [2 * q.P[0] - p[0], 2 * q.P[1] - p[1]];
    return [[avec(correction, {}, point([p[0] + 4, p[1] - 4])), 'juste'], [avec(correction, {}, point([p[0] + 6, p[1] + 5])), 'place'], [avec(correction, {}, point(m)), 'cote'], [avec(correction, {}, point([p[0] + (q.P[0] - p[0]) / 3, p[1] + (q.P[1] - p[1]) / 3])), 'place']];
  }
};
