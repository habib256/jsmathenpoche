/*
 * tests/demos/demo121.js — trois quotients égaux, en lettres puis avec les valeurs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PAIRES = q => ({ petit: 'A' + q.m + q.n, grand: 'ABC' });
  const exo = {
    id: 'demo121',
    titre: 'Écrire les quotients de Thalès',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures'],
    remarques: { vide: 'Il faut compléter les quotients !', incomplet: 'Il manque des longueurs !', ecriture: 'Un nombre est mal écrit !' },
    messages: { lettres: 'Un point n’existe pas sur la figure !', renverse: 'Un quotient est renversé par rapport aux autres !', double: 'Tu as écrit deux fois le même quotient !', remplacer: 'Remplace les longueurs connues par leur valeur !', faux: 'Les côtés ne se correspondent pas !' },
    tirer: (numero, alea) => { const k = alea.un([3, 5, 7]), l = alea.parmi(3, [4, 6, 8, 10, 12]); return { m: alea.un(['M', 'R', 'E']), n: alea.un(['N', 'S', 'F']), v: l.map(x => String(x)), w: l.map(x => MEP.nb(x).fois(MEP.decimal(k * 5, 1)).texte(0, false)) }; },
    figure: (q, zone) => {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 210', role: 'img', 'aria-label': 'Triangle ABC coupé par la droite (' + q.m + q.n + ')' }, zone), S = [200, 24], B = [60, 180], C = [350, 180], t = .55, M = [S[0] + (B[0] - S[0]) * t, S[1] + (B[1] - S[1]) * t], N = [S[0] + (C[0] - S[0]) * t, S[1] + (C[1] - S[1]) * t];
      [[S, B], [S, C], [B, C], [M, N]].forEach(s => MEP.trait(s[0], s[1], svg));
      [['A', S, 14, -4], ['B', B, -16, 10], ['C', C, 16, 10], [q.m, M, -18, 0], [q.n, N, 18, 0]].forEach(l => MEP.lettre(l[1][0] + l[2], l[1][1] + l[3], l[0], svg));
    },
    temps: q => {
      const o = PAIRES(q), l = ['A' + q.m, 'A' + q.n, q.m + q.n], g = ['AB', 'AC', 'BC'], valeurs = { AB: q.w[0], AC: q.w[1], BC: q.w[2] };
      valeurs[l[0]] = q.v[0]; valeurs[l[2]] = q.v[2];
      const touches = ['A', 'B', 'C', q.m, q.n], plus = Object.assign({ valeurs: valeurs, remplacer: true, prefixe: 'v' }, o), ecrire = (p, a, b) => a.reduce((r, x, i) => { r[p + 'n' + (i + 1)] = x; r[p + 'd' + (i + 1)] = b[i]; return r; }, {});
      const s = ecrire('', l, g), s2 = ecrire('v', l.map(x => valeurs[x] || x), g.map(x => valeurs[x]));
      return [
        { titre: 'En lettres', consigne: (q, champ) => ['Les droites (' + l[2] + ') et (BC) sont parallèles. ' + q.m + ' est sur [AB] et ' + q.n + ' sur [AC]. Écris les trois quotients égaux : ', MEP.rapports(3, champ)], saisie: { type: 'champs', touches: touches, majuscules: true, champs: MEP.champsRapports(3, { champ: { max: 2 } }) },
          verifier: (q, r) => MEP.verifierRapports(r, o).code, fautes: (q, r) => MEP.verifierRapports(r, o).fautes, solution: () => s,
          exemples: () => [[Object.assign({}, s, { n2: s.d2, d2: s.n2 }), 'renverse'], [Object.assign({}, s, { n2: s.n1, d2: s.d1 }), 'double'], [Object.assign({}, s, { n1: 'AA' }), 'lettres']],
          autresJustes: () => [ecrire('', g, l), ecrire('', l.slice().reverse(), g.slice().reverse())], explication: 'Les côtés des deux triangles se correspondent deux à deux.' },
        { titre: 'Avec les valeurs', consigne: (q, champ) => [l[0] + ' = ' + q.v[0] + ' cm, AB = ' + q.w[0] + ' cm, AC = ' + q.w[1] + ' cm, ' + l[2] + ' = ' + q.v[2] + ' cm et BC = ' + q.w[2] + ' cm. Remplace les longueurs connues : ', MEP.rapports(3, champ, { prefixe: 'v' })],
          saisie: { type: 'champs', touches: '1234567890,'.split('').concat(touches), majuscules: true, champs: MEP.champsRapports(3, { prefixe: 'v' }) },
          verifier: (q, r) => MEP.verifierRapports(r, plus).code, fautes: (q, r) => MEP.verifierRapports(r, plus).fautes, solution: () => s2,
          exemples: () => [[Object.assign({}, s2, { vn1: l[0] }), 'remplacer'], [Object.assign({}, s2, { vn1: '5,' }), 'ecriture']], explication: 'Seule la longueur ' + l[1] + ' n’est pas connue.' }
      ];
    },
    aide: zone => { zone.append(MEP.html('p', {}, 'On écrit chaque côté du petit triangle sur le côté du grand triangle qui lui correspond. Avec RST et RUV, où (ST) // (UV) :'), MEP.rapports(3, () => '', { fixes: { n1: 'RS', d1: 'RU', n2: 'RT', d2: 'RV', n3: 'ST', d3: 'UV' } })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
