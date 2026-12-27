/*
 * 6N6s3ex1.js — « Construction de graphiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const d = function (n, k) { return MEP.decimal(n, k).texte(); };
  const prix = function (n, k) { return MEP.decimal(n, k).texte(2); }; // toute la colonne avec deux chiffres : 0,60 ; 6,00
  // max : plus grand rang de la colonne ; x(n) et y(n) : textes du tableau ; rang(n) : hauteur du point, en carreaux ; axeX, axeY : étiquettes des axes
  const objets = function (prix) { return { dit: 'Ce tableau donne le prix à payer en fonction du nombre d’objets achetés.', nomX: 'Nombre d’objets', nomY: 'Prix (€)', max: 9, colonnes: 10, lignes: 10, pasX: 54, pasY: 36, x: String, y: function (n) { return String(prix * n); }, rang: function (n) { return n; }, axeX: String, axeY: function (r) { return r % 2 ? '' : String(prix * r); } }; };
  const SITUATIONS = [
    [objets(5), objets(50), objets(4)],
    [{ dit: 'Ce tableau donne le prix à payer en fonction du nombre d’objets achetés.', nomX: 'Nombre d’objets', nomY: 'Prix (€)', max: 16, colonnes: 16, lignes: 16, pasX: 36, pasY: 24, precis: true, x: String, y: function (n) { return prix(4 * n, 1); }, rang: function (n) { return n; }, axeX: String, axeY: function (r) { return r % 4 ? '' : r ? prix(4 * r, 1) : '0'; } },
      { dit: 'Ce tableau donne le prix à payer en fonction du nombre d’objets achetés.', nomX: 'Nombre d’objets', nomY: 'Prix (€)', max: 8, colonnes: 9, lignes: 16, pasX: 60, pasY: 24, precis: true, x: String, y: function (n) { return prix(6 * n, 1); }, rang: function (n) { return 2 * n; }, axeX: String, axeY: function (r) { return r % 4 ? '' : r ? prix(3 * r, 1) : '0'; } }],
    [{ dit: 'Ce tableau donne le prix de la location d’un outil en fonction de la durée de location.', nomX: 'Durée de la location (h)', nomY: 'Prix (€)', max: 6, colonnes: 7, lignes: 16, pasX: 76, pasY: 24, precis: true, x: String, y: function (n) { return String(10 * n + 20); }, rang: function (n) { return 2 * n + 4; }, axeX: String, axeY: function (r) { return r % 4 ? '' : String(5 * r); } },
      { dit: 'Ce tableau donne le prix de la location d’un outil en fonction de la durée de location.', nomX: 'Durée de la location (h)', nomY: 'Prix (€)', max: 14, colonnes: 15, lignes: 16, pasX: 38, pasY: 24, precis: true, x: function (n) { return d(5 * n, 1); }, y: function (n) { return String(5 * n + 10); }, rang: function (n) { return n + 2; }, axeX: function (n) { return n % 2 ? '' : String(n / 2); }, axeY: function (r) { return r % 4 ? '' : String(5 * r); }, demi: true }],
    [{ dit: 'Ce tableau donne l’aire d’une dalle carrée, en m², en fonction de la longueur de son côté, en m.', nomX: 'Côté du carré (m)', nomY: 'Aire (m²)', max: 5, colonnes: 6, lignes: 26, pasX: 90, pasY: 15, precis: true, x: function (n) { return d(n, 1); }, y: function (n) { return d(n * n, 2); }, rang: function (n) { return n * n; }, axeX: function (n) { return d(n, 1); }, axeY: function (r) { return r % 5 ? '' : d(r, 2); } },
      { dit: 'Ce tableau donne l’aire d’un carré, en cm², en fonction de la longueur de son côté, en cm.', nomX: 'Côté du carré (cm)', nomY: 'Aire (cm²)', max: 5, colonnes: 6, lignes: 26, pasX: 90, pasY: 15, precis: true, x: String, y: function (n) { return String(n * n); }, rang: function (n) { return n * n; }, axeX: String, axeY: function (r) { return r % 5 ? '' : String(r); } }],
    [{ dit: 'Sébastien revient chez lui à vélo, après une randonnée. Ce tableau donne la distance qui le sépare de son domicile en fonction de la durée du trajet.', nomX: 'Durée du trajet (h)', nomY: 'Distance de son domicile (km)', max: 8, colonnes: 9, lignes: 16, pasX: 60, pasY: 24, precis: true, x: function (n) { return d(5 * n, 1); }, y: function (n) { return String(40 - 5 * n); }, rang: function (n) { return 16 - 2 * n; }, axeX: function (n) { return n % 2 ? '' : String(n / 2); }, axeY: function (r) { return r % 4 ? '' : d(25 * r, 1); }, demi: true },
      { dit: 'Sébastien revient chez lui à pied, après une randonnée. Ce tableau donne la distance qui le sépare de son domicile en fonction de la durée du trajet.', nomX: 'Durée du trajet (h)', nomY: 'Distance de son domicile (km)', max: 8, colonnes: 9, lignes: 16, pasX: 60, pasY: 24, precis: true, x: function (n) { return d(5 * n, 1); }, y: function (n) { return String(16 - 2 * n); }, rang: function (n) { return 16 - 2 * n; }, axeX: function (n) { return n % 2 ? '' : String(n / 2); }, axeY: function (r) { return r % 4 ? '' : String(r); }, demi: true }]
  ];
  const etiquettes = function (n, f) { const o = {}; for (let i = 0; i <= n; i++) o[i] = f(i); return o; };

  const exo = {
    id: '6N6s3ex1',
    titre: 'Construction de graphiques',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'quadrillage', 'tableaux'],
    remarques: { vide: 'Place les cinq points sur le graphique !', incomplet: 'Ta réponse est incomplète !', trop: 'Il faut placer cinq points, pas plus !' },
    messages: { p0: 'Les cinq points sont faux !', p1: 'Un seul point est bien placé !', p2: 'Deux points sont bien placés !', p3: 'Trois points sont bien placés !', p4: 'Quatre points sont bien placés !' },
    // q.n : les cinq lignes de nombres du tableau, dans l'ordre croissant
    tirer: function (numero, alea) {
      const s = alea.entier(0, SITUATIONS[numero - 1].length - 1), l = [];
      for (let i = 1; i <= SITUATIONS[numero - 1][s].max; i++) l.push(i);
      return { g: numero - 1, s: s, n: alea.parmi(5, l).sort(function (a, b) { return a - b; }) };
    },
    places: function (q) { const s = SITUATIONS[q.g][q.s]; return q.n.map(function (n) { return [n, s.rang(n)]; }); },
    solution: function (q) { return { points: MEP.ecrirePoints(exo.places(q)) }; },
    verifier: function (q, r) {
      const l = r.points ? r.points.split(' ') : [], bons = exo.solution(q).points.split(' ').filter(function (p) { return l.indexOf(p) >= 0; }).length;
      return !l.length ? 'vide' : l.length < 5 ? 'incomplet' : l.length > 5 ? 'trop' : bons === 5 ? 'juste' : 'p' + bons;
    },
    fautes: function () { return ['points']; },
    explication: function (q) {
      const s = SITUATIONS[q.g][q.s], n = q.n[0];
      return 'Pour la première ligne de nombres du tableau, on part de ' + s.x(n) + ' sur l’axe horizontal, et on monte jusqu’à ' + s.y(n) + ', lu sur l’axe vertical. On fait de même pour les quatre autres lignes.';
    },
    consigne: function (q) {
      const s = SITUATIONS[q.g][q.s], p = function (t) { return MEP.html('p', {}, t); };
      return [p(s.dit), MEP.tableauDonnees([[s.nomX].concat(q.n.map(s.x)), [s.nomY].concat(q.n.map(s.y))], { debout: true }), p('Place sur le graphique les cinq points donnés par ce tableau.')];
    },
    saisie: function (q) {
      const s = SITUATIONS[q.g][q.s];
      return { type: 'quadrillage', colonnes: s.colonnes, lignes: s.lignes, pasX: s.pasX, pasY: s.pasY, precis: s.precis, champs: { points: { genre: 'points', parColonne: true } },
        repere: { x: etiquettes(s.colonnes, s.axeX), y: etiquettes(s.lignes, s.axeY), titreX: s.nomX, titreY: s.nomY } };
    },
    figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(MEP.tableauDonnees([['Âge du chiot (mois)', '1', '2', '4'], ['Taille (cm)', '10', '15', '25']], { debout: true }));
      MEP.dessinerQuadrillage(zone, { colonnes: 5, lignes: 6, pasX: 60, pasY: 26, repere: { x: ['0', '1', '2', '3', '4', '5'], y: ['0', '5', '10', '15', '20', '25', '30'], titreX: 'Âge du chiot (mois)', titreY: 'Taille (cm)' }, titre: 'Exemple : trois points placés.',
        fond: function (parent, place) {
          MEP.svg('path', { d: 'M' + place(4, 0).join(' ') + 'V' + place(4, 5)[1] + 'H' + place(0, 5)[0], style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, parent);
          MEP.formes([['point', [1, 2]], ['point', [2, 3]], ['point', [4, 5]]])(parent, place);
        } });
      zone.append(p('Chaque ligne de nombres du tableau donne un point. Exemple : à 4 mois, le chiot mesure 25 cm. On part de 4 sur l’axe horizontal, et on monte jusqu’à la hauteur 25.'), p('Cherche d’abord ce que représente un carreau sur chaque axe.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
