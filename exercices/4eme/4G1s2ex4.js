/*
 * 4G1s2ex4.js — « Constructions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g3 = MEP.g3, g = MEP.g41, TOL = 4.5; // 1,5 mm, comme l'original
    const exo = g3.construire({
      id: '4G1s2ex4',
      titre: 'Constructions',
      modules: g.PLAN,
      remarques: {
        vide: 'Il faut construire le triangle !', absent: function (q, r) { return g3.direManque(g3.manquants(r, ['A', 'B', 'C'])); }, cotes: 'Trace les trois côtés du triangle ABC !',
        confondus: 'Deux sommets sont presque confondus : construis un triangle plus ouvert !'
      },
      messages: {
        hypotenuse: function (q, r) { return 'Faux ! Sur ta figure, AB = ' + g3.mesure(g3.place(r, 'A'), g3.place(r, 'B')) + '.' + (q.mediane ? ' L’hypoténuse mesure le double de la médiane.' : ''); },
        droit: 'Faux ! Ton triangle n’est pas rectangle en C.', deux: 'Deux erreurs ! L’hypoténuse n’a pas la bonne longueur et l’angle de sommet C n’est pas droit.'
      },
      // Questions 1 et 2 : l'hypoténuse ; 3 à 5 : la médiane. mm : moitié de l'hypoténuse, en millimètres.
      tirer: function (numero, alea) { return { mm: alea.entier(50, 65), mediane: numero > 2, angle: alea.signe() * alea.entier(25, 55) }; },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const P = g3.releve(r, {}, ['A', 'B', 'C']);
        if (!P) return 'absent';
        if (g3.confondus(P, ['A', 'B', 'C'])) return 'confondus';
        if (!g3.estTrace(r, P, 'ABC')) return 'cotes';
        const h = Math.abs(g3.distance(P.A, P.B) - 6 * q.mm) <= TOL, d = Math.abs(g3.distance(P.C, g3.milieu(P.A, P.B)) - g3.distance(P.A, P.B) / 2) <= TOL;
        return h ? d ? 'juste' : 'droit' : d ? 'hypotenuse' : 'deux';
      },
      plan: function () { return { outils: ['crayon', 'gomme', 'regle', 'compas'], modes: ['point', 'segment', 'droite'], noms: ['A', 'B', 'C'] }; },
      sommets: function (q) { const M = [360, 235], r = 3 * q.mm; return { A: [360 - r, 235], B: [360 + r, 235], M: M, C: g3.vers(M, r, -90 + q.angle) }; },
      etapes: function (q) {
        const P = exo.sommets(q), un = g3.etapeSegment(P, 'A', 'B');
        if (q.mediane) un.texte = 'L’hypoténuse mesure le double de la médiane : ' + un.texte.replace('On trace', 'on trace');
        const m = g.etapesMediatrice(P, 'A', 'B');
        m[2].texte = 'La médiatrice de [AB] coupe [AB] en son milieu.';
        return [un].concat(m, { texte: 'On trace un arc du cercle de diamètre [AB] : sa pointe est au milieu de [AB].', instruments: { compas: g3.compas(P.M, P.C) }, objets: [g3.arc(P.M, P.C, 35)] },
          { texte: 'On choisit C sur ce cercle : ABC est rectangle en C. On trace [AC] et [BC].', objets: [g3.point(P.C, 'C'), g3.seg(P.A, P.C), g3.seg(P.B, P.C)] });
      },
      explication: function (q) {
        return (q.mediane ? 'Dans un triangle rectangle, la médiane issue du sommet de l’angle droit mesure la moitié de l’hypoténuse : AB = 2 × ' + MEP.decimal(q.mm, 1).texte() + ' = ' + g3.cm(2 * q.mm, 1) + '. ' : '') + 'C est sur le cercle de diamètre [AB].';
      },
      consigne: function (q) {
        return ['Construis un triangle ABC rectangle en C dont ' + (q.mediane ? 'la médiane issue du sommet C mesure ' + g3.cm(q.mm, 1) : 'l’hypoténuse mesure ' + g3.cm(2 * q.mm, 1)) + '.', g3.ordre(['A', 'B', 'C'])].map(function (t) { return MEP.html('p', {}, g3.lier(t)); });
      },
      aide: function (zone) {
        g3.liseAide(zone, 'Tu n’as pas d’équerre : sers-toi du cercle.', ['Un triangle rectangle est inscrit dans le cercle qui a pour diamètre son hypoténuse.', 'Le centre de ce cercle est le milieu de l’hypoténuse. Que représente alors la médiane issue du sommet de l’angle droit ?', 'Trace d’abord [AB], cherche son milieu, puis place C.'], g3.PRATIQUE);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
