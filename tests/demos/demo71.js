/*
 * tests/demos/demo71.js — repère : dessin seul, courbe à lire avec un point qui glisse ou une droite horizontale, jamais notés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const f = function (q) { return function (x) { return (x - q.a) * (x - q.b) / 2 + q.c; }; };
  const exo = {
    id: 'demo71',
    titre: 'Repère : lire sur une courbe',
    questions: 5,
    essais: 2,
    modules: ['repere'],
    messages: { faux: 'Faux !', signe: 'Attention au signe !', antecedent: 'Tu as échangé l’image et l’antécédent !' },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !' },
    tirer: function (numero, alea) {
      if (numero === 4) return { genre: 'droites', x: alea.entier(-3, -1), y: alea.entier(1, 3) };
      if (numero === 5) return { genre: 'histoire', t: alea.entier(2, 4), h: 100 * alea.entier(3, 8) };
      const a = -alea.entier(2, 3), b = alea.entier(1, 2), c = alea.entier(1, 2) - 1, x = alea.entier(1, 3) + b;
      return { genre: numero === 3 ? 'nombre' : 'image', a: a, b: b, c: c, x: numero === 1 ? x : a + 1 };
    },
    bonne: function (q) { return q.genre === 'image' ? MEP.quotient((q.x - q.a) * (q.x - q.b), 2).plus(q.c) : q.genre === 'nombre' ? MEP.quotient(2) : q.genre === 'droites' ? MEP.quotient(q.x) : MEP.quotient(q.h); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const v = MEP.lireRepere(r), s = exo.bonne(q);
      if (!v) return 'ecriture';
      if (v.egale(s)) return 'juste';
      return v.egale(s.fois(-1)) ? 'signe' : q.genre === 'droites' && v.egale(q.y) ? 'antecedent' : 'faux';
    },
    solution: function (q) { return MEP.nombreRepere(exo.bonne(q)).replace(/\s/g, ''); },
    exemples: function (q) { const s = exo.solution(q); return [['−', 'ecriture'], ['97', 'faux'], [s.charAt(0) === '−' ? s.slice(1) : '−' + s, s === '0' ? 'juste' : 'signe']].concat(q.genre === 'droites' && q.y !== -q.x ? [[String(q.y), 'antecedent']] : []); },
    autresJustes: function (q) { return exo.solution(q) === '0' ? ['−0'] : []; },
    explication: function (q) { return q.genre === 'nombre' ? 'La droite horizontale coupe la courbe en deux points.' : 'On lit ' + exo.solution(q) + '.'; },
    consigne: function (q) {
      return { image: 'Lis l’image de ' + MEP.nombreRepere(q.x || 0) + ' par f : {reponse}', nombre: 'Combien 3 a-t-il d’antécédents par f ? {reponse}', droites: 'Résous graphiquement f(x) = g(x) : {reponse}',
        histoire: 'Quelle est la hauteur maximale de la balle, en cm ? {reponse}' }[q.genre];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 6 },
    figure: function (q, zone) {
      let d, o = { finesse: .1 }, corrige;
      if (q.genre === 'image' || q.genre === 'nombre') {
        d = { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 7, nom: 'y' }, objets: [['courbe', f(q), 'C_f', { de: -5.5, a: 5.5, bornes: ['ferme', 'ouvert'] }]] };
        if (q.genre === 'nombre') { o.mode = ['horizontale', 'point']; corrige = [['horizontale', 3, 'y = 3']]; } else corrige = [['point', q.x, exo.bonne(q), 'M'], ['pointilles', q.x, exo.bonne(q), { valeurs: true }]];
      }
      if (q.genre === 'droites') { const b = q.y - 2 * q.x; d = { x: { min: -5, max: 5, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' }, objets: [['droite', 2, b, 'd_f'], ['droite', -.5, q.y + .5 * q.x, 'd_g']] }; corrige = [['point', q.x, q.y, 'I'], ['pointilles', q.x, q.y, { valeurs: true, vers: 'x' }]]; }
      if (q.genre === 'histoire') {
        d = { x: { min: 0, max: 9, pas: .5, ecrire: 1, nom: 'Temps (en dixièmes de seconde)' }, y: { min: 0, max: 900, pas: 50, ecrire: 100, nom: 'Hauteur (en cm)' }, objets: [['courbe', function (x) { return q.h - (x - q.t) * (x - q.t) * q.h / q.t / q.t; }, '', { de: 0, a: 2 * q.t }]] };
        corrige = [['pointilles', q.t, q.h, { valeurs: true }]]; o.finesse = [.1, 10]; o.coordonnees = true;
      }
      const l = MEP.creerLecture(zone, Object.assign({ repere: d }, o));
      return { corriger: function () { l.corriger(corrige); }, bloquer: l.bloquer };
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -3, max: 5 }, y: { min: -2, max: 4 }, objets: [['courbe', [[-3, 3], [0, -1], [2, 2], [5, 1]], 'C_g'], ['point', 2, 2], ['pointilles', 2, 2, { valeurs: true }]] });
      zone.append(MEP.html('p', {}, 'Pour lire l’image de 2 par g : je pars de 2 sur l’axe des abscisses, je vais jusqu’à la courbe, puis jusqu’à l’axe des ordonnées. g(2) = 2.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
