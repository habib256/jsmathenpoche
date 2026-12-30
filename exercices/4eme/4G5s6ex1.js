/*
 * 4G5s6ex1.js — « Volumes d’assemblages »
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
    id: '4G5s6ex1',
    titre: 'Volumes d’assemblages',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !' },
    preparer: function (alea) { return { solides: alea.melange([1, 2, 3, 4, 5]) }; },
    // Dimensions en dixièmes de centimètre, toutes multiples d'un même coefficient.
    tirer: function (numero, alea, partie) {
      const n = partie.serie.solides[numero - 1], c = alea.entier(1, n === 5 ? 5 : 9), d = MEP.volumes4G5.dix;
      const q = { solide: n, c: c, unite: 'cm', mode: 'exact', simple: true, sansTiers: true, pi: n < 4, l: { 1: [12, 21, 21], 2: [30, 60, 60], 3: [30, 50, 15, 35], 4: [32, 24], 5: [36, 54, 48] }[n].map(function (x) { return x * c; }) };
      const x = q.l.map(d);
      q.parties = { 1: [x[0] + '²×' + x[1], x[0] + '²×' + x[2] + '/3'], 2: [x[0] + '²×' + x[1] + '/3', x[0] + '²×' + x[1] + '/3'], 3: [x[0] + '²×' + x[1], x[2] + '²×' + x[3]], 4: [x[0] + '³', x[0] + '²×' + x[1] + '/3'], 5: [x[0] + '²/2×' + x[1], x[0] + '²/2×' + x[2] + '/3'] }[n];
      q.coef = '(' + q.parties[0] + '+' + q.parties[1] + ')';
      return q;
    },
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    consigne: function (q, champ) {
      const V = MEP.volumes4G5;
      return [V.p('Ce solide est constitué ' + ['', 'd’un cylindre surmonté d’un cône.', 'de deux cônes identiques.', 'de deux cylindres.', 'd’un cube surmonté d’une pyramide régulière.', 'd’un prisme droit à base triangulaire surmonté d’une pyramide.'][q.solide]),
        // Le texte dit ce que mesurent les longueurs verticales ; celle de la pyramide posée sur le cube couperait ses arêtes : elle n'est que dans l'énoncé.
        V.p(q.solide < 4 ? 'Les longueurs écrites à côté d’un trait vertical sont des hauteurs.' : q.solide === 4 ? 'La hauteur de la pyramide mesure ' + V.joli(V.dix(q.l[1])) + ' cm.' : 'La longueur écrite en haut est la hauteur de la pyramide, celle du dessous est la hauteur du prisme.'),
        V.p('Calcule la valeur exacte du volume de ce solide.'), V.p(['Volume exact = ', champ('reponse'), ' cm³'])];
    },
    saisie: function () { return MEP.volumes4G5.saisieSimple; },
    explication: function (q) { return MEP.volumes4G5.blocs(exo.raisons(q)); },
    raisons: function (q) {
      const V = MEP.volumes4G5, x = q.l.map(V.dix), pi = q.pi ? 'π' : '', v = q.parties.map(function (p) { return MEP.saisi(MEP.reel(p).nombre()) + pi; });
      const noms = [, ['du cylindre', 'du cône'], ['du premier cône', 'du deuxième cône'], ['du grand cylindre', 'du petit cylindre'], ['du cube', 'de la pyramide'], ['du prisme', 'de la pyramide']][q.solide];
      const f = { 1: ['π×' + x[0] + '²×' + x[1], '(π×' + x[0] + '²×' + x[2] + ')/3'], 2: ['(π×' + x[0] + '²×' + x[1] + ')/3', '(π×' + x[0] + '²×' + x[1] + ')/3'], 3: ['π×' + x[0] + '²×' + x[1], 'π×' + x[2] + '²×' + x[3]], 4: [x[0] + '³', '(' + x[0] + '²×' + x[1] + ')/3'], 5: ['(' + x[0] + '×' + x[0] + ')/2×' + x[1], '((' + x[0] + '×' + x[0] + ')/2×' + x[2] + ')/3'] }[q.solide];
      return (q.solide === 2 ? ['Le rayon est la moitié du diamètre : ' + V.joli(x[0]) + ' cm.'] : q.solide === 5 ? ['La base est un triangle rectangle isocèle.'] : []).concat([0, 1].map(function (i) { return MEP.formule('"Volume ' + noms[i] + '" = ' + f[i] + ' = ' + v[i]); }), [MEP.formule('"Volume total" = ' + v[0] + '+' + v[1] + ' = ' + V.espace(V.solution(q)))]);
    },
    figure: function (q, zone) {
      const V = MEP.volumes4G5, x = q.l.map(function (n) { return n / 10 / q.c; }), t = q.l.map(function (n) { return V.joli(V.dix(n)) + ' cm'; });
      const svg = MEP.svg('svg', { viewBox: '0 0 420 440', 'class': 'figure', role: 'img', 'aria-label': 'Assemblage de deux solides en perspective' });
      zone.append(svg);
      const s = function (l) { return MEP.solide('assemblage', { parties: l }); }, c = x[0];
      if (q.solide === 1) MEP.dessinerSolide(svg, s([{ genre: 'cylindre', rayon: c, hauteur: x[1] }, { genre: 'cone', rayon: c, hauteur: x[2] }]), { noms: false, points: { _O: '0:base', _P: '0:haut', _S: '1:sommet', _A: ['cercle', '0:base', 0], _G: [-c, 0, x[1]], _H: [-1.15 * c, 0, x[1]], _T: [-1.15 * c, 0, x[1] + x[2]] }, segments: [['_O', '_P'], ['_P', '_S'], ['_O', '_A'], ['_G', '_H'], ['_T', '_S']], droits: [['_P', '_O', '_A']], cotes: [['_O', '_P', t[1]], ['_H', '_T', t[2], 'fin', 'gauche'], ['_O', '_A', t[0]]] });
      if (q.solide === 2) MEP.dessinerSolide(svg, s([{ genre: 'cone', rayon: c, hauteur: x[1] }, { genre: 'cone', rayon: c, hauteur: x[1], renverse: true, place: [0, 0, x[1]] }]), { noms: false, points: { _O: [0, 0, 0], _S: [0, 0, x[1]], _P: [0, 0, 2 * x[1]], _A: [-c, 0, 2 * x[1]], _B: [c, 0, 2 * x[1]] }, segments: [['_O', '_S'], ['_S', '_P'], ['_A', '_B']], droits: [['_S', '_P', '_B']], cotes: [['_O', '_S', t[1]], ['_S', '_P', t[1]], ['_A', '_B', t[1]]] });
      if (q.solide === 3) MEP.dessinerSolide(svg, s([{ genre: 'cylindre', rayon: c, hauteur: x[1] }, { genre: 'cylindre', rayon: x[2], hauteur: x[3] }]), { noms: false, points: { _O: [0, 0, 0], _P: [0, 0, x[1]], _Q: [0, 0, x[1] + x[3]], _A: [c, 0, 0], _B: [x[2], 0, x[1] + x[3]], _G: [-x[2], 0, x[1]], _H: [-1.3 * x[2], 0, x[1]], _K: [-x[2], 0, x[1] + x[3]], _L: [-1.3 * x[2], 0, x[1] + x[3]], _M: [0, 0, x[1] + x[3] + .45 * x[2]], _N: [x[2], 0, x[1] + x[3] + .45 * x[2]] }, segments: [['_O', '_P'], ['_P', '_Q'], ['_O', '_A'], ['_Q', '_B'], ['_G', '_H'], ['_K', '_L'], ['_Q', '_M'], ['_B', '_N']], droits: [['_P', '_O', '_A'], ['_P', '_Q', '_B']], cotes: [['_O', '_P', t[1]], ['_H', '_L', t[3], 'fin', 'gauche'], ['_O', '_A', t[0]], ['_M', '_N', t[2], 'fin', 'haut']] });
      if (q.solide === 4) MEP.dessinerSolide(svg, s([{ genre: 'cube', cote: c }, { genre: 'pyramide', cotes: 4, cote: c, hauteur: x[1], place: [c / 2, c / 2, c] }]), { noms: false, points: { _S: [c / 2, c / 2, c + x[1]], _H: [c / 2, c / 2, c], _A: [0, 0, 0], _B: [c, 0, 0], _M: [c, c / 2, c] }, segments: [['_S', '_H']], droits: [['_S', '_H', '_M']], cotes: [['_A', '_B', t[0]]] });
      if (q.solide === 5) MEP.dessinerSolide(svg, s([{ genre: 'prisme', base: [[0, 0], [c, 0], [0, c]], hauteur: x[1] }, { genre: 'pyramide', base: [[0, 0], [c, 0], [0, c]], sommet: [0, 0, x[2]] }]), { vue: [200, 22], noms: false, points: { _A: [0, 0, 0], _B: [c, 0, 0], _C: [0, c, 0], _D: [0, 0, x[1]], _S: [0, 0, x[1] + x[2]], _E: [c, 0, x[1]] }, droits: [['_B', '_A', '_C'], ['_S', '_D', '_E']], cotes: [['_A', '_B', t[0]], ['_A', '_C', t[0]], ['_A', '_D', t[1]], ['_D', '_S', t[2]]] });
    },
    aide: function (zone) {
      const V = MEP.volumes4G5;
      zone.append(V.p('Calcule le volume de chaque partie, puis ajoute les deux volumes.'), V.p('Cylindre et prisme droit : aire de la base × hauteur. Cône et pyramide : aire de la base × hauteur ÷ 3. Cube : côté × côté × côté.'), V.p('Attention : un rayon est la moitié d’un diamètre.'),
        V.p('Exemple : un cylindre de rayon 3 cm et de hauteur 4 cm, surmonté d’un cône de même base et de hauteur 2 cm.'), MEP.formule('π×3²×4+(π×3²×2)/3 = 36π+6π = 42π'), V.p('Le volume exact est 42π cm³. La valeur exacte garde le nombre π.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
