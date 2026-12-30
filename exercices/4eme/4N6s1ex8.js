/*
 * 4N6s1ex8.js — « Représentations graphiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  // cas : [pas en abscisse, pas en ordonnée, points du graphique en rangs de graduation]
  const SITUATIONS = [
    { x: 'Masse (kg)', y: 'Prix (€)', ux: 'kg', uy: '€', intro: 'Le graphique donne le prix d’un aliment en fonction de sa masse.', versY: function (v) { return 'Détermine graphiquement le prix de ' + v + ' kg de cet aliment.'; }, versX: function (v) { return 'Détermine graphiquement la masse de cet aliment que l’on peut acheter avec ' + v + ' €.'; },
      tracer: function (x, y) { return 'Le prix d’une pièce métallique est proportionnel à sa masse. On sait que ' + x + ' kg ' + (x < 2 ? 'coûte ' : 'coûtent ') + y + ' €.'; },
      cas: [[1, 5, [[1, 2], [2, 4], [3, 6], [4, 8]]], [2, 4, [[2, 3], [4, 6]]], [2, 3, [[4, 3], [8, 6]]], [3, 2, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [4, 2, [[3, 1], [6, 2], [9, 3]]], [5, 1, [[4, 1], [8, 2]]]] },
    { x: 'Volume (L)', y: 'Prix (€)', ux: 'L', uy: '€', intro: 'Le graphique donne le prix d’un carburant en fonction de son volume.', versY: function (v) { return 'Détermine graphiquement le prix de ' + v + ' L de ce carburant.'; }, versX: function (v) { return 'Détermine graphiquement le volume de carburant que l’on peut acheter avec ' + v + ' €.'; },
      tracer: function (x, y) { return 'Le prix d’un engrais liquide est proportionnel à son volume. On sait que ' + x + ' L coûtent ' + y + ' €.'; },
      cas: [[10, 6, [[1, 2], [2, 4], [3, 6], [4, 8]]], [8, 3, [[2, 3], [4, 6]]], [12, 14, [[4, 3], [8, 6]]], [7, 10, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [4, 10, [[3, 1], [6, 2], [9, 3]]], [4, 15, [[4, 1], [8, 2]]]] },
    { x: 'Durée (min)', y: 'Distance (km)', ux: 'min', uy: 'km', intro: 'Le graphique donne la distance parcourue par un véhicule à vitesse constante, en fonction de la durée.', versY: function (v) { return 'Détermine graphiquement la distance parcourue en ' + v + ' min.'; }, versX: function (v) { return 'Détermine graphiquement la durée d’un parcours de ' + v + ' km.'; },
      tracer: function (x, y) { return 'La distance parcourue par un véhicule est proportionnelle à la durée. On sait que ce véhicule parcourt ' + y + ' km en ' + x + ' min.'; },
      cas: [[7, 5, [[1, 2], [2, 4], [3, 6], [4, 8]]], [5, 6, [[2, 3], [4, 6]]], [6, 9, [[4, 3], [8, 6]]], [8, 5, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [7, 8, [[3, 1], [6, 2], [9, 3]]], [9, 6, [[4, 1], [8, 2]]]] },
    { x: 'Nombre d’objets', y: 'Masse (kg)', ux: 'objets', uy: 'kg', intro: 'Le graphique donne la masse totale d’objets identiques en fonction de leur nombre.', versY: function (v) { return 'Détermine graphiquement la masse de ' + v + ' objets.'; }, versX: function (v) { return 'Détermine graphiquement combien d’objets ont ensemble une masse de ' + v + ' kg.'; },
      cas: [[25, 4, [[1, 2], [2, 4], [3, 6], [4, 8]]], [5, 12, [[2, 3], [4, 6]]], [100, 25, [[4, 3], [8, 6]]], [20, 30, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [40, 75, [[3, 1], [6, 2], [9, 3]]], [8, 15, [[4, 1], [8, 2]]]] }
  ];
  const graduations = function (n, pas) { const l = []; for (let i = 0; i <= n; i++) l.push(T(i * pas)); return l; };
  const repere = function (q, x, y) { return { x: graduations(10, q.pasX), y: graduations(8, q.pasY), titreX: x, titreY: y }; };
  const CHOIX = [['origine', 'Oui, car les trois points sont alignés avec l’origine du repère.'], ['augmente', 'Oui, car le prix augmente quand l’autre grandeur augmente.'],
    ['alignes', 'Non, car les trois points sont alignés, mais pas avec l’origine du repère.'], ['disperses', 'Non, car les trois points ne sont pas alignés entre eux.']];

  // Deux premières questions : trois points d'un graphique ; y = a × x + b
  const RECONNAITRE = {
    texte: function (q) {
      const n = q.b ? 'Durée (h)' : 'Nombre de cahiers', y = function (x) { return T(q.a * x + q.b); };
      return [q.b ? 'Le tableau et le graphique donnent le prix de la location d’un outil.' : 'Le tableau et le graphique donnent le prix de cahiers identiques.', MEP.tableauDonnees([[n].concat(q.x), ['Prix (€)'].concat(q.x.map(y))], { entetes: 'colonne' }),
        q.b ? 'Le prix est-il proportionnel à la durée de la location ?' : 'Le prix est-il proportionnel au nombre de cahiers ?'];
    },
    dire: function (q) { return [q.b ? 'NON. Les trois points ne sont pas alignés avec l’origine du repère : le prix n’est pas proportionnel à la durée.' : 'OUI. Les trois points sont alignés avec l’origine du repère : le prix est proportionnel au nombre de cahiers. Un cahier coûte ' + q.a + ' €.']; },
    figure: function (q, zone) {
      const points = q.x.map(function (x) { return [x, (q.a * x + q.b) / q.pasY]; });
      const dessin = MEP.dessinerQuadrillage(zone, { colonnes: 10, lignes: 8, titre: 'Graphique : trois points', repere: repere(q, q.b ? 'Durée (h)' : 'Nombre de cahiers', 'Prix (€)'), fond: MEP.formes(points.map(function (p) { return ['point', p]; })) });
      return {
        corriger: function () { // la droite des trois points, prolongée jusqu'aux bords
          const k = Math.min(10, (8 * q.pasY - q.b) / q.a), a = dessin.place(0, q.b / q.pasY), b = dessin.place(k, (q.a * k + q.b) / q.pasY);
          MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, dessin.svg);
        }
      };
    }
  };
  // Questions 3 et 4 : lire une valeur
  const LIRE = {
    texte: function (q) { const s = SITUATIONS[q.famille]; return [s.intro, s[q.versY ? 'versY' : 'versX'](T(q.versY ? q.x : q.y)), 'Réponse : {reponse} ' + (q.versY ? s.uy : s.ux)]; },
    reponses: function (q) { return { reponse: [q.versY ? q.y : q.x, 'Ta réponse', q.versY && SITUATIONS[q.famille].uy === '€' ? 'prix' : ''] }; },
    dire: function (q) {
      const s = SITUATIONS[q.famille], a = T(q.versY ? q.x : q.y), b = T(q.versY ? q.y : q.x);
      return ['On repère ' + a + ' sur l’axe ' + (q.versY ? 'horizontal' : 'vertical') + '. On rejoint la droite, puis l’axe ' + (q.versY ? 'vertical' : 'horizontal') + ' : on lit ' + b + '. La réponse est ' + b + ' ' + (q.versY ? s.uy : s.ux) + '.'];
    },
    figure: function (q, zone) {
      const s = SITUATIONS[q.famille], k = Math.min(10 / q.i, 8 / q.j);
      const dessin = MEP.dessinerQuadrillage(zone, { colonnes: 10, lignes: 8, titre: 'Graphique : ' + s.y + ' en fonction de ' + s.x, repere: repere(q, s.x, s.y), fond: MEP.formes([['segment', [0, 0], [q.i * k, q.j * k]]]) });
      return {
        corriger: function () {
          const p = [[q.i, 0], [q.i, q.j], [0, q.j]].map(function (c) { return dessin.place(c[0], c[1]); });
          if (!q.versY) p.reverse();
          const f = p[2], e = q.versY ? 'l9 -6m-9 6l9 6' : 'l-6 -9m6 9l6 -9'; // pointe de la flèche, sur l'axe où l'on lit
          MEP.svg('path', { d: 'M' + p.map(function (c) { return c.join(' '); }).join('L'), style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, dessin.svg);
          MEP.svg('path', { d: 'M' + f.join(' ') + e, style: 'fill:none;stroke:#1d6b32;stroke-width:4' }, dessin.svg);
        }
      };
    }
  };
  // Dernière question : tracer la droite
  const TRACER = {
    texte: function (q) { return [SITUATIONS[q.famille].tracer(T(q.x), T(q.y)), 'Trace la droite qui représente cette situation.']; },
    dire: function (q) {
      const s = SITUATIONS[q.famille];
      return ['La situation est proportionnelle : elle est représentée par une droite qui passe par l’origine du repère. On place le point qui correspond à ' + T(q.x) + ' ' + s.ux + ' et ' + T(q.y) + ' ' + s.uy + ', puis on trace la droite qui passe par ce point et par l’origine.'];
    },
    figure: function (q, zone, champ) {
      zone.append(champ('quadrillage'));
      return {};
    }
  };
  const passe = function (droite, p) { const c = droite.split(':').map(Number); return 2 * (c[0] * p[0] + c[1] * p[1]) === c[2]; };

  const exo = {
    id: '4N6s1ex8',
    titre: 'Représentations graphiques',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'quadrillage', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    remarques: { vide: function (q) { return q.rang === 0 ? 'Il faut choisir une réponse !' : q.rang === 3 ? 'Il faut tracer une droite !' : 'Il faut écrire une réponse !'; }, ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', origine: 'Ta droite passe par le bon point, mais pas par l’origine du repère !', point: 'Ta droite passe par l’origine du repère, mais pas par le point donné par l’énoncé !' },
    liste: [RECONNAITRE, LIRE, LIRE, TRACER], // q.rang : 0 pour les questions 1 et 2
    // serie : numéro de la question où il n'y a pas proportionnalité, puis les questions 3 à 5
    preparer: function (alea) {
      return [alea.entier(1, 2)].concat(alea.parmi(2, [0, 1, 2, 3]).concat(alea.entier(0, 2)).map(function (f) { const i = alea.entier(0, 5); return { famille: f, cas: i, lu: alea.un(SITUATIONS[f].cas[i][2]) }; }));
    },
    tirer: function (numero, alea, partie) {
      if (numero <= 2) {
        const a = alea.entier(3, 5), b = partie.serie[0] === numero ? 5 * alea.entier(2, 7) : 0, max = b ? Math.floor((80 - b) / 10) : 10, n = [];
        for (let i = 1; i <= max; i++) n.push(i);
        return { rang: 0, a: b ? 10 : a, b: b, x: alea.parmi(3, n).sort(function (u, v) { return u - v; }), pasX: 1, pasY: b || a === 5 ? 10 : 5 };
      }
      const s = partie.serie[numero - 2], c = SITUATIONS[s.famille].cas[s.cas], lu = s.lu;
      return { rang: numero - 2, famille: s.famille, versY: numero === 3, i: lu[0], j: lu[1], pasX: c[0], pasY: c[1], x: lu[0] * c[0], y: lu[1] * c[1] };
    },
    verifier: function (q, r) {
      if (q.rang === 0) return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux';
      if (q.rang < 3) return MEP.n6.verifier(exo, q, r);
      if (!r.figure) return 'vide';
      const o = passe(r.figure, [0, 0]), p = passe(r.figure, [q.i, q.j]);
      return o && p ? 'juste' : p ? 'origine' : o ? 'point' : 'faux';
    },
    solution: function (q) { return q.rang === 0 ? (q.b ? 'alignes' : 'origine') : q.rang < 3 ? MEP.n6.solution(exo, q) : { figure: MEP.ecrireDroite([0, 0], [q.i, q.j]) }; },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return q.rang === 0 ? [['augmente', 'faux'], ['disperses', 'faux']] : q.rang < 3 ? MEP.n6.exemples(exo, q) : []; },
    saisie: function (q) {
      if (q.rang === 0) return { type: 'choix', choix: CHOIX };
      if (q.rang < 3) return MEP.n6.saisie(exo, q);
      return { type: 'quadrillage', colonnes: 10, lignes: 8, repere: repere(q, SITUATIONS[q.famille].x, SITUATIONS[q.famille].y), champs: { figure: { genre: 'droite', etiquette: 'Droite' } } };
    },
    figure: function (q, zone, champ) { return MEP.n6.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Une situation de proportionnalité est représentée par des points alignés avec l’origine du repère. Si les points ne sont pas alignés, ou si leur droite ne passe pas par l’origine, il n’y a pas proportionnalité.'),
        p('Exemple : 200 min de communication coûtent 30 €. Le prix est proportionnel à la durée.'));
      const d = MEP.dessinerQuadrillage(zone, { colonnes: 8, lignes: 4, pasY: 34, titre: 'Droite qui passe par l’origine et par le point 200 min, 30 €', repere: { x: graduations(8, 50), y: graduations(4, 15), titreX: 'Durée (min)', titreY: 'Prix (€)' }, fond: MEP.formes([['segment', [0, 0], [8, 4]], ['point', [4, 2]]]) });
      d.svg.setAttribute('class', 'schema');
      zone.append(liste(['Pour tracer la droite, on place le point : 200 sur l’axe horizontal, 30 sur l’axe vertical. On le joint à l’origine et on prolonge.', 'Pour lire le prix de 300 min, on part de 300 sur l’axe horizontal, on rejoint la droite, puis l’axe vertical : on lit 45 €.', 'Pour lire la durée qui correspond à 15 €, on part de 15 sur l’axe vertical, on rejoint la droite, puis on descend : on lit 100 min.']),
        p('Avant de lire ou de placer, cherche ce que vaut une graduation sur chaque axe.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
