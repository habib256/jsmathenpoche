/*
 * 5G3s3ex6.js — « Prouver la nature d’un parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Texte à trous : ^ABC^ est un angle, {c1} une place. Parties : données (d), raisonnement (r), conclusion (c).
  const ETAPES = {
    1: {
      but: 'Complète cette démonstration : quelle est la nature d’un parallélogramme possédant un angle droit ?',
      d: ['ABCD est un parallélogramme. Les droites (AD) et ({d1}) sont perpendiculaires : elles forment un angle droit.'],
      r: ['ABCD est un parallélogramme, donc ses angles opposés ont la même mesure : ^BAD^ = 90°, donc ^BCD^ = {n1}°.', 'ABCD est un parallélogramme, donc ses angles consécutifs sont supplémentaires : ^BAD^ = 90°, donc ^ADC^ = 180° − 90° = 90°.'],
      c: ['Le parallélogramme ABCD a donc au moins {n2} angles droits : c’est un {m1}.'],
      juste: { d1: 'AB', n1: '90', n2: '3', m1: 'rectangle' }
    },
    2: {
      but: 'Complète cette démonstration : quelle est la nature d’un parallélogramme dont les diagonales sont de même longueur ?',
      d: ['ABCD est un parallélogramme de centre O. Ses diagonales [AC] et [{d1}] ont la même longueur.'],
      r: ['Les diagonales ont le même milieu O et la même longueur, donc les triangles DOA et AOB sont isocèles en O.', 'Soit x la mesure commune des angles à la base du triangle DOA et y celle des angles à la base du triangle AOB. Les angles ^DAO^ et ^OAB^ sont adjacents, donc x + y = ^BAD^.', 'La somme des mesures des angles d’un triangle est égale à {n1}°. La somme pour les deux triangles DOA et AOB est donc égale à {n2}°.', 'Donc x + x + ^DOA^ + y + y + ^AOB^ = 360°, soit 2 × ^BAD^ + ^DOA^ + ^AOB^ = 360°.', 'Or ^DOA^ + ^AOB^ = 180°, car l’angle ^DOB^ est plat. Donc 2 × ^BAD^ = 180° et ^BAD^ = {n3}°.'],
      c: ['ABCD est un parallélogramme ayant au moins {n4} angle droit : c’est donc un {m1}.'],
      juste: { d1: 'BD', n1: '180', n2: '360', n3: '90', n4: '1', m1: 'rectangle' }
    },
    3: {
      but: 'Complète cette démonstration : quelle est la nature d’un parallélogramme ayant deux côtés consécutifs de même longueur ?',
      d: ['RSTU est un parallélogramme ayant deux côtés consécutifs [RS] et [{d1}] de même longueur.'],
      r: ['RSTU est un parallélogramme, donc ses côtés opposés ont la même longueur : RS = {s1} et ST = {s2}.', 'On sait que RS = ST, donc RS = ST = TU = UR.'],
      c: ['Le quadrilatère RSTU a ses {n1} côtés de même longueur : c’est donc un {m1}.'],
      juste: { d1: 'ST', s1: 'TU', s2: 'UR', n1: '4', m1: 'losange' }
    },
    4: {
      but: 'Complète cette démonstration : quelle est la nature d’un parallélogramme dont les diagonales sont perpendiculaires ?',
      d: ['RSTU est un parallélogramme dont les diagonales (RT) et ({d1}) sont perpendiculaires en O.'],
      r: ['RSTU est un parallélogramme, donc le point O est le milieu des {m1}.', 'La droite (SU) est donc perpendiculaire au segment [RT] en son milieu : c’est la {m2} du segment [RT].', 'Le point S est donc à égale distance des extrémités du segment [RT] : RS = {s1}.'],
      c: ['RSTU est un parallélogramme ayant deux côtés {m3} de même longueur : c’est donc un {m4}.'],
      juste: { d1: 'SU', m1: 'diagonales', m2: 'médiatrice', s1: 'ST', m3: 'consécutifs', m4: 'losange' }
    }
  };
  const PARTIES = { d: 'Données', r: 'Raisonnement', c: 'Conclusion' };
  const AUTRES = { '3': ['trois'], '4': ['quatre'], '1': ['un'], diagonales: ['diagonale'], 'médiatrice': ['mediatrice'], 'consécutifs': ['consecutifs', 'consécutif', 'consecutif'] };
  const envers = function (s) { return s.split('').reverse().join(''); };
  const acceptes = function (q) { // écritures acceptées de chaque place
    const s = ETAPES[q.numero].juste, a = {};
    Object.keys(s).forEach(function (k) { a[k] = [s[k]].concat(/[ds]/.test(k[0]) ? [envers(s[k])] : k[0] === 'n' && s[k].length > 1 ? [] : AUTRES[s[k]] || []); });
    if (q.numero === 4) a.d1.push('SO', 'OS', 'UO', 'OU'); // une droite se nomme par deux quelconques de ses points
    return a;
  };
  const PIEGES = ['rectangle', 'losange', 'carré', 'parallélogramme', 'médiatrice', 'médiane', 'diagonales', 'côtés', 'opposés', 'consécutifs'];
  const mauvais = function (q, r) { return MEP.regler5.fautes(r, acceptes(q), PIEGES); };
  const partieDe = function (q, k) { return Object.keys(PARTIES).filter(function (p) { return ETAPES[q.numero][p].join(' ').indexOf('{' + k + '}') >= 0; })[0]; };
  const exo = {
    id: '5G3s3ex6',
    titre: 'Caractérisation des parallélogrammes particuliers (démonstrations)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler'],
    remarques: { vide: 'Il faut donner une réponse !', carre: 'Le carré est ce que l’on veut démontrer : choisis deux autres quadrilatères !', incomplet: 'Ta réponse est incomplète !', orthographe: 'Attention à l’orthographe !' },
    messages: {
      faux: 'Faux !',
      parties: function (q, r) {
        const p = {};
        mauvais(q, r).forEach(function (k) { p[partieDe(q, k)] = 1; });
        const c = Object.keys(PARTIES).filter(function (k) { return p[k]; }).join('');
        return { d: 'Les données sont incorrectes !', r: 'Le raisonnement est incorrect !', c: 'La conclusion est incorrecte !', dr: 'Les données et le raisonnement sont incorrects !', dc: 'Les données et la conclusion sont incorrectes !', rc: 'Le raisonnement et la conclusion sont incorrects !', drc: 'Il y a des erreurs dans les trois parties !' }[c];
      }
    },
    tirer: function (numero, alea) {
      const rectangle = numero < 3;
      return { numero: numero, t: alea.entier(-15, 15), k: rectangle ? alea.entier(24, 38) : alea.entier(28, 38), r: alea.entier(115, 130) };
    },
    verifier: function (q, r) {
      if (q.numero === 5) {
        if (!r.c || !r.d) return r.c || r.d ? 'incomplet' : 'vide';
        if (r.c === 'carre' || r.d === 'carre') return 'carre'; // phrase vraie, mais qui n'apprend rien
        return [r.c, r.d].sort().join(' ') === 'losange rectangle' ? 'juste' : 'faux';
      }
      const c = MEP.regler5.jugerMots(r, acceptes(q), PIEGES);
      return c === 'faux' ? 'parties' : c;
    },
    fautes: function (q, r) { return q.numero === 5 ? ['c', 'd'].filter(function (k) { return r[k] !== 'rectangle' && r[k] !== 'losange'; }) : mauvais(q, r); },
    solution: function (q) { return q.numero === 5 ? { c: 'rectangle', d: 'losange' } : Object.assign({}, ETAPES[q.numero].juste); },
    autresJustes: function (q) {
      if (q.numero === 5) return [{ c: 'losange', d: 'rectangle' }];
      const s = exo.solution(q), a = acceptes(q), l = [];
      Object.keys(a).forEach(function (k) { a[k].slice(1).forEach(function (v) { const o = {}; o[k] = v; l.push(Object.assign({}, s, o)); }); });
      return l;
    },
    exemples: function (q) {
      if (q.numero === 5) return [[{ c: 'rectangle', d: 'rectangle' }, 'faux'], [{ c: 'parallelogramme', d: 'losange' }, 'faux'], [{ c: 'carre', d: 'rectangle' }, 'carre'], [{ c: 'rectangle', d: '' }, 'incomplet']];
      const s = exo.solution(q), v = function (o) { return Object.assign({}, s, o); }, fin = q.numero === 4 ? 'm4' : 'm1', o = {}, p = {}, m = {};
      o[fin] = 'carré'; p[fin] = ''; m[fin] = s[fin].replace('an', 'en');
      return [[v({ d1: q.numero < 3 ? 'AC' : 'RT' }), 'parties'], [v(o), 'parties'], [v(p), 'incomplet'], [v(m), 'orthographe']];
    },
    explication: function (q) {
      return ['', 'Un parallélogramme qui a un angle droit en a en fait quatre : c’est un rectangle.', 'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.', 'Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.', 'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.', 'Un carré est à la fois un rectangle et un losange.'][q.numero];
    },
    consigne: function (q) {
      const h = MEP.html;
      if (q.numero === 5) return 'Complète la propriété.';
      const e = ETAPES[q.numero];
      const dessin = h('div', {});
      exo.dessiner(q, dessin);
      return [h('p', {}, e.but), dessin];
    },
    texte: function (q, champ) {
      const e = ETAPES[q.numero];
      return MEP.redaction(Object.keys(PARTIES).map(function (k) { return [PARTIES[k], e[k].map(function (t) { return [MEP.g3.phrase(t, champ)]; })]; }), champ);
    },
    saisie: function (q) {
      if (q.numero === 5) {
        const l = [['parallelogramme', 'parallélogramme'], ['rectangle', 'rectangle'], ['losange', 'losange'], ['carre', 'carré']];
        return { type: 'champs', champs: { c: { choix: l, etiquette: 'Première nature' }, d: { choix: l, etiquette: 'Deuxième nature' } } };
      }
      const l = q.numero < 3 ? 'ABCD' : 'RSTU', noms = {}, nombres = {}, mots = {};
      Object.keys(ETAPES[q.numero].juste).forEach(function (k) {
        if (k[0] === 'm') mots[k] = { max: 16, etiquette: 'Mot' }; else if (k[0] === 'n') nombres[k] = { max: 6, etiquette: 'Nombre' }; else noms[k] = { max: 2, etiquette: 'Deux lettres' };
      });
      const s = [{ type: 'champs', majuscules: true, touches: (l + (q.numero % 2 ? '' : 'O')).split(''), champs: noms }];
      if (Object.keys(nombres).length) s.push({ type: 'champs', accepte: /^[0-9a-z]$/, touches: '1234567890'.split(''), champs: nombres });
      s.push({ type: 'deroulement:mot', champs: mots });
      return s;
    },
    figure: function (q, zone, champ) {
      const h = MEP.html;
      if (q.numero === 5) zone.append(h('p', {}, ['Si un quadrilatère est un ', champ('c'), ' et un ', champ('d'), ',']), h('p', {}, 'alors c’est un carré.'));
      else zone.append(exo.texte(q, champ));
    },
    dessiner: function (q, zone) {
      const v = MEP.regler5.vers, O = [180, 130], n = (q.numero < 3 ? 'ABCD' : 'RSTU').split(''), P = {}, d = { points: P, polygones: [n.join('')], marques: {}, droits: [] };
      const caps = q.numero < 3 ? [180 + q.k, 360 - q.k, q.k, 180 - q.k] : [180, 270, 0, 90], petit = q.r * Math.tan(q.k * Math.PI / 180);
      n.forEach(function (l, i) { P[l] = v(O, q.numero > 2 && i % 2 ? petit : q.r, caps[i] + q.t); });
      if (q.numero === 1) d.droits = ['DAB'];
      if (q.numero === 3) d.marques = { RS: 1, ST: 1 };
      if (q.numero % 2 === 0) { P.O = O; d.segments = [n[0] + n[2], n[1] + n[3]]; d.lettres = { O: v([0, 0], 24, q.t + (q.numero === 2 ? 0 : 45)) }; d.centre = O; }
      if (q.numero === 2) { d.lettres.O = v([0, 0], 26, q.t); d.marques = { OA: 1, OB: 1, OC: 1, OD: 1 }; }
      if (q.numero === 4) { d.droits = ['ROS']; d.marques = { OR: 1, OT: 1, OS: 2, OU: 2 }; }
      const svg = MEP.g3.feuille(zone, [0, 0, 360, 260], 'Parallélogramme ' + n.join(''));
      MEP.g3.dessiner(svg, d);
      if (q.numero === 2) [['D', 'x'], ['B', 'y']].forEach(function (a) { // x : angle DAO ; y : angle OAB
        const m = [(P[a[0]][0] + O[0]) / 2, (P[a[0]][1] + O[1]) / 2], e = MEP.g3.distance(P.A, m), c = a[1] === 'x' ? .33 : .3;
        MEP.g3.ecrire([P.A[0] + (m[0] - P.A[0]) * c * 130 / e, P.A[1] + (m[1] - P.A[1]) * c * 130 / e], a[1], svg);
      });
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { zone.append(h('p', {}, t)); };
      p('Données : c’est ce que tu sais, grâce au texte ou aux codages de la figure.');
      p('Raisonnement : on part des données et on utilise des propriétés connues, par exemple :');
      p('• dans un parallélogramme, les côtés opposés ont la même longueur, les angles opposés ont la même mesure, les angles consécutifs sont supplémentaires (leur somme est 180°) et les diagonales ont le même milieu ;');
      p('• la droite perpendiculaire à un segment en son milieu est sa médiatrice, et tout point de la médiatrice est à égale distance des extrémités du segment ;');
      p('• la somme des mesures des angles d’un triangle est égale à 180°.');
      p('Conclusion : une propriété donne la nature du quadrilatère. Trois angles droits suffisent pour un rectangle ; quatre côtés de même longueur suffisent pour un losange.');
      p('Un carré a toutes les propriétés de deux autres quadrilatères particuliers.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
