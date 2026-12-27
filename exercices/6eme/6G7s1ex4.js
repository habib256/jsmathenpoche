/*
 * 6G7s1ex4.js — « Segments de même longueur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Rangs des sommets : 0 à 3 devant (haut gauche, haut droite, bas droite, bas gauche), 4 à 7 derrière.
  const HAUTEURS = ['03', '47', '56', '12'], PROFONDEURS = ['26', '15', '04', '37'], LARGEURS = ['01', '45', '67', '23'];
  const ARETES = LARGEURS.concat(HAUTEURS, PROFONDEURS), GRANDES = ['06', '17', '24', '35'];
  const COTE = ['07', '34', '16', '25'], DESSUS = ['05', '14', '36', '27']; // diagonales de faces
  const PAVE = { taille: [6, 4, 3.4], nature: 'Ce solide est un pavé droit.', segments: ARETES, extra: [] };
  // Vue moins inclinée : à 45°, une grande diagonale se confondrait avec une fuyante.
const CUBE = { taille: [4, 4, 4], vue: { a: 25, k: .55 }, nature: 'Ce solide est un cube.', segments: ARETES.concat(GRANDES), extra: GRANDES };
  const DIAGONALES = { taille: [7, 4, 5], nature: 'Ce solide est un pavé droit.', segments: ARETES.concat(COTE, DESSUS), extra: COTE.concat(DESSUS) };
  const FIGURES = { pave: PAVE, cube: CUBE, diagonales: DIAGONALES };

  const exo = {
    id: '6G7s1ex4',
    titre: 'Segments de même longueur',
    questions: 5,
    essais: 2,
    modules: ['figures', 'choix', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut sélectionner des segments !' },
    messages: {
      incomplet: 'C’est bien mais ta réponse est incomplète !',
      trop: 'Tu as sélectionné trop de segments !',
      partiel: function (q, r) { const n = MEP.solides.compter(r, exo.solution(q)).bonnes; return n === 1 ? 'Un segment est juste !' : MEP.solides.nombre(n) + ' segments sont justes !'; },
      faux: 'Faux !'
    },
    figures: FIGURES,
    // Questions 1 et 2 : arêtes d'un pavé, deux directions. 3 et 4 : cube avec ses grandes diagonales
    // (les arêtes puis les diagonales, ou l'inverse). 5 : pavé avec des diagonales de faces.
    preparer: function (alea) {
      const pave = alea.parmi(2, [HAUTEURS, PROFONDEURS, LARGEURS]), cube = alea.melange([ARETES, GRANDES]);
      const suite = function () { const d = alea.entier(65, 82); return [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return String.fromCharCode(d + i); }); };
      const l = [suite(), suite(), suite()];
      return [['pave', pave[0], l[0]], ['pave', pave[1], l[0]], ['cube', cube[0], l[1]], ['cube', cube[1], l[1]], ['diagonales', alea.un([COTE, DESSUS]), l[2]]]
        .map(function (x) { return { figure: x[0], classe: x[1], lettres: x[2], donne: alea.un(x[1]) }; });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    nom: function (q, s) { return MEP.solides.nomArete(q.lettres[s[0]], q.lettres[s[1]]); },
    noms: function (q, liste) { return liste.filter(function (s) { return s !== q.donne; }).map(function (s) { return exo.nom(q, s); }).sort(); },
    solution: function (q) { return exo.noms(q, q.classe); },
    verifier: function (q, r) {
      if (!r.length) return 'vide';
      const bon = exo.solution(q), c = MEP.solides.compter(r, bon);
      if (!c.fausses) return c.manque ? 'incomplet' : 'juste';
      return r.length > bon.length ? 'trop' : c.bonnes ? 'partiel' : 'faux';
    },
    explication: function (q) {
      const quoi = q.figure === 'pave' ? 'Les faces d’un pavé droit sont des rectangles : leurs côtés opposés ont la même longueur.'
        : q.figure === 'diagonales' ? 'Ces segments sont les diagonales de deux faces opposées. Ces faces sont deux rectangles superposables, et les deux diagonales d’un rectangle ont la même longueur.'
          : q.classe === ARETES ? 'Les faces d’un cube sont des carrés superposables : ses douze arêtes ont la même longueur.' : 'Ces segments joignent deux sommets opposés du cube, en passant par l’intérieur : ils ont tous la même longueur.';
      return quoi + ' Segments de même longueur que ' + exo.nom(q, q.donne) + ' : ' + exo.solution(q).join(', ') + '.';
    },
    exemples: function (q) {
      const bon = exo.solution(q), faux = exo.noms(q, FIGURES[q.figure].segments).filter(function (n) { return bon.indexOf(n) < 0; });
      const cas = [[bon.slice(1), 'incomplet'], [[bon[0], faux[0]], 'partiel'], [bon.slice(1).concat(faux[0]), 'partiel'], [[faux[0]], 'faux'], [[], 'vide']];
      return bon.length + faux.length > bon.length ? cas.concat([[bon.concat(faux[0]), 'trop']]) : cas;
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, FIGURES[q.figure].nature + ' Il est représenté en perspective cavalière.'),
        h('p', {}, ['Désigne tous les autres segments ayant, dans la réalité, la même longueur que le segment ', h('strong', {}, exo.nom(q, q.donne)), '.']),
        h('p', { 'class': 'mode' }, 'Touche les segments sur la figure, ou coche leurs noms.'), champ('reponse')];
    },
    saisie: function (q) { return MEP.solides.listeCases(exo.noms(q, FIGURES[q.figure].segments), 3); },
    figure: function (q, zone, champ) {
      const S = MEP.solides, f = FIGURES[q.figure], solide = S.pave(f.taille[0], f.taille[1], f.taille[2]), rangs = function (s) { return s.split('').map(Number); };
      const svg = S.feuille(zone, 560, 420, 'Solide ' + q.lettres.join('') + ' en perspective cavalière'), segments = {};
      const points = S.dessiner(svg, solide, S.cadrer(solide, [45, 40, 470, 340], f.vue), { lettres: q.lettres, segments: f.extra.map(rangs), arete: rangs(q.donne) });
      f.segments.forEach(function (s) { segments[exo.nom(q, s)] = rangs(s).map(function (i) { return points[i]; }); });
      const choix = S.choisir(svg, segments, champ('reponse'), { code: .4 });
      return { corriger: function () { choix.corriger(exo.solution(q)); }, bloquer: choix.bloquer };
    },
    aide: function (zone) {
      const S = MEP.solides, solide = S.pave(5, 3, 3), svg = S.feuille(zone, 380, 200, 'Pavé droit dont deux faces opposées sont codées', 'schema');
      S.dessiner(svg, solide, S.cadrer(solide, [60, 15, 260, 165]));
      S.puces(zone, ['Sur une perspective, les longueurs sont déformées : ne te fie pas à la règle. Pense au vrai solide.',
        'Regarde une face : c’est un rectangle, ou un carré pour un cube. Quels côtés ont la même longueur ?',
        'Passe ensuite à la face voisine, puis à la face opposée, qui lui est superposable. N’oublie pas les segments cachés.',
        'Un segment qui traverse une face, ou l’intérieur du solide, n’est pas une arête : cherche ceux qui sont placés de la même façon.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
