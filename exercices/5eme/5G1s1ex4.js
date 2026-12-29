/*
 * 5G1s1ex4.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/5G1', 'exercices/communs/6G5', 'exercices/communs/6G5placer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc, h = MEP.html;
    // {a}, {b}, {c} : lettres à écrire ; [AB] : le segment. A, B, O sont remplacés par les lettres de la question.
    const PHRASES = [
      ['Si le point O est le milieu du segment [AB],', 'alors les points {a} et {b} sont symétriques par rapport au point {c}.'],
      ['Si le point O est le milieu du segment [AB],', 'alors le point {a} est le symétrique du point {b} par rapport au point {c}.'],
      ['Si les points A et B sont symétriques par rapport au point O,', 'alors le point {c} est le milieu du segment {s}.'],
      ['Si le point A est le symétrique du point B par rapport au point O,', 'alors le point {c} est le milieu du segment {s}.']
    ];
    const lettres = function (q, t) { return t.replace(/\b([ABO])\b|\[AB\]/g, function (m, l) { return l ? q.lettres['ABO'.indexOf(l)] : '[' + q.lettres[0] + q.lettres[1] + ']'; }); };
    const segment = function (q) { return q.phrase > 1; };
    const exo = {
      id: '5G1s1ex4',
      titre: 'Vocabulaire',
      essais: 2,
      modules: ['figures', 'champs', 'exercices/communs/5G1', 'exercices/communs/6G5', 'exercices/communs/6G5placer'],
      remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'Ta réponse est incomplète !', double: 'Il y a plusieurs fois la même réponse !', ecriture: 'Le segment est mal écrit : il faut deux lettres entre crochets !' },
      messages: { centre: 'Attention : le centre de la symétrie est le milieu du segment !', faux: 'Faux !' },
      // Les quatre phrases dans un ordre au hasard, deux fois, puis les deux premières.
      preparer: function (alea) { const l = alea.melange([0, 1, 2, 3]); return l.concat(l, l.slice(0, 2)); },
      tirer: function (numero, alea, partie) {
        const l = alea.lettres(3);
        return { phrase: partie.serie[numero - 1], lettres: l, touches: alea.melange(l), ordre: alea.signe(), pente: alea.signe() * alea.entier(10, 30) };
      },
      verifier: function (q, r) {
        const c = segment(q) ? ['c', 's'] : ['a', 'b', 'c'], v = c.filter(function (n) { return r[n]; }).length, l = q.lettres;
        if (v < c.length) return v ? 'incomplet' : 'vide';
        if (segment(q)) {
          if (!/^\[[A-Z]{2}\]$/.test(r.s)) return 'ecriture';
          if (r.s[1] === r.s[2] || r.s.indexOf(r.c) > 0) return 'double';
          return [r.c, r.s[1], r.s[2]].some(function (x) { return l.indexOf(x) < 0; }) ? 'faux' : r.c === l[2] ? 'juste' : 'centre';
        }
        if (r.a === r.b || r.a === r.c || r.b === r.c) return 'double';
        return [r.a, r.b, r.c].some(function (x) { return l.indexOf(x) < 0; }) ? 'faux' : r.c === l[2] ? 'juste' : 'centre';
      },
      solution: function (q) { const l = q.lettres; return segment(q) ? { c: l[2], s: '[' + l[0] + l[1] + ']' } : { a: l[0], b: l[1], c: l[2] }; },
      autresJustes: function (q) { const l = q.lettres; return segment(q) ? [{ c: l[2], s: '[' + l[1] + l[0] + ']' }] : [{ a: l[1], b: l[0], c: l[2] }]; },
      exemples: function (q) {
        const l = q.lettres;
        return segment(q) ? [[{ c: l[0], s: '[' + l[1] + l[2] + ']' }, 'centre'], [{ c: l[2], s: l[0] + l[1] }, 'ecriture'], [{ c: l[2], s: '[' + l[0] + ']' }, 'ecriture'], [{ c: l[2], s: '[' + l[0] + l[2] + ']' }, 'double'], [{ c: l[2], s: '' }, 'incomplet']]
          : [[{ a: l[2], b: l[1], c: l[0] }, 'centre'], [{ a: l[0], b: l[2], c: l[1] }, 'centre'], [{ a: l[0], b: l[0], c: l[2] }, 'double'], [{ a: l[0], b: '', c: l[2] }, 'incomplet']];
      },
      consigne: function (q, champ) {
        const p = PHRASES[q.phrase];
        return [h('p', {}, 'Complète la phrase avec des lettres' + (segment(q) ? ' et des crochets.' : '.')), h('p', { 'class': 'phrase' }, [lettres(q, p[0]) + ' '].concat(lettres(q, p[1]).split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; })))];
      },
      saisie: function (q) {
        const noms = { a: 'Premier point', b: 'Deuxième point', c: segment(q) ? 'Milieu' : 'Centre de la symétrie', s: 'Segment' }, champs = {};
        (segment(q) ? ['c', 's'] : ['a', 'b', 'c']).forEach(function (n) { champs[n] = { max: n === 's' ? 4 : 1, etiquette: noms[n] }; });
        return { type: 'champs', touches: q.touches.concat(segment(q) ? ['[', ']'] : []), champs: champs };
      },
      explication: function (q) { const l = q.lettres; return 'Dire que ' + l[2] + ' est le milieu du segment [' + l[0] + l[1] + '], ou que ' + l[0] + ' et ' + l[1] + ' sont symétriques par rapport à ' + l[2] + ', c’est dire la même chose.'; },
      // La figure n'apparaît qu'avec la correction, comme dans l'original.
      figure: function (q, zone) {
        zone.hidden = true;
        return { lire: function (s) { return s; }, corriger: function () {
          zone.hidden = false;
          const O = [180, 80], A = MEP.polaire(O[0], O[1], 110, q.pente), B = gc.image(A, O), l = q.lettres;
          gc.dessinerMilieu(zone, 360, 160, A, B, O, [l[0], l[1], l[2]]);
        }, bloquer: function () {} };
      },
      aide: function (zone) {
        gc.dessinerMilieu(zone, 360, 130, [70, 90], [290, 40], [180, 65], ['F', 'E', 'T']);
        zone.append(h('p', {}, 'Ces phrases disent toutes la même chose :'));
        MEP.g5.puces(zone, ['Le point T est le milieu du segment [EF].', 'Les points E et F sont symétriques par rapport au point T.', 'Le point F est le symétrique du point E par rapport au point T.', 'Le point E est le symétrique du point F par rapport au point T.']);
        zone.append(h('p', {}, 'Un segment s’écrit avec des crochets : [EF] ou [FE].'));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
