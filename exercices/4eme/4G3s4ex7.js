/*
 * 4G3s4ex7.js — « Tangent ou pas ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G3commun', 'exercices/communs/4G3distances', 'exercices/communs/4G3schemas'];
  // Rectangle : cercle de centre C passant par A, droite (AB). Équilatéral : centre C, droite (BM). Corde : centre O, rayon OI. q.e : écart à l'angle droit.
  const tirer = function (alea, genre, e) {
    const Q = MEP.q3, G = MEP.g3;
    for (;;) {
      const q = { genre: genre, e: e, n: Q.nommer('ABC', alea.parmi(3, 'ABCDEFGKLN'.split(''))), P: {}, cercles: [] }, c = alea.entier(0, 359), s = alea.signe(), O = [360 + alea.entier(-90, 90), 210 + alea.entier(-40, 40)], P = q.P, p = function (o, d, a) { return MEP.polaire(o[0], o[1], d, a); };
      if (genre === 'rectangle') {
        const r = alea.entier(95, 130), sin = function (a) { return Math.sin(a * Math.PI / 180); };
        q.b = alea.entier(28, 55); q.c = 90 - e - q.b;
        P.C = O; P.A = p(O, r, c); P.B = p(P.A, r * sin(q.c) / sin(q.b), c + 180 + s * (90 + e)); q.cercles = [r];
      } else if (genre === 'corde') {
        const R = alea.entier(130, 160), a = alea.entier(38, 58);
        P.O = O; P.A = p(O, R, c - a); P.B = p(O, R, c + a); P.I = G.milieu(P.A, P.B); q.cercles = [R, G.distance(O, P.I)]; q.mots = alea.melange(['médiatrice', 'bissectrice', 'hauteur']);
      } else {
        const r = alea.entier(120, 145);
        P.C = O; P.B = p(O, r, c); P.A = p(O, r, c + s * 60); P.M = p(P.B, alea.entier(110, 150), MEP.direction(P.B, O) - s * (90 + e)); q.cercles = [r];
        if (Math.abs(ecart(P.A, P.B, P.M) - (30 + e)) > 0.01) P.M = p(P.B, 130, MEP.direction(P.B, O) + s * (90 + e));
      }
      if (G.dedans(Object.keys(P).map(function (k) { return P[k]; }), 34) && Q.tient({ c: O, r: q.cercles[0] }, 8) && lisible(q)) return q;
    }
  };
  const ecart = function (a, s, b) { const d = Math.abs(MEP.direction(s, a) - MEP.direction(s, b)) % 360; return Math.min(d, 360 - d); };
  // Places des noms des points, loin des traits de la figure.
  const placer = function (q) {
    const P = q.P, c = q.genre === 'corde' ? P.O : P.C, l = q.genre === 'equilateral' ? [P.B, P.M] : [P.A, P.B], r = {};
    const traits = [l].concat(q.genre === 'corde' ? [[c, P.A], [c, P.B], [c, P.I]] : [[P.A, P.B], [P.B, P.C], [P.C, P.A]]).map(function (t) { return [t[0], MEP.direction(t[0], t[1])]; });
    Object.keys(P).forEach(function (k) { r[k] = MEP.q3.lettreLoin(P[k], traits, q.cercles.map(function (d) { return { c: c, r: d }; })); });
    return r;
  };
  // Aucun nom de point ne touche la mesure d'un angle, écrite à 19 unités de son arc (G.dessiner), ni deux mesures entre elles.
  const lisible = function (q) {
    if (q.genre === 'corde') return true;
    const P = q.P, noms = placer(q), mesure = function (a, s, b, r) { const d = MEP.direction(s, a), e = ((MEP.direction(s, b) - d + 540) % 360 + 360) % 360 - 180; return MEP.polaire(s[0], s[1], r + 19, d + e / 2); };
    const m = q.genre === 'rectangle' ? [mesure(P.A, P.B, P.C, RAYONS[0]), mesure(P.A, P.C, P.B, RAYONS[1])] : [mesure(P.M, P.B, P.A, RAYONS[2])];
    const loin = function (a, b) { return Math.abs(a[0] - b[0]) > 34 || Math.abs(a[1] - b[1]) > 24; };
    return (m.length < 2 || loin(m[0], m[1])) && m.every(function (t) { return Object.keys(P).every(function (k) { return loin(t, [P[k][0] + noms[k][0], P[k][1] + noms[k][1]]); }); });
  };
  const RAYONS = [52, 38, 54]; // arcs des angles : en B et en C du triangle rectangle, en B du triangle équilatéral
  const droite = function (q) { return q.genre === 'equilateral' ? '(' + q.n.B + 'M)' : '(' + q.n.A + q.n.B + ')'; };
  const contact = function (q) { return q.genre === 'corde' ? 'I' : q.genre === 'rectangle' ? q.n.A : q.n.B; };
  const solution = function (q) {
    const v = q.e ? 'non' : 'oui';
    if (!q.justifier) return v;
    return q.genre === 'corde' ? { a: 'médiatrice', b: v, c: v } : q.genre === 'rectangle' ? { a: String(90 + q.e), b: v, c: v } : { a: '60', d: String(90 + q.e), b: v, c: v };
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return {
      id: '4G3s4ex7',
      titre: 'Tangent ou pas ?',
      questions: 10,
      essais: 2,
      modules: ['figures', 'nombres', 'choix', 'champs'],
      remarques: { vide: function (q) { return q.justifier ? 'Toutes les cases doivent être complétées !' : 'Il faut cocher une case !'; } },
      messages: { non: 'Non !', une: 'Faux ! Tu as une mauvaise réponse.', deux: 'Faux ! Tu as deux mauvaises réponses.', trois: 'Faux ! Tu as trois mauvaises réponses.', quatre: 'Faux ! Tu as quatre mauvaises réponses.' },
      // Cinq figures, et deux questions sur chacune : tangent ou pas, puis la justification.
      preparer: function (alea) {
        const f = function (genre, e) { return tirer(alea, genre, e); }, t = [f('rectangle', 0), f('rectangle', alea.signe())], e = [f('equilateral', 0), f('equilateral', alea.signe())];
        if (alea.un([true, false])) t.reverse();
        if (alea.un([true, false])) e.reverse();
        return t.concat(f('corde', 0), e);
      },
      tirer: function (numero, alea, partie) { return Object.assign({ justifier: numero % 2 === 0 }, partie.serie[Math.floor((numero - 1) / 2)]); },
      consigne: function (q, champ) {
        const n = q.n, h = MEP.html, p = function (l) { return h('p', {}, l); }, d = droite(q);
        const debut = q.genre === 'rectangle' ? n.A + n.B + n.C + ' est un triangle tel que l’angle ' + n.A + n.B + n.C + ' mesure ' + q.b + '° et l’angle ' + n.A + n.C + n.B + ' mesure ' + q.c + '°.' :
          q.genre === 'corde' ? '[' + n.A + n.B + '] est une corde d’un cercle de centre O. On note I le milieu de [' + n.A + n.B + '].' :
            'Le triangle ' + n.A + n.B + n.C + ' est équilatéral. M est un point extérieur au triangle tel que l’angle M' + n.B + n.A + ' mesure ' + (30 + q.e) + '°.';
        if (!q.justifier) return [p(debut), p(q.genre === 'corde' ? 'Le cercle de centre O et de rayon OI est-il tangent à la droite ' + d + ' ?' : 'Le cercle de centre ' + n.C + ' et de rayon ' + n.C + n.A + ' est-il tangent à la droite ' + d + ' ?'), p('La justification sera l’objet de la question suivante.')];
        const fin = function (rayon, centre) { return p(['Ainsi la droite ' + d + ' ', champ('b'), ' au rayon [' + rayon + ']. Donc le cercle de centre ' + centre + ' et de rayon ' + rayon + ' ', champ('c'), ' à la droite ' + d + '.']); };
        if (q.genre === 'corde') return [p(debut), p([n.A + ' et ' + n.B + ' sont à la même distance de O et I est le milieu de [' + n.A + n.B + '] : la droite (OI) est la ', champ('a'), ' du segment [' + n.A + n.B + '].']), fin('OI', 'O')];
        if (q.genre === 'rectangle') return [p(debut), p(['Dans le triangle ' + n.A + n.B + n.C + ', l’angle ' + n.B + n.A + n.C + ' mesure ', champ('a'), '°.']), fin(n.C + n.A, n.C)];
        return [p(debut), p(['L’angle M' + n.B + n.C + ' mesure ', champ('a'), '° + ' + (30 + q.e) + '° = ', champ('d'), '°.']), fin(n.C + n.B, n.C)];
      },
      saisie: function (q) {
        if (!q.justifier) return { type: 'choix', choix: [['oui', 'oui'], ['non', 'non']] };
        const c = { a: q.genre === 'corde' ? Q.liste(q.mots) : { max: 3, etiquette: 'Mesure en degrés' } };
        if (q.genre === 'equilateral') c.d = { max: 3, etiquette: 'Somme en degrés' };
        c.b = { etiquette: 'Position de la droite et du rayon', choix: [['oui', 'est perpendiculaire'], ['non', 'n’est pas perpendiculaire']] };
        c.c = { etiquette: 'Position du cercle et de la droite', choix: [['oui', 'est tangent en ' + contact(q)], ['non', 'n’est pas tangent']] };
        return { type: 'champs', touches: '1234567890'.split(''), champs: c };
      },
      solution: solution,
      verifier: function (q, r) {
        const s = solution(q);
        if (!q.justifier) return !r ? 'vide' : r === s ? 'juste' : 'non';
        const c = Object.keys(s);
        if (!r || c.some(function (k) { return !r[k]; })) return 'vide';
        const n = c.filter(function (k) { return /^\d+$/.test(s[k]) ? Number(r[k]) !== Number(s[k]) : r[k] !== s[k]; }).length;
        return ['juste', 'une', 'deux', 'trois', 'quatre'][n];
      },
      exemples: function (q) {
        const s = solution(q);
        if (!q.justifier) return [[s === 'oui' ? 'non' : 'oui', 'non']];
        const faux = { a: q.genre === 'corde' ? 'hauteur' : '45', b: s.b === 'oui' ? 'non' : 'oui', c: s.c === 'oui' ? 'non' : 'oui', d: '100' }, l = [], cles = Object.keys(s);
        cles.forEach(function (k, i) { const r = Object.assign({}, s); cles.slice(0, i + 1).forEach(function (m) { r[m] = faux[m]; }); l.push([r, ['une', 'deux', 'trois', 'quatre'][i]]); });
        return l.concat([[Object.assign({}, s, { b: '' }), 'vide']]);
      },
      explication: function (q) {
        const n = q.n, T = contact(q), fin = q.e ? ' Il manque l’angle droit : le cercle n’est pas tangent à la droite.' : ' Le rayon est perpendiculaire à la droite en ' + T + ' : le cercle est tangent à la droite en ' + T + '.';
        return (q.genre === 'corde' ? 'O est à égale distance de ' + n.A + ' et ' + n.B + ', et I est le milieu de [' + n.A + n.B + '] : (OI) est la médiatrice de [' + n.A + n.B + '].' :
          q.genre === 'rectangle' ? 'Dans un triangle, la somme des angles est 180° : 180 − ' + q.b + ' − ' + q.c + ' = ' + (90 + q.e) + '.' : 'Chaque angle d’un triangle équilatéral mesure 60° : 60 + ' + (30 + q.e) + ' = ' + (90 + q.e) + '.') + fin;
      },
      figure: function (q, zone) {
        const s = G.feuille(zone, [0, 0, 720, 420], 'Figure de la question : ' + (q.genre === 'corde' ? 'deux cercles de centre O et une corde' : 'un triangle, un cercle et une droite')), n = q.n, P = {}, f = { points: P, angles: {}, marques: {}, lettres: {} };
        Object.keys(q.P).forEach(function (k) { P[n[k] || k] = q.P[k]; });
        const l = q.genre === 'corde' ? [q.P.A, q.P.B] : q.genre === 'rectangle' ? [q.P.A, q.P.B] : [q.P.B, q.P.M], b = Q.bouts(l[0], MEP.direction(l[0], l[1])), c = q.genre === 'corde' ? q.P.O : q.P.C;
        MEP.svg('path', { 'class': 'trait', d: 'M' + b[0].join(' ') + 'L' + b[1].join(' ') }, s);
        q.cercles.forEach(function (r) { MEP.svg('circle', { 'class': 'trait', cx: c[0], cy: c[1], r: r.toFixed(1), fill: 'none' }, s); });
        if (q.genre === 'corde') { f.segments = ['O' + n.A, 'O' + n.B, 'OI']; f.marques[n.A + 'I'] = 1; f.marques['I' + n.B] = 1; f.marques['O' + n.A] = 2; f.marques['O' + n.B] = 2; f.centre = q.P.O; }
        else {
          f.polygones = [n.A + n.B + n.C];
          if (q.genre === 'rectangle') { f.angles[n.A + n.B + n.C] = { texte: q.b + '°', rayon: RAYONS[0] }; f.angles[n.A + n.C + n.B] = { texte: q.c + '°', rayon: RAYONS[1] }; }
          else { [n.A + n.B, n.B + n.C, n.C + n.A].forEach(function (k) { f.marques[k] = 1; }); f.angles['M' + n.B + n.A] = { texte: (30 + q.e) + '°', rayon: RAYONS[2] }; }
        }
        const places = placer(q);
        Object.keys(q.P).forEach(function (k) { f.lettres[n[k] || k] = places[k]; });
        G.dessiner(s, f);
        Object.keys(P).forEach(function (k) { MEP.croix(P[k][0], P[k][1], s); });
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.tangente(), 'Le cercle de centre O et de rayon OT est tangent à une droite passant par T quand cette droite est perpendiculaire au rayon [OT].',
          ['Cherche si l’angle entre le rayon et la droite est un angle droit. Un angle presque droit ne suffit pas.', 'La somme des trois angles d’un triangle est 180°.', 'Les trois angles d’un triangle équilatéral sont égaux.', 'Un point situé à égale distance des extrémités d’un segment est sur la médiatrice de ce segment. La médiatrice coupe le segment en son milieu, à angle droit.']);
      }
    };
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
