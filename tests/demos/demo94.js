/*
 * tests/demos/demo94.js — figure à observer, sans réponse notée au doigt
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
    id: 'demo94',
    titre: 'Figure dynamique : observer, puis conclure',
    questions: 2,
    essais: 2,
    modules: ['figure-dynamique'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux ! Déplace encore M.' },
    tirer: function (numero, alea) { return { genre: ['inscrit', 'vecteur'][numero - 1], a: alea.entier(150, 170), b: alea.entier(10, 30) }; },
    figure: function (q, zone) {
      const f = MEP.creerFigure(zone, q.genre === 'inscrit' ? {
        objets: {
          O: ['point', 360, 210], c: ['cercle', 'O', 165], A: ['sur', 'c', q.a], B: ['sur', 'c', q.b], k: ['arc', 'O', 'B', 'A', 'grand', { cache: true }], M: ['sur', 'k', 270],
          r: ['segment', 'O', 'A'], s: ['segment', 'O', 'B'], u: ['segment', 'M', 'A'], v: ['segment', 'M', 'B'],
          x: ['angle', 'A', 'O', 'B', { mesure: 'ang(AOB)', style: '1', rayon: 48 }], y: ['angle', 'A', 'M', 'B', { mesure: 'ang(AMB)', style: '2', droit: false }]
        },
        mobiles: ['M'], animer: { M: [200, 340] },
        mesures: [{ nom: 'ang(AOB)', valeur: function (g) { return g.angle('A', 'O', 'B'); }, unite: '°' }, { nom: 'ang(AMB)', calcul: function (v) { return v['ang(AOB)'].fois(MEP.nb('0,5')); }, unite: '°', arrondi: 1 }]
      } : {
        objets: { A: ['point', 120, 130], B: ['point', 260, 100], M: ['point', 200, 290], N: ['image', 'M', 'translation', 'A', 'B'], u: ['vecteur', 'A', 'B', { nom: 'u' }], w: ['vecteur', 'M', 'N', { si: 'fleche', style: '1' }] },
        mobiles: ['A', 'B', 'M'], montrer: { fleche: 'Vecteur MN' }, garder: ['N']
      });
      return { bloquer: f.bloquer, corriger: function () { if (q.genre === 'vecteur') f.montrer('fleche'); } };
    },
    saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']] },
    verifier: function (q, r) { return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux'; },
    solution: function () { return 'oui'; },
    explication: function (q) { return q.genre === 'inscrit' ? 'L’angle inscrit est la moitié de l’angle au centre.' : 'N est l’image de M par la translation qui transforme A en B.'; },
    consigne: function (q) { return q.genre === 'inscrit' ? ['Déplace M : l’angle ', MEP.formule('ang(AMB)'), ' garde-t-il la même mesure ?'] : 'Déplace les points : ABNM reste-t-il un parallélogramme ?'; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Déplace le point, puis compare les mesures affichées.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
