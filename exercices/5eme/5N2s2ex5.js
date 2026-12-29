/*
 * 5N2s2ex5.js — « Comparer (dénominateurs multiples) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const INVERSE = { '<': '>', '=': '=', '>': '<' };
  const signe = function (a, b) { return MEP.fractions5.SIGNES[Math.sign(a[0] * b[1] - b[0] * a[1]) + 1]; };
  const vaut = function (x, f) { return MEP.fractions5.egales(x[0], x[1], f[0], f[1]); }, meme = function (x, f) { return x[0] === f[0] && x[1] === f[1]; };
  const chiffres = '1234567890'.split('');

  const exo = {
    id: '5N2s2ex5',
    titre: 'Comparer (dénominateurs multiples)',
    essais: 2,
    note: 'dernier',
    modules: ['deroulement', 'choix', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', signe_vide: 'Il faut choisir un symbole !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', autre: 'Ce n’est pas ce qui est attendu ! Écris les fractions avec le même dénominateur !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // q.a et q.b : les deux fractions ; q.i : rang de celle qu'il faut transformer ; q.k : par quel nombre.
    tirer: function (numero, alea) {
      const R = alea.entier, un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; };
      const premier = alea.un('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')), noms = [premier, alea.un('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('').filter(function (l) { return l !== premier; }))];
      if (numero === 5) {
        const t = MEP.fractions.jusqua(function () { return [R(2, 12), R(1, 99), R(2, 14)]; }, function (c) { return 2 * Math.abs(c[0] * c[2] - c[1]) < c[2] && un(c[0], c[1]) && un(c[1], c[2]); });
        return { numero: numero, noms: noms, a: [t[0], 1], b: [t[1], t[2]], i: 0, k: t[2] };
      }
      const tot = numero < 5, i = R(0, 1);
      const t = MEP.fractions.jusqua(function () { const d = R(2, 10); return [R(2, tot ? 12 : 100), d, R(2, 100), R(2, 10)]; }, function (c) {
        const f = c[1], h = f * c[3], ecart = Math.abs(c[0] * h - f * c[2]);
        if (c.join() === '3,4,17,5') return false; // l'exemple de l'aide
        if (c[0] % c[2] === 0 || c[2] % c[0] === 0 || c[0] % f === 0 || c[2] % h === 0) return false;
        return tot ? ecart < 10 && un(c[0], f) && un(c[2], h) : 5 * ecart < f * h;
      });
      const petite = [t[0], t[1]], grande = [t[2], t[1] * t[3]];
      return { numero: numero, noms: noms, a: i ? grande : petite, b: i ? petite : grande, i: i, k: t[3] };
    },
    consigne: function (q) {
      return [MEP.fractions.p('On veut comparer ces deux nombres :'), MEP.fractions.p([MEP.fractions.ensemble([q.noms[0] + ' = ', q.a[1] === 1 ? String(q.a[0]) : MEP.fractions.fr(q.a[0], q.a[1])]), ' et ', MEP.fractions.ensemble([q.noms[1] + ' = ', MEP.fractions.fr(q.b[0], q.b[1])])])];
    },
    temps: function (q) {
      const f = q.i ? q.b : q.a, autre = q.i ? q.a : q.b, nom = q.noms[q.i], D = autre[1], n = f[0] * q.k, long = q.numero < 6;
      const montre = function (x) { return x[1] === 1 ? String(x[0]) : MEP.fractions.fr(x[0], x[1]); };
      const gauche = q.i ? autre : [n, D], droite = q.i ? [n, D] : autre, bon = signe(q.a, q.b);
      const noms = long ? ['x', 'y', 'n', 'm'] : ['n', 'm'], dits = { x: 'Facteur du numérateur', y: 'Facteur du dénominateur', n: 'Numérateur', m: 'Dénominateur' };
      const nombres = function (r, l) { return l.map(function (c) { return Number(r[c]); }); };
      const lacunes = function (r, l) { const v = l.filter(function (c) { return !r[c]; }).length; return v ? v === l.length ? 'vide' : 'incomplet' : l.some(function (c) { return /^0\d/.test(r[c]); }) ? 'zeros' : ''; };
      const liste = [
        { titre: 'Même dénominateur', echec: q.numero === 1 || q.numero === 2 ? undefined : 'clore',
          consigne: function (q, champ) {
            const fin = MEP.fraction(champ('n'), champ('m')), depart = f[1] === 1 ? [String(f[0]), ' = ', MEP.fractions.fr(f[0], 1)] : [MEP.fractions.fr(f[0], f[1])];
            return [MEP.fractions.p('Écris ' + nom + ' avec le même dénominateur que ' + q.noms[1 - q.i] + ' :'), MEP.fractions.p([MEP.fractions.ensemble([nom + ' = '].concat(depart, long ? [' = ', MEP.fraction([f[0] + ' × ', champ('x')], [f[1] + ' × ', champ('y')])] : [], ' = ', fin))])];
          },
          saisie: { type: 'champs', touches: chiffres, champs: MEP.fractions.champs(noms.reduce(function (o, c) { o[c] = dits[c]; return o; }, {}), 4) },
          verifier: function (q, r) {
            const l = lacunes(r, noms), v = nombres(r, ['n', 'm']), x = Number(r.x);
            if (l) return l;
            if (Number(r.m) === 0 || long && Number(r.y) === 0) return 'zero';
            if (!vaut(v, f) || long && (r.x !== r.y || v[0] !== f[0] * x || v[1] !== f[1] * x)) return 'faux';
            return v[1] === D ? 'juste' : 'autre';
          },
          fautes: function (q, r) { const s = { x: q.k, y: q.k, n: n, m: D }; return noms.filter(function (c) { return Number(r[c]) !== s[c]; }); },
          solution: function (q) { const s = { x: q.k, y: q.k, n: n, m: D }, o = {}; noms.forEach(function (c) { o[c] = String(s[c]); }); return o; },
          explication: function (q) { return [f[1] + ' × ' + q.k + ' = ' + D + ', donc on multiplie aussi le numérateur par ' + q.k + ' : ', MEP.fractions.ensemble([nom + ' = ', MEP.fractions.produits(f[0], q.k, f[1], q.k), ' = ', MEP.fractions.fr(n, D)]), '.']; },
          exemples: function (q) {
            const e = function (x, a, b) { return long ? { x: String(x), y: String(x), n: String(a), m: String(b) } : { n: String(a), m: String(b) }; }, k = q.k + 1;
            return [[e(q.k, n + 1, D), 'faux'], [e(k, f[0] * k, f[1] * k), 'autre'], [e(q.k, n, 0), 'zero'], [e(q.k, n, ''), 'incomplet'], [e(q.k, '0' + n, D), 'zeros']];
          } },
        { titre: 'Comparer', essais: 1, echec: long ? undefined : 'clore', messages: { faux: 'Faux ! Quand deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.' },
          remarques: { vide: 'Il faut choisir un symbole !' },
          consigne: function () { return [MEP.fractions.p('Choisis le bon symbole :'), MEP.html('p', { 'class': 'bilan' }, [MEP.fractions.fr(gauche[0], gauche[1]), ' … ', MEP.fractions.fr(droite[0], droite[1])])]; },
          saisie: { type: 'choix', colonnes: 3, choix: [['<', '<'], ['=', '='], ['>', '>']] },
          verifier: function (q, r) { return !r ? 'vide' : r === bon ? 'juste' : 'faux'; },
          solution: function () { return bon; },
          explication: function () { return [gauche[0] + ' ' + bon + ' ' + droite[0] + ', donc ', MEP.fractions.ensemble([MEP.fractions.fr(gauche[0], gauche[1]), ' ' + bon + ' ', MEP.fractions.fr(droite[0], droite[1])]), long ? [' et ', MEP.fractions.ensemble([montre(q.a), ' ' + bon + ' ', montre(q.b)])] : '', '.'].reduce(function (l, x) { return l.concat(x); }, []); } }
      ];
      if (!long) liste.push({
        titre: 'Conclure', gratuites: { reduites: 2 },
        remarques: { signe_vide: 'Il faut choisir un symbole !', reduites: function (q, r, reponses, reste) { return 'C’est correct, mais tu dois comparer les fractions du départ !' + (reste ? '' : ' Dernière chance !'); } },
        messages: { reduites: 'Tu devais comparer les fractions du départ !', signe: 'Faux ! Ce n’est pas le bon symbole !' },
        consigne: function (q, champ) { return [MEP.fractions.p('Complète la conclusion avec les fractions du départ :'), MEP.fractions.p(['donc ', MEP.fraction(champ('n1'), champ('d1')), ' ', champ('s'), ' ', MEP.fraction(champ('n2'), champ('d2'))])]; },
        saisie: { type: 'champs', touches: chiffres, champs: { n1: { max: 4, etiquette: 'Première fraction, numérateur' }, d1: { max: 4, etiquette: 'Première fraction, dénominateur' }, s: { choix: [['<', '<'], ['=', '='], ['>', '>']], boutons: true, etiquette: 'Symbole' }, n2: { max: 4, etiquette: 'Seconde fraction, numérateur' }, d2: { max: 4, etiquette: 'Seconde fraction, dénominateur' } } },
        verifier: function (q, r) {
          const noms = ['n1', 'd1', 'n2', 'd2'], l = lacunes(r, noms), x = nombres(r, ['n1', 'd1']), y = nombres(r, ['n2', 'd2']);
          if (l === 'vide' && r.s) return 'incomplet';
          if (l) return l;
          if (!r.s) return 'signe_vide';
          if (!x[1] || !y[1]) return 'zero';
          const exact = meme(x, q.a) && meme(y, q.b) || meme(x, q.b) && meme(y, q.a), egal = vaut(x, q.a) && vaut(y, q.b) || vaut(x, q.b) && vaut(y, q.a);
          return !egal ? 'faux' : r.s !== signe(x, y) ? 'signe' : exact ? 'juste' : 'reduites';
        },
        solution: function (q) { return { n1: String(q.a[0]), d1: String(q.a[1]), s: bon, n2: String(q.b[0]), d2: String(q.b[1]) }; },
        autresJustes: function (q) { return [{ n1: String(q.b[0]), d1: String(q.b[1]), s: INVERSE[bon], n2: String(q.a[0]), d2: String(q.a[1]) }]; },
        explication: function (q) { return [MEP.fractions.ensemble([MEP.fractions.fr(gauche[0], gauche[1]), ' ' + bon + ' ', MEP.fractions.fr(droite[0], droite[1])]), ', donc ', MEP.fractions.ensemble([montre(q.a), ' ' + bon + ' ', montre(q.b)]), '.']; },
        exemples: function (q) {
          const e = function (a, s, b) { return { n1: String(a[0]), d1: String(a[1]), s: s, n2: String(b[0]), d2: String(b[1]) }; };
          return [[e([q.a[0] + 1, q.a[1]], bon, q.b), 'faux'], [e(q.a, bon === '<' ? '>' : '<', q.b), 'signe'], [e(gauche, bon, droite), 'reduites'], [e(q.a, '', q.b), 'signe_vide'], [e(q.a, bon, [q.b[0], '']), 'incomplet'], [e([q.a[0], 0], bon, q.b), 'zero'], [e(['0' + q.a[0], q.a[1]], bon, q.b), 'zeros']];
        }
      });
      return liste;
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Pour comparer deux fractions, on les écrit avec le même dénominateur. La plus grande est alors celle qui a le plus grand numérateur.'),
        MEP.fractions.p(['Exemple : comparer ', MEP.fractions.fr(3, 4), ' et ', MEP.fractions.fr(17, 20), '. 20 est un multiple de 4 : 4 × 5 = 20.']),
        MEP.fractions.p([MEP.fractions.ensemble([MEP.fractions.fr(3, 4), ' = ', MEP.fractions.produits(3, 5, 4, 5), ' = ', MEP.fractions.fr(15, 20)]), ' et 15 < 17, donc ', MEP.fractions.ensemble([MEP.fractions.fr(3, 4), ' < ', MEP.fractions.fr(17, 20)]), '.']),
        MEP.fractions.p('Un nombre entier peut s’écrire avec le dénominateur 1. Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
