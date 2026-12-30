/*
 * 3N2s4ex7.js — « Facteur commun (niveau 1) »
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
    id: '3N2s4ex7',
    titre: 'Facteur commun (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire', 'inverse']); },
    get messages() { return MEP.factoriser3N2.messages(['faux', 'autre', 'partiel', 'carre']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, M = MEP.lignesLitterales, S = M.S, nom = 'ABCDE'[numero - 1], t = F.paire(alea, 2, 9, 2, 9), a = t[0], b = t[1];
      let termes, f, g, detail, partiels = []; // facteur commun f et parenthèse g
      if (numero === 1) { const c = F.autre(alea, 2, 9, [a]); termes = [[a, 'x'], [a * c, '']]; f = String(a); g = F.s(1, c); detail = a + '×x+' + a + '×' + c; }
      else if (numero === 2 || numero === 4) { termes = [[a, 'x²'], [-b, 'x']]; f = 'x'; g = F.s(a, -b); detail = a + 'x×x−' + b + '×x'; }
      else if (numero === 3) { termes = [[a, 'x²'], [a * b, 'x']]; f = a + 'x'; g = F.s(1, b); detail = a + 'x×x+' + a + 'x×' + b; partiels = [[String(a), S([[1, 'x²'], [b, 'x']])], ['x', F.s(a, a * b)]]; }
      else { const k = alea.entier(2, 9); termes = [[k * a, 'x'], [-k * b, 'x²']]; f = k + 'x'; g = S([[a, ''], [-b, 'x']]); detail = f + '×' + a + '−' + f + '×' + b + 'x'; partiels = [['x', S([[k * a, ''], [-k * b, 'x']])], [String(k), S([[a, 'x'], [-b, 'x²']])]]; }
      const depart = S(termes), fin = f + '(' + g + ')', o = { avec: [], textes: { partiel: 'Correct, mais tu peux mettre ' + f + ' en facteur !' }, dire: '$' + f + '$ est un facteur commun aux deux termes de $' + nom + '$ :' };
      const oppose = function (x) { return MEP.developper('−(' + x + ')'); };
      if (numero > 3) return F.direct(nom, depart, fin, [detail, fin], Object.assign(o, { ligne: { lineaire: false }, phrase: 'Factorise l’expression $' + nom + '$.', justes: [{ r: '(' + g + ')×' + f }, { r: '(' + g + ')' + f }, { r: '−' + f + '(' + oppose(g) + ')' }], essais: partiels.map(function (p) { return [{ r: p[0] + '(' + p[1] + ')' }, 'partiel']; }).concat([[{ r: f + '(' + g + '+0)' }, 'reduire']]) }));
      o.phrase = 'Factorise l’expression $' + nom + '$.' + (numero < 3 ? ' On rappelle que $ka+kb=k(a+b)$ et que $ka−kb=k(a−b)$.' : '');
      if (numero === 1) o.note = 'On peut écrire $A=' + a + 'x+' + a + '×' + termes[1][0] / a + '$ pour faire apparaître le facteur commun $' + a + '$.';
      o.corriger = [detail, fin]; o.justes = [{ f: '−' + f, g: oppose(g) }];
      o.essais = [[{ f: g, g: f }, 'inverse'], [{ f: 'x²', g: g }, 'carre'], [{ g: g + '+0' }, 'reduire']].concat(partiels.map(function (p) { return [{ f: p[0], g: p[1] }, 'partiel']; }));
      return F.question(nom, depart, [{ n: ['f', 'g'], genre: 'deux', commun: true, t: '{f}({g})', sol: [f, g], attendue: fin, dire: 'Écris le facteur commun, puis le contenu de la parenthèse.', nom: 'Produit', faux: 'faux', autre: 'autre', partiel: 'partiel' }], o);    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On cherche un facteur présent dans chaque terme, puis on l’écrit une seule fois devant une parenthèse : $ka+kb=k(a+b)$ et $ka−kb=k(a−b)$.',
        [['G', '22y²−33y'], ['', '11y×2y−11y×3', '11y est un facteur commun'], ['', '11y(2y−3)', 'on met 11y en facteur']], 'On cherche à mettre en facteur le plus possible : des nombres et des lettres.', 'Pour vérifier, on développe la réponse : on doit retrouver l’expression de départ.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
