/*
 * tests/demos/demo91.js — figure dynamique : relever des mesures dans un tableau et un graphique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const figure = function (q) {
    return {
      objets: {
        A: ['point', 60, 360], X: ['point', 330, 360, { cache: true }], s: ['demi-droite', 'A', 'X'], B: ['sur', 's', q.t, { lettre: [0, 24] }],
        D: ['image', 'B', 'rotation', 'A', 90], C: ['image', 'D', 'translation', 'A', 'B'], c: ['polygone', 'A', 'B', 'C', 'D']
      },
      mobiles: ['B'], pas: 3, garder: ['C'], accepte: function (g) { return g.distance('A', 'B') >= 30; },
      mesures: [
        { nom: 'AB', valeur: function (g) { return g.distance('A', 'B'); }, unite: 'cm' },
        q.genre === 'aire' ? { nom: 'aire', calcul: function (v) { return v.AB.fois(v.AB); }, unite: 'cm²', arrondi: 2 } : { nom: 'périmètre', calcul: function (v) { return v.AB.fois(4); }, unite: 'cm' }
      ],
      releves: {
        min: 4, colonnes: ['AB', q.genre === 'aire' ? 'aire' : 'périmètre'],
        graphique: q.genre === 'aire' ? { x: { min: 0, max: 12, nom: 'AB (cm)' }, y: { min: 0, max: 140, pas: 20, nom: 'Aire (cm²)' }, courbe: [['courbe', function (x) { return x * x; }]] }
          : { x: { min: 0, max: 12, nom: 'AB (cm)' }, y: { min: 0, max: 48, pas: 8, nom: 'Périmètre (cm)' }, courbe: [['droite', 4, 0]] }
      }
    };
  };
  const exo = {
    id: 'demo91',
    titre: 'Figure dynamique : relever des mesures',
    questions: 2,
    essais: 2,
    modules: ['figure-dynamique', 'choix'],
    remarques: { vide: 'Il faut faire des relevés !', incomplet: 'Il faut au moins quatre relevés différents !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return { genre: ['perimetre', 'aire'][numero - 1], t: alea.entier(20, 40) / 90 }; },
    figure: function (q, zone, champ) { zone.append(champ('figure'), champ('releves')); },
    saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, figure(q)), { type: 'choix', groupes: { prop: { choix: [['oui', 'Oui'], ['non', 'Non']] } } }]; },
    verifier: function (q, r) {
      const e = MEP.verifierReleves(r.releves, 4);
      if (e !== 'juste') return e;
      return !r.prop ? 'vide' : r.prop === (q.genre === 'aire' ? 'non' : 'oui') ? 'juste' : 'faux';
    },
    solution: function (q) { return { figure: '', releves: MEP.releverFigure(figure(q), [{ B: 1 / 3 }, { B: 5 / 9 }, { B: 7 / 9 }, { B: 1 }]), prop: q.genre === 'aire' ? 'non' : 'oui' }; },
    explication: function (q) { return q.genre === 'aire' ? 'Les points ne sont pas alignés : ce n’est pas une situation de proportionnalité.' : 'Les points sont sur une droite qui passe par l’origine.'; },
    consigne: function (q, champ) { return ['Déplace B et fais au moins quatre relevés. La longueur AB et ' + (q.genre === 'aire' ? 'l’aire' : 'le périmètre') + ' du carré : ces deux grandeurs sont-elles proportionnelles ? ', champ('prop')]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Place B, appuie sur « Relever », puis change B de place. Deux grandeurs proportionnelles donnent des points alignés avec l’origine.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
