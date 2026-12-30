/*
 * 4N2s6ex2.js — « Calculs (assistés) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };

  const exo = {
    id: '4N2s6ex2',
    titre: 'Calculs (assistés)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    outils: ['calculatrice'],

    // Arbre du calcul de la question n.
    calcul: function (n, v, s) {
      const E = MEP.etapes4N2, a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], h = v[7], S = function (x, y) { return E.somme(x, s, y); };
      return [
        function () { return S(E.produit([a, b], [c, d]), [e, f]); },
        function () { return S([a, 1], E.produit([b, c], [d, e])); },
        function () { return S([a, b], E.produit([c, b], [d, e])); },
        function () { return S([a, b], E.quotient([c, b], [d, e])); },
        function () { return S(E.produit([a, b], [c, d]), E.quotient([e, f], [g, h])); },
        function () { return S(E.quotient([a, b], [c, 1]), E.produit([d, 1], [e, f])); },
        function () { return E.produit(S([a, b], [c, d]), [e, f]); },
        function () { return E.quotient(S([a, b], [c, d]), [e, f]); },
        function () { return E.barre(S([a, b], [c, d]), [e, f]); },
        function () { return E.barre([a, b], S([c, d], [e, f])); }
      ][n - 1]();
    },
    // Conditions de l'original.
    convient: function (n, v, s) {
      const D = MEP.divisions4N2, a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], h = v[7], un = function (x, y) { return D.pgcd(x, y) === 1; };
      const r = MEP.etapes4N2.valeur(exo.calcul(n, v, s));
      if (!r || Math.abs(r[0]) >= 100 || r[1] >= 100) return false;
      if (n === 1 || n > 6) return d !== f && b * d !== f && un(a, b) && un(c, d) && un(e, f) && (a * c) % (b * d) !== 0 && b !== d && r[1] !== 1;
      if (n === 2) return un(b, c) && un(d, e) && (b * d) % (c * e) !== 0;
      if (n === 3 || n === 4) return un(a, b) && un(b, c) && un(d, e) && (c * d) % (b * e) !== 0 && (c * e) % (b * d) !== 0 && r[1] !== 1;
      if (n === 5) return un(a, b) && un(c, d) && un(e, f) && un(g, h) && (a * c) % (b * d) !== 0 && (e * h) % (f * g) !== 0;
      return un(a, b) && un(e, f) && a % (b * c) !== 0 && (d * e) % f !== 0;
    },
    tirer: function (numero, alea) {
      const s = alea.un(['+', '−']), max = numero === 1 || numero > 6 ? 9 : 11;
      let v;
      do v = [1, 2, 3, 4, 5, 6, 7, 8].map(function () { return alea.entier(2, max); }); while (!exo.convient(numero, v, s));
      return { nom: MEP.divisions4N2.lettre(alea), numero: numero, v: v, s: s, x: exo.calcul(numero, v, s) };
    },
    // Les deux premières étapes, à trous.
    etapes: function (q) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, n = q.numero, s = q.s, v = q.v, a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], h = v[7];
      const t = function (x) { return D.fr(x); }, dans = q.x.t || q.x, inverse = 'Diviser par un nombre, c’est multiplier par son inverse.';
      const commun = function (x, y) { const X = D.reduire(x), Y = D.reduire(y), m = E.ppcm(X[1], Y[1]); return [[X[0] * m / X[1], m], [Y[0] * m / Y[1], m]]; };
      const trou = function (i) { return '{n' + i + '}/{d' + i + '}'; }, attend = function (i, x, bon) { return ['n' + i, 'd' + i, x, bon || x]; };
      const deux = function (titre, x, y) { const m = commun(x, y); return { titre: titre, texte: trou(1) + s + trou(2), l: [attend(1, x, m[0]), attend(2, y, m[1])], communs: ['d1', 'd2'] }; };
      let un, second;
      if (n < 7) {
        const X = n === 1 || n === 5 ? [a * c, b * d] : n === 6 ? [a, b * c] : n === 2 ? [a, 1] : [a, b], Y = n === 1 ? [e, f] : n === 2 ? [b * d, c * e] : n === 3 ? [c * d, b * e] : n === 4 ? [c * e, b * d] : n === 5 ? [e * h, f * g] : [d * e, f];
        un = n === 1 ? { titre: 'Effectue le produit.', texte: trou(1) + s + t([e, f]), l: [attend(1, X)] }
          : n < 4 ? { titre: 'Effectue le produit.', texte: t(X) + s + trou(1), l: [attend(1, Y)] }
            : n === 4 ? { titre: 'Transforme le quotient en produit.', raison: inverse, texte: t([a, b]) + s + t([c, b]) + '×' + trou(1), l: [attend(1, [e, d])] }
              : n === 5 ? { titre: 'Effectue le produit et transforme le quotient en produit.', raison: inverse, texte: trou(1) + s + t([e, f]) + '×' + trou(2), l: [attend(1, X), attend(2, [h, g])] }
                : { titre: 'Effectue le produit et transforme le quotient en produit.', raison: inverse, texte: trou(1) + '×' + trou(2) + s + trou(3), l: [attend(1, [a, b]), attend(2, [1, c]), attend(3, Y)], produit: [0, 1] };
        second = deux(n === 6 || n === 4 ? 'Effectue le produit et réduis au même dénominateur.' : n === 5 ? 'Effectue le second produit et réduis au même dénominateur.' : 'Réduis au même dénominateur.', X, Y);
      } else {
        const p = n === 10 ? [[c, d], [e, f]] : [[a, b], [c, d]], m = commun(p[0], p[1]), S = [m[0][0] + (s === '+' ? 1 : -1) * m[1][0], m[0][1]], ou = n === 9 ? 'du numérateur' : n === 10 ? 'du dénominateur' : 'entre parenthèses', operation = s === '+' ? 'la somme ' : 'la différence ';
        un = deux('', p[0], p[1]);
        un.titre = 'Réduis au même dénominateur les fractions ' + ou + (n === 10 ? ' de la fraction initiale.' : n > 7 ? ' et transforme le quotient en produit.' : '.');
        if (n > 7) un.raison = n < 10 ? inverse : '';
        un.texte = n === 10 ? t([a, b]) + '÷(' + un.texte + ')' : '(' + un.texte + ')×' + (n === 7 ? t([e, f]) : trou(3));
        if (n === 8 || n === 9) un.l.push(attend(3, [f, e]));
        second = n === 7 ? { titre: 'Calcule ' + operation + 'entre parenthèses.', texte: trou(1) + '×' + t([e, f]), l: [attend(1, S)] }
          : n < 10 ? { titre: 'Calcule ' + operation + 'entre parenthèses.', texte: trou(1) + '×' + trou(2), l: [attend(1, S), attend(2, [f, e])] }
            : { titre: 'Calcule ' + operation + 'entre parenthèses et transforme le quotient en produit.', raison: inverse, texte: t([a, b]) + '÷' + trou(1) + '=' + t([a, b]) + '×' + trou(2), l: [attend(1, S), attend(2, E.inverse(S))] };
        second.moins = true;
      }
      return [un, second].map(function (x, i) { return Object.assign(x, { consigne: x.titre, titre: 'Étape ' + (i + 1) }); });
    },
    consigne: function (q) { return [MEP.divisions4N2.p('Calcule ' + q.nom + ' sous forme simplifiée :'), MEP.lignesFormules([[q.nom, MEP.etapes4N2.ecrire(q.x)]])]; },
    temps: function (q) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, fin = D.tempsResultat(), f = E.valeur(q.x);
      delete fin.remarques.non_simplifie;
      fin.messages.non_simplifie = D.NON_SIMPLIFIE;
      return exo.etapes(q).map(function (e) { return E.tempsTrous(q.nom, e); }).concat(Object.assign(fin, {
        titre: 'Étape 3',
        consigne: function (q, champ) { return [D.p((q.numero > 6 ? 'Calcule le produit.' : q.s === '+' ? 'Calcule la somme.' : 'Calcule la différence.') + ' Donne le résultat simplifié le plus possible :'), h('p', {}, [q.nom + ' = ', champ('reponse')])]; },
        verifier: function (q, r) { return D.strict(D.verifierResultat(r, f), r); },
        solution: function () { return D.simple(f); },
        autresJustes: function () { const d = D.decimal(f); return (d ? [d] : []).concat(f[0] < 0 && f[1] !== 1 ? ['−(' + -f[0] + '/' + f[1] + ')'] : []); },
        exemples: function () { return D.exemplesStricts(f); },
        explication: function (q) { return [E.lignes(q.nom, q.x)]; }
      }));
    },
    aide: function (zone) { MEP.etapes4N2.aideCalculs(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
