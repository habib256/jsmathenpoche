/*
 * 3N7s2ex3.js — « Tableau de valeurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  // cherche : 0 si l'on cherche x, 1 si l'on cherche f(x) ; X et Y : la case, ou la valeur donnée
  const PHRASES = { 1: [0, '$f(X) = Y$'], 2: [1, '$f(X) = Y$'], 3: [0, 'Y est l’image de X par $f$.'], 4: [1, 'Y est l’image de X par $f$.'], 5: [1, 'X est un antécédent de Y par $f$.'], 6: [0, 'X est un antécédent de Y par $f$.'],
    7: [1, 'Le point de coordonnées (X ; Y) appartient à la courbe représentative de $f$.'], 8: [0, 'Le point de coordonnées (X ; Y) appartient à la courbe représentative de $f$.'] };
  const centieme = function (n) { return F().ecrit(n, 2); };

  const exo = {
    id: '3N7s2ex3',
    titre: 'Tableau de valeurs',
    questions: 10,
    essais: 1,
    modules: ['champs', 'repere', 'tableaux', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !', echange: 'Tu as échangé image et antécédent !' },
    // Une seule fonction pour la partie ; chaque colonne du tableau sert une fois, chaque type de phrase au moins une fois
    preparer: function (alea) { return Object.assign({ f: 'f', types: alea.melange([1, 2, 3, 4, 5, 6, 7, 8].concat(alea.parmi(2, [1, 2, 3, 4, 5, 6, 7, 8]))), rangs: alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) }, F().tirerTableau(alea)); },
    tirer: function (numero, alea, partie) { const s = partie.serie; return { f: s.f, P: s.P, de: s.de, a: s.a, couples: s.couples, rang: s.rangs[numero - 1], type: s.types[numero - 1] }; },
    but: function (q) { return MEP.decimal(q.couples[q.rang][PHRASES[q.type][0]], 2); },
    // Valeur lue dans le mauvais sens : l'image au lieu de l'antécédent, ou l'inverse
    piege: function (q) { const c = PHRASES[q.type][0], v = q.couples[q.rang][1 - c], l = q.couples.filter(function (k) { return k[c] === v; })[0]; return l ? l[1 - c] : null; },
    verifier: function (q, r) {
      const l = F().lire(r);
      if (l.code) return l.code;
      if (F().proche(l.valeur, exo.but(q), '0,01', true)) return 'juste';
      const p = exo.piege(q);
      return p !== null && l.valeur.egale(MEP.decimal(p, 2)) || l.valeur.egale(MEP.decimal(q.couples[q.rang][1 - PHRASES[q.type][0]], 2)) ? 'echange' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.but(q)); },
    autresJustes: function (q) { return F().voisines(exo, q); },
    exemples: function (q) { const p = exo.piege(q); return [['−', 'signes'], ['97', 'faux'], [MEP.saisi(MEP.decimal(q.couples[q.rang][1 - PHRASES[q.type][0]], 2)), 'echange']].concat(p === null ? [] : [[MEP.saisi(MEP.decimal(p, 2)), 'echange']]); },
    explication: function (q) { const c = q.couples[q.rang].map(centieme); return F().blocs(['On lit dans le tableau, dans la même colonne : ' + c[0] + ' sur la ligne de $x$ et ' + c[1] + ' sur la ligne de $f(x)$. Donc $f(' + c[0] + ') = ' + c[1] + '$.']); },
    consigne: function (q, champ) {
      const c = q.couples[q.rang].map(centieme), p = PHRASES[q.type], t = function (i) { return i === p[0] ? '{reponse}' : c[i]; };
      return F().blocs([F().definition(q), 'À l’aide du tableau de valeurs de $f$, complète : ', p[1].replace('X', t(0)).replace('Y', t(1)), '(Les valeurs sont arrondies à 0,01 près.)'], champ);
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 6 },
    figure: function (q, zone) {
      [0, 5].forEach(function (d) { const l = q.couples.slice(d, d + 5); zone.append(MEP.tableauDonnees([[MEP.formule('x')].concat(l.map(function (c) { return centieme(c[0]); })), [MEP.formule('f(x)')].concat(l.map(function (c) { return centieme(c[1]); }))], { entetes: 'colonne' })); });
      const d = MEP.html('div', {});
      zone.append(d);
      const r = MEP.dessinerRepere(d, F().repereTableau(q));
      return { corriger: function () { const c = q.couples[q.rang]; r.ajouter([['point', c[0] / 100, c[1] / 100], ['pointilles', c[0] / 100, c[1] / 100]], 'correction'); } };
    },
    aide: function (zone) {
      zone.append(MEP.tableauDonnees([['x', '−2', '4', '7'], ['g(x)', '4', '7', '1,5']], { entetes: 'colonne' }));
      F().blocs(['Les images se lisent sur la ligne de $g(x)$ ; les antécédents se lisent sur la ligne de $x$.', 'Exemple : pour l’image de 4 par $g$, on cherche 4 sur la ligne de $x$. Au-dessous, on lit 7 : $g(4) = 7$.', 'Pour un antécédent de 4 par $g$, on cherche 4 sur la ligne de $g(x)$. Au-dessus, on lit −2 : $g(−2) = 4$.', 'Le point de coordonnées (4 ; 7) appartient à la courbe représentative de $g$.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
