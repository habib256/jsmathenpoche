/*
 * 5G5s1ex3.js — « Somme (triangles particuliers) »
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
    id: '5G5s1ex3',
    titre: 'Somme (triangles particuliers)',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Écris un nombre, puis le signe ° une seule fois.' },
    messages: { unite: 'Oui, mais tu as oublié l’unité !', fauxUnite: 'Faux… et il manque l’unité !', faux: 'Faux !' },
    // Questions 1 à 5 : une figure de chaque genre ; questions 6 à 10 : un texte de chaque genre.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]).concat(alea.melange([6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const genre = partie.serie[numero - 1], g = (genre - 1) % 5, a = alea.entier(10, 59), b = alea.entier(10, 79);
      // angles : le premier est cherché ; droit et egaux : codages ; donne : angle connu.
      const q = [{ angles: [a, a, 180 - 2 * a], donne: 1, sommet: 2 }, { angles: [180 - 2 * a, a, a], donne: 1, sommet: 0 }, { angles: [60, 60, 60], sommet: -1 },
        { angles: [90 - b, 90, b], donne: 2, droit: 1 }, { angles: [45, 90, 45], droit: 1, sommet: 1 }][g];
      if (genre === 6 || genre === 7) { q.sommet = genre === 6 ? 2 : 0; }
      q.genre = genre;
      if (genre < 6) { q.noms = alea.lettres(3); q.pose = MEP.angles5.pose(alea); }
      return q;
    },
    nom: function (q) { return q.noms[1] + q.noms[0] + q.noms[2]; },
    solution: function (q) { return q.angles[0] + '°'; },
    verifier: function (q, r) { return MEP.angles5.verifierDegres(r, q.angles[0]); },
    exemples: function (q) { return MEP.angles5.exemplesDegres(q.angles[0]); },
    explication: function (q) {
      const a = q.angles, c = a[q.donne];
      return ['Le triangle est isocèle : les deux angles à la base ont la même mesure, ' + c + '°.',
        'Le triangle est isocèle : les deux angles à la base mesurent ' + c + '°. 180 − 2 × ' + c + ' = 180 − ' + 2 * c + ' = ' + a[0] + '. L’angle au sommet principal mesure ' + a[0] + '°.',
        'Le triangle est équilatéral : ses trois angles ont la même mesure. 180 ÷ 3 = 60. Chacun mesure 60°.',
        'Le triangle est rectangle : 180 − 90 = 90, les deux autres angles ont pour somme 90°. 90 − ' + c + ' = ' + a[0] + '. L’angle mesure ' + a[0] + '°.',
        'Le triangle est rectangle et isocèle : les deux angles à la base ont la même mesure, et leur somme est 90°. 90 ÷ 2 = 45. Chacun mesure 45°.'][(q.genre - 1) % 5];
    },
    consigne: function (q, champ) {
      const h = MEP.html, a = q.angles[q.donne];
      if (q.genre < 6) return [h('p', {}, ['La mesure de l’angle ', MEP.chapeau(exo.nom(q)), ' est :']), champ('reponse')];
      return [h('p', {}, ['Si la mesure d’un angle adjacent à la base d’un triangle isocèle est ' + a + '°, alors la mesure de l’autre angle adjacent à la base est :',
        'Si la mesure d’un angle adjacent à la base d’un triangle isocèle est ' + a + '°, alors la mesure de son angle au sommet principal est :',
        'Si un triangle est équilatéral, alors la mesure de chacun de ses trois angles est :',
        'Si un angle adjacent à l’hypoténuse d’un triangle rectangle mesure ' + a + '°, alors la mesure de l’autre angle adjacent à l’hypoténuse est :',
        'Si un triangle est isocèle et rectangle, alors la mesure de chacun des angles adjacents à la base est :'][q.genre - 6]), champ('reponse')];
    },
    saisie: { type: 'champs', touches: '1234567890°'.split(''), max: 5, etiquette: 'Mesure de l’angle, avec l’unité' },
    figure: function (q, zone) {
      if (q.genre > 5) { zone.hidden = true; return null; }
      const A = MEP.angles5, egaux = q.sommet === -1 ? [[0, 1], [1, 2], [2, 0]] : q.sommet === undefined ? [] : [0, 1, 2].filter(function (i) { return i !== q.sommet; }).map(function (i) { return [q.sommet, i]; });
      const dessiner = function (tout) {
        MEP.vider(zone);
        const svg = A.feuille(zone, 640, 360, 'Triangle ' + q.noms.join('') + (egaux.length === 3 ? ', trois côtés égaux codés' : egaux.length ? ', deux côtés égaux codés' : '') + (q.droit === undefined ? '' : ', un angle droit codé'));
        A.triangle(svg, A.sommets(q.angles, 640, 360, 48, q.pose), { noms: q.noms, droit: q.droit, egaux: egaux, teintes: [A.TEINTES[1]],
          textes: q.angles.map(function (a, i) { return i === q.droit ? '' : tout || i === q.donne ? a + '°' : i === 0 ? '?' : ''; }) });
      };
      dessiner(false);
      return { corriger: function () { dessiner(true); } };
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, dessin = function (angles, o, texte) {
        const svg = A.feuille(null, 190, 130, texte);
        svg.setAttribute('style', 'width:170px;height:auto;flex:none;margin-right:12px');
        A.triangle(svg, A.sommets(angles, 190, 130, 10, [0, 0, 0]), Object.assign({ taille: 15 }, o));
        return svg;
      };
      zone.append(h('p', {}, 'Dans tout triangle, la somme des mesures des angles est égale à 180°.'),
        A.ligneAide(dessin([60, 60, 60], { egaux: [[0, 1], [1, 2], [2, 0]] }, 'Triangle équilatéral'), 'Triangle équilatéral : les trois angles ont la même mesure. On partage 180° en trois.'),
        A.ligneAide(dessin([40, 70, 70], { textes: ['', '70°', ''], egaux: [[0, 1], [0, 2]] }, 'Triangle isocèle, un angle à la base mesure 70°'), 'Triangle isocèle : les deux angles à la base ont la même mesure. Exemple : 70° et 70°. L’angle au sommet principal mesure alors 180 − (70 + 70) = 40°.'),
        A.ligneAide(dessin([90, 65, 25], { droit: 0, textes: ['', '65°', '?'] }, 'Triangle rectangle, un angle mesure 65°'), 'Triangle rectangle : la somme des deux autres angles est 180 − 90 = 90°. Exemple : 65° et 25°. S’il est aussi isocèle, ces deux angles sont égaux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
