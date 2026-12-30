/*
 * 3G4s2ex8.js — « Raisonnement »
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
    // Arcs PB = 2a, BC = x, CA = 180 − 2a, AP = 180 − x : les cordes [AB] et [CP] sont perpendiculaires.
    const tirage = function (alea) { return { a: alea.un([alea.entier(30, 44), alea.entier(46, 69)]), x: alea.entier(88, 108), t: alea.entier(0, 23) * 15 }; };
    const cercle = function (q) { return { B: q.t, P: q.t + 2 * q.a, A: q.t + 2 * q.a + 180 - q.x, C: q.t - q.x }; };
    const lettreI = function (q) { // le nom I se met entre [IB) et [IP), là où il n'y a rien
      const p = cercle(q), u = function (x, y) { const a = C.polaire(p[x]), b = C.polaire(p[y]), l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, v = u('A', 'B'), w = u('C', 'P');
      return [Math.round(14 * (v[0] + w[0])), Math.round(14 * (v[1] + w[1]))];
    };
    const base = function () { return Object.assign(C.segments(['AB', 'CP', 'BC', 'AP']), { I: ['intersection', 'sAB', 'sCP'], di: ['angle', 'C', 'I', 'A', { droit: 5 }] }); };
    const figure = function (q, o) { const f = C.cercle(Object.keys(cercle(q)).reduce(function (s, n) { s[n] = (cercle(q)[n] + 720) % 360; return s; }, {}), Object.assign(base(), o), { titre: 'Cordes perpendiculaires [AB] et [CP] sécantes en I' }); f.objets.O = f.objets.O.concat([{ cache: true }]); f.objets.I = f.objets.I.concat([{ lettre: lettreI(q) }]); return f; };
    const depart = function (q) { // triangle rectangle qui reste rectangle quand on le déforme
      const f = figure(q, {});
      delete f.objets.di; delete f.objets.sAB; delete f.objets.sCP; delete f.objets.I;
      Object.assign(f.objets, C.segments(['AB', 'CP']), { I: ['projete', 'C', 'sAB', { lettre: lettreI(q) }], di: ['angle', 'C', 'I', 'A', { droit: 5 }] });
      return { objets: f.objets, mobiles: [], deformer: ['B', 'C'] };
    };
    const condition = function (g) {
      if (!g.existe('E')) return 'absent';
      const E = g.point('E'), B = g.point('B'), D = g.point('C');
      if (Math.abs(E[0] - (B[0] + D[0]) / 2) + Math.abs(E[1] - (B[1] + D[1]) / 2) > .8) return 'milieu';
      return g.unTrace(function (n) { return g.sur('I', n) && g.sur('E', n); }) ? true : 'droite';
    };
    return C.exercice({
      id: '3G4s2ex8',
      titre: 'Raisonnement',
      preparer: tirage,
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, (partie && partie.serie) || tirage(alea)); },
      page: function (q) {
        const n = q.numero, x = 90 - q.a, L = ['A', 'B', 'C', 'P', 'I', 'E', 'F'], donnee = 'A, B, C et P sont sur un cercle. Les droites (CP) et (AB) sont perpendiculaires en I, et ^PCB^ = ' + q.a + '°.', E = ' E est le milieu de [BC].', F = ' La droite (IE) coupe [AP] en F.', ang = function (s, style, r) { return ['angle', s[0], s[1], s[2], { style: style, rayon: r || 34 }]; };
        if (n === 1) return { fig: figure(q, { u: ang('PCB', '1'), v: ang('CBA', '2'), w: ang('CPA', '2') }), texte: [donnee, 'Dans le triangle rectangle IBC, les angles aigus ^ICB^ et ^IBC^ sont {a}, donc ^IBC^ = {b}', 'Les angles {c} ^CBA^ et ^CPA^ interceptent le même arc de cercle, donc ^CPA^ = {d}'], att: { a: C.motPresque(['complémentaires'], ['complémentaire']), b: C.mesure(x), c: C.liste('inscrits', [['inscrits', 'inscrits'], ['centre', 'au centre']]), d: C.mesure(x) },
          exp: ['Le triangle IBC est rectangle en I, donc ^ICB^ et ^IBC^ sont complémentaires : ^IBC^ = 90° − ' + q.a + '° = ' + x + '°.', 'Les angles inscrits ^CBA^ et ^CPA^ interceptent le même arc de cercle, donc ^CPA^ = ^CBA^ = ' + x + '°.'] };
        if (n === 2) return {
          figure: { saisie: { type: 'figure-dynamique:outils', outils: ['point', 'droite', 'segment', 'milieu', 'mediatrice', 'perpendiculaire', 'intersection', 'nommer'], noms: ['E'], depart: depart(q) }, solution: MEP.ecrireConstruction({ E: ['milieu', 'B', 'C'], d1: ['droite', 'I', 'E'] }),
            verifier: function (r) { return MEP.verifierConstruction(depart(q), r.figure, condition); } },
          texte: [donnee, 'Avec les outils, construis dans le triangle IBC la médiane relative au côté [BC]. Nomme E le milieu de [BC].'], exp: 'La médiane relative au côté [BC] passe par le sommet opposé I et par le milieu E de [BC] : c’est la droite (IE).' };
        if (n === 3) return { fig: figure(q, { E: ['milieu', 'B', 'C'], sIE: ['segment', 'I', 'E'], u: ang('PCB', '1'), v: ang('CIE', '2') }), lettres: L, texte: [donnee + E, 'Dans un triangle rectangle, le milieu de l’hypoténuse est {a} des trois sommets.', 'Donc le triangle IEC est {b} en {c}.', 'Donc ^CIE^ = {d}, donc ^CIE^ = {e}'], att: { a: C.motPresque(['équidistant'], ['équidistants', 'équidistante']), b: C.motPresque(['isocèle'], ['isocéle', 'isocel']), c: C.point('E'), d: C.angle('ECI', 'ICB', 'PCB', 'PCE'), e: C.mesure(q.a) }, noms: { e: 'Mesure de l’angle CIE' },
          exp: 'Le milieu E de l’hypoténuse [BC] du triangle rectangle IBC est équidistant des trois sommets : EI = EC = EB. Donc IEC est isocèle en E, et ^CIE^ = ^ECI^ = ' + q.a + '°.' };
        const o = { E: ['milieu', 'B', 'C'], d1: ['droite', 'I', 'E'], F: ['intersection', 'd1', 'sAP'] };
        if (n === 4) return { fig: figure(q, Object.assign(o, { v: ang('CIE', '1'), w: ang('FIP', '1'), y: ang('IPF', '2') })), lettres: L, texte: [donnee + E + F + ' On a montré que ^CIE^ = ' + q.a + '° et que ^CPA^ = ' + x + '°.', 'Les angles ^CIE^ et ^FIP^ sont {a}, donc ^FIP^ = {b} = {c}', 'Dans le triangle FIP : ^IPF^ = {d}, ^PIF^ = {e}, donc ^PFI^ = {f}'],
          att: { a: C.liste('opposes', [['internes', 'alternes internes'], ['correspondants', 'correspondants'], ['opposes', 'opposés par le sommet']]), b: C.angle('CIE'), c: C.mesure(q.a), d: C.mesure(x), e: C.mesure(q.a), f: C.mesure(90) }, noms: { c: 'Mesure de l’angle FIP', d: 'Mesure de l’angle IPF', e: 'Mesure de l’angle PIF', f: 'Mesure de l’angle PFI' },
          exp: ['^CIE^ et ^FIP^ sont opposés par le sommet, donc ^FIP^ = ^CIE^ = ' + q.a + '°.', 'Dans le triangle FIP, ^IPF^ = ' + x + '° et ^PIF^ = ' + q.a + '°, donc ^PFI^ = 180° − (' + x + '° + ' + q.a + '°) = 90°.'] };
        return { fig: figure(q, Object.assign(o, { k: ['angle', 'P', 'F', 'I', { droit: 5 }] })), lettres: L, texte: [donnee + E + F + ' On a montré que ^PFI^ = 90°.', 'Dans le triangle API, la droite (IF) passe par le sommet {a} et elle est {b} au côté [AP].', 'Donc la droite (IF) est la {c} issue de ce sommet.', 'Conclusion : dans le triangle IBC, la médiane issue de I est aussi une hauteur du triangle API.'], att: { a: C.point('I'), b: C.motPresque(['perpendiculaire'], ['perpendiculaires', 'perpandiculaire']), c: C.motPresque(['hauteur'], ['hauteurs', 'auteur']) },
          exp: 'La droite (IF) passe par le sommet I et elle est perpendiculaire au côté [AP] : c’est la hauteur issue de I du triangle API.' };
      },
      depart: function (q) { return depart(q); },
      remarques: { vide: function (q) { return q.numero === 2 ? 'Il faut construire la médiane !' : 'Il faut donner une réponse !'; }, absent: 'Il faut construire le milieu du côté [BC] et le nommer E !', droite: 'Je ne vois pas la droite (IE) !' },
      messages: { milieu: 'Le point E n’est pas le milieu du côté [BC] !', deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' },
      outils: ['calculatrice'],
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        C.puces(zone, [
          ['Dans un triangle rectangle, la somme des mesures des deux angles aigus est 90°. Exemple : 15° et 75°. On dit que ces angles sont « compl… ».', 'Un angle inscrit a son sommet sur le cercle. Deux angles inscrits qui interceptent le même arc de cercle ont la même mesure.'],
          ['Dans un triangle, une médiane passe par un sommet et par le milieu du côté opposé.', 'Exemple : dans un triangle RST, la médiane relative à [ST] passe par R et par le milieu de [ST].', 'Pour construire un milieu : outil « Milieu », puis touche les deux extrémités du segment.'],
          ['Dans un triangle rectangle, la médiane relative à l’hypoténuse mesure la moitié de l’hypoténuse. Le milieu de l’hypoténuse est donc à la même distance des trois sommets : un seul mot le dit, qui commence par « équi ».', 'Un triangle qui a deux côtés de même longueur a deux angles de même mesure.'],
          ['Deux angles qui ont le même sommet et dont les côtés se prolongent ont la même mesure : cherche leur nom.', 'Dans un triangle, la somme des mesures des angles est 180°. Exemple : 40° + 75° = 115°, et 180° − 115° = 65°.'],
          ['Dans un triangle, une droite remarquable passe par un sommet et coupe le côté opposé à angle droit.', 'Ne la confonds pas avec la médiane, qui passe par le milieu du côté, ni avec la médiatrice, qui coupe un côté à angle droit en son milieu.']
        ][n - 1]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
