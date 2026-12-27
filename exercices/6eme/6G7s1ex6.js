/*
 * 6G7s1ex6.js — « Faces et arêtes dans un pavé droit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const TYPES = ['', 'face', 'perp', 'para', 'face', 'perp', 'para', 'toutesPerp', 'toutesPara', 'toutesPerp', 'toutesPara'];
  const FACES = ['4567', '0374', '2376', '0123', '1265', '0154'], OPPOSEES = { '4567': '0123', '0123': '4567', '0374': '1265', '1265': '0374', '2376': '0154', '0154': '2376' };
  // Les douze arêtes, par direction.
  const ARETES = [['01', '45', '76', '32'], ['03', '12', '56', '47'], ['04', '15', '26', '37']];
  const TOUTES = ARETES[0].concat(ARETES[1], ARETES[2]);
  const plusieurs = function (q) { return /^toutes/.test(q.type); };

  const exo = {
    id: '6G7s1ex6',
    titre: 'Faces et arêtes dans un pavé droit',
    essais: 2,
    modules: ['figures', 'champs', 'choix', 'exercices/communs/6G7solides'],
    remarques: { vide: function (q) { return plusieurs(q) ? 'Il faut sélectionner des arêtes !' : 'Il faut saisir une réponse !'; } },
    messages: {
      notation: 'Notation incorrecte !',
      trop: 'Tu as sélectionné trop d’arêtes !',
      incomplet: 'C’est bien mais ta réponse est incomplète !',
      partiel: function (q, r) { const c = MEP.solides.compter(r, exo.solution(q)); return 'Tu as ' + (c.bonnes === 1 ? 'une arête juste' : c.bonnes + ' arêtes justes') + (r.length < c.bonnes + c.manque ? ' dans une réponse incomplète !' : ' !'); },
      faux: 'Faux !'
    },
    // Deux tirages différents pour chaque genre de question.
    preparer: function (alea) {
      const s = { face: alea.parmi(2, FACES), perp: alea.parmi(2, TOUTES), para: alea.parmi(2, TOUTES), toutesPerp: alea.parmi(2, TOUTES), toutesPara: alea.parmi(2, TOUTES) };
      return TYPES.slice(1).map(function (t) { return s[t].shift(); });
    },
    tirer: function (numero, alea, partie) {
      const d = alea.entier(65, 82), donne = partie.serie[numero - 1], type = TYPES[numero];
      return { type: type, donne: donne, lettres: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return String.fromCharCode(d + i); }) };
    },
    nom: function (q, s) { return MEP.solides.nomArete(q.lettres[s[0]], q.lettres[s[1]]); },
    nomFace: function (q, f) { return f.split('').map(function (r) { return q.lettres[r]; }).join(''); },
    // Rangs des éléments qui répondent à la question.
    bons: function (q) {
      if (q.type === 'face') return [OPPOSEES[q.donne]];
      const memes = ARETES.filter(function (l) { return l.indexOf(q.donne) >= 0; })[0];
      if (/para/i.test(q.type)) return memes.filter(function (s) { return s !== q.donne; });
      // Perpendiculaires : celles qui coupent l'arête nommée, à l'une de ses extrémités.
      return TOUTES.filter(function (s) { return memes.indexOf(s) < 0 && (s.indexOf(q.donne[0]) >= 0 || s.indexOf(q.donne[1]) >= 0); });
    },
    justes: function (q) { // toutes les façons d'écrire une réponse juste (questions 1 à 6)
      if (q.type === 'face') return MEP.solides.nomsFace(exo.nomFace(q, OPPOSEES[q.donne]));
      return exo.bons(q).reduce(function (l, s) { return l.concat(MEP.solides.nomsArete(exo.nom(q, s))); }, []);
    },
    solution: function (q) { return plusieurs(q) ? exo.bons(q).map(function (s) { return exo.nom(q, s); }).sort() : exo.justes(q)[0]; },
    autresJustes: function (q) { return plusieurs(q) ? [] : exo.justes(q).slice(1); },
    verifier: function (q, r) {
      if (!r || !r.length) return 'vide';
      if (!plusieurs(q)) {
        if (exo.justes(q).indexOf(r) >= 0) return 'juste';
        return (q.type === 'face' ? /^[A-Z]+$/ : /^\[[A-Z]{2}\]$/).test(r) ? 'faux' : 'notation';
      }
      const bon = exo.solution(q), c = MEP.solides.compter(r, bon);
      if (!c.fausses) return c.manque ? 'incomplet' : 'juste';
      return r.length > bon.length ? 'trop' : c.bonnes ? 'partiel' : 'faux';
    },
    explication: function (q) {
      const l = exo.bons(q).map(function (s) { return exo.nom(q, s); }).sort(), n = q.type === 'face' ? '' : exo.nom(q, q.donne);
      if (q.type === 'face') return 'Les faces ' + exo.nomFace(q, q.donne) + ' et ' + exo.solution(q) + ' n’ont aucun point commun : elles sont opposées. On peut lire les lettres de la face à partir d’un autre sommet, en suivant son contour.';
      if (/para/i.test(q.type)) return 'Les côtés opposés des faces, qui sont des rectangles, sont parallèles. Arêtes parallèles à ' + n + ' : ' + l.join(', ') + '.';
      return 'Les arêtes qui partent d’une extrémité de ' + n + ' forment un angle droit avec elle, car les faces sont des rectangles. Ce sont ' + l.join(', ') + '.';
    },
    exemples: function (q) {
      const b = exo.bons(q);
      if (q.type === 'face') return [['[' + exo.solution(q) + ']', 'notation'], [exo.nomFace(q, q.donne), 'faux'], [exo.nomFace(q, OPPOSEES[q.donne]).replace(/(.)(.)(.)(.)/, '$2$1$3$4'), 'faux']];
      if (!plusieurs(q)) return [[exo.solution(q).slice(1, 3), 'notation'], [exo.nom(q, q.donne), 'faux']];
      const faux = TOUTES.filter(function (s) { return s !== q.donne && b.indexOf(s) < 0; }).map(function (s) { return exo.nom(q, s); }), bon = exo.solution(q);
      return [[bon.slice(1), 'incomplet'], [bon.concat(faux[0]), 'trop'], [[bon[0], faux[0]], 'partiel'], [bon.slice(1).concat(faux[0]), 'partiel'], [[faux[0]], 'faux']];
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (t) { return h('p', {}, t); };
      if (q.type === 'face') return [p('La face opposée à la face ' + exo.nomFace(q, q.donne) + ' est la face : '), champ('reponse')];
      const genre = /para/i.test(q.type) ? 'parallèle' : 'perpendiculaire', nom = exo.nom(q, q.donne);
      if (!plusieurs(q)) return [p('Une arête ' + genre + ' à l’arête ' + nom + ' est l’arête : '), champ('reponse')];
      return [p('Désigne toutes les ' + (genre === 'parallèle' ? 'autres ' : '') + 'arêtes ' + genre + 's à l’arête ' + nom + '.'), h('p', { 'class': 'mode' }, 'Touche les arêtes sur la figure, ou coche leurs noms.'), champ('reponse')];
    },
    saisie: function (q) {
      if (plusieurs(q)) return MEP.solides.listeCases(TOUTES.filter(function (s) { return s !== q.donne; }).map(function (s) { return exo.nom(q, s); }).sort(), 3);
      return { type: 'champs', max: 6, majuscules: true, touches: q.lettres.concat('[', ']'), etiquette: q.type === 'face' ? 'Nom de la face' : 'Nom de l’arête' };
    },
    figure: function (q, zone, champ) {
      const S = MEP.solides, solide = S.pave(6, 4, 3.4), vue = S.cadrer(solide, [45, 40, 430, 300]), rangs = function (s) { return s.split('').map(Number); };
      const svg = S.feuille(zone, 520, 380, 'Pavé droit ' + q.lettres.join('') + ' en perspective cavalière'), points = S.dessiner(svg, solide, vue, { lettres: q.lettres });
      if (!plusieurs(q)) return { corriger: function () {
        const o = { lettres: q.lettres };
        if (q.type === 'face') o.face = rangs(OPPOSEES[q.donne]); else o.aretes = exo.bons(q).map(rangs);
        MEP.vider(svg);
        S.dessiner(svg, solide, vue, o);
      } };
      const segments = {};
      TOUTES.forEach(function (s) { segments[exo.nom(q, s)] = rangs(s).map(function (i) { return points[i]; }); });
      const choix = S.choisir(svg, segments, champ('reponse'));
      return { corriger: function () { choix.corriger(exo.solution(q)); }, bloquer: choix.bloquer };
    },
    aide: function (zone, contexte) {
      const S = MEP.solides, solide = S.pave(5, 4, 3), svg = S.feuille(zone, 380, 220, 'Pavé droit STUVWXYZ', 'schema'), q = contexte && contexte.question;
      S.dessiner(svg, solide, S.cadrer(solide, [70, 35, 240, 150]), { lettres: 'STUVWXYZ'.split('') });
      const textes = {
        face: ['Deux faces opposées n’ont aucun sommet commun : elles sont parallèles et superposables. Exemple : la face avant STUV et la face arrière WXYZ.', 'Pour écrire le nom d’une face, suis son contour, d’un sommet à son voisin.'],
        perp: ['Toutes les faces d’un pavé droit sont des rectangles. Même si le dessin les déforme, leurs angles sont droits dans la réalité.', 'Cherche les arêtes qui partent d’une extrémité de l’arête donnée. Exemple : au sommet Y, [YZ] et [YX] sont perpendiculaires.', 'Une arête est un segment : son nom s’écrit entre crochets.'],
        para: ['Les faces d’un pavé droit sont des rectangles : leurs côtés opposés sont parallèles. Exemple : dans la face WXYZ, [WZ] et [XY] sont parallèles.', 'Deux arêtes parallèles restent parallèles sur le dessin.', 'Une arête est un segment : son nom s’écrit entre crochets.']
      };
      S.puces(zone, q ? textes[/para/i.test(q.type) ? 'para' : /perp/i.test(q.type) ? 'perp' : 'face'] : textes.face.concat(textes.perp, textes.para));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
