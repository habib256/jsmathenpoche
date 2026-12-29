/*
 * tests/demos/demo105.js — solides : dessin de patrons justes ou faux exprès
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
    id: 'demo105',
    titre: 'Patrons',
    modules: ['solides'],
    questions: 7,
    remarques: { vide: 'Il faut choisir une réponse !' },
    cas: [
      ['oui', ['pyramide', { cotes: 4, cote: 3, hauteur: 3, noms: 'ABCDS' }], { codages: true }],
      ['non', ['pyramide', { cotes: 4, cote: 3, hauteur: 3, noms: 'ABCDS' }], { deplacer: { 'SAB:S': [0.4, 1.2] }, codages: true }, 'SAB'],
      ['oui', ['cone', { rayon: 2, hauteur: 5 }], { accent: ['arc', 'perimetre'], cotes: [['rayon', '2 cm'], ['generatrice', '√29 cm']], marqueAngle: '134°' }],
      ['non', ['cone', { rayon: 2, hauteur: 5 }], { angle: 220, cotes: [['rayon', '2 cm']] }, 'laterale'],
      ['oui', ['cylindre', { rayon: 1, hauteur: 4 }], { cotes: [['rayon', '1 cm'], ['longueur', '2π cm'], ['hauteur', '4 cm']] }],
      ['oui', ['prisme', { base: [[0, 0], [4, 0], [1, 3]], hauteur: 4, noms: 'ABCDEF' }], { codages: true }],
      ['oui', ['tronc', { rayon: 3, petit: 2, hauteur: 2 }], {}]
    ],
    tirer: function (numero) { return { rang: numero - 1 }; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.cas[q.rang][0] ? 'juste' : 'faux'; },
    solution: function (q) { return exo.cas[q.rang][0]; },
    explication: function (q) { return q.rang === 1 ? 'Le triangle hachuré ne peut pas se refermer : ses côtés n’ont pas les longueurs voulues.' : q.rang === 3 ? 'L’arc hachuré est plus long que le périmètre du disque.' : 'Toutes les longueurs qui se collent sont égales.'; },
    consigne: function () { return 'Ce dessin est-il le patron du solide ?'; },
    saisie: { type: 'choix', choix: [['oui', 'oui'], ['non', 'non']] },
    figure: function (q, zone) {
      const c = exo.cas[q.rang], svg = MEP.svg('svg', { viewBox: '0 0 720 400' });
      zone.append(svg);
      const patron = MEP.svg('g', {}, svg), dessiner = function (o) { MEP.vider(patron); MEP.dessinerPatron(patron, c[1], Object.assign({ cadre: [270, 34, 420, 332] }, c[2], o)); };
      MEP.dessinerSolide(svg, MEP.solide(c[1][0], c[1][1]), { cadre: [24, 70, 190, 260] });
      dessiner({});
      return { corriger: function () { if (c[3]) dessiner({ faute: [c[3]] }); } };
    },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); MEP.dessinerPatron(svg, ['cube', { cote: 2 }], { codages: true }); zone.append(MEP.html('p', {}, 'Deux côtés qui se collent quand on replie doivent avoir la même longueur.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
