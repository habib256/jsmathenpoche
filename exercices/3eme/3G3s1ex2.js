/*
 * 3G3s1ex2.js — « Parallélisme, perpendicularité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Rangs de 0 à 7 : ABCD en bas, EFGH au-dessus. Droites et plans dans l'ordre de l'original.
  const SOMMETS = [[0, 0, 0], [5, 0, 0], [5, 3, 0], [0, 3, 0], [0, 0, 3.6], [5, 0, 3.6], [5, 3, 3.6], [0, 3, 3.6]];
  const DROITES = ['01', '12', '23', '30', '45', '56', '67', '74', '04', '15', '26', '37', '05', '14', '36', '27'];
  const PLANS = ['0123', '4567', '0374', '1265', '0154', '3762', '0563', '4127', '0167', '2345'];
  const GENRES = ['', 'sécante', 'parallèle', 'orthogonale', 'parallèle', 'perpendiculaire', 'orthogonale', 'parallèles', 'orthogonaux', 'sécants'];
  const moins = function (a, b) { return a.map(function (x, i) { return x - b[i]; }); }, scal = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, nul = function (x) { return Math.abs(x) < 1e-9; };
  const croix = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }, zero = function (v) { return v.every(nul); };
  const S = function (c) { return SOMMETS[Number(c)]; }, direction = function (d) { return moins(S(d[1]), S(d[0])); }, normale = function (f) { return croix(moins(S(f[1]), S(f[0])), moins(S(f[2]), S(f[0]))); };

  const exo = {
    id: '3G3s1ex2',
    titre: 'Parallélisme, perpendicularité',
    essais: 2,
    modules: ['deroulement', 'choix', 'figures', 'solides'],
    // Un seul temps : entre « perpendiculaire » et « orthogonale », la nuance de vocabulaire s'affiche même après une réponse juste.
    temps: function (q) {
      const t = { toujoursExpliquer: q.genre === 5 || q.genre === 6 };
      ['verifier', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication', 'figure'].forEach(function (n) { t[n] = exo.unique[n]; });
      return [t];
    },
    unique: {
      verifier: function (q, r) { return !r ? 'vide' : exo.justes(q).indexOf(r) >= 0 ? 'juste' : /sécant/.test(r) && [3, 5, 8].indexOf(q.genre) >= 0 ? 'precis' : 'faux'; },
      solution: function (q) { return exo.justes(q)[0]; },
      autresJustes: function (q) { return exo.justes(q).slice(1); },
      exemples: function (q) { return [3, 5, 8].indexOf(q.genre) >= 0 ? [[exo.choix(q)[0], 'precis']] : [[exo.choix(q)[q.genre % 3 === 1 && q.genre < 4 || q.genre === 9 ? 1 : 0], 'faux']]; },
      consigne: function (q) {
        const p = function (t) { return MEP.html('p', {}, t); }, n = q.noms;
        return [p('Le solide ' + n + ' est un pavé droit. Ses trois dimensions sont différentes.'), p(q.genre < 7 ? 'La droite ' + exo.nom(q, q.a) + ' est … ' + (q.genre < 4 ? 'au plan ' : 'à la droite ') + exo.nom(q, q.b) + '.' : 'Les plans ' + exo.nom(q, q.a) + ' et ' + exo.nom(q, q.b) + ' sont …')];
      },
      saisie: { type: 'choix', colonnes: 2, choix: function (q) { return exo.choix(q).map(function (c) { return [c, c]; }); } },
      explication: function (q) {
        const a = exo.nom(q, q.a), b = exo.nom(q, q.b);
        return ['', 'La droite ' + a + ' coupe le plan ' + b + ' en un point, sans lui être perpendiculaire : elle est sécante au plan.', 'La droite ' + a + ' et le plan ' + b + ' n’ont aucun point commun : la droite est parallèle au plan.',
          'La droite ' + a + ' est perpendiculaire au plan ' + b + ' : elle l’est à toutes les droites de ce plan qui la coupent. On dit aussi « orthogonale ».', 'Les droites ' + a + ' et ' + b + ' sont dans un même plan et ne se coupent pas : elles sont parallèles.',
          'Les droites ' + a + ' et ' + b + ' se coupent à angle droit. Comme elles sont sécantes, on dit plutôt « perpendiculaire » que « orthogonale ».', 'Les droites ' + a + ' et ' + b + ' ne se coupent pas, mais leurs directions forment un angle droit. Comme elles ne sont pas sécantes, on dit plutôt « orthogonale » que « perpendiculaire ».',
          'Les plans ' + a + ' et ' + b + ' n’ont aucun point commun : ils sont parallèles.', 'Les plans ' + a + ' et ' + b + ' se coupent à angle droit : ils sont perpendiculaires. On dit aussi « orthogonaux ».', 'Les plans ' + a + ' et ' + b + ' se coupent suivant une droite, sans former d’angle droit : ils sont sécants.'][q.genre];
      },
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 360', 'class': 'figure', role: 'img', 'aria-label': 'Pavé droit ' + q.noms + ' en perspective cavalière' });
        zone.append(svg);
        exo.dessiner(svg, q.noms);
        return { corriger: function () { MEP.vider(svg); exo.dessiner(svg, q.noms, q.a, q.b); } };
      }
    },
    remarques: { vide: 'Il faut choisir une réponse !', precis: 'C’est bien, mais tu peux être plus précis !' },
    messages: { faux: 'Faux !' },
    // Genres : 1 à 3 droite et plan, 4 à 6 deux droites, 7 à 9 deux plans. La question 10 reprend le genre de la première.
    preparer: function (alea) { const l = alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]); return l.concat(l[0]); },
    // Position exacte de deux objets : contenu, parallele, orthogonal (sans point commun), perpendiculaire, secant, quelconque (droites non coplanaires).
    position: function (a, b) {
      const da = a.length === 2, db = b.length === 2, u = da ? direction(a) : normale(a), v = db ? direction(b) : normale(b), w = moins(S(b[0]), S(a[0]));
      if (da && db) return zero(croix(u, v)) ? 'parallele' : nul(scal(u, v)) ? nul(scal(w, croix(u, v))) ? 'perpendiculaire' : 'orthogonal' : nul(scal(w, croix(u, v))) ? 'secant' : 'quelconque';
      if (!da && !db) return zero(croix(u, v)) ? 'parallele' : nul(scal(u, v)) ? 'perpendiculaire' : 'secant';
      return nul(scal(u, v)) ? nul(scal(w, v)) ? 'contenu' : 'parallele' : zero(croix(u, v)) ? 'perpendiculaire' : 'secant';
    },
    choisis: function (genre) { // tous les couples de l'original
      const A = genre < 7 ? DROITES : PLANS, B = genre < 4 || genre > 6 ? PLANS : DROITES, but = ['', 'secant', 'parallele', 'perpendiculaire', 'parallele', 'perpendiculaire', 'orthogonal', 'parallele', 'perpendiculaire', 'secant'][genre], l = [];
      A.forEach(function (a) { B.forEach(function (b, j) { if (a !== b && exo.position(a, b) === but && !(genre === 1 && j < 6)) l.push([a, b]); }); }); // question 1 : seulement les plans diagonaux
      return l;
    },
    tirer: function (numero, alea, partie) {
      const genre = partie.serie[numero - 1], l = exo.choisis(genre), premier = alea.un(l)[0], d = alea.entier(65, 82);
      return { genre: genre, a: premier, b: alea.un(l.filter(function (c) { return c[0] === premier; }))[1], noms: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return String.fromCharCode(d + i); }).join('') };
    },
    nom: function (q, x) { const t = x.split('').map(function (c) { return q.noms[Number(c)]; }).join(''); return x.length === 2 ? '(' + t + ')' : t; },
    choix: function (q) { return q.genre < 7 ? ['sécante', 'parallèle', 'orthogonale', 'perpendiculaire'] : ['sécants', 'parallèles', 'orthogonaux', 'perpendiculaires']; },
    justes: function (q) { return { 3: ['perpendiculaire', 'orthogonale'], 5: ['perpendiculaire', 'orthogonale'], 6: ['orthogonale', 'perpendiculaire'], 8: ['perpendiculaires', 'orthogonaux'] }[q.genre] || [GENRES[q.genre]]; },
    dessiner: function (svg, noms, a, b) {
      const l = [a, b].filter(Boolean), nom = function (x) { return x.split('').map(function (c) { return noms[Number(c)]; }); };
      return MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 5, largeur: 3, hauteur: 3.6, noms: noms }), { vue: 'cavaliere', polygones: l.filter(function (x) { return x.length > 2; }).map(function (x) { return nom(x).join(''); }), segments: l.reduce(function (s, x, i) { const n = nom(x), st = i ? 'fort' : 'correction'; return s.concat(x.length === 2 ? [[n[0], n[1], st]] : n.map(function (c, k) { return [c, n[(k + 1) % 4], st]; })); }, []) });
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 440 330', 'class': 'schema', role: 'img', 'aria-label': 'Pavé droit STUVWXYZ' });
      zone.append(svg);
      exo.dessiner(svg, 'STUVWXYZ');
      ['Imagine que les droites et les plans se prolongent sans fin. Exemples dans ce pavé droit :', 'Deux plans : STUV et WXYZ sont parallèles ; STUV et STXW se coupent à angle droit, ils sont perpendiculaires ; STUV et SXYV se coupent sans angle droit, ils sont seulement sécants.',
        'Deux droites : (ST) et (WX) sont parallèles ; (ST) et (TU) se coupent à angle droit, elles sont perpendiculaires ; (ST) et (XY) ne se coupent pas, mais leurs directions forment un angle droit : elles sont orthogonales.',
        'Une droite et un plan : (ST) est parallèle au plan WXYZ ; (SW) est perpendiculaire au plan STUV ; (ST) coupe le plan SXYV sans lui être perpendiculaire, elle est sécante.', 'Donne la réponse la plus précise.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
