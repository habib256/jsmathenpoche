/*
 * 4N3s2ex2.js — « Notation puissance »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les deux types de réponse des questions 9 et 10.
  const TYPES = function () {
    const C = '1234567890'.split(''), E = C.concat('−'), un = function (touches, etiquette, passe) { return { touches: touches, max: 3, etiquette: etiquette, passe: passe }; }, X = function (c) { return MEP.html('sup', { 'class': 'place-exposant' }, c); }, N = '(−?\\d+)', B = '\\(?' + N + '\\)?';
    const par = MEP.puissances4N3.par;
    return [
      { id: 'type1', titre: 'Fraction avec un exposant', champs: { num: un(E, 'Numérateur', { '/': 'den' }), den: un(E, 'Dénominateur', { '^': 'exp' }), exp: un(E, 'Exposant') }, dessin: function (c) { return [MEP.html('span', { style: 'white-space:nowrap' }, ['( ', MEP.fraction(c('num'), c('den')), ' )', X(c('exp'))])]; }, texte: function (v) { return '(' + v.num + '/' + par(v.den) + ')^(' + v.exp + ')'; }, motif: new RegExp('^\\(' + N + '/' + B + '\\)\\^\\(' + N + '\\)$') },
      { id: 'type2', titre: 'Nombre avec une fraction en exposant', champs: { nombre: un(E, 'Nombre'), num: un(E, 'Numérateur de l’exposant', { '/': 'den' }), den: un(E, 'Dénominateur de l’exposant') }, dessin: function (c) { return [MEP.html('span', { style: 'white-space:nowrap' }, [c('nombre'), X(MEP.fraction(c('num'), c('den')))])]; }, texte: function (v) { return par(v.nombre) + '^(' + v.num + '/' + par(v.den) + ')'; }, motif: new RegExp('^' + B + '\\^\\(' + N + '/' + B + '\\)$') }
    ];
  };
  const propositions = function (q) { const x = q.x + '/' + q.d, n = q.n; return [['fois', x + '×' + n], ['somme', MEP.puissances4N3.repete(x, n).join('+')], ['produit', MEP.puissances4N3.repete(x, n).join('×')], ['haut-bas', '(' + q.x + '×' + n + ')/(' + q.d + '×' + n + ')']]; };
  // Genres propres à cet exercice.
  const GENRES = {
    choix: {
      verifier: function (q, r) { return !r ? 'vide' : r === 'produit' ? 'juste' : 'faux'; },
      solution: function () { return 'produit'; },
      exemples: function () { return [['fois', 'faux'], ['somme', 'faux'], ['haut-bas', 'faux']]; },
      consigne: function (q) { return MEP.puissances4N3.corps(['Choisis la bonne réponse :', '$(' + q.x + '/' + q.d + ')^(' + q.n + ') = …$']); },
      saisie: function (q) { return { type: 'choix', colonnes: 1, choix: propositions(q).map(function (p) { return [p[0], MEP.formule(p[1])]; }) }; },
      explication: function (q) { return MEP.puissances4N3.expliquer(['C’est un produit de ' + q.n + ' facteurs, tous égaux à $' + q.x + '/' + q.d + '$.', '=(' + q.x + '/' + q.d + ')^(' + q.n + ') = ' + propositions(q)[2][1]]); }
    },
    type: {
      verifier: function (q, r) {
        if (!r) return 'vide';
        if (MEP.incomplet(r)) return 'incomplet';
        const f = MEP.rangerForme(r, TYPES()), v = f && f.valeurs, l = v && Object.keys(v).map(function (k) { return v[k]; });
        if (!f || l.some(function (t) { return !/^−?\d+$/.test(t); })) return 'ecriture';
        if (l.some(function (t) { return /^−?0\d/.test(t); })) return 'zeros';
        const e = function (t) { return Number(t.replace('−', '-')); }, n = e(v.num), d = e(v.den);
        if (d === 0) return 'denominateur_nul';
        if (f.forme === 'type2') return e(v.nombre) === q.n && n === q.x && d === q.d ? 'echange' : 'mauvaise';
        if (MEP.divisions4N2.pgcd(n, d) !== 1) return 'non_simplifie';
        if (d < 0) return n < 0 ? 'moins_un' : 'denominateur';
        const k = [n === q.x, d === q.d, e(v.exp) === q.n].filter(function (b) { return !b; }).length;
        return !k ? 'juste' : Math.abs(e(v.exp)) < 30 && MEP.comparerReels(r, exo.ecrite(q)) === 'juste' ? 'egale' : 'e' + k;
      },
      solution: function (q) { return exo.ecrite(q); },
      exemples: function (q) {
        const P = MEP.puissances4N3, x = P.n(q.x), f = function (a, b, n) { return '(' + a + '/' + b + ')^(' + n + ')'; }, l = [[f(x, q.d, q.n + 1), 'e1'], [f(P.n(q.x < 0 ? q.x - q.d : q.x + q.d), q.d, 2), 'e2'], [f(q.x === 1 ? 5 : 1, 23, 2), 'e3'], ['(3/…)^(2)', 'incomplet'], [f(P.n(2 * q.x), 2 * q.d, q.n), 'non_simplifie'], [f(x, 0, 3), 'denominateur_nul'], [f(x, '0' + q.d, q.n), 'zeros'], [f(P.n(-q.x), '(−' + q.d + ')', q.n), q.x > 0 ? 'moins_un' : 'denominateur'], [q.n + '^(' + x + '/' + q.d + ')', 'echange'], [P.par(P.n(q.x < 0 ? -10 : 10)) + '^(' + x + '/' + q.d + ')', 'mauvaise']];
        return q.n % 2 ? l : l.concat([[f(P.n(-q.x), q.d, q.n), 'egale']]);
      },
      consigne: function (q, champ) { const P = MEP.puissances4N3; return [P.p(P.DEFINITION), P.p('Complète par une puissance du facteur proposé. Choisis d’abord le type de réponse qui convient.'), P.egalite(P.produit(exo.facteur(q), q.n) + ' = …'), MEP.html('p', {}, [champ('reponse')])]; },
      saisie: function () { return { type: 'deroulement:forme', formes: TYPES() }; },
      explication: function (q) { return MEP.puissances4N3.expliquer(['Il y a ' + q.n + ' facteurs égaux à $' + exo.facteur(q) + '$. La base est cette fraction, l’exposant est ' + q.n + '.', '=' + MEP.puissances4N3.produit(exo.facteur(q), q.n) + ' = ' + exo.ecrite(q)]); }
    }
  };

  const exo = {
    id: '4N3s2ex2',
    titre: 'Notation puissance',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', parenthese: 'Il faut placer les nombres négatifs entre parenthèses !', inutiles: 'Les parenthèses autour d’un nombre positif sont inutiles !', non_simplifie: 'Simplifie ta fraction !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !', denominateur_nul: 'Tu ne peux pas diviser par 0 !', egale: 'L’égalité est vraie, mais écris une puissance du facteur proposé !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', nombre: 'Le nombre de facteurs est incorrect !', faux: function (q) { return q.genre === 'liste' ? 'Corrige tes erreurs !' : 'Faux !'; }, parentheses: 'La base est un nombre négatif : il faut la mettre entre parenthèses !', echange: 'Tu confonds la base et l’exposant !', mauvaise: 'Ton écriture est mauvaise !' },
    preparer: function (alea) { return { a: alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), n: alea.parmi(2, [4, 5, 6, 7, 8]), p7: alea.entier(5, 9) }; },
    facteur: function (q) { return q.x < 0 ? '(−' + -q.x + ')/' + q.d : q.x + '/' + q.d; },
    ecrite: function (q) { return '(' + MEP.puissances4N3.n(q.x) + '/' + q.d + ')^(' + q.n + ')'; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie, d = P.DEFINITION, r = function (a, b) { return alea.entier(a, b); };
      const fraction = function () { let x; do x = MEP.divisions4N2.reduire([r(1, 9), r(2, 9)]); while (x[1] === 1); return x; };
      const exposant = function (b, n) { return { genre: 'cases', corps: [d, 'Complète :', '$' + P.produit(b, n) + ' = ' + P.base(b) + '^({reponse})$'], t: { reponse: String(n) }, max: 3, expl: ['Il y a ' + n + ' facteurs égaux à $' + b + '$ : l’exposant est ' + n + '.', '=' + P.produit(b, n) + ' = ' + P.puissance(b, n)] }; };
      if (numero === 1) { let a, n; do { a = r(2, 9); n = r(3, 6); } while (a === n); return { genre: 'liste', b: '−' + a, n: n, plus: ['−', '(', ')'], definition: d }; }
      if (numero === 2) { const f = fraction(); return { genre: 'choix', x: f[0], d: f[1], n: r(4, 8) }; }
      if (numero < 5) return exposant('−' + s.a[numero - 3], s.n[numero - 3]);
      if (numero < 7) { const f = fraction(); return exposant(exo.facteur({ x: numero === 5 ? f[0] : -f[0], d: f[1] }), numero === 5 ? r(4, 9) : r(4, 8)); }
      if (numero < 9) {
        const b = numero === 7 ? '−' + r(2, 9) : MEP.saisi(MEP.decimal(r(1, 9) - 10 * r(2, 9), 1));
        let n;
        do n = numero === 7 ? s.p7 : r(3, 6); while (numero === 8 && n === s.p7);
        return { genre: 'puissance', b: b, n: n, definition: d, ordre: 'Complète par une puissance de ' + b + ' :' };
      }
      const f = fraction();
      return { genre: 'type', x: numero === 9 ? f[0] : -f[0], d: f[1], n: r(4, 9) };
    },
    // Une seule étape par question : le choix de la question 2 n’a qu’un essai, comme dans l’original.
    temps: function (q) {
      const g = GENRES[q.genre] || MEP.puissances4N3.genres[q.genre];
      return [{ essais: q.genre === 'choix' ? 1 : 2, consigne: g.consigne, saisie: g.saisie(q), verifier: g.verifier, fautes: g.fautes, solution: g.solution, exemples: g.exemples, explication: g.explication }];
    },
    aide: function (zone) { MEP.puissances4N3.aidePuissance(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
