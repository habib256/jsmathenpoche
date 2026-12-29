/*
 * 5N2s3ex1.js — « Règle d’addition et de soustraction »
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
    id: '5N2s3ex1',
    titre: 'Règle d’addition et de soustraction',
    essais: 2,
    modules: ['champs', 'etiquettes', 'surface', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // Dessins : rectangle de e × e parts ; bleu : e + f parts, rouge : e + g parts.
    preparer: function (alea) {
      const F = MEP.fractions, dessin = function (condition) {
        return F.jusqua(function () { const e = alea.entier(4, 7); return { e: e, f: alea.entier(1, e), g: alea.entier(1, e) }; }, function (d) { return d.f !== d.g && condition(d.e * d.e, 2 * d.e + d.f + d.g); });
      };
      const premier = dessin(function () { return true; }), simple = function (n, c) { return F.pgcd(c, n) === 1; };
      return [premier, premier, premier, dessin(simple), dessin(simple), dessin(simple), dessin(simple)];
    },
    tirer: function (numero, alea, partie) {
      if (numero === 10) return { genre: 'phrase', ordre: alea.melange(Object.keys(MEP.fractions5.NOMS)) };
      if (numero > 2) return Object.assign({ genre: numero === 3 ? 'lire' : numero % 2 ? 'reste' : 'somme', bas: numero > 7 }, partie.serie[numero - 3]);
      const t = MEP.fractions.jusqua(function () { return numero === 1 ? [alea.entier(2, 9), alea.entier(1, 9)] : [alea.entier(2, 99), alea.entier(1, 99)]; },
        function (c) { return c[0] > c[1] && (numero === 1 ? c[0] + c[1] <= 9 : c[0] + c[1] <= 99 && (c[0] + c[1]) % 10 && (c[0] - c[1]) % 10); });
      return { genre: 'decimal', e: t[0], f: t[1], rang: numero, plus: t[0] % 2 === 0 };
    },
    // Les nombres du calcul : a ± b, sur d.
    nombres: function (q) {
      if (q.genre === 'decimal') return { a: q.e, b: q.f, plus: q.plus, d: q.rang === 1 ? 10 : 100, res: q.plus ? q.e + q.f : q.e - q.f };
      const n = q.e * q.e, c = 2 * q.e + q.f + q.g;
      return q.genre === 'reste' ? { a: n, b: c, plus: false, d: n, res: n - c } : { a: q.e + q.f, b: q.e + q.g, plus: true, d: n, res: c };
    },
    noms: function (q) { return q.genre === 'decimal' ? ['n', 'm'] : q.genre === 'lire' ? ['a', 'b'] : q.bas ? ['a', 'b', 'd', 'n', 'm'] : ['a', 'b', 'n']; },
    examiner: function (q, r) {
      const C = MEP.fractions5, s = exo.nombres(q);
      if (q.genre === 'phrase') return null;
      return C.examiner(r, exo.noms(q), ['d', 'm'].filter(function (n) { return exo.noms(q).indexOf(n) >= 0; }), q.genre === 'lire' ? [] : ['n', 'm'], function (v) {
        if (q.genre === 'decimal') return { fautes: C.fin(v, 'n', 'm', s.res, s.d) };
        if (q.genre === 'lire') return { fautes: C.paire(v, 'a', 'b', s.a, s.b, true) };
        return { fautes: C.paire(v, 'a', 'b', s.a, s.b, !s.plus).concat(q.bas && v.d !== s.d ? ['d'] : [], q.bas ? C.fin(v, 'n', 'm', s.res, s.d) : v.n === s.res ? [] : ['n']) };
      });
    },
    verifier: function (q, r) { return q.genre === 'phrase' ? MEP.fractions5.verifierPhrase(r, exo.solution(q)) : exo.examiner(q, r).code; },
    fautes: function (q, r) { return q.genre === 'phrase' ? ['x', 'y'].filter(function (p) { return r[p] !== exo.solution(q)[p]; }) : exo.examiner(q, r).fautes; },
    solution: function (q) {
      if (q.genre === 'phrase') return { x: 'num', y: 'den' };
      const s = exo.nombres(q), tout = { a: s.a, b: s.b, d: s.d, n: s.res, m: s.d }, o = {};
      exo.noms(q).forEach(function (n) { o[n] = String(tout[n]); });
      return o;
    },
    explication: function (q) {
      const F = MEP.fractions, C = MEP.fractions5;
      if (q.genre === 'phrase') return ['Exemple : ', F.ensemble([F.fr(5, 12), ' + ', F.fr(2, 12), ' = ', MEP.fraction('5 + 2', '12'), ' = ', F.fr(7, 12)]), '. On ajoute les numérateurs, et le dénominateur reste 12.'];
      const s = exo.nombres(q), n = q.e;
      if (q.genre === 'decimal') {
        const x = MEP.decimal(s.res, q.rang).texte();
        return [x + ', c’est ' + s.res + (q.rang === 1 ? ' dixième' : ' centième') + (s.res > 1 ? 's' : '') + '. ', F.ensemble([F.fr(s.a, s.d), C.signe(s.plus), F.fr(s.b, s.d), ' = ', F.fr(s.res, s.d)].concat(C.simplifiee(s.res, s.d))), '.'];
      }
      if (q.genre === 'lire') return 'Le rectangle a ' + n + ' rangées de ' + n + ' parts : ' + n + ' × ' + n + ' = ' + s.d + ' parts égales. Bleu : ' + n + ' + ' + q.f + ' = ' + s.a + ' parts. Rouge : ' + n + ' + ' + q.g + ' = ' + s.b + ' parts.';
      const calcul = F.ensemble([F.fr(s.a, s.d), C.signe(s.plus), F.fr(s.b, s.d), ' = ', MEP.fraction(s.a + C.signe(s.plus) + s.b, String(s.d)), ' = ', F.fr(s.res, s.d)].concat(C.simplifiee(s.res, s.d)));
      return [q.genre === 'somme' ? 'On ajoute les parts bleues et les parts rouges. ' : 'Le rectangle entier compte ' + s.d + ' parts ; on enlève les ' + s.b + ' parts coloriées. ', calcul, '.'];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, C = MEP.fractions5;
      if (q.genre === 'phrase') return [F.p('Complète la règle avec les étiquettes :'), F.p('Pour additionner ou soustraire des fractions de même dénominateur :'),
        MEP.html('p', { 'class': 'phrase' }, ['on calcule la somme ou la différence des ', champ('x'), ' ; on conserve le ', champ('y'), ' commun.'])];
      const s = exo.nombres(q), d = String(s.d);
      if (q.genre === 'decimal') return [F.p('Utilise l’opération en écriture décimale pour compléter ' + (s.plus ? 'l’addition' : 'la soustraction') + ' :'),
        F.p(MEP.decimal(s.a, q.rang).texte() + C.signe(s.plus) + MEP.decimal(s.b, q.rang).texte() + ' = ' + MEP.decimal(s.res, q.rang).texte()),
        C.ligne('', [F.fr(s.a, s.d), C.signe(s.plus), F.fr(s.b, s.d), ' = ', MEP.fraction(champ('n'), champ('m'))])];
      if (q.genre === 'lire') return [F.p('Toutes les parts du rectangle sont égales.'), MEP.html('p', { 'class': 'calcul5' }, ['Quelle fraction du rectangle est coloriée en bleu (hachures « / ») ? ', MEP.fraction(champ('a'), d)]),
        MEP.html('p', { 'class': 'calcul5' }, ['Quelle fraction du rectangle est coloriée en rouge (hachures « \\ ») ? ', MEP.fraction(champ('b'), d)])];
      return [F.p(q.genre === 'somme' ? 'Complète ce calcul : son résultat est la fraction du rectangle qui est coloriée, en bleu ou en rouge.' : 'Complète ce calcul : son résultat est la fraction du rectangle qui n’est pas coloriée.'),
        C.ligne('', [F.fr(s.a, s.d), C.signe(s.plus), F.fr(s.b, s.d)]),
        C.ligne('', [' = ', MEP.fraction([champ('a'), C.signe(s.plus), champ('b')], q.bas ? champ('d') : d), ' = ', MEP.fraction(champ('n'), q.bas ? champ('m') : d)])];
    },
    figure: function (q, zone) {
      zone.hidden = !q.g;
      if (!q.g) return;
      const e = q.e, svg = MEP.svg('svg', { viewBox: '0 0 320 260', role: 'img', 'aria-label': 'Rectangle partagé en ' + e + ' colonnes de ' + e + ' parts égales, coloriées en bleu à gauche et en rouge à droite' }, zone);
      for (let x = 0; x < e; x++) for (let y = 0; y < e; y++) {
        const bleu = x === 0 || x === 1 && y < q.f, rouge = x === e - 1 || x === e - 2 && y >= e - q.g;
        MEP.fractions5.part(svg, 5 + 310 * x / e, 5 + 250 * y / e, 310 / e, 250 / e, bleu ? 'bleu' : rouge ? 'rouge' : '', bleu ? '/' : '\\');
      }
    },
    saisie: function (q) {
      if (q.genre === 'phrase') return MEP.fractions5.etiquettes(q.ordre, { x: true, y: false });
      const tous = q.genre === 'lire' ? { a: 'Numérateur, partie bleue', b: 'Numérateur, partie rouge' } : { a: 'Premier nombre du numérateur', b: 'Deuxième nombre du numérateur', d: 'Dénominateur', n: 'Numérateur du résultat', m: 'Dénominateur du résultat' }, o = {};
      exo.noms(q).forEach(function (n) { o[n] = tous[n]; });
      return MEP.fractions5.saisie(o, 3);
    },
    exemples: function (q) {
      if (q.genre === 'phrase') return [[{ x: 'num', y: '' }, 'incompletPhrase'], [{ x: 'den', y: 'num' }, 'faux']];
      const s = exo.solution(q), A = MEP.fractions5.avec, noms = exo.noms(q), der = noms[noms.length - 1], l = [], vide = {}, zero = {};
      vide[der] = ''; zero[der] = '0' + s[der];
      l.push([A(s, vide), 'incomplet'], [A(s, zero), 'zeros']);
      if (s.m) l.push([A(s, { m: '0' }), 'zero'], [A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste']);
      if (s.a && s.n) l.push([A(s, { n: String(Number(s.n) + 1) }), 'resultat']);
      if (q.genre === 'somme') l.push([A(s, { a: s.b, b: s.a }), 'juste']);
      if (q.genre === 'reste') l.push([A(s, { a: s.b, b: s.a }), 'faux']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.liste([
        ['D’un nombre décimal à une fraction : 755,3, c’est 7 553 dixièmes : ', F.fr(7553, 10), '. 3,12, c’est 312 centièmes : ', F.fr(312, 100), '.'],
        'Pour compter les parts d’un rectangle : 4 rangées de 5 parts, cela fait 4 × 5 = 20 parts égales. Ce nombre est le dénominateur.',
        ['Le numérateur est le nombre de parts coloriées : 3 parts sur 20, c’est ', F.fr(3, 20), ' du rectangle.'],
        ['3 parts sur 20 et encore 4 parts sur 20, cela fait 7 parts sur 20 : ', F.ensemble([F.fr(3, 20), ' + ', F.fr(4, 20), ' = ', F.fr(7, 20)]), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
