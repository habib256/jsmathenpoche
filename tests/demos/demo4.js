/*
 * demo4.js — construction avec les instruments et réponse écrite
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
    id: 'demo4',
    titre: 'Démonstration : construire et écrire',
    questions: 4,
    essais: 2,
    modules: ['instruments'], // figures et rapporteur suivent
    styles: ['instruments'],
    remarques: { vide: 'Trace la droite, puis réponds !', incomplet: 'Il manque une partie de ta réponse !' },
    messages: { equerre: 'Il faut utiliser l’équerre !', droite: 'La droite n’est pas perpendiculaire à (d) !', point: 'La droite ne passe pas par A !', mesure: 'La mesure de l’angle est fausse !' },
    tirer: function (numero, alea) { return { pied: [alea.entier(300, 420), 290], cap: alea.signe() * alea.entier(6, 15) }; },
    A: function (q) { return MEP.geo.polaire(q.pied, 130, q.cap - 90); },
    d: function (q) { return { type: 'droite', a: MEP.geo.polaire(q.pied, 180, q.cap + 180), b: MEP.geo.polaire(q.pied, 180, q.cap), nom: '(d)' }; },
    verifier: function (q, r) {
      if (!r || !r.plan.gestes && !r.texte) return 'vide';
      const geo = MEP.geo, t = r.plan.objets.filter(function (o) { return o.type === 'droite'; })[0];
      if (!t || !r.texte) return 'incomplet';
      if (t.bord !== 'equerre') return 'equerre';
      if (!geo.perpendiculaires(t, exo.d(q))) return 'droite';
      if (!geo.passePar(t, exo.A(q))) return 'point';
      return r.texte === '90' ? 'juste' : 'mesure';
    },
    solution: function () { return '90'; },
    etapes: function (q) {
      return [{ texte: 'Un côté de l’angle droit suit (d), l’autre passe par A.', instruments: { equerre: { x: q.pied[0], y: q.pied[1], rotation: q.cap } } },
        { texte: 'On trace la droite le long de l’équerre.', objets: [{ type: 'droite', a: q.pied, b: exo.A(q), bord: 'equerre' }] }];
    },
    explication: function () { return 'Deux droites perpendiculaires forment un angle droit : 90°.'; },
    consigne: function () { return 'Trace la droite perpendiculaire à (d) passant par A. Elle forme avec (d) un angle de {reponse} degrés.'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 },
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'equerre'], modes: ['droite'], objets: [exo.d(q), { type: 'point', p: exo.A(q), nom: 'A', lettre: [18, 0] }] });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Pose un côté de l’angle droit de l’équerre sur (d), puis fais-la glisser jusqu’au point.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
