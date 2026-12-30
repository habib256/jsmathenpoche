/*
 * 4N2s5ex5.js — « Divisions de fractions, lien avec le produit »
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
    id: '4N2s5ex5',
    titre: 'Divisions de fractions, lien avec le produit',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'zones', 'figures', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],

    tirer: function (numero, alea, partie) { return MEP.divisions4N2.tirer(numero, alea, partie); },
    // Places des nombres et des barres dans le dessin : { nombres: [[id, nombre, x, y]], barres: [[id, x1, x2, y, nom]], signe: [x, y], bon, cadre }
    plan: function (q) {
      const M = 360, dit = function (a, b) { return 'fraction ' + a + ' sur ' + b; }, D = MEP.divisions4N2;
      const L = D.ligne(q), ab = q.b !== 1, cd = q.d !== 1, n = [], b = [], xa = L ? 260 : M, xc = L ? 460 : M, milieu = 190;
      const haut = L ? milieu : ab ? 90 : 118, bas = L ? milieu : cd ? 290 : 262; // centre du dividende, centre du diviseur
      const mettre = function (x, y, p, r, i, j, id) {
        if (r === 1) n.push([i, p, x, y]);
        else { n.push([i, p, x, y - 38], [j, r, x, y + 38]); b.push([id, x - 42, x + 42, y, dit(p, r)]); }
      };
      mettre(xa, haut, q.a, q.b, 'a', 'b', 'ab');
      mettre(xc, bas, q.c, q.d, 'c', 'd', 'cd');
      if (!L) b.push(['tout', M - 80, M + 80, milieu, 'le quotient en entier']);
      return { nombres: n, barres: b, signe: L ? [M, milieu] : null, bon: cd ? 'cd' : 'c', cadre: cd ? [xc - 52, bas - 76, 104, 152] : [xc - 42, bas - 36, 84, 72], egal: [L ? 150 : M - 150, milieu] };
    },
    zones: function (q) {
      const s = exo.plan(q);
      return s.nombres.map(function (n) { const x = n[2], y = n[3]; return { id: n[0], forme: ['chemin', 'M' + (x - 34) + ' ' + (y - 22) + 'H' + (x + 34) + 'V' + (y + 22) + 'H' + (x - 34) + 'V' + (y - 22)], etiquette: 'nombre ' + n[1], dessin: false, coche: [x + 56, y] }; })
        .concat(s.barres.map(function (b) { return { id: b[0], forme: ['segment', [b[1], b[3]], [b[2], b[3]]], etiquette: b[4], priorite: 1 }; }));
    },
    fond: function (svg, q) {
      const s = exo.plan(q), ecrire = function (t, x, y) { MEP.svg('text', { x: x, y: y + 15, 'text-anchor': 'middle', 'font-size': 42, fill: '#1c2733' }, svg).textContent = t; };
      s.nombres.forEach(function (n) { ecrire(n[1], n[2], n[3]); });
      s.barres.forEach(function (b) { MEP.svg('path', { d: 'M' + b[1] + ' ' + b[3] + 'H' + b[2], stroke: '#1c2733', 'stroke-width': 4 }, svg); });
      if (s.signe) ecrire('÷', s.signe[0], s.signe[1]);
      ecrire(q.nom + ' =', s.egal[0], s.egal[1]);
    },
    temps: function (q) {
      const D = MEP.divisions4N2, s = exo.plan(q);
      const second = D.tempsProduit(q, { sansResultat: true });
      return [
        { titre: 'Nombre à inverser', essais: 1, echec: 'clore',
          remarques: { vide: 'Il faut toucher un nombre ou une barre de fraction !' }, messages: { faux: 'Faux !', tout: 'Faux ! Tu as choisi le quotient en entier !' },
          consigne: function (q) { return [D.p('Sélectionne le nombre à inverser afin de transformer le quotient ' + q.nom + ' en produit.'), D.p('Pour choisir un nombre entier, touche-le ; pour choisir une fraction, touche sa barre.')]; },
          saisie: { type: 'zones', nombre: 1, largeur: 720, hauteur: 380, zones: exo.zones(q), fond: function (svg) { exo.fond(svg, q); } },
          figure: function (q, zone, champ) { zone.append(champ('zones')); },
          verifier: function (q, r) { const c = MEP.comparerZones(r, s.bon); return c === 'faux' && (r.zones || r) === 'tout' ? 'tout' : c; },
          solution: function () { return { zones: s.bon }; },
          exemples: function () { return exo.zones(q).filter(function (z) { return z.id !== s.bon; }).map(function (z) { return [{ zones: z.id }, z.id === 'tout' ? 'tout' : 'faux']; }); },
          explication: function (q) { return [D.phrase(q), D.lignes(q, true)]; } },
        second];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2;
      D.aideDivision(zone);
      zone.append(D.p('Dans les deux exemples, le nombre à inverser est celui qui divise : il est après le signe ÷, ou sous la barre la plus longue.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
