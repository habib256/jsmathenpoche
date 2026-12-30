/*
 * 6G7volumes.js — conversions de volumes et de capacités (6G7, série 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « exercices/communs/6N1decimaux », qui vérifie et corrige les conversions.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, D = MEP.decimaux, C = D.conversion;
  const CUBE = '³';

  // [symbole, rang] : un rang vaut dix fois le précédent ; le mètre cube (ou le kilolitre) est au rang 0.
  const VOLUMES = ['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'].map(function (u, i) { return [u + CUBE, 3 * i - 9]; });
  const CAPACITES = ['mL', 'cL', 'dL', 'L', 'daL', 'hL', 'kL'].map(function (u, i) { return [u, i - 6]; });

  // Écart entre l'unité de volume et celle qui correspond le mieux, selon le nombre de chiffres, le genre d'unité de capacité
  // (A : mL, L, kL ; B : cL, daL ; C : dL, hL) et la puissance de dix : [jusqu'à p, écart le plus petit, le plus grand].
  const ECARTS = {
    1: { A: [[-3,-2,0],[-1,-2,1],[0,-1,1],[2,-1,2],[3,0,2]], B: [[-2,-2,1],[-1,-1,1],[1,-1,2],[2,0,2],[3,0,3]], C: [[-3,-2,1],[-2,-1,1],[0,-1,2],[1,0,2],[3,0,3]] },
    2: { A: [[-3,-2,0],[-2,-2,1],[0,-1,1],[1,-1,2],[3,0,2]], B: [[-3,-1,2],[-1,-1,1],[0,-1,2],[2,0,2],[3,0,3]], C: [[-3,-1,1],[-1,-1,2],[1,0,2],[2,0,3],[3,1,3]] },
    3: { A: [[-3,-2,1],[-1,-1,1],[0,-1,2],[2,0,2],[3,0,3]], B: [[-1,-1,1],[1,0,2],[2,0,3],[3,1,3]], C: [[-3,-1,1],[-2,-1,2],[0,0,2],[1,0,3],[3,1,3]] },
    4: { A: [[-1,-1,1],[2,0,2],[3,1,3]], B: [[-2,-1,1],[1,0,2],[2,1,2],[3,1,3]], C: [[-3,-1,1],[0,0,2],[1,1,2],[3,1,3]] }
  };
  const GENRES = 'ABCABCA', BASES = [1, 1, 1, 2, 2, 2, 3]; // de mL à kL ; cm³, dm³ ou m³

  const V = MEP.volumes = {
    VOLUMES: VOLUMES, CAPACITES: CAPACITES,
    // Entier de n chiffres dont le premier et le dernier ne sont pas nuls ; ceux du milieu peuvent l'être.
    chiffres: function (n, alea) {
      if (n === 1) return alea.entier(1, 9);
      let t = String(alea.entier(1, 9));
      for (let i = 2; i < n; i++) t += n === 4 && alea.entier(0, 1) ? '0' : alea.entier(0, 9); // quatre chiffres : zéros plus fréquents
      return Number(t + alea.entier(1, 9));
    },
    question: function (entier, puissance, de, vers) { return { nombre: D.decaler(entier, puissance).texte(0, false), de: de, vers: vers }; },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    // Même unité de part et d'autre (1 mL = 1 cm³) : recopier le nombre est juste.
    exemples: function (q) { return D.malEcrits(C.resultat(q)).concat([[MEP.saisi(D.decaler(C.resultat(q), 1)), 'faux'], [MEP.saisi(D.decaler(C.resultat(q), -1)), 'faux']]); },
    explication: function (q) { return q.de[1] === q.vers[1] ? 'On a ' + MEP.nb(q.nombre).texte() + ' ' + q.de[0] + ' = ' + MEP.nb(q.nombre).texte() + ' ' + q.vers[0] + ' : le nombre ne change pas.' : C.explication(q); },

    /* D'une unité de capacité à une unité de volume, ou l'inverse : 6G7s3ex5 et 5G6s1ex2 */

    // Questions 1 à 5 : d'une capacité vers un volume ; 6 à 10 : l'inverse, avec les mêmes tirages.
    tirerCapacite: function (numero, alea) {
      const n = Math.min(4, (numero - 1) % 5 + 1);
      for (;;) {
        const c = alea.entier(0, 6), p = alea.entier(-3, 3), e = ECARTS[n][GENRES[c]].filter(function (l) { return p <= l[0]; })[0], v = BASES[c] + alea.entier(e[1], e[2]);
        if (v < 0 || v > 5) continue; // de mm³ à hm³
        const u = [V.CAPACITES[c], V.VOLUMES[v]];
        return V.question(V.chiffres(n, alea), p, u[numero < 6 ? 0 : 1], u[numero < 6 ? 1 : 0]);
      }
    },
    explicationCapacite: function (q) {
      const c = /L$/.test(q.de[0]) ? q.de : q.vers, egal = c[1] < -3 ? '1 mL = 1 cm³' : c[1] < 0 ? '1 L = 1 dm³' : '1 kL = 1 m³';
      return 'On sait que ' + egal + '. ' + V.explication(q);
    },
    aideCapacite: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['L’égalité à retenir : ', h('strong', {}, '1 L = 1 dm³'), '. Un litre remplit exactement un cube de 1 dm d’arête. On en déduit 1 mL = 1 cm³ et 1 kL = 1 m³.']),
        h('p', {}, 'Exemple : convertir 53 cL en cm³.'),
        V.tableau([[['m³', 3], ['dm³', 3], ['cm³', 3]], [['', 1], ['', 1], ['kL', 1], ['hL', 1], ['daL', 1], ['L', 1], ['dL', 1], ['cL', 1], ['mL', 1]]], ['', '', '', '', '', '', '5', '3', '0'], 8),
        h('ol', {}, ['Place le chiffre des unités, 3, dans la colonne de l’unité de départ : cL. Pour une unité de volume, prends la colonne de droite des trois.', 'Écris les autres chiffres, un par colonne, et complète avec des zéros jusqu’à la colonne de l’unité demandée.', 'La virgule se place à droite de cette colonne ; elle est inutile après un nombre entier.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, ['On lit ', h('strong', {}, '53 cL = 530 cm³'), '.']));
    },

    // Tableau d'exemple. entetes : [[[texte, colonnes], …], …] ; un chiffre par colonne, virgule après la colonne indiquée.
    tableau: function (entetes, chiffres, virgule) {
      const h = MEP.html, bord = 'border:2px solid #1c4f78;padding:4px 0;text-align:center;', debuts = [];
      entetes[0].reduce(function (s, c) { debuts.push(s); return s + c[1]; }, 0);
      return h('table', { style: 'border-collapse:collapse;table-layout:fixed;width:100%;max-width:540px;margin:10px 0' }, entetes.map(function (l) {
        return h('tr', {}, l.map(function (c) { return h('th', { colspan: c[1], style: bord + 'background:#dce9f5' }, c[0]); }));
      }).concat(h('tr', {}, chiffres.map(function (c, i) {
        return h('td', { style: bord + (debuts.indexOf(i) < 0 ? 'border-left:1px dashed #1c4f78;' : '') + 'font-weight:bold;height:1.6em' }, c + (i === virgule ? ',' : ''));
      }))));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
