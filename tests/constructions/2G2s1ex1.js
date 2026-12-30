// Cas de test de 2G2s1ex1 : points à déplacer. GNU GPL v3 ou ultérieure.
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const n = q.numero, d = [].concat(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie).find(s => s.type === 'figure-dynamique') || {}, p = q.p, e = (o, r) => Object.assign({}, juste, { figure: MEP.ecrireFigure(d, o) }, r);
    if (n === 3) { const lE = Math.hypot(p.D[0] - p.M[0], p.D[1] - p.M[1]), lF = Math.hypot(p.D[0] - p.N[0], p.D[1] - p.N[1]), au = (t, l) => 3 * Math.round(t * l / 3) / l, E = Math.hypot(p.A[0] - p.B[0], p.A[1] - p.B[1]) / Math.hypot(p.D[0] - p.M[0], p.D[1] - p.M[1]), F = Math.hypot(p.A[0] - p.C[0], p.A[1] - p.C[1]) / Math.hypot(p.D[0] - p.N[0], p.D[1] - p.N[1]);
      return [[e({ E: au(E, lE), F: au(F * .8, lF) }), 'faux'], [e({ E: au(E * .85, lE), F: au(F, lF) }), 'faux'], [e({ E: au(E * 1.12, lE), F: au(F * .85, lF) }), 'faux'], [e({ E: au(E, lE) }), 'deux'], [{ figure: '' }, 'vide']]; }
    const S = p.S.map(x => 3 * Math.round(x / 3)), c = n === 1 ? 'faux' : 'place', l = [[e({ F: [S[0] + 15, S[1]] }), c], [e({ F: [S[0], S[1] - 12] }), c], [e({ F: [S[0] + 42, S[1] + 6] }), c]];
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), bien = F => Math.abs(dist(p.D, F) - dist(p.A, p.C)) < 2.99 && Math.abs(dist(p.E, F) - dist(p.B, p.C)) < 2.99;
    if (n === 5) for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const F = [S[0] + 3 * i, S[1] + 3 * j]; if (bien(F) && e({ F }).figure !== juste.figure && l.length < 4) l.push([e({ F }, { a: 'non' }), 'faux']); }
    return n === 1 ? l.concat([[{ figure: '' }, 'vide']]) : l.concat([[Object.assign({}, juste, { a: 'non' }), 'faux'], [Object.assign({}, juste, { a: '' }), 'incomplet'], [{ figure: '', a: 'oui' }, 'incomplet'], [{ figure: '', a: '' }, 'vide']]);
  }
};
