/*
 * 5G5s4ex4.js — « Angles et inconnues »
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
    id: '5G5s4ex4',
    titre: 'Angles et inconnues',
    questions: 5,
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    messages: { faux: 'Faux !' },
    // a : angle connu ; parts : nombre de x de chaque angle (0 pour a) ; total : somme des angles marqués.
    tirer: function (numero, alea) {
      const i = alea.entier(0, 5), a = [27 + 3 * i, 84 + 4 * i, 44 + 4 * i, 0, 0][numero - 1], pose = MEP.angles5.pose(alea);
      return Object.assign({ numero: numero, a: a, pose: pose }, [{ total: 90, x: (90 - a) / 3, parts: [1, 0, 2] }, { total: 180, x: (180 - a) / 4, parts: [1, 0, 3] }, { total: 180, x: (180 - a) / 4, parts: [1, 3, 0] },
        { total: 180, x: 36, parts: [1, 2, 2] }, { total: 90, x: 18, parts: [2, 3] }][numero - 1]);
    },
    solution: function (q) { return String(q.x); },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.x ? 'juste' : 'faux'; },
    exemples: function (q) { return [[String(q.x + 1), 'faux'], [String(2 * q.x), 'faux']]; },
    ecrire: function (n) { return n === 1 ? 'x' : n + 'x'; },
    explication: function (q) {
      const h = MEP.html, e = exo.ecrire, tous = q.parts.reduce(function (s, n) { return s + n; }, 0), gauche = q.parts.map(function (n) { return n ? e(n) : String(q.a); }).join(' + ');
      const debut = ['Les trois angles forment un angle droit, donc :', 'Les trois angles forment un angle plat, donc :', 'La somme des angles d’un triangle est 180°, donc :', 'Le triangle est isocèle : l’autre angle à la base mesure aussi 2x. La somme des angles est 180°, donc :', 'Le triangle est rectangle : la somme des deux autres angles est 90°, donc :'][q.numero - 1];
      const l = [gauche + ' = ' + q.total].concat(q.a ? [e(tous) + ' + ' + q.a + ' = ' + q.total, e(tous) + ' = ' + q.total + ' − ' + q.a] : [], [e(tous) + ' = ' + (q.total - q.a), 'x = ' + (q.total - q.a) + ' ÷ ' + tous, 'x = ' + q.x]);
      return [debut].concat(l.map(function (t) { return h('span', { style: 'display:block' }, t); }));
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Calcule la valeur de x, sachant que 2x veut dire 2 × x.'), MEP.html('p', {}, ['x = ', champ('reponse'), '°'])]; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Valeur de x, en degrés' },
    figure: function (q, zone) {
      const A = MEP.angles5, svg = A.feuille(zone, 640, 370, ['Angle droit partagé en trois', 'Angle plat partagé en trois', 'Triangle', 'Triangle isocèle', 'Triangle rectangle'][q.numero - 1] + ' ; angles : ' + q.parts.map(function (n) { return n ? exo.ecrire(n) : q.a + '°'; }).join(', '));
      const mesures = q.parts.map(function (n) { return n ? n * q.x : q.a; }), textes = q.parts.map(function (n) { return n ? exo.ecrire(n) : q.a + '°'; }), teintes = [A.TEINTES[0], A.TEINTES[1], A.TEINTES[2]];
      if (q.numero > 2) {
        const droit = q.numero === 5, angles = droit ? mesures.concat(90) : mesures;
        A.triangle(svg, A.sommets(angles, 640, 370, 45, q.pose), { textes: textes, teintes: teintes, droit: droit ? 2 : undefined, egaux: q.numero === 4 ? [[0, 1], [0, 2]] : [] });
        return;
      }
      const droit = q.numero === 1, S = droit ? [q.pose[0] ? 470 : 170, 335] : [320, 290], signe = q.pose[0] ? 1 : -1;
      let d = q.pose[0] ? 180 : 0;
      const depart = d, caps = [d];
      mesures.forEach(function (m, i) { A.angle(svg, S, d, d + signe * m, { texte: textes[i], couleur: teintes[i], r: droit ? 60 + 12 * (i % 2) : 46 + 12 * (i % 2) }); d += signe * m; caps.push(d); });
      if (droit) A.angle(svg, S, depart, d, { droit: true });
      caps.forEach(function (c) { A.demiDroite(svg, S, c, 285); });
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, svg = A.feuille(zone, 420, 170, 'Triangle dont les angles sont notés x, 5x et 6x', 'schema');
      A.triangle(svg, A.sommets([15, 75, 90], 420, 170, 14, [0, 0, 0]), { textes: ['x', '5x', '6x'], teintes: A.TEINTES, taille: 17 });
      zone.append(h('p', {}, 'Cherche d’abord ce que l’on sait de la somme des angles marqués : angle droit, 90° ; angle plat, 180° ; triangle, 180°.'),
        h('p', {}, 'Exemple, dans ce triangle : x + 5x + 6x = 180. Un x, cinq x et six x font douze x : 12x = 180. On cherche combien de fois 12 dans 180 : x = 180 ÷ 12 = 15.'),
        h('p', {}, 'S’il y a aussi un angle connu, on l’enlève d’abord de la somme.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
