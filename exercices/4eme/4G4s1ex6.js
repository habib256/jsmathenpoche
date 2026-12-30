/*
 * 4G4s1ex6.js — « Synthèse pour le vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  // c : ce que l'on cherche, avec les numéros des points de la figure ; t : triangle ; a : angle ; r : côté attendu.
  const DEUX = [{ t: '134', a: '413', r: '14' }, { t: '134', a: '431', r: '34' }, { t: '123', a: '231', r: '32' }, { t: '123', a: '213', r: '12' }, { t: '143', r: '13' }];
  const HAUTEUR = [{ t: '134', a: '143', r: '43' }, { t: '134', a: '413', r: '13' }, { t: '132', a: '312', r: '13' }, { t: '143', r: '14' }, { t: '123', r: '12' }];

  const exo = {
    id: '4G4s1ex6',
    titre: 'Synthèse pour le vocabulaire',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() {
      return Object.assign({ long: function (q, r) { return !q ? 'Ce segment n’est pas un côté du triangle demandé !' : r + ' est bien sur un côté de l’angle, mais ce n’est pas un côté du triangle ' + exo.dire(q, q.c.t) + ' !'; } }, MEP.g44.remarques);
    },
    messages: {
      hyp: 'Faux ! C’est l’hypoténuse, pas le côté adjacent.', droit: 'Faux ! C’est un côté de l’angle droit.', oppose: 'Faux ! Ce côté n’est pas un côté de l’angle étudié.',
      dehors: function (q) { return 'Faux ! Ce segment n’est pas un côté du triangle ' + exo.dire(q, q.c.t) + '.'; }
    },
    preparer: function (alea) { return { impaires: alea.melange([0, 1, 2, 3, 4]), paires: alea.melange([0, 1, 2, 3, 4]) }; },
    tirer: function (numero, alea, partie) {
      const paire = numero % 2 === 0, rang = Math.ceil(numero / 2) - 1;
      return { scene: paire ? 'deux' : 'hauteur', c: paire ? DEUX[partie.serie.paires[rang]] : HAUTEUR[partie.serie.impaires[rang]], l: MEP.g3.lettres(alea, 4, 4) };
    },
    dire: function (q, numeros) { return numeros.split('').map(function (c) { return q.l[c - 1]; }).join(''); },
    sommet: function (q) { return q.scene === 'hauteur' ? '3' : q.c.t.indexOf('4') >= 0 ? '4' : '2'; }, // de l'angle droit du triangle demandé
    hypotenuse: function (q) { return exo.dire(q, q.c.t.replace(exo.sommet(q), '')); },
    verifier: function (q, r) {
      const c = MEP.g3.jugerNom([exo.dire(q, q.c.r)], r);
      if (c !== 'faux') return c;
      const s = r.slice(1, 3), t = exo.dire(q, q.c.t);
      if (q.scene === 'hauteur' && q.c.a === '143' && MEP.g3.memesLettres(s, exo.dire(q, '42'))) return 'long';
      if (s.split('').some(function (n) { return t.indexOf(n) < 0; })) return 'dehors';
      return !q.c.a ? 'droit' : MEP.g3.memesLettres(s, exo.hypotenuse(q)) ? 'hyp' : 'oppose';
    },
    solution: function (q) { return '[' + exo.dire(q, q.c.r) + ']'; },
    autresJustes: function (q) { return MEP.g3.autresNoms([exo.dire(q, q.c.r)]); },
    exemples: function (q) {
      const k = function (n) { return '[' + exo.dire(q, n) + ']'; }, s = exo.sommet(q), autres = q.c.t.replace(s, ''), l = [[exo.dire(q, q.c.r), 'ecriture'], [k('11'), 'double'], [k(q.scene === 'deux' ? '24' : q.c.t.indexOf('2') < 0 ? '12' : '14'), 'dehors']];
      if (!q.c.a) l.push([k(s + autres[0]), 'droit'], [k(s + autres[1]), 'droit']); else l.push(['[' + exo.hypotenuse(q) + ']', 'hyp'], [k(s + autres.replace(q.c.a[1], '')), 'oppose']);
      if (q.c.a === '143' && q.scene === 'hauteur') l.push([k('42'), 'long']);
      return l;
    },
    consigne: function (q, champ) {
      const fin = ' du triangle rectangle ' + exo.dire(q, q.c.t) + '.';
      return [MEP.g3.phrase(q.c.a ? 'Nomme le côté adjacent à l’angle ^' + exo.dire(q, q.c.a) + '^' + fin : 'Nomme l’hypoténuse' + fin), MEP.html('p', {}, ['Réponse : ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort().concat('[', ']'); }, max: 4, majuscules: true },
    figure: function (q, zone) { MEP.g44.dessinerScene(zone, q.scene, q.l); },
    explication: function (q) {
      const t = exo.dire(q, q.c.t), h = '[' + exo.hypotenuse(q) + ']', debut = 'Le triangle ' + t + ' est rectangle en ' + exo.dire(q, exo.sommet(q)) + ' : son hypoténuse est ' + h + '.';
      return MEP.g3.phrase(q.c.a ? debut + ' Dans ce triangle, les côtés de l’angle ^' + exo.dire(q, q.c.a) + '^ sont ' + h + ' et ' + exo.solution(q) + ' : le côté adjacent est donc ' + exo.solution(q) + '.' : debut);
    },
    aide: function (zone) {
      const G = MEP.g44, svg = MEP.g3.feuille(zone, [0, 0, 460, 210], 'Triangles KOL et UOK, rectangles en O ; U, O et L sont alignés', 'schema');
      G.tracer(svg, { points: { K: [150, 35], O: [150, 165], U: [60, 165], L: [380, 165] }, segments: ['KU', 'KL', 'KO', 'UO', 'OL'], droits: ['KOL'] });
      zone.append(G.texte('Quand la figure contient plusieurs triangles, repère d’abord celui de l’énoncé : tu peux suivre ses trois côtés avec le doigt.'), G.texte('L’hypoténuse du triangle KOL est [KL].'),
        G.texte('Dans le triangle UKO, le côté adjacent à l’angle ^UKO^ est [KO].'), G.texte('Dans le triangle KOL, le côté adjacent à l’angle ^KLO^ est [LO].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
