/*
 * 6G5s4ex2.js — « Conservation des angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5conserver']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, RANGS = [0, 1, 2];
    const exo = {
      id: '6G5s4ex2',
      titre: 'Conservation des angles',
      essais: 2,
      modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G5', 'exercices/communs/6G5conserver'],
      remarques: {
        vide: 'Tu n’as pas saisi de réponse !', plusieurs: 'Ne place qu’un seul angle… ce serait trop facile !',
        unite: 'Ta réponse est mal écrite ! N’oublie pas l’unité !'
      },
      messages: { cote: 'C’est la bonne mesure, mais pas sur le bon angle !', valeur: 'C’est le bon angle, mais pas la bonne mesure !', faux: 'Faux !' },
      tirer: function (numero, alea) { return g5.tirerConserver(numero, alea, false, true); },
      verifier: function (q, r) {
        const remplis = RANGS.filter(function (i) { return r['a' + i]; });
        if (remplis.length !== 1) return remplis.length ? 'plusieurs' : 'vide';
        const t = /^(\d+)°$/.exec(r['a' + remplis[0]]);
        if (!t) return 'unite';
        const valeur = Number(t[1]) === q.degres[q.donne], angle = remplis[0] === q.donne;
        return valeur && angle ? 'juste' : valeur ? 'cote' : angle ? 'valeur' : 'faux';
      },
      solution: function (q) { return RANGS.reduce(function (s, i) { s['a' + i] = i === q.donne ? q.degres[i] + '°' : ''; return s; }, {}); },
      explication: function (q) { return 'Les angles de sommets ' + q.noms[q.donne] + ' et ' + q.nomsImages[q.donne] + ' sont symétriques, donc ils ont la même mesure : ' + q.degres[q.donne] + '°.'; },
      saisie: function (q) {
        return { type: 'champs', touches: MEP.TOUCHES.entier.concat('°'), max: 4, champs: RANGS.reduce(function (s, i) { s['a' + i] = { etiquette: 'Mesure de l’angle de sommet ' + q.nomsImages[i], facultatif: true }; return s; }, {}) };
      },
      consigne: function (q) {
        return [MEP.html('p', {}, 'La mesure d’un des angles du triangle ' + q.noms.join('') + ' est connue : reporte-la sur le symétrique de ce triangle par rapport à l’axe (d).'), MEP.html('p', {}, 'Touche la case du bon angle, puis écris la mesure avec son unité.')];
      },
      figure: function (q, zone, champ) {
        const ecrits = {};
        ecrits[q.donne] = q.degres[q.donne] + '°';
        g5.dessinerConserver(zone, q, { angles: ecrits }, { angles: RANGS.map(function (i) { return champ('a' + i); }) }, { points: [q.donne], images: RANGS });
      },
      exemples: function (q) {
        const m = q.degres[q.donne] + '°', r = function (i, v) { const s = { a0: '', a1: '', a2: '' }; s['a' + i] = v; return s; }, autre = (q.donne + 1) % 3;
        return [[r(autre, m), 'cote'], [r(q.donne, '7°'), 'valeur'], [r(autre, '7°'), 'faux'], [{ a0: m, a1: m, a2: '' }, 'plusieurs'], [r(q.donne, String(q.degres[q.donne])), 'unite'], [r(q.donne, ''), 'vide']];
      },
      aide: function (zone) { g5.aideConserver(zone, false, true); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
