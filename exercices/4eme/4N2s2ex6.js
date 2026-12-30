/*
 * 4N2s2ex6.js — « Comparer (cas général) »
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
    id: '4N2s2ex6',
    titre: 'Comparer (cas général)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    get remarques() { return MEP.fractions4N2.REMARQUES; },
    get messages() { return MEP.fractions4N2.MESSAGES; },
    tirer: function (numero, alea) {
      const R = alea.entier, P = MEP.fractions.pgcd, max = numero > 7 ? 35 : 25, s = [5, 6, 7, 10].indexOf(numero) >= 0 ? -1 : 1;
      const t = MEP.fractions.jusqua(function () { return [R(1, 49), R(2, max), R(1, 49), R(2, max)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], d = P(f, h);
        if (Math.abs(e * h - f * g) >= 5 || e === f || g === h || e === g || f === h) return false;
        if (numero === 4 || numero === 7) return (d === f || d === h) && g % h !== 0 && e % f !== 0;
        if (f * h >= 100) return false;
        return numero < 4 ? d === 1 && P(e, f) === 1 && P(g, h) === 1 : numero < 7 ? d === 1 : d !== 1 && d !== f && d !== h;
      });
      return { a: [s * t[0], t[1]], b: [s * t[2], t[3]] };
    },
    consigne: function (q) { return MEP.fractions4N2.enonce(q); },
    examiner: function (q, r) {
      const R = MEP.fractions4N2, lu = R.lire(r, ['nA', 'dA', 'nB', 'dB'], R.calcul), v = lu.v;
      if (lu.code) return { code: lu.code, fautes: [] };
      const nuls = ['dA', 'dB'].filter(function (n) { return v[n] === 0; });
      if (nuls.length) return { code: 'zero', fautes: nuls };
      if (v.dA !== v.dB) return { code: 'denominateurs', fautes: ['dA', 'dB'] };
      const mal = [['A', q.a], ['B', q.b]].filter(function (p) { return !R.egales([v['n' + p[0]], v['d' + p[0]]], p[1]); }).map(function (p) { return p[0]; });
      return mal.length ? { code: mal.join(''), fautes: mal.map(function (l) { return 'n' + l; }) } : { code: 'juste', fautes: [] };
    },
    temps: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, D = R.ppcm([q.a[1], q.b[1]]), ecrire = function (k) { return { nA: R.n(k * R.avec(q.a, D)[0]), dA: R.n(k * D), nB: R.n(k * R.avec(q.b, D)[0]), dB: R.n(k * D) }; };
      return [{
        titre: 'Même dénominateur', echec: 'clore',
        consigne: function (q, champ) {
          return [F.p('Écris ces deux fractions avec le même dénominateur. Tu peux donner un nombre ou un produit, comme 11 × 13 :'),
            MEP.html('p', { 'class': 'calcul5' }, [F.ensemble(['A = ', MEP.fraction(champ('nA'), champ('dA'))]), MEP.html('span', { style: 'display:inline-block;width:2em' }, ''), F.ensemble(['B = ', MEP.fraction(champ('nB'), champ('dB'))])])];
        },
        saisie: { type: 'champs', touches: '1234567890−×'.split(''), champs: { nA: { max: 7, etiquette: 'A, numérateur' }, dA: { max: 7, etiquette: 'A, dénominateur' }, nB: { max: 7, etiquette: 'B, numérateur' }, dB: { max: 7, etiquette: 'B, dénominateur' } } },
        verifier: function (q, r) { return exo.examiner(q, r).code; },
        fautes: function (q, r) { return exo.examiner(q, r).fautes; },
        solution: function () { return ecrire(1); },
        autresJustes: function (q) { return [ecrire(2), { nA: R.n(q.a[0]) + '×' + q.b[1], dA: q.a[1] + '×' + q.b[1], nB: R.n(q.b[0]) + '×' + q.a[1], dB: q.b[1] + '×' + q.a[1] }]; },
        explication: function (q) {
          const detail = function (nom, f) { const k = D / f[1]; return R.chaine(nom, k === 1 ? [R.fr(f)] : [R.fr(f), F.produits(f[0], k, f[1], k), R.fr(R.avec(f, D))]); };
          return ['Le plus petit multiple commun aux dénominateurs ' + q.a[1] + ' et ' + q.b[1] + ' est ' + D + '. ', detail('A', q.a), ' et ', detail('B', q.b), '. Un autre multiple commun convient aussi.'];
        },
        exemples: function (q) {
          const s = ecrire(1), avec = function (o) { return Object.assign({}, s, o); }, a = R.avec(q.a, D)[0], b = R.avec(q.b, D)[0];
          return [[avec({ nA: R.n(a + 1) }), 'A'], [avec({ nB: R.n(b + 1) }), 'B'], [avec({ nA: R.n(a + 1), nB: R.n(b + 1) }), 'AB'], [avec({ dA: String(D + 1) }), 'denominateurs'], [avec({ dB: '0' }), 'zero'],
            [avec({ dB: '' }), 'incomplet'], [avec({ dB: '0' + D }), 'zeros'], [avec({ nA: '3×' }), 'ecriture']];
        }
      }, R.tempsSigne(q)];
    },
    aide: function (zone) {
      MEP.fractions4N2.aideComparer(zone);
      zone.append(MEP.fractions.p('Le produit des deux dénominateurs est toujours un dénominateur commun : 14 × 21 = 294 convient, mais 42 donne des calculs plus simples.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
