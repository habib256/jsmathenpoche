/*
 * 5G3s4ex6.js — « Par les diagonales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const C = MEP.g5c, G = MEP.g3, geo = function () { return MEP.geo; };
    const TOL = 10, TOL_ANGLE = 3;
    const releve = function (q, r) { const P = {}; P[q.a] = q.P[q.a]; return G.releve(r, P, q.manque); };
    const ouverture = function (q, P) { return G.deg([P[q.a][0] - P[q.c][0], P[q.a][1] - P[q.c][1]], [0, 0], [P[q.b][0] - P[q.d][0], P[q.b][1] - P[q.d][1]]); }; // angle entre les diagonales, du côté de [Oa) et [Ob)
    const fautes = function (q, r) {
      const P = releve(q, r), f = [], ac = Math.abs(G.distance(P[q.a], P[q.c]) - 30 * q.ac) > TOL, bd = Math.abs(G.distance(P[q.b], P[q.d]) - 30 * q.bd) > TOL, noms = [q.nom[0] + q.nom[2], q.nom[1] + q.nom[3]];
      if (ac && bd) f.push('Les longueurs ' + noms.join(' et ') + ' sont fausses !');
      else if (ac || bd) f.push('La longueur ' + (ac === (q.a === q.nom[0]) ? noms[0] : noms[1]) + ' est fausse !');
      if (G.distance(G.milieu(P[q.a], P[q.c]), G.milieu(P[q.b], P[q.d])) > TOL) f.push('Les diagonales n’ont pas le même milieu !');
      if (q.donne && Math.abs(ouverture(q, P) - q.angle) > TOL_ANGLE) f.push('L’angle des diagonales est faux !');
      return f;
    };
    const dire = function (q, r) { return fautes(q, r).join(' '); };
    return C.construire({
      id: '5G3s4ex6',
      titre: 'Par les diagonales',
      tirer: function (numero, alea) {
        const depart = numero === 2 || numero === 5 ? 1 : 0, n = [0, 1, 2, 3].map(function (i) { return 'ABCD'[(depart + i) % 4]; });
        for (;;) {
          const ac = alea.entier(5, 9), bd = alea.entier(5, 9), angle = alea.entier(25, 155), cap = alea.entier(0, 359), O = [alea.entier(300, 420), 210];
          if (ac === bd || Math.abs(angle - 90) < 5) continue;
          const P = { O: O }, sens = alea.signe();
          P[n[0]] = G.vers(O, 15 * ac, cap); P[n[2]] = G.vers(O, 15 * ac, cap + 180); P[n[1]] = G.vers(O, 15 * bd, cap + sens * angle); P[n[3]] = G.vers(O, 15 * bd, cap + sens * angle + 180);
          if (!G.dedans(n.map(function (x) { return P[x]; }), 45) || !G.lisible(n.map(function (x) { return P[x]; }), 0.93, -0.93)) continue;
          return { nom: 'ABCD', a: n[0], b: n[1], c: n[2], d: n[3], ac: ac, bd: bd, angle: angle, donne: numero < 3 ? n[0] + 'O' + n[1] : numero === 3 ? n[1] + 'O' + n[2] : '', P: P, centre: O, manque: [n[2], n[1], n[3]], outils: ['regle', 'rapporteur', 'compas'] };
        }
      },
      remarques: {
        vide: 'Il faut construire le parallélogramme !',
        absent: function (q, r) { return G.direManque(G.manquants(r, q.manque)) + ' Marque ce qui manque avec le crayon, en mode « Point ».'; },
        plat: 'Ta construction est juste, mais ton parallélogramme est un peu aplati : écarte davantage les diagonales !'
      },
      messages: { une: dire, deux: dire, trois: dire },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (G.manquants(r, q.manque).length) return 'absent';
        const n = fautes(q, r).length;
        if (n) return G.CODES[n];
        const o = ouverture(q, releve(q, r));
        return !q.donne && (o < 10 || o > 170) ? 'plat' : 'juste';
      },
      plan: function (q) { return { outils: ['crayon', 'gomme'].concat(q.outils), modes: ['point', 'segment', 'droite'], noms: ['O'].concat(q.manque), objets: G.donnes(q.P, [q.a], q.centre) }; },
      etapes: function (q) {
        const P = q.P, O = P.O, A = P[q.a], B = P[q.b], demi = function (n) { return MEP.decimal(5 * n, 1).texte() + String.fromCharCode(160) + 'cm'; };
        const cote = q.donne && q.donne[2] === q.c ? q.c : q.a, e = geo().ecartAngle(G.cap(O, P[cote]), G.cap(O, B)), mesure = cote === q.c ? 180 - q.angle : q.angle;
        return [{ texte: 'On trace à la règle la diagonale [' + q.a + q.c + '] de ' + G.cm(q.ac, 0) + '. Son milieu O est à ' + demi(q.ac) + ' de ' + q.a + '.', instruments: { regle: G.regle(A, P[q.c]) }, objets: [G.seg(A, P[q.c], 'regle'), G.point(P[q.c], q.c), G.point(O, 'O')] },
          q.donne ? { texte: 'Le centre du rapporteur en O, un zéro sur [O' + cote + '], on trace la droite (O' + q.b + ') avec un angle de ' + mesure + '°.', cacher: ['regle'], instruments: { rapporteur: { x: O[0], y: O[1], rotation: MEP.normaliser(G.cap(O, P[cote]) + (e < 0 ? 0 : 180)) } }, objets: [G.droite(O, B, 'rapporteur')] }
            : { texte: 'On trace une autre droite qui passe par O : aucun angle n’est donné, on choisit sa direction.', cacher: ['regle'], objets: [G.droite(O, B)] },
          { texte: 'O est aussi le milieu de [' + q.b + q.d + '] : on place ' + q.b + ' et ' + q.d + ' sur cette droite, à ' + demi(q.bd) + ' de O, de chaque côté.', instruments: { regle: G.regle(O, B) }, objets: [G.point(B, q.b), G.point(P[q.d], q.d)] },
          { texte: 'On trace ABCD.', objets: G.contour(P, 'ABCD') }];
      },
      consigne: function (q) {
        const l = q.a === 'A' ? [q.ac, q.bd] : [q.bd, q.ac];
        return [MEP.html('p', {}, 'Le quadrilatère ABCD est un parallélogramme de centre O. Le point ' + q.a + ' est donné. Place les autres sommets :'),
          G.phrase(G.lier('AC = ' + G.cm(l[0], 0) + ' ; BD = ' + G.cm(l[1], 0) + (q.donne ? ' ; ^' + q.donne + '^ = ' + (q.donne[2] === q.c ? 180 - q.angle : q.angle) + '°.' : '.'))), MEP.html('p', { 'class': 'mode' }, G.ordre(['O'].concat(q.manque)))];
      },
      explication: function (q) { return 'Les diagonales d’un parallélogramme se coupent en leur milieu : O est le milieu de [AC] et de [BD].' + (q.donne ? '' : ' Aucun angle n’est donné : il y a plusieurs réponses possibles.'); },
      aide: function (zone) {
        C.dessin(zone, 'Parallélogramme EFGH de centre I : I est le milieu des diagonales', { points: Object.assign({ I: [180, 92.5] }, { E: [70, 145], F: [110, 40], G: [290, 40], H: [250, 145] }), segments: ['EG', 'FH'], tirets: ['EF', 'FG', 'GH', 'HE'], marques: { EI: 1, IG: 1, FI: 2, IH: 2 }, lettres: { I: [0, 25] } });
        G.liseAide(zone, 'Exemple : EFGH est un parallélogramme de centre I, avec EG = ' + G.cm(7, 0) + ' et FH = ' + G.cm(4, 0) + '.', ['Les diagonales sont [EG] et [FH] : I est le milieu des deux.', 'Trace [EG] de ' + G.cm(7, 0) + ' et place I à ' + G.cm(35, 1) + ' de E.', 'Trace une droite qui passe par I. Si un angle est donné, mesure-le avec le rapporteur, son centre en I.', 'Place F et H sur cette droite, à ' + G.cm(2, 0) + ' de I, de chaque côté.'], 'Après avoir placé un point, vérifie que les lettres E, F, G et H se suivent autour du quadrilatère.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
