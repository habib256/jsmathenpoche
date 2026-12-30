/*
 * 4G5s6ex4.js — « Variations d’aires ou de volumes »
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
    id: '4G5s6ex4',
    titre: 'Variations d’aires ou de volumes',
    questions: 5,
    essais: 1,
    modules: ['nombres', 'nombres-reels', 'figures', 'champs', 'formules', 'choix', 'figure-dynamique', 'exercices/communs/4G5s4volumes'],
    remarques: { releves: 'Il faut cinq relevés différents !', choix: 'Il faut répondre par oui ou par non !' },
    messages: { faux: 'Non !' },
    // grandeur réglée : bornes et départs ; fixe : l'autre dimension. Tout est en dixièmes de centimètre.
    CAS: {
      1: { solide: 'cone', regle: 'h', nom: 'Hauteur', de: 15, a: 75, fixe: 'r', entre: [30, 45], oui: true, quoi: 'Le volume d’un cône', de2: 'à sa hauteur, son rayon étant fixe' },
      2: { solide: 'cone', regle: 'r', nom: 'Rayon', de: 10, a: 45, fixe: 'h', entre: [60, 75], oui: false, quoi: 'Le volume d’un cône', de2: 'à son rayon, sa hauteur étant fixe' },
      3: { solide: 'pyramide', regle: 'h', nom: 'Hauteur', de: 15, a: 75, fixe: 'c', entre: [50, 90], oui: true, quoi: 'Le volume d’une pyramide à base carrée', de2: 'à sa hauteur, sa base étant fixe' },
      4: { solide: 'pyramide', regle: 'c', nom: 'Côté', de: 20, a: 90, fixe: 'h', entre: [60, 75], oui: false, quoi: 'Le volume d’une pyramide à base carrée', de2: 'au côté de sa base, sa hauteur étant fixe' },
      5: { solide: 'cone', regle: 'h', nom: 'Hauteur', de: 15, a: 75, fixe: 'r', entre: [30, 45], oui: false, aire: true, quoi: 'L’aire totale d’un cône', de2: 'à sa hauteur, son rayon étant fixe' }
    },
    preparer: function (alea) { return { cas: [1].concat(alea.melange([2, 3, 4, 5])) }; },
    tirer: function (numero, alea, partie) {
      const n = partie.serie.cas[numero - 1], k = exo.CAS[n];
      return { cas: n, fixe: alea.entier(k.entre[0], k.entre[1]), depart: alea.entier(k.de + 5, k.a - 5) };
    },
    // Écriture exacte de la mesure pour des dimensions en texte.
    mesure: function (q, r) {
      const k = exo.CAS[q.cas], f = MEP.saisi(MEP.decimal(q.fixe, 1)), h = k.regle === 'h' ? r : f, b = k.regle === 'h' ? f : r;
      return k.aire ? 'π×' + b + '²+π×' + b + '×√(' + b + '²+' + h + '²)' : (k.solide === 'cone' ? 'π×' : '') + b + '²×' + h + '/3';
    },
    unite: function (q) { return exo.CAS[q.cas].aire ? 'cm²' : 'cm³'; },
    reglage: function (q) {
      const k = exo.CAS[q.cas], g = {}, nomM = k.aire ? 'Aire totale' : 'Volume', f = q.fixe / 10;
      const calcul = function (x) { const h = k.regle === 'h' ? x : f, b = k.regle === 'h' ? f : x; return k.aire ? Math.PI * b * (b + Math.hypot(b, h)) : (k.solide === 'cone' ? Math.PI : 1) * b * b * h / 3; }; // tracé du graphique seulement
      g[k.regle] = { nom: k.nom, min: k.de / 10, max: k.a / 10, pas: .1, initial: q.depart / 10, unite: 'cm' };
      const haut = calcul(k.a / 10), pas = [10, 20, 50, 100].filter(function (p) { return haut / p <= 6; })[0] || 100;
      return {
        type: 'figure-dynamique:reglage', grandeurs: g,
        mesures: [{ nom: nomM, calcul: function (v) { return exo.mesure(q, MEP.saisi(v[k.regle])); }, unite: exo.unite(q) }],
        dessin: function (v, zone) { const o = {}; o[k.regle] = v[k.regle]; o[k.fixe] = f; exo[k.solide](zone, o); },
        releves: { min: 5, max: 5, colonnes: [k.regle, nomM], entetes: [k.nom + ' (en cm)', nomM + ' (en ' + exo.unite(q) + ')'],
          graphique: { x: { min: 0, max: k.a / 10 + .5, pas: 1, nom: k.nom + ' (en cm)' }, y: { min: 0, max: Math.ceil(haut / pas) * pas, pas: pas, nom: nomM + ' (en ' + exo.unite(q) + ')' }, courbe: [['courbe', calcul, { de: k.de / 10, a: k.a / 10 }]] } }
      };
    },
    trait: function (g, d, o) { return MEP.svg('path', Object.assign({ d: d, fill: 'none', stroke: '#1c2733', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, o), g); },
    texte: function (g, x, y, t) { MEP.svg('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': 20, fill: '#1c2733', 'class': 'halo-blanc' }, g).textContent = t; },
    // Dessins à l'échelle : 40 unités pour 1 cm. Le sol reste en place, la dimension réglée change.
    cone: function (g, v) {
      const X = 360, Y = 350, R = 40 * v.r, H = 40 * v.h, e = .24 * R, y = Y - e * e / H, x = R * Math.sqrt(1 - e * e / H / H), T = exo.trait;
      T(g, 'M' + (X - x) + ' ' + y + 'L' + X + ' ' + (Y - H) + 'L' + (X + x) + ' ' + y + 'A' + R + ' ' + e + ' 0 1 1 ' + (X - x) + ' ' + y, { fill: '#e6f0f8' });
      T(g, 'M' + (X - x) + ' ' + y + 'A' + R + ' ' + e + ' 0 0 1 ' + (X + x) + ' ' + y, { 'stroke-dasharray': '7 6', 'stroke-width': 1.8 });
      T(g, 'M' + X + ' ' + (Y - H) + 'V' + Y + 'H' + (X + R), { 'stroke-dasharray': '7 6', 'stroke-width': 1.8 });
      T(g, 'M' + X + ' ' + (Y - 12) + 'h12v12', { stroke: '#7a1010', 'stroke-width': 1.8 });
      exo.texte(g, X, Y - H - 10, 'S');
      exo.texte(g, X - 14, Y + 6, 'O');
      exo.texte(g, X + R + 14, Y + 6, 'A');
    },
    pyramide: function (g, v) {
      const X = 360, Y = 345, c = 34 * v.c, H = 40 * v.h, a = .3 * c, b = .2 * c, P = [[X - c / 2 - a / 2, Y + b / 2], [X + c / 2 - a / 2, Y + b / 2], [X + c / 2 + a / 2, Y - b / 2], [X - c / 2 + a / 2, Y - b / 2]], S = [X, Y - H], T = exo.trait;
      const l = function (p) { return p.map(function (m) { return m.join(' '); }).join('L'); }, tirets = { 'stroke-dasharray': '7 6', 'stroke-width': 1.8 };
      T(g, 'M' + l([P[0], P[1], P[2], S]) + 'Z', { fill: '#e6f0f8' });
      T(g, 'M' + l([P[1], S]));
      T(g, 'M' + l([P[0], P[3], P[2]]) + 'M' + l([P[3], S]) + 'M' + l([S, [X, Y]]), tirets);
      exo.texte(g, S[0], S[1] - 10, 'S');
      ['A', 'B', 'C', 'D'].forEach(function (n, i) { exo.texte(g, P[i][0] + [-14, 12, 14, -12][i], P[i][1] + [12, 20, 6, -6][i], n); });
      exo.texte(g, X + 14, Y + 6, 'H');
    },
    verifier: function (q, r) { return !r || MEP.verifierReleves(r.releves, 5) !== 'juste' ? 'releves' : !r.prop ? 'choix' : (r.prop === 'oui') === exo.CAS[q.cas].oui ? 'juste' : 'faux'; },
    fautes: function (q, r) { return r && r.prop && (r.prop === 'oui') !== exo.CAS[q.cas].oui ? ['prop'] : []; },
    solution: function (q) {
      const k = exo.CAS[q.cas], s = { prop: k.oui ? 'oui' : 'non' };
      s[k.regle] = '4'; // le réglage reste sur le dernier relevé montré
      s.releves = MEP.releverFigure(exo.reglage(q), [20, 25, 30, 35, 40].map(function (n) { const v = {}; v[k.regle] = n / 10; return v; }));
      return s;
    },
    saisie: function (q) { return [exo.reglage(q), { type: 'choix', groupes: { prop: { choix: [['oui', 'Oui'], ['non', 'Non']], etiquette: 'Proportionnalité' } } }]; },
    consigne: function (q, champ) {
      const k = exo.CAS[q.cas], p = MEP.volumes4G5.p;
      return [p('Donne cinq valeurs différentes ' + { h: 'à la hauteur', r: 'au rayon', c: 'au côté de la base' }[k.regle] + (k.solide === 'cone' ? ' de ce cône' : ' de cette pyramide à base carrée') + ' et fais un relevé chaque fois. Observe comment varie ' + (k.aire ? 'son aire totale' : 'son volume') + ' (arrondi' + (k.aire ? 'e' : '') + ' à 0,1 ' + exo.unite(q) + ').'),
        p({ r: 'Le rayon [OA] mesure toujours ', h: 'La hauteur mesure toujours ', c: 'Le côté [AB] de la base mesure toujours ' }[k.fixe] + MEP.decimal(q.fixe, 1).texte() + ' cm.'), p(k.quoi + ' est-' + (k.aire ? 'elle' : 'il') + ' proportionnel' + (k.aire ? 'le ' : ' ') + k.de2 + ' ?'), champ('prop')];
    },
    figure: function (q, zone, champ) { zone.append(champ('reglage'), champ('releves')); },
    explication: function (q) {
      const k = exo.CAS[q.cas];
      return MEP.volumes4G5.blocs(k.oui ? ['Oui : le volume s’obtient en multipliant la hauteur par un nombre fixe, l’aire de la base divisée par 3.', 'Si la hauteur double, le volume double. Les points du graphique sont alignés avec l’origine.']
        : k.aire ? ['Non : les points du graphique ne sont pas alignés avec l’origine.', 'Si la hauteur double, l’aire latérale ne double pas et l’aire de la base ne change pas.']
        : ['Non : l’aire de la base dépend du carré ' + (k.regle === 'r' ? 'du rayon' : 'du côté') + '.', 'Si ' + (k.regle === 'r' ? 'le rayon' : 'le côté') + ' double, le volume est multiplié par 4. Les points du graphique ne sont pas alignés avec l’origine.']);
    },
    aide: function (zone) {
      const p = MEP.volumes4G5.p;
      zone.append(p('Deux grandeurs sont proportionnelles si l’une s’obtient en multipliant l’autre toujours par le même nombre.'), p('Dans le tableau : si une valeur double, l’autre double-t-elle aussi ? Choisis par exemple 2 cm, puis 4 cm. Les nombres sont arrondis : un petit écart est normal.'), p('Sur le graphique : les points sont-ils alignés avec l’origine du repère ?'), p('Exemple : le périmètre d’un carré est proportionnel à son côté (on multiplie toujours par 4). Son aire ne l’est pas : un côté de 2 cm donne 4 cm², un côté de 4 cm donne 16 cm².'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
