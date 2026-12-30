/*
 * 3N2s6ex4.js — « Développer, factoriser, résoudre »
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
    id: '3N2s6ex4',
    titre: 'Développer, factoriser, résoudre',
    questions: 10,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'champs', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations', 'exercices/communs/3N2s4etapes'],
    get remarques() { return MEP.etapes3N2.textes('remarques', ['lignes', 'resoudre']); },
    get messages() { return MEP.etapes3N2.textes('messages', ['lignes', 'resoudre'], ['une_seule']); },

    // Trois expressions : questions 1 à 3, 4 à 6 et 7 à 10.
    preparer: function (alea) {
      const F = MEP.factoriser3N2, J = MEP.identites3N2.jusqua, g = MEP.identites3N2.pgcd, e = function (a, b) { return alea.entier(a, b); };
      return {
        c: J(function () { return F.paire(alea, 2, 5, 1, 6).concat(e(3, 9)); }, function (t) { return t[2] > t[1]; }),
        b: J(function () { return [e(2, 5), e(1, 6), e(2, 7)]; }, function (t) { return g(t[0], t[1]) === 1 && g(t[2], t[1]) === 1 && t[0] > t[2]; }),
        d: J(function () { return F.paire(alea, 2, 5, 2, 6).concat(F.paire(alea, 2, 9, 1, 9)); }, function (t) { return t[0] !== t[2]; })
      };
    },
    tirer: function (numero, alea, partie) {
      const F = MEP.factoriser3N2, H = MEP.etapes3N2, E = MEP.equations3N2, M = MEP.lignesLitterales, X = H.expression, s = F.s, p = F.p, t = partie.serie;
      const suite = 'Aux questions suivantes, tu factoriseras cette expression, puis tu résoudras une équation.';
      if (numero < 4) {
        const a = t.c[0], b = t.c[1], c = t.c[2], x = X('A', 'carres', { U: [a, -b], c: c });
        return numero === 1 ? H.developper(x, suite) : numero === 2 ? H.factoriser(x) : H.resoudre(x, [E.quotient(b + c, a), E.quotient(b - c, a)], [s(a, -b - c), s(a, c - b)]);
      }
      if (numero < 7) {
        const a = t.b[0], b = t.b[1], c = t.b[2], x = X('B', 'somme', { U: [a, -b], V: [c, -b], s: -1 }), k = M.mono([a - c, 'x']);
        return numero === 4 ? H.developper(x, suite) : numero === 5 ? H.factoriser(x, { reduire: 'Réponse correcte, mais tu peux mettre ' + k + ' en facteur !' }) : H.resoudre(x, ['0', E.quotient(b, a)], [k, s(a, -b)]);
      }
      const a = t.d[0], b = t.d[1], c = t.d[2], d = t.d[3], plus = p(a, b), moins = p(a, -b), V = p(c, -d), debut = M.S([[a * a, 'x²'], [-b * b, '']]), depart = debut + '+' + plus + V, net = p(a + c, -b - d);
      const produit = M.S(M.dev([[a, 'x'], [b, '']], [[c, 'x'], [-d, '']])), x = { nom: 'C', depart: depart, dev: MEP.developper(depart), fac: plus + net, autreFac: net + plus, pieges: { dev: [], fac: [] }, direFac: '$' + plus + '$ est un facteur commun :' };
      x.lignesDev = [debut + '+(' + produit + ')', x.dev]; x.lignesFac = [plus + moins + '+' + plus + V, plus + '[' + moins + '+' + V + ']', x.fac];
      if (numero === 7) return H.developper(x, suite);
      if (numero === 8) return F.difference(a, b, 'Tu sais que $C=' + depart + '$ et que $C=' + x.dev + '$.', 'Pour factoriser $C$, commence par factoriser $' + debut + '$ :');
      if (numero === 9) return H.factoriser(x, { note: 'Tu sais maintenant que $C=' + plus + moins + '+' + plus + V + '$.' });
      return H.resoudre(x, [E.zero(a, b), E.quotient(b + d, a + c)], [s(a, b), s(a + c, -b - d)]);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Pour factoriser, on cherche une identité remarquable ou un facteur commun :', [['G', '(6y−1)²−49'], ['', '(6y−1)²−7²'], ['', '[(6y−1)−7][(6y−1)+7]', 'a²−b² = (a−b)(a+b)'], ['', '(6y−8)(6y+6)', 'on réduit']],
        'Pour résoudre $G=0$, on utilise la forme factorisée. Si un produit est nul, alors l’un au moins de ses facteurs est nul :', '$6y−8=0$ ou $6y+6=0$, donc $y=4/3$ ou $y=−1$.']);
    }
  };
  // Le reste est commun à la série 6 : voir exercices/communs/3N2s4etapes.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.etapes3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
