/*
 * 3N7s2ex4.js — « Tableau de valeurs (bis) »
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
  const PHRASES = { 1: '$f(X) = Y$', 2: 'Y est l’image de X par $f$.', 3: 'X est un antécédent de Y par $f$.', 4: 'Le point de coordonnées (X ; Y) appartient à la courbe représentative de $f$.' };
  const centieme = function (n) { return F().ecrit(n, 2); };

  const VIDE = String.fromCharCode(160).repeat(9);

  const exo = {
    id: '3N7s2ex4',
    titre: 'Tableau de valeurs (bis)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'tableaux', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE, { vide: 'Il faut compléter les deux cases !', incomplet: 'Il faut compléter les deux cases !' }); },
    messages: { faux: 'Faux !', echange: 'Tu as échangé image et antécédent !' },
    // Une seule fonction pour la partie : le tableau se remplit de question en question
    preparer: function (alea) { return Object.assign({ f: 'f', types: alea.melange([1, 2, 3, 4, 1, 2, 3, 4].concat(alea.parmi(2, [1, 2, 3, 4]))) }, F().tirerTableau(alea)); },
    tirer: function (numero, alea, partie) { const s = partie.serie; return { f: s.f, P: s.P, de: s.de, a: s.a, couples: s.couples.slice(0, numero), type: s.types[numero - 1] }; },
    but: function (q) { return q.couples[q.couples.length - 1]; },
    verifier: function (q, r) {
      if (!r.x && !r.y) return 'vide';
      if (!r.x || !r.y) return 'incomplet';
      const G = F(), x = G.lire(r.x), y = G.lire(r.y), b = exo.but(q);
      if (x.code || y.code) return x.code || y.code;
      const va = function (u, v) { return G.proche(x.valeur, MEP.decimal(u, 2), '0,01', true) && G.proche(y.valeur, MEP.decimal(v, 2), '0,01', true); };
      return va(b[0], b[1]) ? 'juste' : va(b[1], b[0]) ? 'echange' : 'faux';
    },
    solution: function (q) { const b = exo.but(q); return { x: MEP.saisi(MEP.decimal(b[0], 2)), y: MEP.saisi(MEP.decimal(b[1], 2)) }; },
    autresJustes: function (q) { return F().voisines(exo, q); },
    exemples: function (q) { const s = exo.solution(q); return [[{ x: s.y, y: s.x }, 'echange'], [{ x: '−', y: s.y }, 'signes']]; },
    explication: function (q) { const c = exo.but(q).map(centieme); return F().blocs(['$f(' + c[0] + ') = ' + c[1] + '$ : le nombre ' + c[0] + ' s’écrit sur la ligne de $x$ et son image ' + c[1] + ' s’écrit au-dessous, sur la ligne de $f(x)$.']); },
    consigne: function (q) { const c = exo.but(q).map(centieme); return F().blocs([F().definition(q), 'Complète le tableau de valeurs sachant que :', PHRASES[q.type].replace('X', c[0]).replace('Y', c[1]), '(Les valeurs sont arrondies à 0,01 près.)']); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), champs: { x: { max: 6, etiquette: 'x' }, y: { max: 6, etiquette: 'f(x)' } } },
    figure: function (q, zone, champ) {
      const n = q.couples.length - 1;
      [0, 5].forEach(function (d) {
        const ligne = function (i) { return [0, 1, 2, 3, 4].map(function (k) { return d + k < n ? centieme(q.couples[d + k][i]) : d + k === n ? champ(i ? 'y' : 'x') : VIDE; }); };
        zone.append(MEP.tableauDonnees([[MEP.formule('x')].concat(ligne(0)), [MEP.formule('f(x)')].concat(ligne(1))], { entetes: 'colonne' }));
      });
      const d = MEP.html('div', {});
      zone.append(d);
      const r = MEP.dessinerRepere(d, F().repereTableau(q, q.couples.slice(0, n).map(function (c) { return ['point', c[0] / 100, c[1] / 100, '', { style: 3 }]; })));
      return { corriger: function () { const c = q.couples[n]; r.ajouter([['point', c[0] / 100, c[1] / 100], ['pointilles', c[0] / 100, c[1] / 100]], 'correction'); } };
    },
    aide: function (zone) {
      F().blocs(['Dans un tableau de valeurs, chaque nombre est sur la ligne de $x$ et son image est au-dessous, sur la ligne de $g(x)$.', 'Exemple : on sait que 7 est l’image de 4 par $g$ et que −2 est un antécédent de 5 par $g$. Alors $g(4) = 7$ et $g(−2) = 5$.']).forEach(function (e) { zone.append(e); });
      zone.append(MEP.tableauDonnees([['x', '4', '−2'], ['g(x)', '7', '5']], { entetes: 'colonne' }), F().p('Le point de coordonnées (4 ; 7) appartient à la courbe représentative de $g$ : l’abscisse est le nombre, l’ordonnée est son image.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
