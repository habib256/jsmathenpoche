/*
 * 4G5s4ex3.js — « Volume avec l’aire de la base (pyramide) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const polygone = function (n) { const l = []; for (let i = 0; i < n; i++) l.push([Math.cos(2 * Math.PI * (i + .3) / n), Math.sin(2 * Math.PI * (i + .3) / n)]); return l; };
  // Douze pyramides : base (sens inverse des aiguilles d'une montre) et pied de la hauteur.
  const FORMES = [
    [polygone(3), [0, 0]], [[[0, 0], [4, 0], [0, 3]], [0, 0]], [[[0, 0], [5, 0], [2, 3]], [2.3, 1]], [[[0, 0], [1, 0], [1, 1], [0, 1]], [.5, .5]],
    [[[0, 0], [5, 0], [5, 3], [0, 3]], [2.5, 1.5]], [[[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1]], [[[0, 0], [4, 0], [5, 3], [1, 3]], [2.5, 1.5]], [[[0, 0], [5, 0], [4, 3], [1.5, 3]], [2.6, 1.4]],
    [[[0, 1.5], [2.5, 0], [5, 1.5], [2.5, 3]], [2.5, 1.5]], [polygone(5), [0, 0]], [polygone(6), [0, 0]], [[[0, 0], [4, 0], [5, 2], [3, 4], [0, 3]], [2.3, 1.8]]
  ];
  const aire = function (l) { return l.reduce(function (s, p, i) { const n = l[(i + 1) % l.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) / 2; };

  const exo = {
    id: '4G5s4ex3',
    titre: 'Volume avec l’aire de la base (pyramide)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !' },
    messages: { faux: 'Faux !', non_decimal: 'La valeur exacte n’est pas un nombre décimal !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', tiers: 'As-tu bien divisé par 3 ?' },
    preparer: function (alea) { return { formes: alea.parmi(10, FORMES.map(function (f, i) { return i; })), decimaux: alea.melange([true, true, false, false]) }; },
    // Questions 1 à 4 : valeur exacte ; 5 à 7 : arrondi à l'unité (deux unités à la 7e) ; 8 à 10 : capacité.
    tirer: function (numero, alea, partie) {
      const V = MEP.volumes4G5, serie = partie.serie;
      let q, bon;
      do {
        let b = alea.entier(400, 800), h = alea.entier(50, 100); // en dixièmes
        const exact = numero < 5, multiple = b * h % 3 === 0;
        bon = exact ? multiple === serie.decimaux[numero - 1] : !multiple;
        if (numero >= 8) { b *= 2; h *= 2; }
        q = { forme: serie.formes[numero - 1], unite: alea.un(['cm', 'dm']), b: b, h: h, pi: false, mode: exact ? 'exact' : 'unite', autre: numero === 7, coef: V.dix(b) + '×' + V.dix(h) + '/3' };
        if (bon && numero >= 8) bon = V.tirerCapacite(alea, q, function (al, unite) {
          const u = unite === 'cm' ? al.entier(1, 5) : al.entier(3, 6);
          return [u, unite === 'cm' ? al.entier(1, Math.min(u, 3)) : u < 4 ? al.entier(1, u) : al.entier(u - 2, u)];
        });
      } while (!bon || V.ambigu(q));
      return q;
    },
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    autresJustes: function (q) { return MEP.volumes4G5.autresJustes(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    explication: function (q) { const V = MEP.volumes4G5; return V.blocs(V.explication(q, '(' + V.dix(q.b) + '×' + V.dix(q.h) + ')/3', ['Volume = aire de la base × hauteur ÷ 3.'].concat(q.autre ? [V.phraseConversion(q.h, q)] : []))); },
    consigne: function (q, champ) {
      const V = MEP.volumes4G5;
      return [V.p('L’aire de la base de cette pyramide est égale à ' + V.joli(V.dix(q.b)) + ' ' + q.unite + '². Sa hauteur [SH] mesure ' + V.longueur(q.h, q, q.autre) + '.'), V.p(V.demande(q, 'cette pyramide')), V.champ(q, champ)];
    },
    saisie: function (q) { return MEP.volumes4G5.saisie(q); },
    figure: function (q, zone) {
      const V = MEP.volumes4G5, f = FORMES[q.forme], k = Math.sqrt(q.b / 10 / aire(f[0])), e = function (p) { return [k * p[0], k * p[1]]; }, base = f[0].map(e), pied = e(f[1]);
      const svg = MEP.svg('svg', { viewBox: '0 0 400 380', 'class': 'figure', role: 'img', 'aria-label': 'Pyramide de sommet S et de hauteur [SH]' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('pyramide', { base: base, sommet: [pied[0], pied[1], q.h / 10] }), { noms: ['S', 'H'], points: { S: 'sommet', H: [pied[0], pied[1], 0], _b: [base[1][0], base[1][1], 0] }, segments: ['SH'], droits: [['S', 'H', '_b']] }); // la longueur SH est dans l’énoncé : sur la figure, elle couperait les arêtes
    },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'pyramide'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
