/*
 * 5N3s3ex3.js — « Le bon quadrant… »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const REPERE = { x: { min: -5, max: 5, ecrire: [1], plus: true, nom: 'x' }, y: { min: -4, max: 4, ecrire: [1], plus: true, nom: 'y' }, quadrillage: false, norme: true, origine: 'O' };
  const mot = function (signe) { return signe === '+' ? 'positive' : 'négative'; };
  const zone = function (x, y) { return { x: x, y: y, texte: 'Touche la zone où les points ont une abscisse ' + mot(x) + ' et une ordonnée ' + mot(y) + '.' }; };
  const point = function (x, y) {
    return { x: x, y: y, texte: (x === y ? 'Un point a une abscisse et une ordonnée ' + mot(x) + 's' : 'Un point a une abscisse ' + mot(x) + ' et une ordonnée ' + mot(y)) + '. Touche la zone où il se trouve.' };
  };
  const place = function (nom, x, y) { return { x: x, y: y, texte: 'Le point ' + nom + ' a pour coordonnées (' + x + '\xa0;\xa0' + y + '). Touche la zone où il se trouve.' }; };

  // Six premières questions, toujours les mêmes ; ensuite, quatre phrases parmi huit.
  const POINTS = [place('C', '−2,7', '−1'), place('D', '+2,7', '−1'), place('E', '+2,7', '+1'), place('F', '−2,7', '+1'),
    { x: '−1,9', y: '+', texte: 'Le point A a pour abscisse −1,9 et son ordonnée est positive. Touche la zone où il se trouve.' },
    { x: '+', y: '−2,7', texte: 'Le point B a pour ordonnée −2,7 et son abscisse est positive. Touche la zone où il se trouve.' }];
  const PHRASES = [['+', '+'], ['+', '−'], ['−', '+'], ['−', '−']].reduce(function (l, s) { return l.concat([zone(s[0], s[1]), point(s[0], s[1])]); }, []);

  const exo = {
    id: '5N3s3ex3',
    titre: 'Le bon quadrant…',
    essais: 1,
    modules: ['nombres', 'repere'],
    remarques: { vide: 'Il faut toucher une zone du repère !' },
    messages: { faux: 'Faux !' },
    // x, y : une coordonnée, ou seulement son signe. Zones : 1 (+ ; +), 2 (− ; +), 3 (− ; −), 4 (+ ; −).
    preparer: function (alea) { return alea.parmi(4, PHRASES); },
    tirer: function (numero, alea, partie) { return numero < 7 ? POINTS[numero - 1] : partie.serie[numero - 7]; },
    zone: function (q) { return q.x[0] === '−' ? (q.y[0] === '−' ? '3' : '2') : q.y[0] === '−' ? '4' : '1'; },
    verifier: function (q, r) { return !r.regions ? 'vide' : r.regions === exo.zone(q) ? 'juste' : 'faux'; },
    solution: function (q) { return { regions: exo.zone(q) }; },
    explication: function (q) {
      const x = q.x[0] === '−', y = q.y[0] === '−';
      return 'L’abscisse est ' + (x ? 'négative : la zone est à gauche' : 'positive : la zone est à droite') + ' de l’axe des ordonnées. L’ordonnée est ' + (y ? 'négative : la zone est au-dessous' : 'positive : la zone est au-dessus') + ' de l’axe des abscisses.';
    },
    consigne: function (q) { return q.texte; },
    saisie: { type: 'repere:regions', quarts: true, repere: REPERE },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) {
      const h = MEP.html;
      MEP.dessinerRepere(zone, Object.assign({}, REPERE, { objets: [['pointilles', -3, 2, { valeurs: true }], ['point', -3, 2, 'M'], ['pointilles', 4, -3, { valeurs: true }], ['point', 4, -3, 'N']] })).svg.setAttribute('class', 'schema');
      zone.append(h('ul', {}, [
        'L’axe des ordonnées, vertical, sépare les abscisses. À sa droite, les points ont une abscisse positive ; à sa gauche, une abscisse négative.',
        'L’axe des abscisses, horizontal, sépare les ordonnées. Au-dessus, les points ont une ordonnée positive ; au-dessous, une ordonnée négative.',
        'Exemples : M (−3 ; 2) est à gauche et au-dessus. N (4 ; −3) est à droite et au-dessous.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, 'Dans les coordonnées d’un point, l’abscisse est écrite en premier.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
