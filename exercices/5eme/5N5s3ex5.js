/*
 * 5N5s3ex5.js — « Mesures et échelles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  // Rectangle : [x, y, largeur, hauteur, nom, rotation, décalage du nom depuis le milieu du premier côté], 30 unités pour 1 cm. Côté horizontal « h », vertical « v ».
  const RECTANGLES = {
    ferme: { ble: [269, 180, 129, 81, 'Blé'], mais: [398, 180, 141, 81, 'Maïs'], betterave: [164, 120, 210, 60, 'Betterave'], avoine: [374, 120, 165, 60, 'Avoine'], luzerne: [164, 180, 105, 81, 'Luzerne'] },
    ecole: { dortoir: [160, 90, 60, 75, 'Dortoir', 0, [0, -16]], cantine: [220, 90, 117, 75, 'Cantine'], cour: [337, 90, 204, 108, 'Cour'], classe: [160, 165, 177, 99, 'Classe'], preau: [337, 198, 204, 66, 'Préau'] },
    chemise: { buste: [100, 90, 90, 135, 'Buste'], manche: [270, 110, 132, 24, 'Manche', 12, [0, 58]], pochette: [500, 110, 18, 24, 'Pochette', 0, [62, 12]], col: [470, 210, 75, 24, 'Col', 0, [66, 12]] }
  };
  const VILLES = {
    commune: { P: [269.23, 189.89, 'Le Port', [-48, 4]], H: [332.03, 125.42, 'Ville Haute', [0, -20]], E: [411.77, 169.41, 'Penhoët', [8, -22]], N: [544.74, 206.31, 'Saint-Nicolas', [66, -14]], L: [346.45, 246.92, 'La Boucle', [-34, 22]], V: [552.77, 286.05, 'Ville Basse', [58, 16]] },
    region: { N: [219.33, 157.38, 'Port Nord', [-56, 0]], B: [403.64, 132.37, 'Boisville', [0, -22]], C: [355.33, 204.72, 'Centreville', [66, 14]], K: [534.27, 151.34, 'Campaville', [62, 0]], V: [494.9, 283.6, 'Basseville', [62, 6]], S: [226.52, 233.58, 'Port Sud', [-50, 6]] }
  };
  const ROUTES = {
    commune: [['P', 'H', 150], ['P', 'E', 240], ['P', 'N', 460], ['P', 'L', 160], ['H', 'V', 455], ['E', 'N', 230], ['E', 'V', 305], ['L', 'V', 350]],
    region: [['N', 'B', 12400], ['N', 'C', 9600], ['N', 'K', 21000], ['S', 'V', 18200], ['S', 'C', 8800], ['S', 'B', 13600], ['B', 'C', 5800], ['B', 'K', 8800], ['V', 'K', 9200]]
  };
  // reel : longueur réelle en centièmes de l'unité u ; k : centimètres dans l'unité
  const PLANS = [
    { plan: 'ferme', n: 2000, u: 'm', k: 100, titre: 'Voici le plan des champs d’un agriculteur', cotes: [['ble', 'h', 'la longueur réelle du champ de blé', 8600], ['mais', 'v', 'la largeur réelle du champ de maïs', 5400], ['betterave', 'h', 'la longueur réelle du champ de betteraves', 14000], ['avoine', 'v', 'la largeur réelle du champ d’avoine', 4000], ['luzerne', 'h', 'la longueur réelle du champ de luzerne', 7000]] },
    { plan: 'ecole', n: 500, u: 'm', k: 100, titre: 'Voici le plan d’une école', cotes: [['preau', 'h', 'la longueur réelle du préau', 3400], ['dortoir', 'h', 'la largeur réelle du dortoir', 1000], ['cour', 'h', 'la longueur réelle de la cour', 3400], ['cantine', 'v', 'la largeur réelle de la cantine', 1250], ['classe', 'h', 'la longueur réelle de la classe', 2950]] },
    { plan: 'chemise', n: 20, u: 'cm', k: 1, titre: 'Voici le patron d’une chemise, c’est-à-dire le plan des morceaux de tissu à couper', cotes: [['manche', 'h', 'la longueur réelle de la manche', 8800], ['manche', 'v', 'la largeur réelle de la manche', 1600], ['pochette', 'h', 'la largeur réelle de la pochette', 1200], ['pochette', 'v', 'la hauteur réelle de la pochette', 1600], ['buste', 'v', 'la hauteur réelle du buste', 9000], ['col', 'v', 'la hauteur réelle du col', 1600]] },
    { plan: 'commune', n: 50000, u: 'km', k: 100000, titre: 'Voici la carte d’une commune' },
    { plan: 'region', n: 2000000, u: 'km', k: 100000, titre: 'Voici la carte d’une région' }
  ];
  const coins = function (r) { // coins d'un rectangle, tourné autour du premier
    const geo = MEP.geo, a = [r[0], r[1]], c = r[5] || 0, b = geo.polaire(a, r[2], c), d = geo.polaire(a, r[3], c + 90);
    return [a, b, [b[0] + d[0] - a[0], b[1] + d[1] - a[1]], d];
  };

  // Très petits objets agrandis. long : longueurs possibles sur le dessin (cm) ; reel : longueurs réelles possibles, [entier, rang] pour MEP.decimal ; u : unité du réel
  const MICRO = [[1, 2], [2, 2], [5, 2], [1, 3], [2, 3], [5, 3], [1, 4]], PETIT = [[1, 2], [2, 2], [5, 2], [1, 1], [2, 1], [5, 1], [25, 2]];
  const libre = function (points) { return { type: 'libre', points: points }; };
  const ellipse = function (x, y, a, b) { const l = []; for (let i = 0; i <= 48; i++) l.push([x + a * Math.cos(i * Math.PI / 24), y + b * Math.sin(i * Math.PI / 24)]); return libre(l); };
  // Cote : segment à mesurer, avec un petit trait à chaque bout.
  const cote = function (a, b, nom) { const v = a[0] === b[0]; return [MEP.mesurer6N5.segment(a, b, nom, v ? [58, 0] : [0, 24])].concat([a, b].map(function (p) { return MEP.mesurer6N5.segment(v ? [p[0] - 9, p[1]] : [p[0], p[1] - 9], v ? [p[0] + 9, p[1]] : [p[0], p[1] + 9]); })); };
  const AGRANDIS = [
    { long: [2, 5], reel: MICRO, u: 'cm', dit: function () { return 'Sur un dessin d’un livre de SVT, on peut voir cette légende.'; }, a: [240, 180], dessin: function (a, b, nom) { return cote(a, b, nom); } },
    { long: [5], reel: MICRO, u: 'cm', dit: function (v) { return 'Voici la représentation d’un cube de ' + v + ' cm de côté.'; }, a: [240, 100],
      dessin: function (a, b) { // face avant : un carré ; arêtes cachées en tirets
        const s = MEP.mesurer6N5.segment, k = [a, b, [b[0], b[1] + 150], [a[0], a[1] + 150]], f = k.map(function (c) { return [c[0] + 40, c[1] - 30]; });
        const tirets = function (d, e) { const l = [], n = Math.round(MEP.geo.distance(d, e) / 7) | 1; for (let i = 0; i < n; i += 2) l.push(s([d[0] + (e[0] - d[0]) * i / n, d[1] + (e[1] - d[1]) * i / n], [d[0] + (e[0] - d[0]) * (i + 1) / n, d[1] + (e[1] - d[1]) * (i + 1) / n])); return l; };
        return k.map(function (c, i) { return s(c, k[(i + 1) % 4]); }).concat(s(k[0], f[0]), s(k[1], f[1]), s(k[2], f[2]), s(f[0], f[1]), s(f[1], f[2]), tirets(f[2], f[3]), tirets(f[3], f[0]), tirets(k[3], f[3]));
      } },
    { long: [2, 8], reel: PETIT, u: 'cm', dit: function () { return 'Voici le schéma d’une graine. Sa longueur réelle est écrite sous le dessin.'; }, a: [230, 230],
      dessin: function (a, b, nom) { const L = b[0] - a[0], l = []; for (let i = 0; i <= 48; i++) { const t = i * Math.PI / 24; l.push([a[0] + L / 2 - L / 2 * Math.cos(t), 140 + L * .26 * Math.sin(t) * (1 + .35 * Math.cos(t))]); } return [libre(l)].concat(cote(a, b, nom)); } },
    { long: [4], reel: PETIT, u: 'cm', dit: function () { return 'Voici le dessin d’un insecte. Sa longueur réelle est écrite sous le dessin.'; }, a: [260, 260],
      dessin: function (a, b, nom) { // tête, thorax, abdomen, six pattes, deux antennes
        const x = a[0], y = 150, pattes = [];
        [[50, -18], [62, 0], [74, 18]].forEach(function (c) { [-1, 1].forEach(function (s) { pattes.push(libre([[x + c[0], y + s * 15], [x + c[0] + c[1], y + s * 40], [x + c[0] + 1.7 * c[1], y + s * 62]])); }); });
        return [ellipse(x + 26, y, 12, 12), ellipse(x + 56, y, 18, 16), ellipse(x + 97, y, 23, 18), libre([[x + 18, y - 9], [x + 8, y - 18], [x, y - 20]]), libre([[x + 18, y + 9], [x + 8, y + 18], [x, y + 20]])].concat(pattes, cote(a, b, nom));
      } },
    { long: [5], reel: PETIT, u: 'mm', dit: function (v) { return 'Voici un fil vu au microscope. Ce fil a la forme d’un cylindre de ' + v + ' mm de diamètre.'; }, a: [300, 110], vertical: true,
      dessin: function (a, b) {
        const s = MEP.mesurer6N5.segment, bord = function (x) { const l = []; for (let i = 0; i <= 24; i++) l.push([x + 12 * Math.sin(i * Math.PI / 12), a[1] + i * 150 / 24]); return libre(l); };
        return [s([120, a[1]], [600, a[1]]), s([120, b[1]], [600, b[1]]), bord(120), bord(600)].concat(cote(a, b, 'diamètre'));
      } }
  ];

  const exo = {
    id: '5N5s3ex5',
    titre: 'Mesures et échelles',
    essais: 2,
    modules: ['nombres', 'champs', 'instruments', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/6N5mesurer'],
    styles: ['instruments'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', voisin: 'Faux, mais tu es proche ! Place bien le zéro de la règle et mesure au millimètre près.' },
    tirer: function (numero, alea) {
      if (numero > 5) {
        const g = AGRANDIS[numero - 6], n = alea.un(g.long);
        return { rang: numero - 1, a: g.a, b: g.vertical ? [g.a[0], g.a[1] + 30 * n] : [g.a[0] + 30 * n, g.a[1]], long: n, vrai: alea.un(g.reel) };
      }
      const s = PLANS[numero - 1];
      if (s.cotes) {
        const i = alea.entier(0, s.cotes.length - 1), c = s.cotes[i], p = coins(RECTANGLES[s.plan][c[0]]);
        return { rang: numero - 1, a: p[0], b: p[c[1] === 'h' ? 1 : 3], quoi: c[2], reel: c[3] };
      }
      const r = alea.un(ROUTES[s.plan]), v = VILLES[s.plan], de = v[r[0]], a = v[r[1]];
      return { rang: numero - 1, a: de.slice(0, 2), b: a.slice(0, 2), quoi: 'la distance réelle, en ligne droite, entre ' + de[2] + ' et ' + a[2], reel: r[2] };
    },
    // Longueur réelle, ou échelle d'un dessin agrandi ; mm : ce que vaut un millimètre du plan dans la réponse.
    reel: function (q) { return q.vrai ? exo.mm(q).fois(10 * q.long) : MEP.decimal(q.reel, 2); },
    mm: function (q) {
      if (q.vrai) return MEP.nb(AGRANDIS[q.rang - 5].u === 'mm' ? 1 : MEP.decimal(1, 1)).divise(MEP.decimal(q.vrai[0], q.vrai[1]));
      return MEP.nb(PLANS[q.rang].n).divise(10 * PLANS[q.rang].k);
    },
    verifier: function (q, r) {
      const code = MEP.mesurer6N5.verifier(q, r, exo.reel(q));
      if (code !== 'faux') return code;
      const ecart = MEP.nb(r.texte).moins(exo.reel(q)), mm = exo.mm(q);
      return ecart.compare(mm) <= 0 && ecart.plus(mm).compare(0) >= 0 ? 'voisin' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.reel(q)); },
    etapes: function (q) { return MEP.mesurer6N5.etapes(q); },
    explication: function (q) {
      if (q.vrai) {
        const g = AGRANDIS[q.rang - 5], v = T(MEP.decimal(q.vrai[0], q.vrai[1])), n = g.u === 'mm' ? 10 * q.long : q.long;
        return MEP.problemes6N5.blocs(['Sur le dessin, on mesure ' + q.long + ' cm' + (g.u === 'mm' ? ', donc ' + n + ' mm' : '') + '. La longueur réelle est ' + v + ' ' + g.u + '.', 'On divise la longueur du dessin par la longueur réelle, dans la même unité : ' + n + ' ÷ ' + v + ' = ' + T(exo.reel(q)) + '. L’échelle est ' + T(exo.reel(q)) + '.']);
      }
      const s = PLANS[q.rang], l = MEP.decimal(MEP.mesurer6N5.millimetres(q), 1), un = MEP.nb(s.n).divise(s.k);
      return MEP.problemes6N5.blocs(['Sur le plan, on mesure ' + T(l) + ' cm. 1 cm sur le plan représente ' + T(s.n) + ' cm' + (s.u === 'cm' ? '' : ', donc ' + T(un) + ' ' + s.u) + '.', 'Distance réelle : ' + T(l) + ' × ' + T(un) + ' = ' + T(exo.reel(q)) + ', donc ' + T(exo.reel(q)) + ' ' + s.u + '.']);
    },
    consigne: function (q, champ) {
      const s = PLANS[q.rang], p = MEP.problemes6N5.p;
      if (q.vrai) return [p(AGRANDIS[q.rang - 5].dit(T(MEP.decimal(q.vrai[0], q.vrai[1])))), p('Quelle est l’échelle du dessin ? Utilise la règle pour la trouver.'), p('Réponse : {reponse}', champ)];
      return [p([s.titre + ', à l’échelle ', MEP.fractions.fr(1, s.n), '.']), p('Utilise la règle pour trouver ' + q.quoi + '.'), p('Réponse : {reponse} ' + s.u, champ)];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8 },
    figure: function (q, zone) {
      const s = PLANS[q.rang], segment = MEP.mesurer6N5.segment, objets = [];
      if (q.vrai) return MEP.mesurer6N5.figure(exo, q, zone, AGRANDIS[q.rang - 5].dessin(q.a, q.b, T(MEP.decimal(q.vrai[0], q.vrai[1])) + ' cm'));
      if (s.cotes) Object.keys(RECTANGLES[s.plan]).forEach(function (n) {
        const r = RECTANGLES[s.plan][n], p = coins(r); // le nom est porté par le premier côté, décalé vers le milieu du rectangle
        p.forEach(function (c, i) { objets.push(segment(c, p[(i + 1) % 4], i ? '' : r[4], r[6] || [0, r[3] / 2])); });
      });
      else {
        ROUTES[s.plan].forEach(function (r) { objets.push(segment(VILLES[s.plan][r[0]].slice(0, 2), VILLES[s.plan][r[1]].slice(0, 2))); });
        Object.keys(VILLES[s.plan]).forEach(function (n) { const v = VILLES[s.plan][n]; objets.push({ type: 'point', p: v.slice(0, 2), nom: v[2], lettre: v[3] }); });
      }
      return MEP.mesurer6N5.figure(exo, q, zone, objets);
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Repère d’abord sur le plan la longueur demandée. La longueur d’un rectangle est son plus grand côté, la largeur est son plus petit côté.'), p('Pour mesurer, place le zéro de la règle sur une extrémité, puis tourne la règle pour que son bord gradué passe par l’autre extrémité.'),
        p(['Exemple : à l’échelle ', MEP.fractions.fr(1, 300), ', on mesure 5 cm.']), liste(['1 cm sur le plan représente 300 cm, donc 3 m.', '5 × 3 = 15 : la distance réelle est 15 m.']), p('Quand le dessin est plus grand que l’objet, l’échelle est un nombre plus grand que 1. Exemple : un grain de sable de 0,2 cm est dessiné avec une longueur de 6 cm. 6 ÷ 0,2 = 30 : l’échelle est 30.'), p('Rappel : 1 m = 100 cm, 1 km = 100 000 cm et 1 cm = 10 mm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
