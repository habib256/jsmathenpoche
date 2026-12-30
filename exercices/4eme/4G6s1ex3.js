/*
 * 4G6s1ex3.js — « Déduire d’un parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const SI = 'Si un quadrilatère est un parallélogramme, alors ';
  const PROPRIETES = [['paralleles', 'ses côtés opposés sont parallèles deux à deux.'], ['longueurs', 'ses côtés opposés ont la même longueur.'], ['diagonales', 'ses diagonales se coupent en leur milieu.'],
    ['opposes', 'ses angles opposés sont deux à deux de même mesure.'], ['consecutifs', 'deux angles consécutifs sont supplémentaires.']];
  // Mesure connue, mesure cherchée (rangs des lettres ; 4 : le centre), propriété.
  const CAS = [[[0, 3], [1, 2], 'longueurs'], [[1, 2], [0, 3], 'longueurs'], [[4, 2], [4, 0], 'diagonales'], [[1, 0, 3], [1, 2, 3], 'opposes'], [[0, 1, 2], [1, 2, 3], 'consecutifs']];
  const nom = function (q, l) { return l.map(function (i) { return q.l[i]; }).join(''); };
  const grandeur = function (q, l) { return l.length === 3 ? MEP.chapeau(nom(q, l)) : nom(q, l); };
  const exo = {
    id: '4G6s1ex3',
    titre: 'Déduire d’un parallélogramme',
    questions: 5,
    essais: 2,
    modules: ['choix', 'champs', 'nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: 'Il faut choisir une propriété et répondre à la question !', propriete_vide: 'Il faut choisir une propriété !', reponse_vide: 'Il faut répondre à la question !' },
    messages: { propriete: 'La propriété est fausse !', reponse: 'Ta réponse est fausse !', deux: 'Deux erreurs !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    tirer: function (numero, alea, partie) {
      const cas = partie.serie[numero - 1];
      return { cas: cas, l: MEP.g3.lettres(alea, 5, 5), m: cas < 3 ? alea.entier(5, 9) : cas === 3 ? alea.entier(100, 139) : alea.entier(30, 79), tour: alea.entier(-12, 12), miroir: alea.entier(0, 1) === 1, large: alea.entier(250, 300) };
    },
    valeur: function (q) { return q.cas === 4 ? 180 - q.m : q.m; },
    bilan: function (q, r) { const f = []; if (r.p !== CAS[q.cas][2]) f.push('p'); if (Number(r.v) !== exo.valeur(q)) f.push('v'); return f; },
    verifier: function (q, r) {
      if (!r.p || !r.v) return !r.p && !r.v ? 'vide' : !r.p ? 'propriete_vide' : 'reponse_vide';
      const f = exo.bilan(q, r);
      return !f.length ? 'juste' : f.length === 2 ? 'deux' : f[0] === 'p' ? 'propriete' : 'reponse';
    },
    fautes: function (q, r) { return exo.bilan(q, r); },
    solution: function (q) { return { p: CAS[q.cas][2], v: String(exo.valeur(q)) }; },
    exemples: function (q) {
      const s = exo.solution(q), autre = q.cas === 0 ? 'paralleles' : 'longueurs', p = autre === s.p ? 'diagonales' : autre, v = q.cas < 3 ? '1' : q.cas === 3 ? String(180 - q.m) : String(q.m);
      return [[{ p: p, v: s.v }, 'propriete'], [{ p: s.p, v: v }, 'reponse'], [{ p: p, v: v }, 'deux'], [{ p: '', v: s.v }, 'propriete_vide'], [{ p: s.p, v: '' }, 'reponse_vide']];
    },
    explication: function (q) {
      const c = CAS[q.cas], u = q.cas < 3 ? ' cm' : '°', p = PROPRIETES.filter(function (x) { return x[0] === c[2]; })[0][1];
      return [SI + p + ' Donc ', grandeur(q, c[1]), ' = ', q.cas < 4 ? grandeur(q, c[0]) : '180° − ' + q.m + '°', ' = ' + exo.valeur(q) + u + '.'];
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = q.l, c = CAS[q.cas], u = q.cas < 3 ? ' cm' : '°';
      return [h('p', {}, [l.slice(0, 4).join('') + ' est un parallélogramme de centre ' + l[4] + ', et ', grandeur(q, c[0]), ' = ' + q.m + u + '.']),
        h('p', {}, [q.cas < 3 ? 'Calcule la longueur ' : 'Calcule la mesure de ', grandeur(q, c[1]), '.']), h('p', {}, 'Choisis la propriété utile, sous la figure, puis complète.'), h('p', {}, ['Donc ', grandeur(q, c[1]), ' = ', champ('v'), u])];
    },
    saisie: [{ type: 'choix', colonnes: 2, groupes: { p: { choix: PROPRIETES, etiquette: 'Propriété utile' } } }, { type: 'champs', champs: { v: { max: 3, etiquette: 'Mesure cherchée' } } }],
    figure: function (q, zone, champ) { // les propriétés sont sous la figure : la question tient sur un écran large
      const F = MEP.fig4G6, l = q.l, a = (q.cas === 3 ? q.m : q.cas === 4 ? 180 - q.m : 112) * Math.PI / 180, D = [150 * Math.cos(a), 150 * Math.sin(a)], b = [[0, 0], [q.large, 0], [q.large + D[0], D[1]], D, [(q.large + D[0]) / 2, D[1] / 2]], P = {}, c = CAS[q.cas], f = { titre: 'Parallélogramme ' + l.slice(0, 4).join('') + ' de centre ' + l[4], L: 560, H: 300, marge: 56 };
      b.forEach(function (p, i) { P[l[i]] = p; });
      f.points = F.tourner(P, q.tour, q.miroir); f.polygones = [l.slice(0, 4).join('')]; f.segments = [l[0] + l[2], l[1] + l[3]];
      if (q.cas < 3) { f.mesures = {}; f.mesures[nom(q, c[0])] = q.m + ' cm'; f.mesures[nom(q, c[1])] = '?'; }
      else { f.angles = {}; f.angles[nom(q, c[0])] = { texte: q.m + '°', rayon: 26 }; f.angles[nom(q, c[1])] = { texte: '?', rayon: 26 }; }
      F.figure(zone, f).style.maxHeight = '44vh';
      zone.append(MEP.html('p', {}, [MEP.html('strong', {}, SI + ':')]), champ('p'));
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.fig4G6.figure(zone, { L: 460, H: 220, classe: 'schema', titre: 'Parallélogramme EFGH de centre I', points: { E: [0, 0], F: [260, 0], G: [310, 120], H: [50, 120], I: [155, 60] }, polygones: ['EFGH'], segments: ['EG', 'FH'], marques: { EI: 1, IG: 1, FI: 2, IH: 2 } });
      svg.style.maxWidth = '460px';
      zone.append(h('p', {}, 'Repère ce que l’on connaît et ce que l’on cherche : deux côtés opposés, deux moitiés d’une diagonale, deux angles opposés ou deux angles consécutifs ?'),
        h('p', {}, 'EFGH est un parallélogramme de centre I. Exemples :'), h('p', {}, '• si EF = 12 cm, alors HG = 12 cm (côtés opposés) ;'), h('p', {}, '• si FI = 11 cm, alors IH = 11 cm (I est le milieu de [FH]) ;'),
        h('p', {}, ['• si ', MEP.chapeau('HEF'), ' = 67°, alors ', MEP.chapeau('FGH'), ' = 67° (angles opposés) ;']), h('p', {}, ['• si ', MEP.chapeau('HEF'), ' = 67°, alors ', MEP.chapeau('EFG'), ' = 180° − 67° = 113° (angles consécutifs, supplémentaires).']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
