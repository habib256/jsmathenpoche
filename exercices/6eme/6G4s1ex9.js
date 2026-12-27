/*
 * 6G4s1ex9.js — « Donner le nom de l’angle (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FIGURES = ['etoile', 'etoile', 'triangle', 'triangle', 'triangle', 'secantes', 'secantes', 'droites', 'grande', 'grande']; // une par question

  const exo = {
    id: '6G4s1ex9',
    titre: 'Donner le nom de l’angle (bis)',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G4figures'],
    remarques: { vide: 'Il faut saisir trois noms d’angles !', incomplet: 'Ta réponse est incomplète !' },
    messages: {
      notation: 'Notation incorrecte : le nom d’un angle s’écrit avec trois lettres.',
      deux: 'Deux réponses justes !', une: 'Une réponse juste !', faux: 'Faux !'
    },
    tirer: function (numero, alea) { return MEP.figuresAngles.nommer.tirer(FIGURES[numero - 1], alea); },
    verifier: function (q, r) { return MEP.figuresAngles.nommer.verifier(q, r); },
    fautes: function (q, r) { return MEP.figuresAngles.nommer.fautes(q, r); },
    solution: function (q) { return MEP.figuresAngles.nommer.solution(q); },
    autresJustes: function (q) { return MEP.figuresAngles.nommer.autresJustes(q); },
    exemples: function (q) { return MEP.figuresAngles.nommer.exemples(q); },
    explication: function (q) { return MEP.figuresAngles.nommer.explication(q, true); },
    saisie: {
      type: 'champs', max: 5, majuscules: true, accepte: /^[A-Z]$/,
      touches: function (q) { return q.lettres.slice().sort(); },
      montrer: function (t) { return MEP.chapeau(t); },
      champs: { n1: { etiquette: 'Nom de l’angle 1' }, n2: { etiquette: 'Nom de l’angle 2' }, n3: { etiquette: 'Nom de l’angle 3' } }
    },
    consigne: function () { return 'Complète les bulles en écrivant le nom de chaque angle en couleur.'; },
    figure: function (q, zone, champ) {
      const F = MEP.figuresAngles, f = F.figure(q.figure);
      const svg = F.dessiner(zone, q.figure, q.lettres, {
        secteurs: q.angles.map(function (a, i) { return { angle: a, couleur: F.COULEURS[i][1] }; }), bulles: q.angles,
        avant: function (g) { // la queue de chaque bulle part de l'arc
          q.angles.forEach(function (a) {
            const s = f.angles[a], p = F.milieuSecteur(f, s, s.r - 5), d = MEP.direction(s.bulle, p);
            const u = MEP.polaire(s.bulle[0], s.bulle[1], 10, d + 90), v = MEP.polaire(s.bulle[0], s.bulle[1], 10, d - 90);
            MEP.svg('path', { d: 'M' + u.join(' ') + 'L' + p.join(' ') + 'L' + v.join(' ') + 'Z', style: 'fill:#dce9f5;stroke:#1f4e79;stroke-width:1.2' }, g);
          });
        }
      });
      q.angles.forEach(function (a, i) {
        const e = champ('n' + (i + 1));
        e.querySelector('.champ').style.minWidth = '80px'; // bulle étroite : elle ne cache pas la figure
        MEP.surFigure(svg, e, f.angles[a].bulle[0], f.angles[a].bulle[1]);
      });
      return { lire: F.nommer.lire(q) };
    },
    aide: function (zone) { MEP.figuresAngles.aideNoms(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
