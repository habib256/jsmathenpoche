/*
 * 3N3s2ex7.js — « Radical et quotient »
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
    id: '3N3s2ex7',
    titre: 'Radical et quotient',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'expressions', 'tableaux', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Cinq couples (a, b) : les nombres du tableau sont a² et b². Un nombre de plus pour la question 9.
    preparer: function (alea) {
      const R = MEP.racines3N3;
      return { l: R.differents(5, function () { return R.jusqua(function () { return [alea.entier(2, 10), alea.entier(2, 10)]; }, function (x) { return R.pgcd(x[0], x[1]) === 1; }); }, function (x) { return x[0] * x[1]; }), n: alea.entier(3, 10) };
    },
    tirer: function (numero, alea, partie) {
      const q = { rang: numero };
      if (numero < 7) q.l = partie.serie.l.slice(0, Math.min(numero, 5));
      if (numero === 8) q.ordre = alea.melange(['egaux', 'carres']);
      if (numero === 9) Object.assign(q, { n: partie.serie.n, ordre: alea.melange(['oui', 'non']) });
      return q;
    },
    COLONNES: ['$a$', '$b$', '$a/b$', '$√a$', '$√b$', '$(√a)/(√b)$', '$√(a/b)$'],
    // Les sept nombres d'une ligne du tableau.
    ligne: function (x) { const a = x[0], b = x[1], c = a + '/' + b; return [a * a, b * b, a * a + '/' + b * b, a, b, c, c]; },
    // Colonnes à compléter, aux questions 1 à 5.
    TROUS: [[1, 3, 4, 5, 6], [0, 2, 4, 5, 6], [1, 2, 3, 4, 6], [0, 2, 3, 4, 5], [0, 1, 2, 3, 5]],
    tableau: function (q, champ) {
      const R = MEP.racines3N3, cellule = function (t) { return MEP.html('span', {}, R.contenu(t)); }, trous = exo.TROUS[q.rang - 1];
      const t = MEP.tableauDonnees([exo.COLONNES.map(cellule)].concat(q.l.map(function (x, i) {
        return exo.ligne(x).map(function (v, j) {
          if (!trous || i < q.l.length - 1 || trous.indexOf(j) < 0) return cellule('$' + v + '$');
          const e = champ('c' + j);
          if (e.style) e.style.minWidth = '64px';
          return e;
        });
      })), { entetes: 'ligne' });
      t.setAttribute('style', 'font-size:18px');
      return t;
    },
    decrire: function (q) {
      const n = q.n, m = n * n, L = function (v, e) { return { v: v, t: 't', touches: ['a', 'b', '×', '²', '/'], faux: 'a×a', max: 3, e: e }; };
      const vu = 'On a montré que, si $a$ et $b$ désignent des nombres positifs, avec $b ≠ 0$, $(√(a/b))² = a/b$.', plus = 'On a de plus : $((√a)/(√b))² = (√a)²/(√b)² = a/b$.';
      if (q.rang < 6) {
        const att = {}, x = q.l[q.l.length - 1], v = exo.ligne(x), noms = ['a', 'b', 'a divisé par b', 'racine carrée de a', 'racine carrée de b', 'quotient des racines carrées', 'racine carrée du quotient'];
        exo.TROUS[q.rang - 1].forEach(function (j) { att['c' + j] = String(v[j]).indexOf('/') > 0 ? { v: v[j], t: 'f', max: 7, e: noms[j] } : { v: v[j], max: 5, e: noms[j] }; });
        return {
          enonce: ['Complète le tableau suivant :', function (champ) { return exo.tableau(q, champ); }, 'Dans les colonnes de quotients, utilise la touche $a/b$ pour écrire une fraction.'], att: att,
          cor: ['$a = ' + v[0] + '$ et $b = ' + v[1] + '$, donc $√a = ' + v[3] + '$ et $√b = ' + v[4] + '$.', '$a/b = ' + v[2] + '$ et $(√a)/(√b) = ' + v[5] + '$.', '$√(a/b) = ' + v[6] + '$ car $' + '(' + v[6] + ')' + '² = ' + v[2] + '$.']
        };
      }
      if (q.rang === 6) return {
        enonce: ['$a$ et $b$ désignent des nombres positifs, $b$ différent de 0. Complète :', '$(√(a/b))² = {x}$'],
        att: { x: { v: 'a/b', t: 'x', touches: ['a', 'b', '×', '²', '/'], faux: 'a²/b²', max: 5, e: 'Carré de la racine' } }, 
        cor: ['$√(a/b)$ est, par définition, le nombre positif dont le carré est $a/b$. Donc $(√(a/b))² = a/b$.']
      };
      if (q.rang === 7) return {
        enonce: [vu, 'On a de plus :', '$((√a)/(√b))² = (√{x})²/(√{y})² = {z}/{t}$'],
        att: { x: L('a', 'Nombre sous le premier radical'), y: L('b', 'Nombre sous le second radical'), z: L('a', 'Numérateur'), t: L('b', 'Dénominateur') },
        cor: ['Le carré d’un quotient est le quotient des carrés : $((√a)/(√b))² = (√a)²/(√b)²$.', 'Or $(√a)² = a$ et $(√b)² = b$. Donc $((√a)/(√b))² = a/b$.']
      };
      if (q.rang === 8) return {
        essais: 1, enonce: [vu, plus, 'Que peut-on en conclure pour l’instant ? Choisis la bonne proposition :'],
        cas: { bon: 'carres', ordre: q.ordre, options: { egaux: { t: '$√(a/b) = (√a)/(√b)$' }, carres: { t: '$(√(a/b))² = ((√a)/(√b))²$' } } },
        cor: ['On sait seulement que les deux nombres ont le même carré, $a/b$ : $(√(a/b))² = ((√a)/(√b))²$.', 'Il reste à savoir si deux nombres qui ont le même carré sont forcément égaux.']
      };
      if (q.rang === 9) return {
        essais: 1, enonce: [vu, plus, 'On en a conclu que $(√(a/b))² = ((√a)/(√b))²$.', 'Complète : $(−' + n + ')² = {x}$ et $' + n + '² = {y}$', 'Deux nombres qui ont le même carré sont-ils forcément égaux ? {s}'],
        att: { x: { v: m, max: 4, signe: true, e: 'Carré de −' + n }, y: { v: m, max: 4, signe: true, e: 'Carré de ' + n }, s: { v: 'non', t: 'c', choix: q.ordre.map(function (v) { return [v, v]; }), e: 'Oui ou non' } },
        cor: ['$(−' + n + ')² = ' + m + '$ et $' + n + '² = ' + m + '$.', '−' + n + ' et ' + n + ' ont le même carré, mais ils ne sont pas égaux : ils sont opposés.']
      };
      return {
        enonce: ['On a comparé les carrés des deux nombres $√(a/b)$ et $(√a)/(√b)$, où $a$ et $b$ sont positifs et $b$ différent de 0.', 'Leurs carrés sont égaux, donc ces deux nombres sont égaux ou {x}', 'La racine carrée d’un nombre est par définition positive, donc on sait de plus que les deux nombres $√(a/b)$ et $(√a)/(√b)$ sont {y}', 'On en conclut que ces deux nombres sont égaux.'],
        att: { x: { v: 'opposés', t: 'm', mots: ['opposés', 'opposé', 'opposes', 'oppose', 'oposés', 'oposé', 'oposes', 'opose', 'contraires', 'contraire', 'contréres', 'contreres'], max: 12, e: 'Premier mot' }, y: { v: 'positifs', t: 'm', mots: ['positifs', 'positif', 'positives', 'pozitifs', 'pozitif'], max: 12, e: 'Deuxième mot' } },
        autres: [{ x: 'oppose', y: 'positif' }],
        cor: ['Deux nombres qui ont le même carré sont égaux ou opposés.', 'Ici, les deux nombres sont positifs : ils ne peuvent pas être opposés, sauf s’ils valent 0. Ils sont donc égaux : $√(a/b) = (√a)/(√b)$.']
      };
    },
    temps: function (q) {
      const R = MEP.racines3N3, t = R.temps(exo.decrire(q));
      if (q.rang !== 6) return [t];
      return [{ observer: true, consigne: function (x, champ) {
        return R.ps(['Observe les deux dernières colonnes du tableau :', exo.tableau(q, champ), 'On va maintenant démontrer ce qui semble apparaître…', 'Tu vas prouver que, si $a$ et $b$ désignent des nombres positifs, avec $b ≠ 0$, alors $√(a/b) = (√a)/(√b)$.'], champ);
      } }, t];
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Pour le tableau : si $√a = 12$, alors $a = 12² = 144$. Pour élever une fraction au carré, on élève au carré son numérateur et son dénominateur : $(12/13)² = 144/169$. Donc $√(144/169) = 12/13$.',
        'Pour la démonstration : si $x$ est un nombre positif, $(√x)² = x$, même si $x$ est un quotient. Le carré d’un quotient est le quotient des carrés : $(x/y)² = x²/y²$.',
        'Deux nombres différents peuvent avoir le même carré : pense aux nombres 12 et −12. Mais une racine carrée n’est jamais négative.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
