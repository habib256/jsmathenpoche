/*
 * 5N2s5ex2.js — « Calculer (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const FORMES = [['−', '×'], ['×', '+'], ['−', '+'], ['×', '−'], ['+', '×']];
  const exo = {
    id: '5N2s5ex2',
    titre: 'Calculer (bis)',
    essais: 2,
    note: 'dernier',
    modules: ['deroulement', 'zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    // Mêmes formes que l'exercice précédent ; le résultat se simplifie toujours.
    tirer: function (numero, alea) {
      const F = MEP.fractions, S = MEP.simplif5;
      const k = (numero - 1) % 5, s = FORMES[k], un = function (a, b) { return F.pgcd(a, b) === 1; }, N = function () { return alea.entier(2, 13); }, G = function () { return alea.entier(2, 20); };
      const t = F.jusqua(function () {
        if (k === 2) { const h = alea.entier(2, 10); return [G(), h * N(), G(), h, G(), h]; }
        const c = [N(), N(), N(), N(), N(), N()];
        if (k === 0 || k === 4) c[3] = c[1]; else c[5] = c[3];
        return c;
      }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], m = c[4], n = c[5], q = { l: [[e, f], [g, h], [m, n]], s: s };
        if (!S.convient(q)) return false;
        const b = S.detail(q).brut;
        if (un(b[0], b[1])) return false;
        if (k === 0) return e !== f && e > g && un(g * m, f * n);
        if (k === 1) return m !== n && un(e * g, f * h);
        if (k === 2) return un(m, n) && un(f, g) && g !== h && m > g && e * h > g * f && un(e, f);
        if (k === 3) return un(e, f) && un(g, h) && un(m, n) && g > m && e * g !== h * f;
        return un(e, f) && e !== g && un(m * g, f * n);
      });
      return { lettre: MEP.fractions5.lettre(alea), s: s, l: [[t[0], t[1]], [t[2], t[3]], [t[4], t[5]]] };
    },
    consigne: function (q) { return MEP.fractions5.ligne(q.lettre, MEP.simplif5.ecrireCalcul(q)); },
    temps: function (q) { return MEP.simplif5.temps(q, true); },
    aide: function (zone) {
      const F = MEP.fractions, S = MEP.simplif5;
      zone.append(MEP.html('p', {}, ['La multiplication est prioritaire sur l’addition et la soustraction. S’il n’y a que des additions et des soustractions, on calcule de gauche à droite.']),
        F.p('Exemple :'), S.redaction({ lettre: 'Z', l: [[5, 6], [1, 6], [7, 2]], s: ['−', '×'] }),
        F.p('Pour additionner ou soustraire, il faut le même dénominateur. À la fin, on simplifie si c’est possible.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
