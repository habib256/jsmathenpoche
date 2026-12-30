/*
 * 3G1s5ex3.js — « Avec plusieurs parallèles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '3G1s5ex3',
    titre: 'Avec plusieurs parallèles',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['exercices/communs/3G1s3egalites'].concat(['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs']),
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter toutes les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Donne la valeur exacte : le calcul tombe juste.',
      autre: 'C’est vrai, mais sers-toi seulement des deux triangles cités et du rappel !' },
    messages: {
      rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !',
      calcul: 'Faux ! Vérifie tes calculs !', ordre: function (q) { return 'Faux ! Regarde bien la figure : ' + (q ? q.n.A : 'le point commun') + ' est entre les deux extrémités du segment !'; }
    },
    // [BC] d'un côté de A, [IJ] et [DE] de l'autre ; longueurs en centièmes, toutes exactes.
    preparer: function (alea) { return alea.entier(0, 1); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, couche = (numero + partie.serie) % 2 === 1;
      for (;;) {
        const l = T.cotes(alea, 40, 120, 1), k = alea.un([3, 4]), m = alea.un([7, 8, 9]), L = { AB: 10 * l[0], AC: 10 * l[1], BC: 10 * l[2] };
        L.AI = l[0] * k; L.AJ = l[1] * k; L.IJ = l[2] * k; L.AD = l[0] * m; L.AE = l[1] * m; L.DE = l[2] * m;
        L.IB = L.AB + L.AI; L.JC = L.AC + L.AJ; L.DB = L.AB + L.AD; L.EC = L.AC + L.AE; L.ID = L.AD - L.AI; L.JE = L.AE - L.AJ;
        const v = Object.keys(L).map(function (c) { return L[c]; });
        if (v.some(function (x, i) { return v.indexOf(x) !== i; }) || l[2] < 0.6 * Math.max(l[0], l[1]) || Math.max(l[0], l[1]) > 1.6 * Math.min(l[0], l[1])) continue;
        const P = T.triangle(alea, l[0], l[1], l[2], [0, 0, 230, 165]);
        if (couche) ['A', 'B', 'C'].forEach(function (r) { P[r] = [P[r][1], P[r][0]]; });
        P.I = T.arrondi(T.sur(P.A, P.B, -k / 10)); P.J = T.arrondi(T.sur(P.A, P.C, -k / 10)); P.D = T.arrondi(T.sur(P.A, P.B, -m / 10)); P.E = T.arrondi(T.sur(P.A, P.C, -m / 10));
        const n = alea.parmi(5, 'ABCDEFGH'.split('')), i = alea.parmi(2, 'IJKLMN'.split('')), x = alea.entier(0, 1), q = { numero: numero, conf: 'papillon', L: L, P: P, k: k, m: m, x: x, unite: alea.un(['cm', 'dm', 'mm', 'm']), n: { A: n[0], B: n[1], C: n[2], D: n[3], E: n[4], I: i[0], J: i[1] } };
        const t = [['AB', 'AC'], ['AI', 'AJ'], ['IB', 'JC'], ['AD', 'AE'], ['DB', 'EC'], ['ID', 'JE']], libre = function (c) { return [c[0], c[1], false, false]; };
        if (numero < 3) { const g = t[0], p = numero === 1 ? t[1] : t[3], s = numero === 1 ? t[2] : t[4]; q.t = [(x ? p : g).concat(true, true), libre(x ? g : p), libre(s)]; }
        // Q1 : D et E ne sont pas encore sur la figure, comme dans l'original. Q2 : quotients vrais, mais tirés d'autres triangles.
        if (numero === 1) q.seuls = true;
        if (numero === 2) q.autres = [t[1], t[2], t[5]];
        if (numero === 3) q.t = t.map(function (c, j) { const y = x ? [c[1], c[0]] : c; return j ? libre(y) : y.concat(true, true); });
        if (numero === 4) { q.donnees = x ? ['AB', 'AC', 'AJ', 'AD'] : ['AB', 'AC', 'AI', 'AE']; q.but = x ? ['AI', 'AE'] : ['AJ', 'AD']; }
        if (numero === 5) { q.donnees = x ? ['AB', 'AC', 'AI', 'EC'] : ['AB', 'AC', 'AJ', 'DB']; q.but = x ? ['JC', 'AD'] : ['IB', 'AE']; }
        return q;
      }
    },
    nombres: function (q) { return q.numero > 3; },
    solution: function (q) { return exo.nombres(q) ? { r1: MEP.thales3G1s3.saisi(q.L[q.but[0]], 2), r2: MEP.thales3G1s3.saisi(q.L[q.but[1]], 2) } : MEP.egalites3G1s3.solution(q); },
    codes: function (q, r) {
      return q.but.map(function (b, i) {
        const v = MEP.thales3G1s3.lire(r['r' + (i + 1)]), un = MEP.decimal(1, 2);
        if (!v) return 'ecriture';
        const e = v.moins(MEP.decimal(q.L[b], 2));
        if (v.egale(MEP.decimal(q.L[b], 2))) return 'juste';
        if (e.compare(un) < 0 && e.compare(MEP.decimal(-1, 2)) > 0) return 'approche';
        const o = { IB: ['AB', 'AI'], JC: ['AC', 'AJ'] }[b];
        return o && v.egale(MEP.decimal(q.L[o[0]] - q.L[o[1]], 2)) ? 'ordre' : 'calcul';
      });
    },
    verifier: function (q, r) {
      if (!exo.nombres(q)) return MEP.egalites3G1s3.analyser(q, r).code;
      if (!r.r1 && !r.r2) return 'vide';
      if (!r.r1 || !r.r2) return 'incomplet';
      const c = exo.codes(q, r);
      return ['ecriture', 'calcul', 'ordre', 'approche'].filter(function (x) { return c.indexOf(x) >= 0; })[0] || 'juste';
    },
    fautes: function (q, r) {
      if (!exo.nombres(q)) return MEP.egalites3G1s3.analyser(q, r).fautes;
      return exo.codes(q, r).map(function (c, i) { return c === 'calcul' || c === 'ordre' ? 'r' + (i + 1) : ''; }).filter(Boolean);
    },
    exemples: function (q) {
      if (!exo.nombres(q)) return MEP.egalites3G1s3.exemples(q);
      const s = exo.solution(q), K = MEP.thales3G1s3, avec = function (o) { return Object.assign({}, s, o); }, v = q.L[q.but[0]], l = [[avec({ r1: s.r2, r2: s.r1 }), 'calcul'], [avec({ r1: K.saisi(v + 100, 2) }), 'calcul'], [avec({ r2: K.saisi(q.L[q.but[1]] * 10 + 4, 3) }), 'approche'], [avec({ r1: ',' }), 'ecriture'], [avec({ r2: '' }), 'incomplet']];
      if (q.numero === 5) l.push([avec({ r1: K.saisi(q.x ? q.L.AC - q.L.AJ : q.L.AB - q.L.AI, 2) }), 'ordre']);
      return l;
    },
    explication: function (q) {
      const K = MEP.thales3G1s3, p = MEP.t4.p, n = function (r) { return K.nom(q, r); }, v = function (r) { return K.nombre(q.L[r]); }, som = function (t, a, b) { return n(t) + ' = ' + n(a) + ' + ' + n(b); };
      if (q.numero === 1) return p('On utilise la propriété de Thalès, puis le rappel avec ' + som('IB', 'AB', 'AI') + ' et ' + som('JC', 'AC', 'AJ') + '.');
      if (q.numero === 2) return p('On utilise la propriété de Thalès, puis le rappel avec ' + som('DB', 'AB', 'AD') + ' et ' + som('EC', 'AC', 'AE') + '.');
      if (q.numero === 3) return p('Le dernier quotient vient de la différence : ' + n('ID') + ' = ' + n('AD') + ' − ' + n('AI') + ' et ' + n('JE') + ' = ' + n('AE') + ' − ' + n('AJ') + '. Les cinq quotients peuvent être écrits dans n’importe quel ordre.');
      const regle = function (b, y, h, d) { return n(b) + ' = ' + n(y) + ' × ' + n(h) + ' ÷ ' + n(d) + ' = ' + v(y) + ' × ' + v(h) + ' ÷ ' + v(d) + ' = ' + K.mesure(q, b); };
      const moins = function (b, a, c) { return n(b) + ' = ' + n(a) + ' − ' + n(c) + ' = ' + v(a) + ' − ' + v(c) + ' = ' + K.mesure(q, b); }, plus = function (b, a, c) { return som(b, a, c) + ' = ' + v(a) + ' + ' + v(c) + ' = ' + K.mesure(q, b); };
      const l = q.numero === 4 ? (q.x ? [regle('AI', 'AJ', 'AB', 'AC'), regle('AE', 'AD', 'AC', 'AB')] : [regle('AJ', 'AI', 'AC', 'AB'), regle('AD', 'AE', 'AB', 'AC')])
        : q.x ? [regle('AJ', 'AI', 'AC', 'AB'), plus('JC', 'AC', 'AJ'), moins('AE', 'EC', 'AC'), regle('AD', 'AE', 'AB', 'AC')] : [regle('AI', 'AJ', 'AB', 'AC'), plus('IB', 'AB', 'AI'), moins('AD', 'DB', 'AB'), regle('AE', 'AD', 'AC', 'AB')];
      return MEP.html('div', {}, l.map(function (t) { return p(t + '.'); }));
    },
    consigne: function (q, champ) {
      const R = MEP.egalites3G1s3, K = MEP.thales3G1s3, T = MEP.t4, p = T.p, n = function (r) { return K.nom(q, r); }, texte = [];
      if (!exo.nombres(q)) texte.push(R.rappel(q.numero === 3));
      texte.push(p(R.donnees(q)));
      if (q.numero === 1) texte.push(p('Avec les triangles ' + n('ABC') + ' et ' + n('AIJ') + ', la propriété de Thalès permettrait de démontrer que :'));
      if (q.numero === 2) texte.push(p('Avec les triangles ' + n('ABC') + ' et ' + n('ADE') + ', la propriété de Thalès permettrait de démontrer que :'));
      if (q.numero === 3) texte.push(p('On obtient alors l’égalité de six quotients :'));
      if (!exo.nombres(q)) texte.push(R.suite(q, champ));
      else {
        const s = [['AB', 'AC'], ['AI', 'AJ'], ['IB', 'JC'], ['AD', 'AE'], ['DB', 'EC'], ['ID', 'JE']];
        texte.push(p('On obtient l’égalité des six quotients suivante :'), R.suite({ n: q.n, t: s }), p('On sait de plus que : ' + T.liste(q.donnees.map(function (r) { return K.egalite(q, r); })) + '.'),
          p(['On obtient alors : ', R.serre([n(q.but[0]) + ' = ', T.unite(champ('r1'), q.unite)]), ' et ', R.serre([n(q.but[1]) + ' = ', T.unite(champ('r2'), q.unite), '.'])]));
      }
      const points = Object.assign({}, q.P);
      if (q.seuls) { delete points.D; delete points.E; }
      return K.page(function (z) {
        MEP.preuves4G2.figure(z, { points: T.renommer(q, points), segments: (q.seuls ? ['IB', 'JC', 'BC', 'IJ'] : ['DB', 'EC', 'BC', 'IJ', 'DE']).map(n), titre: 'Les droites (' + n('IB') + ') et (' + n('JC') + ') se coupent en ' + n('A') + ' ; ' + (q.seuls ? '(' + n('BC') + ') et (' + n('IJ') + ')' : '(' + n('BC') + '), (' + n('IJ') + ') et (' + n('DE') + ')') + ' sont parallèles' });
      }, texte);
    },
    saisie: function (q) {
      if (!exo.nombres(q)) return MEP.egalites3G1s3.saisie(q);
      return { type: 'champs', touches: MEP.t4.DECIMAL, max: 6, champs: { r1: { etiquette: 'Première longueur' }, r2: { etiquette: 'Seconde longueur' } } };
    },
    aide: function (zone) {
      const R = MEP.egalites3G1s3, p = MEP.t4.p, f = MEP.fraction;
      R.aidePapillon(zone);
      zone.append(p('Pour chaque quotient, repère les deux droites qui se coupent : les longueurs du haut sont sur l’une, les longueurs du bas sur l’autre. Les bouts se correspondent grâce aux droites parallèles.'),
        p(['Sur cette figure, US est sur la même droite que RS, et VT sur la même droite que RT. Comme US = RS + RU et VT = RT + RV, ', R.egalite([['RS', 'RT'], ['US', 'VT']]), '.']),
        p('Avec deux points U et W du même côté de R, on fait une différence : UW = RW − RU.'),
        p(['Pour calculer une longueur, choisis deux quotients dont tu connais trois longueurs. Exemple : ', f('RU', '4'), ' = ', f('9', '6'), ' donne RU = 4 × 9 ÷ 6 = 6.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
