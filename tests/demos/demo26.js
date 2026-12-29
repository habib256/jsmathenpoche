/*
 * tests/demos/demo26.js — un temps fait avec les instruments, puis une réponse écrite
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
    id: 'demo26',
    titre: 'Construire, puis conclure',
    questions: 3,
    essais: 2,
    modules: ['instruments'], styles: ['instruments'],
    remarques: { vide: 'Il faut donner une réponse !' },
    tirer: function (numero, alea) { const x = alea.entier(150, 250), y = alea.entier(180, 240), n = alea.entier(3, 6); return { A: [x, y], B: [x + 60 * n, y], n: n }; },
    temps: function (q) {
      return [
        { titre: 'Place le milieu', consigne: 'Place le milieu I du segment [AB].', saisie: [],
          figure: function (q, zone) {
            const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'regle'], modes: ['point'], noms: ['I'],
              objets: [{ type: 'segment', a: q.A, b: q.B }, { type: 'point', p: q.A, nom: 'A' }, { type: 'point', p: q.B, nom: 'B' }] }), t = this;
            return { lire: plan.lire, corriger: function () { plan.animer(t.etapes(q)); }, bloquer: plan.bloquer };
          },
          etapes: function (q) { return [{ texte: 'AB = ' + 2 * q.n + ' cm. Le milieu est à ' + q.n + ' cm de A.', instruments: { regle: { x: q.A[0], y: q.A[1], rotation: 0 } } }, { texte: 'On place le point I.', objets: [{ type: 'point', p: MEP.geo.milieu(q.A, q.B), nom: 'I' }] }]; },
          verifier: function (q, r) {
            if (!r.gestes) return 'vide';
            const i = r.objets.filter(function (o) { return o.nom === 'I'; })[0];
            return !i ? 'vide' : !MEP.geo.surDroite(i.p, q.A, q.B) ? 'droite' : MEP.geo.estMilieu(i.p, q.A, q.B) ? 'juste' : 'faux';
          },
          messages: { droite: 'Le point I doit être sur le segment !' },
          explication: 'Le milieu est à la même distance de A et de B.' },
        { titre: 'Conclus', consigne: 'AI = {reponse} cm', saisie: { type: 'champs', max: 2 },
          verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.n ? 'juste' : 'faux'; }, solution: String(q.n), explication: 'AI est la moitié de AB.' }
      ];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : le milieu d’un segment de 14 cm est à 7 cm de chaque bout.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
