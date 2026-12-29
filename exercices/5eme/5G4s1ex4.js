/*
 * 5G4s1ex4.js — « Hauteur, base d’un quadrilatère »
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
    id: '5G4s1ex4',
    titre: 'Hauteur, base d’un quadrilatère',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'zones', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires', 'exercices/communs/5G4hauteurs'],
    remarques: { vide: 'Il faut toucher un élément de la figure !' },
    messages: { cote: 'Tu as touché un côté alors que l’on demande une hauteur !', droite: 'Tu as touché une droite alors que l’on demande un côté !', diagonale: 'Cette droite passe par deux sommets opposés : elle n’est pas perpendiculaire aux bases !' },
    // Genres : 1 et 2 trapèze, 3 trapèze rectangle ; parallélogramme, 4 à 6 : hauteur demandée, 7 à 10 : base demandée.
    preparer: function (alea) { return [1, 2, 3].concat(alea.melange([4, 5, 6, 7, 8, 9, 10])); },
    // [AB] : base du bas, [DC] : base du haut.
    tirer: function (numero, alea, partie) {
      const H = MEP.hauteurs5, e = alea.entier, genre = partie.serie[(numero - 1) % 10], q = { genre: genre, lettres: alea.lettres(4) };
      let bon = false;
      while (!bon) {
        const a = e(100, 350), l = e(130, 330), d = genre === 3 ? a : e(100, 350), m = genre > 3 ? l : e(130, 330), bas = e(270, 330), haut = e(75, 130);
        q.A = [a, bas]; q.B = [a + l, bas]; q.C = [d + m, haut]; q.D = [d, haut];
        if (q.B[0] > 670 || q.C[0] > 670) continue;
        // Un seul angle droit, pas de parallélogramme parmi les trapèzes, pas de côté presque perpendiculaire aux bases.
        bon = genre > 3 ? Math.abs(a - d) >= 50 && Math.abs(a - d) <= 210 : Math.abs(l - m) >= 40 && (genre === 3 || Math.abs(a - d) >= 40) && Math.abs(q.B[0] - q.C[0]) >= 40 && Math.abs(a - q.C[0]) >= 60;
        if (!bon) continue;
        const t = exo.droites(q), x = t.map(function (k) { return H.enBas(k.s, k.p); });
        bon = t.every(function (k) { return H.dans(k.p); }) && (genre < 4 || x[1] !== null && x[1] > 30 && x[1] < 690 && Math.abs(x[0] - x[1]) >= 60);
      }
      return q;
    },
    droites: function (q) {
      const pied = MEP.hauteurs5.pied, g = q.genre, diag = function (u, v) { return { id: 'diag' + u + v, s: q[u], p: q[v], dire: 'droite passant par ' + q.lettres['ABCD'.indexOf(u)] + ' et ' + q.lettres['ABCD'.indexOf(v)], segment: g === 3 }; };
      if (g === 1) return [{ id: 'd1', s: q.A, p: pied(q.A, q.D, q.C), base: [q.D, q.C], dire: 'autre droite passant par ' + q.lettres[0] }, diag('A', 'C')];
      if (g === 2) return [{ id: 'd1', s: q.C, p: pied(q.C, q.A, q.B), base: [q.A, q.B], dire: 'autre droite passant par ' + q.lettres[2] }, diag('A', 'C')];
      if (g === 3) return [Object.assign(diag('A', 'C'), { dire: 'segment [' + q.lettres[0] + q.lettres[2] + ']' }), Object.assign(diag('B', 'D'), { dire: 'segment [' + q.lettres[1] + q.lettres[3] + ']' })];
      return [{ id: 'd1', nom: 'd1', s: q.A, p: pied(q.A, q.D, q.C), base: [q.D, q.C], dire: 'droite (d1)' }, { id: 'd2', nom: 'd2', s: q.B, p: pied(q.B, q.A, q.D), base: [q.A, q.D], dire: 'droite (d2)' }];
    },
    dessin: function (q) {
      return { points: { A: q.A, B: q.B, C: q.C, D: q.D }, noms: { A: q.lettres[0], B: q.lettres[1], C: q.lettres[2], D: q.lettres[3] }, cotes: ['AB', 'BC', 'CD', 'AD'], droites: exo.droites(q), droits: q.genre === 3 ? [[q.A, q.B, q.D]] : [] };
    },
    bonnes: function (q) { return q.genre === 3 ? ['AD'] : q.genre === 6 ? ['d2'] : q.genre < 6 ? ['d1'] : q.genre < 9 ? ['AB', 'CD'] : ['BC', 'AD']; },
    consigne: function (q) {
      const o = exo.dessin(q), n = function (c) { return MEP.hauteurs5.segment(o, c); }, g = q.genre, p = 'La figure est un ' + (g > 3 ? 'parallélogramme' : g === 3 ? 'trapèze rectangle' : 'trapèze') + ' de bases ' + n('AB') + ' et ' + n('CD') + (g > 3 ? ', ou ' + n('AD') + ' et ' + n('BC') : '') + '.';
      return [MEP.html('p', {}, g === 3 ? 'Touche le segment dont la longueur est la hauteur de ce trapèze rectangle.' : g < 3 ? 'Touche la droite qui porte la hauteur relative aux bases ' + n('AB') + ' et ' + n('CD') + ' de ce trapèze.'
        : g < 7 ? 'Touche la droite qui porte la hauteur relative à la base ' + n(['AB', 'CD', 'AD'][g - 4]) + ' de ce parallélogramme.' : 'Touche une base de ce parallélogramme relative à la hauteur portée par la droite (' + (g < 9 ? 'd1' : 'd2') + ').'), MEP.html('p', { 'class': 'mode' }, p)];
    },
    saisie: function (q) { return MEP.hauteurs5.saisie(exo.dessin(q)); },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    verifier: function (q, r) {
      if (/^diag/.test(r.zones || '')) return q.genre < 4 ? 'diagonale' : 'droite';
      const c = MEP.hauteurs5.verifier(r, exo.bonnes(q));
      return c === 'droite' && q.genre === 3 ? 'faux' : c;
    },
    solution: function (q) { return { zones: exo.bonnes(q)[0] }; },
    autresJustes: function (q) { return exo.bonnes(q).slice(1).map(function (z) { return { zones: z }; }); },
    exemples: function (q) {
      const g = q.genre;
      return g < 3 ? [[{ zones: 'diagAC' }, 'diagonale'], [{ zones: 'AD' }, 'cote']] : g === 3 ? [[{ zones: 'diagBD' }, 'diagonale'], [{ zones: 'BC' }, 'faux'], [{ zones: 'AB' }, 'faux']]
        : g < 7 ? [[{ zones: g === 6 ? 'd1' : 'd2' }, 'faux'], [{ zones: 'AD' }, 'cote']] : [[{ zones: g < 9 ? 'd1' : 'd2' }, 'droite'], [{ zones: g < 9 ? 'BC' : 'AB' }, 'faux']];
    },
    explication: function (q) {
      const o = exo.dessin(q), n = function (c) { return MEP.hauteurs5.segment(o, c); }, g = q.genre;
      if (g === 3) return 'Le côté ' + n('AD') + ' est perpendiculaire aux deux bases ' + n('AB') + ' et ' + n('CD') + ' : sa longueur est la hauteur de ce trapèze rectangle.';
      if (g < 3) return 'La hauteur est portée par la droite perpendiculaire aux deux bases : c’est celle qui porte le codage de l’angle droit.';
      const h = g === 6 || g > 8 ? ['d2', 'AD', 'BC'] : ['d1', 'AB', 'CD'];
      return 'La droite (' + h[0] + ') est perpendiculaire aux côtés parallèles ' + n(h[1]) + ' et ' + n(h[2]) + '. ' + (g < 7 ? 'Elle porte donc la hauteur relative à ces deux bases.' : 'Ces deux côtés sont les bases relatives à cette hauteur : les deux réponses sont justes.');
    },
    aide: function (zone) {
      const A = MEP.aires, P = MEP.aires5;
      zone.append(A.p('Un trapèze a deux côtés parallèles : ce sont ses bases. Une droite perpendiculaire aux bases porte la hauteur.'));
      P.schema(zone, 'Trapèze de bases B et b et de hauteur h', { contour: [[0, 4], [10, 4], [7, 0], [2, 0]], hauteurs: [{ s: [4, 0], u: [0, 4], v: [10, 4], texte: 'h' }], cotes: [{ a: [0, 4], b: [10, 4], texte: 'B' }, { a: [2, 0], b: [7, 0], texte: 'b' }] });
      zone.append(A.liste(['La hauteur est la longueur du segment porté par cette droite, entre les deux bases.', 'Elle peut être à l’extérieur du trapèze : on prolonge alors une base, en pointillés.', 'Un parallélogramme a deux paires de côtés parallèles. Chaque paire de bases a sa hauteur : cherche les côtés que la droite coupe à angle droit.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
