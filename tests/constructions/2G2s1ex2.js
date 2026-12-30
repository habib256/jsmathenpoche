// Cas de test de 2G2s1ex2 : constructions par outils. GNU GPL v3 ou ultérieure.
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const d = [].concat(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie).find(s => s.type === 'figure-dynamique:outils').depart;
    const k = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(d, juste.figure), p = n => ['point', ...g.point(n).map(x => Math.round(x * 100) / 100)], im = (x, a, b) => ['image', x, 'translation', a || 'M', b || 'N'];
    if (q.numero === 1) {
      const t = ['polygone', 'D', 'E', 'F'], bon = { D: im('A'), E: im('B'), F: im('C') };
      return [[k(Object.assign({}, bon, { s1: ['segment', 'D', 'E'], s2: ['segment', 'E', 'F'], s3: ['segment', 'F', 'D'] })), 'juste'], [k({ D: im('A', 'N', 'M'), E: im('B', 'N', 'M'), F: im('C', 'N', 'M'), t2: t }), 'faux'], [k({ D: im('A'), E: im('B'), F: im('C', 'N', 'M'), t2: t }), 'faux'], [k({ D: p('D'), E: im('B'), F: im('C'), t2: t }), 'deforme'],
        [k(bon), 'triangle'], [k({ D: im('B'), E: im('A'), F: im('C'), t2: t }), 'noms'], [k({ D: im('A'), E: im('B') }), 'points'], [{ figure: '' }, 'vide']];
    }
    const t = ['polygone', 'E', 'F', 'G'], c1 = ['cercle', 'E', 'D'], G = ['intersection', 'c1', 's3', 1];
    return [[k({ c1: c1, G: G, s4: ['segment', 'E', 'G'], s5: ['segment', 'F', 'G'] }), 'juste'], [k({ c1: ['cercle', 'D', 'E'], G: ['intersection', 'c1', 's3', 1], t2: t }), 'faux'], [k({ G: p('G'), t2: t }), 'deforme'], [k({ c1: ['cercle', 'D', 'A'], G: ['intersection', 'c1', 's3', 1], t2: t }), 'faux'], [k({ c1: c1, G: G }), 'triangle'], [k({ c1: c1 }), 'absent'], [{ figure: '' }, 'vide']].filter(c => { const h = c[1] === 'faux' && MEP.figureDe(d, c[0].figure).point('G'), b = g.point('G'); return !h || Math.hypot(h[0] - b[0], h[1] - b[1]) > 6; }).concat([[k({ c1: c1, G: ['intersection', 'c1', 's2', 1], t2: t }), 'faux']].filter(c => MEP.figureDe(d, c[0].figure).existe('G')));
  }
};
