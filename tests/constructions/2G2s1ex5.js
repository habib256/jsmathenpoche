// Cas de test de 2G2s1ex5, question 4 : centre d'une rotation. GNU GPL v3 ou ultérieure.
module.exports = {
  cas: (q, juste, { MEP }) => {
    const k = (o, a) => ({ figure: MEP.ecrireConstruction(o), a: a === undefined ? juste.a : a }), d1 = ['mediatrice', 'A', 'A’'], d2 = ['mediatrice', 'B', 'B’'], O = ['intersection', 'd1', 'd2'], n = Number(juste.a);
    return [[k({ d1: d1, d2: ['mediatrice', 'C', 'C’'], O: O }), 'juste'], [k({ O: ['milieu', 'A', 'A’'] }), 'faux'], [k({ O: ['milieu', 'B', 'B’'] }), 'faux'], [k({ d1: d1, d2: d2, O: O }, String(n + 5)), 'faux'], [k({ O: ['point', q.K[0], q.K[1]] }), 'deforme'],
      [k({ d1: d1, d2: d2 }), 'absent'], [k({ d1: d1, d2: d2, O: O }, ''), 'incomplet'], [{ figure: '', a: juste.a }, 'incomplet'], [{ figure: '', a: '' }, 'vide']];
  }
};
