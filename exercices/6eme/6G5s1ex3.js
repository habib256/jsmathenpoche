/*
 * 6G5s1ex3.js — « Trouver le symétrique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, L = 720, H = 420;
        const exo = {
          id: '6G5s1ex3',
          titre: 'Trouver le symétrique',
          essais: 2,
          modules: ['figures', 'choix', 'exercices/communs/6G5', 'exercices/communs/6G5placer'],
          remarques: { vide: 'Choisis un point !' },
          messages: g5.MESSAGES,
          // Q1-2 : axe vertical ; Q3-4 : horizontal ; Q5-6 : oblique ; Q7-8 : (d’), avec un axe en trop ; Q9-10 : (d’’), avec deux axes en trop
          tirer: function (numero, alea) {
            for (;;) {
              const q = g5.tirerPlacer(alea, numero < 3 ? 90 : numero < 5 ? 0 : g5.angleAxe(alea), numero < 7 ? 0 : numero < 9 ? 1 : 2, 60), axe = q.axes[q.cible], l = [q.S];
              const libre = function (p) { return g5.dedans(p, 45, L, H) && g5.dist(p, q.A) >= 60 && q.axes.every(function (d) { return g5.loin(p, d) >= 24; }) && l.every(function (o) { return g5.dist(o, p) >= 58; }); };
              q.axes.forEach(function (d) { const p = g5.arrondi(g5.sym(q.A, d)); if (d !== axe && libre(p)) l.push(p); });
              for (let i = 0; i < 300 && l.length < 6; i++) { const p = [Math.round(q.S[0]) + alea.entier(-130, 130), Math.round(q.S[1]) + alea.entier(-130, 130)]; if (libre(p)) l.push(p); }
              if (l.length < 6) continue;
              const n = alea.lettres(7);
              q.candidats = alea.melange(l.map(function (p, i) { return { p: p, nom: n[i + 1] }; }));
              q.noms = [n[0], n[1]];
              return q;
            }
          },
          verifier: function (q, r) {
            if (!r) return 'vide';
            const c = q.candidats.filter(function (k) { return k.nom === r; })[0];
            return r === q.noms[1] ? 'juste' : c ? g5.erreur(c.p, q, 6) : 'faux';
          },
          solution: function (q) { return q.noms[1]; },
          explication: function (q) { return q.noms[1] + ' est le symétrique de ' + q.noms[0] + '. ' + g5.expliquer(q); },
          consigne: function (q) { return 'Parmi les points proposés, lequel est le symétrique du point ' + q.noms[0] + ' par rapport à la droite ' + q.axes[q.cible].nom + ' ?'; },
          saisie: function (q) { const l = q.candidats.map(function (c) { return c.nom; }).sort(); return { type: 'choix', colonnes: 3, choix: l.map(function (n) { return [n, n]; }) }; },
          exemples: function (q) { return q.candidats.filter(function (c) { return c.nom !== q.noms[1]; }).map(function (c) { return [c.nom, g5.erreur(c.p, q, 6)]; }); },
          figure: function (q, zone) {
            const svg = g5.feuille(zone, L, H, 'Le point ' + q.noms[0] + ', six autres points et ' + (q.axes.length > 1 ? q.axes.length + ' droites' : 'la droite (d)'));
            g5.dessinerFeuille(svg, L, H, q.axes, [{ p: q.A, nom: q.noms[0] }].concat(q.candidats));
            return { corriger: function () { g5.montrerSym(svg, q); } };
          },
          aide: function (zone) { g5.aidePlacer(zone, true); }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
