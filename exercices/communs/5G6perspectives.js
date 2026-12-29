/*
 * 5G6perspectives.js — terminer un dessin en perspective cavalière, sur quadrillage (5G6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « solides ». Un trait : [style, départ, arrivée], 'p' plein ou 'c' caché, sur les nœuds du quadrillage, y vers le bas.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRES = ['', 'Une erreur', 'Deux erreurs', 'Trois erreurs', 'Quatre erreurs', 'Cinq erreurs', 'Six erreurs', 'Sept erreurs', 'Huit erreurs', 'Neuf erreurs'];
  const plus = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
  const cle = function (a, b) { return [a.join(), b.join()].sort().join(' '); };
  const messages = { style: 'Tes traits sont bien placés, mais regarde lesquels sont cachés !' };
  NOMBRES.forEach(function (n, i) { if (i) messages['e' + i] = n + ' !'; });

  const P = MEP.perspectives5 = {
    remarques: { vide: 'Il faut tracer des traits !', incomplet: 'Ta figure est incomplète !', trop: 'Il y a trop de traits : efface ceux qui ne servent pas !' },
    messages: messages,

    /* ---------- Les dix pavés à terminer ---------- */

    // cache : le sommet que l'on ne voit pas ; v : les trois arêtes qui en partent ; donnes : les arêtes déjà tracées, toutes visibles.
    PAVES: [
    { cache: [8, 4], v: [[5, 0], [0, -3], [-7, 3]], donnes: [[[8, 1], [1, 4]], [[6, 4], [1, 4]], [[1, 4], [1, 7]], [[6, 4], [6, 7]], [[6, 7], [1, 7]]], taille: [14, 8] },
    { cache: [3, 5], v: [[4, 0], [-2, 2], [0, -4]], donnes: [[[1, 3], [3, 1]], [[1, 3], [5, 3]], [[1, 3], [1, 7]]], taille: [8, 8] },
    { cache: [5, 6], v: [[8, 2], [-4, 0], [0, -5]], donnes: [[[1, 1], [1, 6]], [[9, 3], [1, 1]], [[9, 3], [13, 3]]], taille: [14, 9] },
    { cache: [6, 4], v: [[7, 0], [0, -3], [-5, 5]], donnes: [[[1, 6], [1, 9]], [[1, 6], [6, 1]], [[8, 6], [13, 1]], [[13, 1], [6, 1]]], taille: [14, 10] },
    { cache: [6, 4], v: [[0, 5], [-5, 0], [7, -3]], donnes: [[[8, 1], [13, 1]], [[8, 1], [8, 6]], [[8, 6], [1, 9]]], taille: [14, 10] },
    { cache: [6, 4], v: [[0, 5], [-5, 0], [7, -3]], donnes: [[[8, 1], [13, 1]], [[8, 1], [8, 6]], [[8, 1], [1, 4]]], taille: [14, 10] },
    { cache: [6, 4], v: [[7, 0], [0, -3], [-5, 5]], donnes: [[[8, 6], [8, 9]], [[8, 9], [13, 4]], [[8, 6], [1, 6]]], taille: [14, 10] },
    { cache: [7, 7], v: [[3, 3], [0, -6], [-6, 0]], donnes: [[[7, 1], [1, 1]], [[1, 1], [4, 4]], [[1, 1], [1, 7]]], taille: [11, 11] },
    { cache: [9, 4], v: [[3, 0], [-8, -3], [0, 3]], donnes: [[[4, 1], [4, 4]], [[1, 4], [4, 4]], [[12, 7], [4, 4]]], taille: [13, 8] },
    { cache: [9, 4], v: [[3, 0], [-8, -3], [0, 3]], donnes: [[[12, 4], [4, 1]], [[4, 1], [4, 4]], [[12, 4], [12, 7]], [[9, 7], [12, 7]]], taille: [13, 8] }
    ],
    traitsPave: function (f) {
      const s = function (k) { return f.v.reduce(function (p, v, i) { return k >> i & 1 ? plus(p, v) : p; }, f.cache); }, l = [];
      for (let k = 0; k < 8; k++) for (let i = 0; i < 3; i++) if (!(k >> i & 1)) l.push([k ? 'p' : 'c', s(k), s(k | 1 << i)]);
      return l;
    },
    pave: function (f) { // { donnes, bon } : deux textes
      const faits = f.donnes.map(function (d) { return cle(d[0], d[1]); }), l = P.traitsPave(f), deja = function (t) { return faits.indexOf(cle(t[1], t[2])) >= 0; };
      return { donnes: MEP.ecrireTraits(l.filter(deja)), bon: MEP.ecrireTraits(l.filter(function (t) { return !deja(t); })) };
    },

    /* ---------- Prismes : une base entière devant (ou dessus), l'autre décalée de d ---------- */

    // base : contour dans le sens des aiguilles d'une montre à l'écran ; toutes ses arêtes sont vues.
    traitsPrisme: function (base, d) {
      const n = base.length, vue = base.map(function (p, i) { const q = base[(i + 1) % n]; return (q[1] - p[1]) * d[0] - (q[0] - p[0]) * d[1] > 0; }); // face latérale vue
      return {
        devant: base.map(function (p, i) { return ['p', p, base[(i + 1) % n]]; }),
        derriere: base.map(function (p, i) { return [vue[i] ? 'p' : 'c', plus(p, d), plus(base[(i + 1) % n], d)]; }),
        aretes: base.map(function (p, i) { return [vue[i] || vue[(i + n - 1) % n] ? 'p' : 'c', p, plus(p, d)]; })
      };
    },

    /* ---------- Vérifier : bon est un texte ---------- */

    verifier: function (texte, bon) {
      const c = MEP.comparerTraits(texte, bon);
      if (/vide|juste|incomplet|trop|style/.test(c.code)) return c.code;
      const n = MEP.lireTraits(bon).length, faits = MEP.lireTraits(texte).length;
      return faits < n ? 'incomplet' : faits > n ? 'trop' : 'e' + Math.max(1, Math.min(9, c.manque));
    },
    exemples: function (bon, nom) {
      const l = MEP.lireTraits(bon), t = function (x) { const r = {}; r[nom] = MEP.ecrireTraits(x); return r; }, faux = l.map(function (x, i) { return ['p', [i, 0], [i + 1, 1]]; }), autre = faux[0];
      return l.map(function (x, i) { return [t(l.slice(i + 1).concat(faux.slice(0, i + 1))), 'e' + (i + 1)]; }).concat([[t(l.slice(1)), 'incomplet'], [t(l.concat([autre])), 'trop'], [t(l.map(function (x, i) { return i ? x : [x[0] === 'p' ? 'c' : 'p', x[1], x[2]]; })), 'style']]);
    },
    saisie: function (nom, donnes, bon, taille) { return { type: 'solides:perspective', nom: nom, colonnes: taille[0], lignes: taille[1], donnes: donnes, nombre: MEP.lireTraits(bon).length }; },
    traits: function (n) { return n + (n > 1 ? ' traits' : ' trait'); },
    aide: function (zone, solide, lignes) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 420 240', 'class': 'schema', role: 'img', 'aria-label': 'Un prisme droit en perspective cavalière' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide(solide[0], solide[1]), { vue: 'cavaliere', noms: false, cadre: [90, 25, 240, 190] });
      zone.append(h('ul', {}, lignes.map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
