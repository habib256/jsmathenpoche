/*
 * tests/demos/demo109.js — solides : dépliage et remplissage animés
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
    id: 'demo109',
    titre: 'Animations',
    modules: ['solides'],
    questions: 5,
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero) { return { cas: ['cone', 'remplir', 'cylindre', 'prisme', 'pyramide'][numero - 1] }; },
    bon: { cone: 's', remplir: 't', cylindre: 'r', prisme: 'r', pyramide: 'd' },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.bon[q.cas] ? 'juste' : 'faux'; },
    solution: function (q) { return exo.bon[q.cas]; },
    explication: function () { return 'Relance l’animation pour le revoir.'; },
    consigne: function (q) { return q.cas === 'remplir' ? 'Les robinets ont le même débit. Le volume du cône est…' : 'La surface latérale de ce solide est formée d’…'; },
    saisie: { type: 'choix', choix: [['r', 'un ou plusieurs rectangles'], ['s', 'un secteur de disque'], ['d', 'plusieurs triangles'], ['t', 'le tiers de celui du cylindre']] },
    figure: function (q, zone) {
      if (q.cas === 'remplir') { MEP.remplissage(zone, { recipients: [{ solide: ['cylindre', { rayon: 2, hauteur: 5 }], nom: 'Cylindre', duree: 30 }, { solide: ['cone', { rayon: 2, hauteur: 5, renverse: true }], nom: 'Cône', duree: 10 }], duree: 3, depart: .2 }); return; }
      const s = { cone: ['cone', { rayon: 2, hauteur: 5 }], cylindre: ['cylindre', { rayon: 1.5, hauteur: 4 }], prisme: ['prisme', { base: [[0, 0], [4, 0], [1, 3]], hauteur: 4 }], pyramide: ['pyramide', { cotes: 4, cote: 3, hauteur: 3 }] }[q.cas];
      MEP.depliage(zone, s, { duree: 2, depart: { cone: .5, cylindre: .35, prisme: .5, pyramide: 0 }[q.cas], etapes: [[0, 'Le solide est fermé.'], [.02, 'Il s’ouvre.'], [1, 'Voici son patron.']] });
    },
    aide: function (zone) { MEP.depliage(zone, ['cube', { cote: 2 }], { hauteur: 260 }); zone.append(MEP.html('p', {}, 'Lance l’animation ou déplace le curseur.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
