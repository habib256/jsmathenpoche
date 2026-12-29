/*
 * 5N2s3ex4.js — « Petits problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // {1}, {2} et {3} : les fractions ; textes des deux réponses.
  const PROBLEMES = [
    { texte: ['Un triathlon se compose d’une épreuve de natation, d’une épreuve de vélo et d’une course à pied.', 'La natation représente {1} de la distance totale et le vélo {2} de cette distance.'], total: 'La natation et le vélo représentent ensemble ', totalFin: ' de la distance totale.', reste: 'La course à pied représente ', resteFin: ' de la distance totale.' },
    { texte: ['Caroline et Marine ont ouvert un pot de confiture de myrtilles.', 'Caroline a mangé {1} du pot entier et Marine {2} du pot entier.'], total: 'Elles ont mangé à elles deux ', totalFin: ' du pot.', reste: 'Il reste ', resteFin: ' du pot.' },
    { texte: ['Mlle Milliard partage sa fortune entre ses trois neveux.', 'Yann reçoit {1} de cette fortune, Rafael en reçoit {2} et Michel reçoit le reste.'], total: 'Yann et Rafael reçoivent à eux deux ', totalFin: ' de la fortune.', reste: 'Michel reçoit ', resteFin: ' de la fortune.' },
    { texte: ['Une commune partage une somme d’argent entre trois clubs de sport.', 'Le club d’athlétisme reçoit {1} de cette somme, le club de football {2} et le club de rugby reçoit le reste.'], total: 'L’athlétisme et le football reçoivent ensemble ', totalFin: ' de la somme.', reste: 'Le rugby reçoit ', resteFin: ' de la somme.' },
    { texte: ['Sébastien tond une grande pelouse en plusieurs jours.', 'Il en a tondu {1} jeudi, {2} vendredi et {3} samedi.'], total: 'En trois jours, il a tondu ', totalFin: ' de la pelouse.', reste: 'Il lui reste à tondre ', resteFin: ' de la pelouse.' }
  ];
  const ppcm = function (l) { return l.reduce(function (a, b) { return a * b / MEP.fractions.pgcd(a, b); }, 1); };
  const calcul = function (q) { const D = ppcm(q.l.map(function (f) { return f[1]; })), n = q.l.map(function (f) { return f[0] * D / f[1]; }); return { D: D, n: n, s: n.reduce(function (a, b) { return a + b; }, 0) }; };
  const deux = function (r, k) { return { num: r['n' + k], den: r['d' + k] }; };

  const exo = {
    id: '5N2s3ex4',
    titre: 'Petits problèmes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    outils: ['brouillon'],
    remarques: { vide: 'Il faut écrire deux fractions !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', total: 'La première fraction est fausse !', reste: 'La première fraction est juste, mais pas la seconde !' },
    tirer: function (numero, alea) {
      const R = alea.entier, un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; };
      let l;
      if (numero < 5) {
        const t = MEP.fractions.jusqua(function () { return [R(2, 15), R(2, 25), R(2, 15), R(6, 30)]; }, function (c) {
          const e = c[0], f = c[1], g = c[2], h = c[3];
          return h % f === 0 && h !== f && e * h + g * f < f * h && un(e, f) && un(g, h) && un(e * h / f + g, h);
        });
        l = [[t[0], t[1]], [t[2], t[3]]];
      } else l = MEP.fractions.jusqua(function () {
        const e = R(2, 10), f = e + R(0, 14), m = R(2, 15), n = f + R(1, 15), h = f * n * R(2, 10) / MEP.fractions.pgcd(f, n), a = MEP.fractions.pgcd(e, f), b = MEP.fractions.pgcd(m, n);
        return [[e / a, f / a], [2 * R(1, 14) - 1, h], [m / b, n / b]];
      }, function (l) { const c = calcul({ l: l }); return l[1][1] <= 60 && c.s < c.D && un(l[1][0], l[1][1]); });
      return { numero: numero, l: l };
    },
    verifier: function (q, r) {
      const noms = ['n1', 'd1', 'n2', 'd2'], vides = noms.filter(function (n) { return !r[n]; }).length, c = calcul(q);
      if (vides) return vides === 4 ? 'vide' : 'incomplet';
      const a = MEP.fractions5.fraction.verifier(deux(r, 1), c.s, c.D), b = MEP.fractions5.fraction.verifier(deux(r, 2), c.D - c.s, c.D);
      if (a === 'zeros' || b === 'zeros') return 'zeros';
      if (a === 'zero' || b === 'zero') return 'zero';
      return a === 'juste' ? b === 'juste' ? 'juste' : 'reste' : b === 'juste' ? 'total' : 'faux';
    },
    fautes: function (q, r) {
      const c = calcul(q), v = {};
      ['n1', 'd1', 'n2', 'd2'].forEach(function (n) { v[n] = Number(r[n]); });
      return MEP.fractions5.fin(v, 'n1', 'd1', c.s, c.D).concat(MEP.fractions5.fin(v, 'n2', 'd2', c.D - c.s, c.D));
    },
    solution: function (q) { const c = calcul(q); return { n1: String(c.s), d1: String(c.D), n2: String(c.D - c.s), d2: String(c.D) }; },
    explication: function (q) {
      const c = calcul(q), plus = function (l) { return [].concat.apply([], l.map(function (x, i) { return i ? [' + ', x] : [x]; })); };
      const donnees = q.l.map(function (f) { return MEP.fractions.fr(f[0], f[1]); }), memes = c.n.map(function (n) { return MEP.fractions.fr(n, c.D); });
      return [MEP.fractions.p(['On additionne les fractions, avec le dénominateur ' + c.D + ' : ', MEP.fractions.ensemble(plus(donnees).concat(' = ', plus(memes), ' = ', MEP.fractions.fr(c.s, c.D))), '.']),
        MEP.fractions.p(['Le tout est égal à 1, c’est-à-dire à ', MEP.fractions.fr(c.D, c.D), '. Il reste donc ', MEP.fractions.ensemble([MEP.fractions.fr(c.D, c.D), ' − ', MEP.fractions.fr(c.s, c.D), ' = ', MEP.fractions.fr(c.D - c.s, c.D)]), '.'])];
    },
    consigne: function (q, champ) {
      const p = PROBLEMES[q.numero - 1], mettre = function (t) { return MEP.fractions.p(t.split(/\{(\d)\}/).map(function (m, i) { return i % 2 ? MEP.fractions.fr(q.l[m - 1][0], q.l[m - 1][1]) : m; })); };
      return p.texte.map(mettre).concat(MEP.fractions.p('Complète par des fractions :'), MEP.fractions.p([p.total, MEP.fraction(champ('n1'), champ('d1')), p.totalFin]), MEP.fractions.p([p.reste, MEP.fraction(champ('n2'), champ('d2')), p.resteFin]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { n1: { max: 4, etiquette: 'Première fraction, numérateur' }, d1: { max: 4, etiquette: 'Première fraction, dénominateur' }, n2: { max: 4, etiquette: 'Seconde fraction, numérateur' }, d2: { max: 4, etiquette: 'Seconde fraction, dénominateur' } } },
    autresJustes: function (q) { const s = exo.solution(q), d = {}; Object.keys(s).forEach(function (n) { d[n] = String(2 * Number(s[n])); }); return [d]; },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      return [[avec({ n1: String(Number(s.n1) + 1), n2: String(Number(s.n2) + 1) }), 'faux'], [avec({ n1: String(Number(s.n1) + 1) }), 'total'], [avec({ n2: String(Number(s.n2) + 1) }), 'reste'], [avec({ d1: '0' }), 'zero'], [avec({ n2: '' }), 'incomplet'], [avec({ n1: '0' + s.n1 }), 'zeros']];
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p(['Pour additionner des fractions, on les écrit d’abord avec le même dénominateur. Exemple : ', MEP.fractions.ensemble([MEP.fractions.fr(1, 3), ' + ', MEP.fractions.fr(2, 9), ' = ', MEP.fractions.fr(3, 9), ' + ', MEP.fractions.fr(2, 9), ' = ', MEP.fractions.fr(5, 9)]), '.']),
        MEP.fractions.p(['Le tout est représenté par le nombre 1. Pour trouver ce qui reste, on soustrait : ', MEP.fractions.ensemble(['1 − ', MEP.fractions.fr(5, 9), ' = ', MEP.fractions.fr(9, 9), ' − ', MEP.fractions.fr(5, 9), ' = ', MEP.fractions.fr(4, 9)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
