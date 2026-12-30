/*
 * 4G3s4ex6.js — « Construction du cercle tangent »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3tangentes'];
  const cercleCentre = function (q) { const Q = MEP.q3; return { c: q.O, r: Q.ecart(q.O, q.A, Q.polaire(q.A, 100, q.cap)) }; };
  const cercles = function (q) { return [90, -90].map(function (d) { return { c: MEP.polaire(q.A[0], q.A[1], 3 * q.r, q.cap + d), r: 3 * q.r }; }); };
  const cerclePoint = function (q) { // tangent à (d) en A et passant par B
    const u = MEP.polaire(0, 0, 1, q.cap + 90), v = [q.B[0] - q.A[0], q.B[1] - q.A[1]], t = (v[0] * v[0] + v[1] * v[1]) / (2 * (v[0] * u[0] + v[1] * u[1]));
    return { c: [q.A[0] + t * u[0], q.A[1] + t * u[1]], r: Math.abs(t) };
  };
  const ligne = function (q) { return MEP.q3.donneeDroite([q.A, q.cap, '(d)', 1, 1]); };
  const pointA = function (q) { return { type: 'point', p: q.A, nom: q.n.A, lettre: MEP.q3.polaire([0, 0], 24, q.cap + 45) }; };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s4ex6',
      titre: 'Construction du cercle tangent',
      questions: 5,
      codes: ['centre', 'rayon'],
      modules: Q.modules.concat('exercices/communs/4G3tangentes'),
      messages: { phraseSeule: 'Faux ! Seule la phrase est bien complétée !', cercleSeul: 'Faux ! Seul le cercle est bien tracé !', deux: 'Faux ! Les deux réponses sont fausses !' },
      remarques: { cercle: 'Il faut construire un cercle !', phrase: 'Il faut compléter la phrase !' },
      tirer: function (numero, alea) {
        const g = numero === 1 ? 'centre' : numero < 4 ? 'rayon' : 'point';
        for (;;) {
          const cap = alea.entier(-85, 85), A = [360 + alea.entier(-90, 90), 210 + alea.entier(-60, 60)], s = alea.signe(), r = alea.entier(24, 34), q = { genre: g, cap: cap, A: A, n: Q.nommer('AB', Q.noms(alea, 2)) };
          if (g === 'centre') { q.O = Q.polaire(A, 3 * r + 9, cap + 90 * s); q.H = A; q.bout = alea.entier(0, 1); if (Q.tient({ c: q.O, r: 3 * r + 9 }, 14)) return q; }
          if (g === 'rayon') { q.r = r; if (cercles(q).every(function (c) { return Q.tient(c, 10); })) return q; }
          if (g === 'point') {
            const c = { c: Q.polaire(A, 3 * r + 9, cap + 90 * s), r: 3 * r + 9 };
            q.B = Q.polaire(c.c, c.r, cap - 90 * s + alea.signe() * alea.entier(65, 140));
            q.ordre = alea.melange(['médiatrice', 'bissectrice', 'hauteur', 'médiane']);
            if (Q.tient(c, 12)) return q;
          }
        }
      },
      genres: {
        centre: {
          consigne: function () { return 'Construis le cercle de centre O tangent à la droite (d). ' + Q.DERNIER; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite', 'segment'], objets: [ligne(q), Q.point(q.O, 'O', q.H)] }; },
          cible: function (q) { return { cercles: [cercleCentre(q)] }; },
          etapes: function (q) { const u = Q.polaire(q.A, 100, q.cap), H = Q.pied(q.O, q.A, u); return [Q.etapePied(q.O, q.A, u, 'Avec l’équerre, on trace la perpendiculaire à (d) passant par O. Elle coupe (d) au point de contact.'), Q.etapeCercle(q.O, H, 'Le rayon est la distance de O à (d) : on trace le cercle qui passe par ce point.')]; },
          explication: function () { return 'Le cercle est tangent à (d) quand son rayon est égal à la distance de O à la droite (d).'; }
        },
        rayon: {
          consigne: function (q) { return 'Construis un cercle de rayon ' + Q.cm(q.r) + ' tangent à la droite (d) au point ' + q.n.A + '. ' + Q.DERNIER; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['droite', 'point'], objets: [ligne(q), pointA(q)] }; },
          cible: function (q) { return { cercles: cercles(q) }; },
          etapes: function (q) {
            const k = cercles(q)[0], u = Q.polaire(q.A, 100, q.cap);
            return [{ texte: 'Le centre est sur la perpendiculaire à (d) qui passe par ' + q.n.A + ' : on la trace avec l’équerre.', instruments: { equerre: G.equerre(q.A, u, k.c) }, objets: [G.droite(q.A, k.c, 'equerre')] },
              { texte: 'On place le centre à ' + Q.cm(q.r) + ' de ' + q.n.A + ', avec la règle graduée.', cacher: ['equerre'], instruments: { regle: G.regle(q.A, k.c) }, objets: [{ type: 'point', p: k.c }] },
              Q.etapeCercle(k.c, q.A, 'On trace le cercle qui passe par ' + q.n.A + '. Un deuxième cercle convient, de l’autre côté de (d).')];
          },
          explication: function (q) { return 'Le rayon qui passe par ' + q.n.A + ' est perpendiculaire à la tangente (d).'; }
        },
        point: {
          vide: 'Il faut compléter la phrase et construire un cercle !',
          consigne: function (q, champ) { const a = q.n.A, b = q.n.B; return ['On cherche le cercle tangent à (d) en ' + a + ' et passant par ' + b + '. Complète : « Le centre de ce cercle est sur la ', champ('reponse'), ' du segment [' + a + b + ']. » Puis construis ce cercle. ' + Q.DERNIER]; },
          saisie: function (q) { return { type: 'champs', champs: { reponse: Q.liste(q.ordre) } }; },
          solution: function () { return 'médiatrice'; },
          ecrits: function () { return [['hauteur', 'cercleSeul'], ['bissectrice', 'cercleSeul'], ['', 'phrase']]; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite'], objets: [ligne(q), pointA(q), Q.point(q.B, q.n.B, q.A)] }; },
          cible: function (q) { return { cercles: [cerclePoint(q)] }; },
          verifier: function (q, r) {
            const c = Q.juger(r, { cercles: [cerclePoint(q)] }), t = r.texte;
            if (c === 'partiel') return c;
            if (c === 'vide') return t ? 'cercle' : 'vide';
            if (!t) return 'phrase';
            return c === 'juste' ? t === 'médiatrice' ? 'juste' : 'cercleSeul' : t === 'médiatrice' ? 'phraseSeule' : 'deux';
          },
          etapes: function (q) {
            const k = cerclePoint(q), u = Q.polaire(q.A, 100, q.cap), a = q.n.A, b = q.n.B;
            return [{ texte: 'Le centre est sur la perpendiculaire à (d) qui passe par ' + a + '.', instruments: { equerre: G.equerre(q.A, u, k.c) }, objets: [G.droite(q.A, k.c, 'equerre')] },
              Object.assign(Q.etapesMediatrice(q.A, q.B, 'Le centre est à égale distance de ' + a + ' et de ' + b + ' : il est sur la médiatrice de [' + a + b + ']', G.distance(q.A, q.B) / 2 * 0.7 + 15)[0], { cacher: ['equerre'] })].concat(Q.etapesMediatrice(q.A, q.B, '', G.distance(q.A, q.B) / 2 * 0.7 + 15).slice(1),
              Q.etapeCercle(k.c, q.A, 'Ces deux droites se coupent au centre : on trace le cercle qui passe par ' + a + ' et ' + b + '.'));
          },
          explication: function (q) { return 'Le centre est à la fois sur la médiatrice de [' + q.n.A + q.n.B + '] et sur la perpendiculaire à (d) passant par ' + q.n.A + '.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.tangente(), 'Un cercle est tangent à une droite en T si le rayon [OT] est perpendiculaire à cette droite.',
          ['Tu connais le centre : la perpendiculaire à la droite passant par le centre donne le point de contact T. Le rayon est OT.', 'Tu connais le point de contact T : le centre est sur la perpendiculaire à la droite passant par T.', 'Le cercle doit aussi passer par un point : le centre est à égale distance de ce point et de T.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
