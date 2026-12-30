/*
 * 5N5s1ex3.js — « Proportionnalité ou pas ? »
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
  const d = function (n, r) { return MEP.decimal(n, r); };
  // Quotient exact, ou « environ » et la valeur au centième.
  const Q = function (a, b) { const e = MEP.nb(a).divise(b); return e && /^\d+(,\d{1,2})?$/.test(T(e)) ? T(e).replace(/,(\d)$/, ',$10') : 'environ ' + d(Math.floor((200 * a + b) / (2 * b)), 2).texte(2); };
  const OUI_NON = function () { return [['oui', 'OUI'], ['non', 'NON']]; };
  const croissant = function (l) { return l.sort(function (a, b) { return a - b; }); };
  // Trois points d'un tableau : abscisses de 0 à 10, huit graduations de pas en ordonnée.
  const graphique = function (q, zone, titreX, titreY) {
    const x = [], y = [];
    for (let i = 0; i <= 10; i++) x.push(String(i));
    for (let j = 0; j <= 8; j++) y.push(String(j * q.pas));
    const dessin = MEP.dessinerQuadrillage(zone, { colonnes: 10, lignes: 8, repere: { x: x, y: y, titreX: titreX, titreY: titreY },
      titre: 'Graphique. Points : ' + q.x.map(function (v, i) { return '(' + v + ' ; ' + q.y[i] + ')'; }).join(', '),
      fond: MEP.formes(q.x.map(function (v, i) { return ['point', [v, q.y[i] / q.pas]]; })) });
    // À la correction : droite qui joint l'origine au dernier point.
    return { corriger: function () { MEP.svg('path', { d: 'M' + dessin.place(0, 0).join(' ') + 'L' + dessin.place(q.x[2], q.y[2] / q.pas).join(' '), style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, dessin.svg); } };
  };
  const tableau = function (l1, v1, l2, v2) { return MEP.tableauDonnees([[l1].concat(v1.map(T)), [l2].concat(v2.map(T))], { entetes: 'colonne' }); };

  const PROBLEMES = [
    { // k euros par objet
      tirer: function (alea) { const k = alea.entier(1, 10), pas = k > 4 ? 10 : k > 2 ? 5 : k > 1 ? 2 : 1, x = croissant(alea.parmi(3, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (v) { return v * k <= 8 * pas; }))); return { k: k, x: x, y: x.map(function (v) { return v * k; }), pas: pas }; },
      texte: function (q) { return ['Le tableau et le graphique donnent le prix de plusieurs lots d’objets.', tableau('Nombre d’objets', q.x, 'Prix (€)', q.y), 'Dans ce tableau, le prix est-il proportionnel au nombre d’objets ?']; },
      choix: OUI_NON, bonne: function () { return 'oui'; },
      dire: function (q) { return ['Oui. Sur le graphique, les points sont alignés avec l’origine du repère : la droite en pointillés passe par tous les points.', 'Dans le tableau, on passe toujours de la première ligne à la seconde en multipliant par ' + q.k + ' : ' + q.x.map(function (v, i) { return v + ' × ' + q.k + ' = ' + q.y[i]; }).join(' ; ') + '.']; },
      figure: function (q, zone) { return graphique(q, zone, 'Nombre d’objets', 'Prix (€)'); }
    },
    { // 10 € par heure, plus c euros de prise en charge
      tirer: function (alea) { const c = 5 * alea.entier(2, 7), x = croissant(alea.parmi(3, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (v) { return 10 * v + c <= 80; }))); return { c: c, x: x, y: x.map(function (v) { return 10 * v + c; }), pas: 10 }; },
      texte: function (q) { return ['Le tableau et le graphique donnent le prix à payer pour louer un outil.', tableau('Durée (h)', q.x, 'Prix (€)', q.y), 'Dans ce tableau, le prix est-il proportionnel à la durée de location ?']; },
      choix: OUI_NON, bonne: function () { return 'non'; },
      dire: function (q) { return ['Non. Sur le graphique, les points ne sont pas alignés avec l’origine du repère : la droite en pointillés ne passe pas par tous les points.', 'Dans le tableau, on ne multiplie pas toujours par le même nombre. Si on loue l’outil ' + q.x[0] + ' h, chaque heure revient à ' + Q(q.y[0], q.x[0]) + ' € ; pour ' + q.x[2] + ' h, chaque heure revient à ' + Q(q.y[2], q.x[2]) + ' €.']; },
      figure: function (q, zone) { return graphique(q, zone, 'Durée (h)', 'Prix (€)'); }
    },
    {
      tirer: function (alea) { const k = alea.entier(2, 9), x = croissant(alea.parmi(3, [2, 3, 4, 5, 6, 7, 8, 9, 10])); return { k: k, x: x, y: x.map(function (v) { return v * k; }) }; },
      texte: function (q) { return ['Le tableau donne le volume total de plusieurs cubes.', tableau('Volume (cm³)', q.y, 'Nombre de cubes', q.x), 'Dans ce tableau, le volume est-il proportionnel au nombre de cubes ?']; },
      choix: OUI_NON, bonne: function () { return 'oui'; },
      dire: function (q) { return 'Oui. On passe toujours de la seconde ligne à la première en multipliant par ' + q.k + ' : ' + q.x.map(function (v, i) { return v + ' × ' + q.k + ' = ' + q.y[i]; }).join(' ; ') + '. Le coefficient de proportionnalité est ' + q.k + '.'; }
    },
    { // surfaces en dixièmes d'hectare ; 64, 63, puis 64 tonnes par hectare
      tirer: function (alea) { return { s: croissant(alea.parmi(3, [0, 1, 2, 3, 4, 5].map(function (i) { return alea.entier(50 * i + 5, 50 * i + 49); }))) }; },
      texte: function (q) { return ['Un agriculteur note la surface de trois champs et la masse de betteraves à sucre récoltée.', tableau('Surface (ha)', q.s.map(function (s) { return d(s, 1); }), 'Production (t)', q.s.map(function (s, i) { return d(s * (i === 1 ? 63 : 64), 1); })), 'Dans ce tableau, la production est-elle proportionnelle à la surface ?']; },
      choix: OUI_NON, bonne: function () { return 'non'; },
      dire: function (q) { return 'Non. On divise chaque production par la surface : ' + q.s.map(function (s, i) { const r = i === 1 ? 63 : 64; return T(d(s * r, 1)) + ' ÷ ' + T(d(s, 1)) + ' = ' + r; }).join(' ; ') + '. On ne trouve pas toujours le même nombre : la production n’est pas proportionnelle à la surface.'; }
    },
    { // durées de 1,5 h, 4,5 h et 7,5 h ; k demi-kilomètres, 3k et 5k demi-kilomètres
      tirer: function (alea) { return { k: alea.un([4, 5, 6, 8]), ordre: alea.melange([1, 3, 5]) }; },
      texte: function (q) { return ['Le tableau donne la distance parcourue par un randonneur en montagne et la durée de sa marche.', tableau('Distance (km)', q.ordre.map(function (n) { return d(5 * q.k * n, 1); }), 'Durée (h)', q.ordre.map(function (n) { return d(15 * n, 1); })), 'Dans ce tableau, la distance est-elle proportionnelle à la durée ?']; },
      choix: OUI_NON, bonne: function () { return 'oui'; },
      dire: function (q) { const c = T(MEP.nb(3).divise(q.k)); return ['Oui. On divise chaque durée par la distance : ' + q.ordre.map(function (n) { return T(d(15 * n, 1)) + ' ÷ ' + T(d(5 * q.k * n, 1)) + ' = ' + c; }).join(' ; ') + '. On trouve toujours ' + c + ' : on passe de la distance à la durée en multipliant par ' + c + '.', 'Autre façon : 4,5 h et 7,5 h, c’est 3 fois et 5 fois 1,5 h. Les distances sont aussi 3 fois et 5 fois plus grandes.']; }
    }
  ];

  const exo = {
    id: '5N5s1ex3',
    titre: 'Proportionnalité ou pas ?',
    questions: 5,
    modules: ['champs', 'choix', 'nombres', 'quadrillage', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 2 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut donner une réponse !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    preparer: function (alea) { return alea.melange([0, 1]); }, // les deux graphiques viennent dans un ordre au hasard
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero < 3 ? partie.serie[numero - 1] : numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Avec un tableau : cherche si l’on passe toujours de la première ligne à la seconde en multipliant par le même nombre.'),
        MEP.tableauDonnees([['Masse (kg)', '2', '5', '8'], ['Prix (€)', '5', '12,50', '18']], { entetes: 'colonne' }),
        liste(['5 ÷ 2 = 2,5', '12,50 ÷ 5 = 2,5', '18 ÷ 8 = 2,25 : ce n’est pas le même nombre. Ce tableau n’est pas un tableau de proportionnalité.']),
        p('Avec un graphique : deux grandeurs sont proportionnelles quand les points sont alignés avec l’origine du repère, là où les deux axes marquent 0.'),
        p('Il faut vérifier toutes les colonnes du tableau, et pas seulement deux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
