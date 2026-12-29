/*
 * tests/demos/demo136.js — calque à tourner autour d’un point, calque à faire glisser
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo136',
    titre: 'Rotation et translation',
    questions: 6,
    essais: 2,
    modules: ['transformations', 'champs'],
    remarques: { vide: 'Ta réponse est vide ou incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', sens: 'Ce n’est pas le bon sens !', centre: 'Ce n’est pas le bon centre !', angle: 'Ce n’est pas le bon angle !' },
    tirer: function (numero, alea) {
      if (numero % 3 === 0) return { decrire: true, noms: alea.melange(['A', 'B', 'C', 'D', 'E']), depart: alea.entier(0, 3), quarts: alea.entier(1, 3) };
      const f = numero % 3 === 2;
      return f ? { glisser: true, v: [alea.entier(3, 8), alea.entier(1, 4) * alea.signe()] } : { angle: alea.un([30, 45, 60, 90, 120]) * alea.signe(), k: alea.entier(0, 20) };
    },
    // Décrire : un carré, son centre (noms[4]) ; le triangle bleu vient sur l'orange après « quarts » quarts de tour directs
    P: function (q, nom) { const i = q.noms.indexOf(nom); return i < 0 ? '' : i === 4 ? [360, 215] : MEP.image([230, 85], ['rotation', [360, 215], 90 * i, 'direct']); },
    rotation: function (q) { return ['rotation', [360, 215], 90 * q.quarts, 'direct']; },
    lue: function (q, r) { return ['rotation', exo.P(q, r.centre), r.angle, r.sens]; },
    dessiner: function (q, zone) {
      const s = MEP.svg('svg', { viewBox: '0 0 720 420', role: 'img', 'aria-label': 'Carré, son centre, un triangle bleu plein et un triangle orange en pointillés' }), O = [360, 215], p = function (i) { return exo.P(q, q.noms[i % 4]); }, t = [['polygone', [O, p(q.depart), p(q.depart + 1)]]];
      zone.append(s);
      MEP.tracerFormes(s, [['polygone', [0, 1, 2, 3].map(p)]].concat([0, 1, 2, 3].map(function (i) { return ['point', p(i), q.noms[i]]; })), { loin: O });
      MEP.tracerFormes(s, t, { classe: 'tr-bleu' });
      MEP.tracerFormes(s, MEP.imageFormes(t, exo.rotation(q)), { classe: 'tr-cible tr-tirets' });
      MEP.tracerFormes(s, [['point', O, q.noms[4], [0, 28]]]);
    },
    formes: function (q) { return q.glisser ? [['polygone', [[300, 210], [390, 240], [330, 150]]], ['point', [300, 210], 'A'], ['point', [390, 240], 'B'], ['point', [330, 150], 'C']] : [['polygone', [[440, 180 + q.k], [520, 220], [470, 260]]], ['point', [440, 180 + q.k], 'A'], ['point', [520, 220], 'B'], ['point', [470, 260], 'C']]; },
    t: function (q) { return q.glisser ? ['translation', [0, 0], [30 * q.v[0], -30 * q.v[1]]] : ['rotation', [360, 215], q.angle, 'direct']; },
    but: function (q) { return q.glisser ? q.v.join(';') : String(q.angle); },
    consigne: function (q, champ) { return q.decrire ? ['Le triangle orange (en pointillés) est l’image du triangle bleu par la rotation de centre ', champ('centre'), ', d’angle ', champ('angle'), '° et de sens ', champ('sens'), '.'] : q.glisser ? 'Fais glisser le calque pour amener le triangle ABC sur le triangle orange.' : 'Fais tourner le triangle ABC autour de O de ' + Math.abs(q.angle) + '°, dans le sens ' + (q.angle > 0 ? 'direct (contraire des aiguilles d’une montre)' : 'indirect (des aiguilles d’une montre)') + '.'; },
    saisie: function (q) {
      if (q.decrire) return { type: 'champs', champs: { centre: { choix: ['A', 'B', 'C', 'D', 'E'].map(function (n) { return [n, n]; }), etiquette: 'centre' }, angle: { max: 3, etiquette: 'angle' }, sens: { choix: [['direct', 'direct'], ['indirect', 'indirect']], etiquette: 'sens' } } };
      return Object.assign({ type: 'transformations:calque', figure: exo.formes(q), centre: [360, 215] },
        q.glisser ? { glisser: true, quadrillage: 'carreaux', fond: function (g) { MEP.tracerFormes(g, MEP.imageFormes([exo.formes(q)[0]], exo.t(q)), { classe: 'tr-cible' }); } } : { pas: 5, angle: true });
    },
    figure: function (q, zone, champ) { if (q.decrire) exo.dessiner(q, zone); else zone.append(champ('calque')); },
    verifier: function (q, r) { return q.decrire ? /^0\d/.test(r.angle) ? 'zeros' : MEP.comparerTransformation(exo.lue(q, r), exo.rotation(q)) : MEP.comparerCalque(r, exo.but(q)); },
    solution: function (q) { return q.decrire ? { centre: q.noms[4], angle: String(q.quarts === 2 ? 180 : 90), sens: q.quarts === 3 ? 'indirect' : 'direct' } : { calque: exo.but(q) }; },
    explication: function (q) { return q.decrire ? q.quarts === 2 ? 'Pour 180°, les deux sens conviennent.' : 'On aurait aussi pu tourner de 270° dans l’autre sens.' : q.glisser ? 'Tous les points avancent de la même façon.' : 'Tous les points tournent du même angle autour de O.'; },
    autresJustes: function (q) { return q.decrire ? [{ centre: q.noms[4], angle: String(360 - 90 * q.quarts), sens: 'indirect' }, { centre: q.noms[4], angle: String(90 * q.quarts), sens: 'direct' }] : []; },
    exemples: function (q) { if (q.decrire) { const a = String(90 * q.quarts), c = q.noms[4]; return [[{ centre: c, angle: '45', sens: 'direct' }, 'angle'], [{ centre: q.noms[0], angle: a, sens: 'direct' }, 'centre'], [{ centre: c, angle: '', sens: 'direct' }, 'vide'], [{ centre: c, angle: '090', sens: 'direct' }, 'zeros']].concat(q.quarts === 2 ? [] : [[{ centre: c, angle: a, sens: 'indirect' }, 'sens']]); }
      return [[{ calque: q.glisser ? (-q.v[0]) + ';' + (-q.v[1]) : String(-q.angle) }, 'sens']]; },
    aide: function (zone) { const s = MEP.svg('svg', { viewBox: '0 0 400 200' }); MEP.dessinerRotation(s, [200, 170], [330, 170], 70, 'direct', { rayon: 90, cotes: true }); zone.append(s, MEP.html('p', {}, 'Le sens direct est le sens contraire des aiguilles d’une montre.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
