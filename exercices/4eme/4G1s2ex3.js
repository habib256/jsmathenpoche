/*
 * 4G1s2ex3.js — « Longueurs égales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf'];
  const dix = function (n) { return MEP.decimal(n, 1); };
  const exo = {
    id: '4G1s2ex3',
    titre: 'Longueurs égales',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: function (q) { return q.coder ? 'Il faut coder le ou les autres segments qui sont de la même longueur !' : 'Il faut écrire une réponse !'; }, ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      incomplet: 'C’est juste, mais ta réponse est incomplète !',
      erreurs: function (q, r) { const n = exo.mauvais(q, r).length, oublis = exo.bons(q).filter(function (s) { return r.split(' ').indexOf(s) < 0; }).length; return NOMBRES[n + oublis] + (n + oublis > 1 ? ' erreurs !' : ' erreur !'); }, // segments de trop et segments oubliés
      rapport: 'Faux ! Ne confonds pas la longueur de l’hypoténuse et sa moitié.',
      faux: 'Faux !'
    },
    // Questions 1 et 2 : coder ; 3 à 5 : calculer IC avec IB, IC avec AB, puis AB avec IC.
    tirer: function (numero, alea) {
      const n = numero === 2 ? 3 : 1, l = MEP.g3.lettres(alea, 3 + n, 3), q = { l: l, coder: numero < 3 }, tour = alea.entier(-15, 15), cotes = [];
      const place = function (a) { return MEP.polaire(360, 205, 165, a + tour).map(Math.round); };
      for (let essai = 0; ; essai++) { // l[0] et l[1] : extrémités de l'hypoténuse ; l[2] : son milieu
        const net = function (min, max) { let a; do a = alea.entier(min, max); while (Math.abs(a - 60) < 6 || Math.abs(a - 120) < 6); return a; }; // à 60°, un côté serait aussi long qu'un rayon
        const angles = n === 1 ? [alea.signe() * net(40, 140)] : [net(100, 145), net(35, 80), -net(45, 135)];
        q.points = [place(180), place(0), [360, 205]].concat(angles.map(place));
        if (n === 1 || essai > 400 || MEP.g41.bienSepares(MEP.g41.nommer(l, q.points), exo.segments(q), 23)) break;
      }
      if (numero > 2) {
        q.hyp = 4 * alea.entier(0, 39) + 20; // en dixièmes de centimètre : la moitié tombe juste
        q.donnee = numero - 3;
      }
      return q;
    },
    segments: function (q) { // segments que l'on peut coder
      const l = q.l, r = [];
      l.slice(3).forEach(function (c) { r.push(l[2] + c); });
      l.slice(3).forEach(function (c) { r.push(l[0] + c, l[1] + c); });
      return r;
    },
    bons: function (q) { return q.l.slice(3).map(function (c) { return q.l[2] + c; }); },
    mauvais: function (q, r) { const b = exo.bons(q); return String(r).split(' ').filter(function (s) { return s && b.indexOf(s) < 0; }); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.coder) return exo.mauvais(q, r).length ? 'erreurs' : r.split(' ').length < exo.bons(q).length ? 'incomplet' : 'juste';
      const v = MEP.lireNombre(r);
      if (!v.valeur) return 'ecriture';
      if (v.code) return v.code === 'zeros' ? 'zeros' : 'ecriture';
      const bonne = q.donnee === 2 ? q.hyp : q.hyp / 2;
      return v.valeur.egale(dix(bonne)) ? 'juste' : v.valeur.egale(dix(2 * bonne)) || v.valeur.egale(dix(bonne / 2)) ? 'rapport' : 'faux'; // q.hyp est un multiple de 4
    },
    solution: function (q) { return q.coder ? exo.bons(q).join(' ') : MEP.saisi(dix(q.donnee === 2 ? q.hyp : q.hyp / 2)); },
    exemples: function (q) {
      if (q.coder) { const s = exo.segments(q), b = exo.bons(q); return [[s.slice(b.length - 1).join(' '), 'erreurs']].concat(b.length > 1 ? [[b[1], 'incomplet'], [b.slice(1).join(' '), 'incomplet']] : []); }
      return [[MEP.saisi(dix(q.donnee === 2 ? q.hyp / 2 : q.hyp)), 'rapport'], [',5', 'ecriture'], ['99,50', 'zeros']];
    },
    explication: function (q) {
      const l = q.l, nom = function (c) { return l[0] + l[1] + c; }, i = l[2], t = l.slice(3);
      const regle = 'Le milieu ' + i + ' de l’hypoténuse du triangle rectangle ' + nom(t[0]) + ' est équidistant de ses trois sommets : ' + i + t[0] + ' = ' + i + l[0] + ' = ' + i + l[1] + '.';
      if (q.coder) return regle + (t.length > 1 ? ' De même, ' + i + ' est le milieu de l’hypoténuse des triangles ' + nom(t[1]) + ' et ' + nom(t[2]) + ' : [' + i + t[1] + '] et [' + i + t[2] + '] ont aussi cette longueur.' : '');
      return regle + ' ' + (q.donnee === 2 ? l[0] + l[1] + ' = 2 × ' + i + t[0] + ' = 2 × ' + dix(q.hyp / 2).texte() + ' = ' + MEP.g3.cm(q.hyp, 1) + '.'
        : q.donnee === 1 ? i + t[0] + ' = ' + l[0] + l[1] + ' ÷ 2 = ' + dix(q.hyp).texte() + ' ÷ 2 = ' + MEP.g3.cm(q.hyp / 2, 1) + '.' : 'Donc ' + i + t[0] + ' = ' + i + l[1] + ' = ' + MEP.g3.cm(q.hyp / 2, 1) + '.');
    },
    consigne: function (q, champ) {
      const l = q.l, i = l[2], c = l[3];
      if (q.coder) return (l.length > 4 ? 'Les triangles ' + l.slice(3).map(function (n) { return l[0] + l[1] + n; }).join(', ').replace(/, ([A-Z]+)$/, ' et $1') + ' sont rectangles' : 'Le triangle ' + l[0] + l[1] + c + ' est rectangle en ' + c) + ' et ' + i + ' est le milieu de [' + l[0] + l[1] + ']. Touche ' + (l.length > 4 ? 'tous les autres segments' : 'l’autre segment') + ' de même longueur que [' + l[0] + i + '] pour ' + (l.length > 4 ? 'les' : 'le') + ' coder.';
      const donnee = [i + l[1], l[0] + l[1], i + c][q.donnee] + ' = ' + MEP.g3.cm(q.donnee === 1 ? q.hyp : q.hyp / 2, 1);
      return [MEP.html('p', {}, 'Le triangle ' + l[0] + l[1] + c + ' est rectangle en ' + c + ' et ' + i + ' est le milieu de [' + l[0] + l[1] + '].'), MEP.html('p', {}, donnee + '. Calcule ' + (q.donnee === 2 ? l[0] + l[1] : i + c) + '.'),
        MEP.g3.phrase((q.donnee === 2 ? l[0] + l[1] : i + c) + ' = {reponse} cm', champ)];
    },
    saisie: function (q) { return q.coder ? [] : { type: 'champs', touches: '1234567890'.split('').concat(','), max: 5 }; },
    figure: function (q, zone) {
      const l = q.l, m = {}, s = exo.segments(q);
      m[l[0] + l[2]] = 2; m[l[2] + l[1]] = 2;
      const f = { points: MEP.g41.nommer(l, q.points), segments: [l[0] + l[1]].concat(s), marques: m, droits: l.slice(3).map(function (c) { return l[0] + c + l[1]; }), centre: [360, 205], lettres: {} };
      const bas = q.points[3][1] > 205 && l.length === 4;
      f.lettres[l[2]] = l.length > 4 ? [-22, 18] : [0, bas ? -22 : 24];
      if (q.coder) return (function (t) { return { lire: t.lire, bloquer: t.bloquer, corriger: function () { t.corriger(exo.bons(q)); } }; })(MEP.g41.toucher(zone, { titre: 'Figure à coder', figure: f, segments: s, coder: true, invite: 'Touche un segment pour le coder.' }));
      MEP.g3.dessiner(MEP.g3.feuille(zone, [100, 0, 520, 410], 'Triangle ' + l[0] + l[1] + l[3] + ' rectangle en ' + l[3] + ', ' + l[2] + ' milieu de l’hypoténuse'), f);
    },
    aide: function (zone) {
      const svg = MEP.g3.feuille(zone, [0, 0, 460, 230], 'Triangle KLM rectangle en M inscrit dans un cercle de centre O, milieu de [KL]', 'schema');
      MEP.svg('circle', { 'class': 'trait', cx: 230, cy: 115, r: 90, fill: 'none', 'stroke-dasharray': '6 5' }, svg);
      MEP.g3.dessiner(svg, { points: { K: [140, 115], L: [320, 115], M: [185, 37], O: [230, 115] }, segments: ['KL', 'KM', 'LM'], droits: ['KML'], centre: [230, 115], lettres: { O: [0, 22] } });
      zone.append(MEP.html('p', {}, 'Un triangle rectangle est inscrit dans un cercle qui a pour diamètre son hypoténuse.'), MEP.html('p', {}, 'Le centre de ce cercle est le milieu de l’hypoténuse. Où sont les rayons du cercle ? Quelle est leur longueur par rapport au diamètre ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
