/*
 * 6G0s1ex5.js — « La règle-équerre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  if (typeof module !== 'undefined' && !(racine.MEP && racine.MEP.priseEnMain)) {
    ['moteur', 'figures', 'rapporteur', 'instruments'].forEach(function (f) { require('../../' + f + '.js'); });
  }
  const MEP = racine.MEP;

  // Construit après le chargement des instruments.
  const definir = function () {
    const geo = MEP.geo;

    const exo = MEP.priseEnMain({
      id: '6G0s1ex5', titre: 'La règle-équerre', instrument: 'requerre', article: 'la règle-équerre',
      messages: { droite: 'Le bord de l’équerre n’est pas le long de la droite (d) !' },
      poser: function (numero, alea) { return { x: alea.entier(290, 430), y: 270, rotation: numero === 4 ? alea.signe() * alea.entier(5, 25) : 0 }; },
      cinquieme: {
        // La règle est déjà posée et ne bouge pas : seule l'équerre coulisse.
        tirer: function (alea) { return { pose: { x: 380, y: 290, rotation: alea.entier(-8, 8) }, rayon: alea.entier(50, 180) }; },
        consigne: 'Amène uniquement l’équerre le long de la droite (d).',
        options: function (q) {
          const p = geo.versPlan(q.pose, [-q.rayon, 0]);
          return {
            objets: [{ type: 'droite', a: p, b: geo.versPlan(q.pose, [-q.rayon, -100]), nom: '(d)', lettre: [-24, -120] }],
            instruments: { requerre: Object.assign({ visible: false }, q.pose) }, fixes: ['requerre']
          };
        },
        verifier: function (q, r) {
          const e = r.instruments.requerre;
          return !e.visible ? 'cache' : geo.poseJuste(e, Object.assign({ glisse: -q.rayon }, q.pose)) ? 'juste' : 'droite';
        },
        etapes: function (q) { return [{ texte: 'La règle ne bouge pas. L’équerre coulisse jusqu’à la droite (d).', instruments: { requerre: { glisse: -q.rayon } } }]; },
        explication: 'L’équerre glisse le long de la règle jusqu’à ce que son bord soit sur la droite (d).'
      },
      aide: [
        'Touche le bouton « Règle-équerre » pour la montrer ; touche-le à nouveau pour la ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Pour déplacer l’ensemble, fais glisser la règle. S’il est assez proche de la cible, sa position est affinée.',
        'Tourne l’ensemble avec une poignée ronde, ou avec les boutons de 1° et de 10°.',
        'Pour déplacer seulement l’équerre, fais-la glisser elle-même : elle coulisse le long de la règle. Les boutons « équerre » la déplacent un tout petit peu.'
      ]
    });

    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else {
    ['figures', 'rapporteur', 'instruments'].reduce(function (avant, f) {
      return avant.then(function () { return MEP.charger(f + '.js'); });
    }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
  }
})(typeof window !== 'undefined' ? window : global);
