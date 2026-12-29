/*
 * 5N2s6ex2.js — « Distributivité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // q.genre : 1 et 2, e/f × (f/h ± m/e) ; 3 et 4, e/f × g/h ± e/f × p/r. Questions impaires : transformer ; paires : calculer.
  const CASES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ecrit = function (f) { return f[0] + '/' + f[1]; };
  const expression = function (q) { const k = ecrit(q.k), x = ecrit(q.x), y = ecrit(q.y); return q.genre < 3 ? k + '×(' + x + q.s + y + ')' : k + '×' + x + q.s + k + '×' + y; };
  const autreForme = function (q) { return expression(Object.assign({}, q, { genre: q.genre < 3 ? 3 : 1 })); };
  const total = function (q) { const D = q.x[1] * q.y[1], a = q.x[0] * q.y[1], b = q.y[0] * q.x[1]; return [q.k[0] * (q.s === '+' ? a + b : a - b), q.k[1] * D]; };
  const paire = function (r, n, d) { return [Number(r[n]), Number(r[d])]; }, fois = function (x, y) { return [x[0] * y[0], x[1] * y[1]]; };
  const egal = function (x, y) { return MEP.fractions5.egales(x[0], x[1], y[0], y[1]); };
  const ligne = function (q, t) { return MEP.fractions5.ligne(q.lettre, [MEP.formule(t)]); };
  const noms = function (q) { return q.genre === 1 ? CASES : CASES.slice(0, 6); };

  const exo = {
    id: '5N2s6ex2',
    titre: 'Distributivité',
    essais: 2,
    modules: ['champs', 'formules', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['brouillon'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct ! Mais ta réponse n’est pas simplifiée le plus possible !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', ordre: 'Faux ! Dans une soustraction, l’ordre des termes compte !', facteur: 'Faux ! La première fraction doit être le facteur commun !' },
    preparer: function (alea) {
      const R = alea.entier, un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; }, lettres = alea.parmi(5, 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')), l = [];
      const convient = function (q) { const t = total(q); return t[0] > 0 && t[0] % t[1] !== 0; };
      for (let i = 0; i < 5; i++) {
        const q = MEP.fractions.jusqua(function () {
          if (i % 2) { const e = R(2, 10); return { k: [e, R(2, 10)], x: [R(2, 10), R(2, 10)], y: [R(2, 10), R(2, 10)], s: e % 2 ? '+' : '−' }; }
          const e = R(2, 20), f = R(2, 10), h = R(2, 20); return { k: [e, f], x: [f, h], y: [R(2, 10), e], s: h % 2 ? '+' : '−' };
        }, function (q) {
          const e = q.k[0], f = q.k[1], g = q.x[0], h = q.x[1], m = q.y[0], n = q.y[1];
          if (!convient(q) || !un(e, f) || !un(m, n)) return false;
          return i % 2 ? un(g, h) && h % n === 0 && h !== n && m !== e && f !== h : un(f, m) && un(e, h) && h !== e && f !== m && f !== h && h % f === 0;
        });
        q.lettre = lettres[i];
        [1, 2].forEach(function (g) { l.push(Object.assign({}, q, { genre: g + (i % 2 ? 2 : 0) })); });
      }
      return l;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    consigne: function (q, champ) {
      const f = function (a, b) { return MEP.fraction(champ(a), champ(b)); }, l = [ligne(q, expression(q))], s = ' ' + q.s + ' ';
      if (q.genre === 1) return l.concat(MEP.fractions.p('Développe ' + q.lettre + ', sans effectuer les calculs.'), MEP.html('p', { 'class': 'calcul5' }, [MEP.fractions.ensemble([q.lettre + ' = ', f('a', 'b'), ' × ', f('c', 'd')]), s, MEP.fractions.ensemble([f('e', 'f'), ' × ', f('g', 'h')])]));
      if (q.genre === 3) return l.concat(MEP.fractions.p('Factorise ' + q.lettre + ', sans effectuer les calculs. Écris le facteur commun devant la parenthèse.'), MEP.fractions5.ligne(q.lettre, [f('a', 'b'), ' × ( ', f('c', 'd'), s, f('e', 'f'), ' )']));
      return l.concat(MEP.fractions.p('Effectue le calcul de ' + q.lettre + '. Les étapes intermédiaires ne sont pas évaluées : tu peux utiliser le brouillon. Donne le résultat sous la forme d’une fraction simplifiée.'), MEP.fractions5.ligne(q.lettre, [f('num', 'den')]));
    },
    saisie: function (q) {
      if (q.genre % 2 === 0) return MEP.simplif5.saisie();
      const c = {}, rangs = ['Première', 'Deuxième', 'Troisième', 'Quatrième'];
      noms(q).forEach(function (n, i) { c[n] = { max: 3, etiquette: rangs[Math.floor(i / 2)] + ' fraction, ' + (i % 2 ? 'dénominateur' : 'numérateur') }; });
      return { type: 'champs', touches: '1234567890'.split(''), champs: c };
    },
    verifier: function (q, r) {
      if (q.genre % 2 === 0) return MEP.simplif5.verifier(r, total(q));
      const l = noms(q), vides = l.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      if (l.some(function (n) { return /^0\d/.test(r[n]); })) return 'zeros';
      if (l.some(function (n, i) { return i % 2 && Number(r[n]) === 0; })) return 'zero';
      const a = paire(r, 'a', 'b'), b = paire(r, 'c', 'd'), c = paire(r, 'e', 'f');
      const u = q.genre === 1 ? fois(a, b) : b, v = q.genre === 1 ? fois(c, paire(r, 'g', 'h')) : c, x = q.genre === 1 ? fois(q.k, q.x) : q.x, y = q.genre === 1 ? fois(q.k, q.y) : q.y;
      const droit = egal(u, x) && egal(v, y), envers = egal(u, y) && egal(v, x);
      if (q.genre === 3 && !egal(a, q.k)) return droit || envers ? 'facteur' : 'faux';
      return droit || envers && q.s === '+' ? 'juste' : envers ? 'ordre' : 'faux';
    },
    solution: function (q) {
      if (q.genre % 2 === 0) return MEP.simplif5.solution(total(q));
      const r = {}, v = [].concat.apply([], q.genre === 1 ? [q.k, q.x, q.k, q.y] : [q.k, q.x, q.y]);
      noms(q).forEach(function (n, i) { r[n] = String(v[i]); });
      return r;
    },
    autresJustes: function (q) {
      if (q.genre % 2 === 0 || q.s === '−') return [];
      const r = {}, v = [].concat.apply([], q.genre === 1 ? [q.y, q.k, q.x, q.k] : [q.k, q.y, q.x]);
      noms(q).forEach(function (n, i) { r[n] = String(v[i]); });
      return [r];
    },
    explication: function (q) {
      const k = MEP.fractions.fr(q.k[0], q.k[1]);
      if (q.genre === 1) return ['On multiplie chaque terme de la parenthèse par ', k, ' :', ligne(q, autreForme(q))];
      if (q.genre === 3) return ['Le facteur commun aux deux produits est ', k, ' :', ligne(q, autreForme(q))];
      const D = Math.max(q.x[1], q.y[1]), t = total(q), s = ' ' + q.s + ' ', signe = q.s === '+' ? 1 : -1, l = [];
      if (q.genre === 2) { // e/h ± m/f, avec h multiple de f
        const h = q.x[1], e = q.k[0], m = q.y[0], f = q.k[1], n = m * h / f, brut = [e + signe * n, h];
        l.push([MEP.formule(autreForme(q))], [MEP.fractions.fr(e, h), s, MEP.fractions.fr(m, f)], [MEP.fractions.fr(e, h), s, MEP.fractions.fr(n, h)], [MEP.fractions.fr(brut[0], brut[1])]);
        if (MEP.fractions.pgcd(brut[0], h) > 1) l.push([MEP.simplif5.fr(MEP.simplif5.reduire(t))]);
        return ['On peut développer, puis simplifier chaque produit :', MEP.fractions5.calculs(q.lettre, l)];
      }
      const n = q.y[0] * D / q.y[1], somme = q.x[0] + signe * n;
      l.push([MEP.formule(autreForme(q))], [k, ' × ( ', MEP.fractions.fr(q.x[0], D), s, MEP.fractions.fr(n, D), ' )'], [MEP.fractions.fr(q.k[0], q.k[1]), ' × ', MEP.fractions.fr(somme, D)], [MEP.simplif5.fr(MEP.simplif5.reduire(t))]);
      return ['On peut factoriser, puis calculer dans la parenthèse :', MEP.fractions5.calculs(q.lettre, l)];
    },
    exemples: function (q) {
      if (q.genre % 2 === 0) return MEP.simplif5.exemples(total(q));
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, l = [[avec({ c: String(Number(s.c) + 1) }), 'faux'], [avec({ d: '0' }), 'zero'], [avec({ f: '' }), 'incomplet'], [avec({ a: '0' + s.a }), 'zeros']];
      if (q.s === '−') l.push([q.genre === 1 ? { a: s.e, b: s.f, c: s.g, d: s.h, e: s.a, f: s.b, g: s.c, h: s.d } : { a: s.a, b: s.b, c: s.e, d: s.f, e: s.c, f: s.d }, 'ordre']);
      return q.genre === 3 ? l.concat([[avec({ a: String(Number(s.a) + 1) }), 'facteur']]) : l;
    },
    aide: function (zone) {
      const calc = function (t) { return MEP.fractions5.ligne('Z', [MEP.formule(t)]); };
      zone.append(MEP.fractions.p('Développer, c’est multiplier chaque terme de la parenthèse par le facteur :'), calc('3/7×(5/2+1/4)'), calc('3/7×5/2+3/7×1/4'),
        MEP.fractions.p('Factoriser, c’est faire l’inverse : on cherche le facteur commun aux deux produits, ici 3 septièmes, et on l’écrit devant la parenthèse.'),
        MEP.fractions.p('Avant de calculer, choisis la forme la plus simple. Pour additionner ou soustraire, il faut le même dénominateur.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
