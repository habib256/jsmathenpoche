/*
 * 3G4s2ex5.js — « Justification et calcul d’angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const PAIRES = ['AB', 'AC', 'AE', 'AF', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'CF', 'DE', 'DF', 'EF'];
    const noms = function (q) { return q.type === 0 ? [q.a, q.centre] : q.type === 1 ? [q.a, q.b] : [q.centre, q.a]; }; // [angle cherché, angle donné]
    const valeurs = function (q) { const d = C.demi(q.m), e = String(q.m); return q.type === 0 ? [d, e] : q.type === 1 ? [d, d] : [e, d]; };
    const NATURES = [['inscrit', 'inscrit'], ['centre', 'au centre']];
    return C.exercice({
      id: '3G4s2ex5',
      titre: 'Justification et calcul d’angles',
      preparer: function (alea) { const t = alea.melange([0, 1, 2]); return { paires: alea.melange(PAIRES), types: t.concat(alea.parmi(2, [0, 1, 2])) }; },
      tirer: function (numero, alea, partie) {
        const s = (partie && partie.serie) || { paires: PAIRES, types: [0, 1, 2, 0, 1] }, p = s.paires[numero - 1], q = { numero: numero, type: s.types[numero - 1] };
        do q.pts = C.six(alea); while (Math.abs(Math.abs(q.pts[p[0]] - q.pts[p[1]]) - 180) < 5 || Math.abs(Math.abs(q.pts[p[0]] - q.pts[p[1]]) - 180) === 75); // 105° : exemple de l'aide
        const l = alea.melange(C.duCentre(q.pts, p[0], p[1])), sens = alea.entier(0, 1), t = function (x) { return sens ? C.retourne(x) : x; };
        q.centre = t(p[0] + 'O' + p[1]); q.a = t(l[0]); q.b = t(l[1]); q.m = C.arc(q.pts, l[0]); // q.m : mesure de l'angle au centre
        return q;
      },
      page: function (q) {
        const n = noms(q), v = valeurs(q), G = ['inscrit', 'centre'], g = [q.type === 2 ? 1 : 0, q.type === 0 ? 1 : 0], x = '^' + n[0] + '^', y = '^' + n[1] + '^', att = { a: C.liste(G[g[0]], NATURES), b: C.liste(G[g[1]], NATURES) };
        if (q.type === 1) att.c = C.motPresque(['mesure'], ['mesures']); else att.c = C.nombre(q.type ? 2 : '0,5');
        att.d = C.mesure(v[0]);
        return { fig: C.cercle(q.pts, Object.assign({}, C.marque(n[1], '1'), C.marque(n[0], '2'))), att: att, noms: { a: 'Nature de l’angle ' + n[0], b: 'Nature de l’angle ' + n[1], d: 'Mesure de l’angle ' + n[0] },
          texte: ['Les points A, B, C, D, E et F sont sur le cercle de centre O. On donne : ' + y + ' = ' + v[1] + '°. Complète' + (q.type === 1 ? ' :' : ', avec des nombres sous forme décimale :'), 'L’angle {a} ' + x + ' intercepte le même arc de cercle que l’angle {b} ' + y + (q.type === 1 ? ',' : ''), q.type === 1 ? 'donc ces deux angles ont la même {c},' : 'donc ' + x + ' = {c} × ' + y, 'donc ' + x + ' = {d}'],
          exp: 'L’angle ' + ['inscrit', 'au centre'][g[0]] + ' ' + x + ' intercepte le même arc de cercle que l’angle ' + ['inscrit', 'au centre'][g[1]] + ' ' + y + (q.type === 1 ? ', donc ils ont la même mesure : ' + x + ' = ' + v[0] + '°.' : ', donc ' + x + ' = ' + (q.type ? '2' : '0,5') + ' × ' + y + ' = ' + v[0] + '°.') };
      },
      outils: ['calculatrice'],
      aide: function (zone) { C.vocabulaire(zone); C.theoreme(zone); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
