/*
 * 4G3s2ex5.js — « Mesurer la distance (règle et équerre) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3distances'];
  const lettre = function (q) { // nom de M loin des droites et de la perpendiculaire
    const Q = MEP.q3;
    let choix = [16, -16], mieux = -1;
    for (let a = 0; a < 360; a += 15) {
      const v = MEP.polaire(0, 0, 22, a), p = [q.M[0] + v[0], q.M[1] + v[1]], d = Math.min.apply(null, q.lignes.map(function (l) { const u = Q.surLigne(l); return Math.min(Q.ecart(p, u[0], u[1]), 1.5 * Math.abs(MEP.geo.ecartAngle(a, l[1] + 90, 180))); }));
      if (d > mieux) { mieux = d; choix = v; }
    }
    return choix;
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s2ex5',
      titre: 'Mesurer la distance (règle et équerre)',
      questions: 5,
      modules: Q.modules.concat('exercices/communs/4G3distances'),

      messages: { autre: 'Faux ! C’est la distance à une autre droite.' },
      tirer: function (numero, alea) {
        const n = numero < 3 ? 1 : 3, i = n === 1 ? 0 : alea.entier(0, 2);
        return Object.assign({ genre: 'mesure', i: i, n: { M: alea.un('ABCEFGKLMN'.split('')) } }, Q.tirerDistances(alea, n, numero === 5 ? i : -1));
      },
      genres: {
        mesure: {
          consigne: function (q, champ) { return ['Mesure la distance du point ' + q.n.M + ' à la droite ' + q.lignes[q.i][2] + ' : ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.d[q.i], 1).texte(); },
          ecrits: function (q) {
            const v = q.d[q.i], t = function (mm) { return MEP.decimal(mm, 1).texte(); }, l = [[t(v + 8), q.d.some(function (w) { return Math.abs(w - v - 8) <= 1; }) ? 'autre' : 'faux'], ['', 'vide'], ['4,,', 'ecriture']];
            if (v) l.push([t(v + 1), 'juste'], [t(v - 1), 'juste']); else l.push([t(1), 'faux']);
            return l.concat(q.d.filter(function (w, j) { return j !== q.i; }).map(function (w) { return [t(w), 'autre']; }));
          },
          verifier: function (q, r) { return Q.lireDistance(q, r, q.i); },
          plan: function (q) { return Object.assign({}, Q.OUTILS_DISTANCE, { objets: Q.donneesDroites(q.lignes, [q.M]).concat({ type: 'point', p: q.M, nom: q.n.M, lettre: lettre(q) }) }); },
          etapes: function (q) { const l = q.lignes[q.i]; return q.d[q.i] ? Q.etapesMesure(q.M, l, q.n.M, q.d[q.i]) : [{ texte: 'Le point ' + q.n.M + ' est sur la droite ' + l[2] + '.' }]; },
          explication: function (q) { return q.d[q.i] ? 'La distance d’un point à une droite se mesure sur la perpendiculaire à la droite passant par ce point.' : 'Le point ' + q.n.M + ' appartient à la droite ' + q.lignes[q.i][2] + ' : la distance est égale à 0 cm.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.distance(), 'La distance du point M à la droite (d) est la plus courte longueur entre M et un point de (d) : c’est MH, avec (MH) perpendiculaire à (d).',
          ['Pose l’équerre, un côté de l’angle droit sur (d), et fais-la glisser jusqu’au point M.', 'Trace la perpendiculaire : elle coupe (d) en H.', 'Mesure [MH] avec la règle graduée. MN est plus longue : ce n’est pas la distance.'], 'Cas particulier : si M est sur la droite, la distance est égale à 0.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
