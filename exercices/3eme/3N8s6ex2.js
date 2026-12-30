/*
 * 3N8s6ex2.js — « Représentation graphique (point par point) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const C = function () { return MEP.courbes3N8s4; };
  const NOMS = ['A', 'B', 'C', 'D', 'E'];

  const exo = {
    id: '3N8s6ex2',
    titre: 'Représentation graphique (point par point)',
    questions: 5,
    essais: 2,
    modules: ['repere', 'tableaux', 'expressions', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines', 'exercices/communs/3N8s4courbes'],
    remarques: { vide: 'Il faut placer les points dans le repère !', incomplet: 'Il faut placer les cinq points dans le repère !' },
    get messages() { return A().messages(['e1', 'e2', 'e3', 'e4', 'e5']); },
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) {
      const G = C(), type = partie.serie[numero - 1], e = function (a, b) { return alea.entier(a, b); };
      const t = A().jusqua(function () {
        const s = alea.signe(), a = function (l) { const f = alea.un(l); return [s * f[0], f[1]]; };
        const F = type === 1 ? { t: 'affine', a: a([[1, 1], [2, 1], [1, 2], [1, 3], [2, 3]]), k: e(-3, 3) } : type === 2 ? { t: 'carre', a: a([[1, 1], [1, 4]]), h: 0, k: 0 } : type === 3 ? { t: 'carre', a: a([[1, 1], [1, 2], [1, 4]]), h: e(-4, 4), k: -s * e(3, 7) } : type === 4 ? { t: 'cube', c: s, m: 1, k: e(-2, 3) } : { t: 'cos', c: s * e(4, 7), m: 3 };
        const l = G.noeuds(F);
        return l.length < 5 ? null : { F: F, l: alea.parmi(5, l).sort(function (u, v) { return u - v; }) };
      });
      return Object.assign(G.unites(alea, numero === 3 || numero === 5, numero > 3), { F: t.F, l: t.l.map(function (n) { return [n, G.entiere(t.F, n)]; }) });
    },
    // Les cinq points attendus ; l'ordre dans lequel ils sont placés n'a pas d'importance
    but: function (q) { return q.l.map(function (p) { return MEP.pointRepere([p[0] * q.px, p[1] * q.py]); }); },
    fautes: function (q, r) { const reste = exo.but(q); return NOMS.filter(function (n) { const i = reste.indexOf(r[n]); if (i >= 0) reste.splice(i, 1); return i < 0; }); },
    verifier: function (q, r) {
      const n = NOMS.filter(function (k) { return r[k]; }).length;
      if (n < 5) return n ? 'incomplet' : 'vide';
      const f = exo.fautes(q, r).length;
      return f ? 'e' + f : 'juste';
    },
    solution: function (q) { const b = exo.but(q); return NOMS.reduce(function (o, n, i) { o[n] = b[i]; return o; }, {}); },
    autresJustes: function (q) { const b = exo.but(q).reverse(); return [NOMS.reduce(function (o, n, i) { o[n] = b[i]; return o; }, {})]; },
    consigne: function (q) { return ['Voici un tableau de valeurs d’une fonction $f$. Place dans le repère les cinq points de sa courbe représentative donnés par ce tableau.'].concat(q.px > 1 || q.py > 1 ? 'Attention aux unités graphiques !' : [], 'La courbe apparaîtra ensuite.').map(function (t) { return MEP.systemes3N4.bloc(t); }); },
    explication: function (q) {
      const G = C(), p = q.l.map(function (v) { return [G.x(q, v[0]), G.y(q, v[1])]; });
      return ['$f(' + p[0][0] + ') = ' + p[0][1] + '$, donc la courbe passe par le point de coordonnées (' + p[0].join(' ; ') + ').', 'De même, elle passe par les points de coordonnées ' + p.slice(1, 4).map(function (v) { return '(' + v.join(' ; ') + ')'; }).join(', ') + ' et (' + p[4].join(' ; ') + ').'].map(function (t) { return MEP.systemes3N4.bloc(t); });
    },
    saisie: function (q) {
      const G = C(), colonnes = {};
      q.l.forEach(function (p, i) { colonnes[NOMS[i]] = [G.x(q, p[0]), G.y(q, p[1])]; });
      return { type: 'repere:points', points: NOMS, finesse: [q.px, q.py], colonnes: colonnes, entetes: ['x', 'f(x)'], repere: G.repere(q), correction: [G.dessin(q)] };
    },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      A().aide(zone, ['Chaque colonne du tableau donne un point de la courbe : le nombre $x$ est l’abscisse, son image est l’ordonnée. Exemple :']);
      zone.append(MEP.tableauDonnees([[MEP.formule('x'), '−10', '5'], [MEP.formule('g(x)'), '4', '−2']], { entetes: 'colonne' }), d);
      MEP.dessinerRepere(d, { x: { min: -15, max: 10, pas: 5, nom: 'x' }, y: { min: -4, max: 6, pas: 2, nom: 'y' }, objets: [['point', -10, 4], ['point', 5, -2], ['pointilles', -10, 4, { valeurs: true }], ['pointilles', 5, -2, { valeurs: true }]] });
      A().aide(zone, ['$g(−10) = 4$ donne le point de coordonnées (−10 ; 4) et $g(5) = −2$ donne le point de coordonnées (5 ; −2). Ici, une graduation vaut 5 en abscisse et 2 en ordonnée : regarde bien les nombres écrits sur les axes.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
