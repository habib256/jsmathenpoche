/*
 * 5G3s8ex2.js — « Les trois parallélogrammes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const COLONNES = 20, LIGNES = 16, TYPES = [4, 2, 3, 4, 1];
  let fond = null; // là où la correction trace les parallélogrammes

  const exo = {
    id: '5G3s8ex2',
    titre: 'Les trois parallélogrammes',
    questions: 5,
    essais: 2,
    modules: ['quadrillage', 'exercices/communs/5G3trois'],
    remarques: { vide: 'Place d’abord les trois points !', incomplet: 'Il manque un point ou deux ! Les boutons au nom des points permettent de choisir celui que tu places.' },
    get messages() { return MEP.troisParas.messages; },
    tirer: function (numero, alea) {
      const q = MEP.troisParas.tirer(alea, TYPES[numero - 1]), x = alea.entier(1, COLONNES - 1 - q.taille[0]), y = alea.entier(1, LIGNES - 1 - q.taille[1]);
      q.P = MEP.troisParas.deplacer(q.P, function (p) { return [p[0] + x, p[1] + y]; });
      return q;
    },
    solution: function (q) { return MEP.troisParas.cherches(q).reduce(function (r, n) { r[n] = q.P[n].join(';'); return r; }, {}); },
    verifier: function (q, r) {
      const l = MEP.troisParas.cherches(q), poses = l.filter(function (n) { return r[n]; });
      if (poses.length < 3) return poses.length ? 'incomplet' : 'vide';
      const s = exo.solution(q);
      return MEP.troisParas.code(l.filter(function (n) { return r[n] === s[n]; }).length);
    },
    // « 5 carreaux vers la droite et 2 vers le haut »
    chemin: function (a, b) {
      const x = b[0] - a[0], y = b[1] - a[1], dire = function (n, mots, seul) { return Math.abs(n) + (seul ? ' carreau' + (Math.abs(n) > 1 ? 'x' : '') : '') + ' vers ' + (n > 0 ? mots[0] : mots[1]); };
      return [x ? dire(x, ['la droite', 'la gauche'], true) : '', y ? dire(y, ['le bas', 'le haut'], !x) : ''].filter(Boolean).join(' et ');
    },
    explication: function (q) {
      const T = MEP.troisParas;
      return MEP.html('span', {}, T.cherches(q).map(function (n, i) {
        const t = T.tour(q, i); // X, voisin, opposé, voisin : on va du voisin t[1] à X comme de t[2] à t[3]
        return MEP.html('span', { style: 'display:block' }, 'Point ' + n + ' : on va de ' + t[1] + ' à ' + n + ' comme de ' + t[2] + ' à ' + t[3] + ', ' + exo.chemin(q.P[t[2]], q.P[t[3]]) + '.');
      }));
    },
    consigne: function (q) { return MEP.troisParas.consigne(q); },
    saisie: function (q) {
      const T = MEP.troisParas, l = T.donnes(q), imprimer = MEP.formes(l.map(function (n) { return ['point', q.P[n], n]; }));
      return {
        type: 'quadrillage', colonnes: COLONNES, lignes: LIGNES, precis: true,
        champs: T.cherches(q).reduce(function (c, n) { c[n] = { genre: 'point', etiquette: n }; return c; }, {}),
        fond: function (g, place) { fond = { g: MEP.svg('g', {}, g), place: place }; imprimer(g, place); }
      };
    },
    figure: function (q, zone, champ) {
      zone.append(champ('quadrillage'));
      return {
        corriger: function () {
          const f = fond;
          q.quads.forEach(function (nom) { MEP.svg('path', { 'class': 'trait', d: 'M' + nom.split('').map(function (n) { return f.place(q.P[n][0], q.P[n][1]).join(' '); }).join('L') + 'Z' }, f.g); });
          const svg = f.g.ownerSVGElement; // les noms s'écartent aussi des côtés tracés
          MEP.placerNoms(svg, { exclure: '.carreaux,.apercu', dessus: MEP.svg('g', { 'class': 'noms' }, svg) });
        }
      };
    },
    aide: function (zone) {
      const h = MEP.html, P = { R: [1, 4], S: [7, 2], T: [3, 6], V: [9, 4] };
      zone.append(h('p', {}, 'Exemple : R, S et T sont donnés. On cherche V pour que RSVT soit un parallélogramme.'));
      const d = h('div', { style: 'max-width:480px' });
      zone.append(d);
      MEP.dessinerQuadrillage(d, { colonnes: 11, lignes: 7, titre: 'Le chemin de R à T, recopié à partir de S, mène à V', fond: function (g, place) {
        const c = function (l, extra) { MEP.svg('path', Object.assign({ 'class': 'trait', d: 'M' + l.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L') }, extra), g); };
        c([P.R, P.S]); c([P.R, P.T]);
        c([P.S, P.V], { 'stroke-dasharray': '6 5' }); c([P.T, P.V], { 'stroke-dasharray': '6 5' });
        [[P.R, P.T], [P.S, P.V]].forEach(function (s) { // 2 à droite, 2 en bas
          const a = place(s[0][0], s[0][1]), b = place(s[1][0], s[1][1]);
          MEP.svg('path', { 'class': 'arc', style: 'stroke-width:4', d: 'M' + a.join(' ') + 'H' + b[0] + 'V' + (b[1] - 4) + 'm-6 -8l6 10l6 -10' }, g);
          MEP.texteSvg(g, (a[0] + b[0]) / 2, a[1] + (s[0] === P.R ? 15 : -14), '2'); MEP.texteSvg(g, b[0] + 14, (a[1] + b[1]) / 2, '2');
        });
        MEP.formes([['point', P.R], ['point', P.S], ['point', P.T], ['point', P.V], ['texte', [.6, 3.6], 'R'], ['texte', [6.6, 1.6], 'S'], ['texte', [2.6, 6.4], 'T'], ['texte', [9.4, 4.4], 'V']])(g, place);
      } });
      zone.append(h('ol', {}, ['Trace dans ta tête les côtés connus : [RS] et [RT].', 'Cherche un chemin pour aller de R à T : 2 carreaux vers la droite et 2 vers le bas.', 'Recopie le même chemin à partir de S : tu arrives en V.', 'Recommence pour chaque point. Attention à l’ordre des lettres dans le nom du parallélogramme !'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, MEP.troisParas.verification));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
