/*
 * 6G5s4ex1.js — « Conservation des longueurs »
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
      id: '6G5s4ex1',
      titre: 'Conservation des longueurs',
      essais: 2,
      modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G5', 'exercices/communs/6G5conserver'],
      remarques: {
        vide: 'Tu n’as pas saisi de longueur !', plusieurs: 'Ne place qu’une seule longueur… ce serait trop facile !',
        ecriture: 'Je ne comprends pas ce nombre : écris-le avec des chiffres et une virgule.'
      },
      messages: { cote: 'C’est la bonne longueur, mais pas sur le bon côté !', valeur: 'C’est le bon côté, mais pas la bonne longueur !', faux: 'Faux !' },
      tirer: function (numero, alea) { return g5.tirerConserver(numero, alea, true, false); },
      verifier: function (q, r) {
        const remplis = RANGS.filter(function (i) { return r['c' + i]; });
        if (remplis.length !== 1) return remplis.length ? 'plusieurs' : 'vide';
        const n = MEP.lireNombre(r['c' + remplis[0]]).valeur;
        if (!n) return 'ecriture';
        const valeur = n.egale(MEP.decimal(q.millimetres[q.donne], 1)), cote = remplis[0] === q.donne;
        return valeur && cote ? 'juste' : valeur ? 'cote' : cote ? 'valeur' : 'faux';
      },
      solution: function (q) { return RANGS.reduce(function (s, i) { s['c' + i] = i === q.donne ? g5.ecrireCm(q.millimetres[i]) : ''; return s; }, {}); },
      explication: function (q) {
        const a = g5.nomCote(q.noms, q.donne), b = g5.nomCote(q.nomsImages, q.donne);
        return 'Les segments [' + a + '] et [' + b + '] sont symétriques, donc ils ont la même longueur : ' + b + ' = ' + a + ' = ' + g5.ecrireCm(q.millimetres[q.donne]) + ' cm.';
      },
      saisie: function (q) {
        return { type: 'champs', touches: MEP.TOUCHES.decimal, max: 5, champs: RANGS.reduce(function (s, i) { s['c' + i] = { etiquette: 'Longueur ' + g5.nomCote(q.nomsImages, i) + ' en centimètres', facultatif: true }; return s; }, {}) };
      },
      consigne: function (q) {
        return [MEP.html('p', {}, 'La longueur d’un des côtés du triangle ' + q.noms.join('') + ' est connue : reporte-la sur le symétrique de ce triangle par rapport à l’axe (d).'), MEP.html('p', {}, 'Touche la case du bon côté, puis écris la longueur en centimètres.')];
      },
      figure: function (q, zone, champ) {
        const ecrits = {};
        ecrits[q.donne] = g5.ecrireCm(q.millimetres[q.donne]) + ' cm';
        g5.dessinerConserver(zone, q, { cotes: ecrits }, { cotes: RANGS.map(function (i) { return champ('c' + i); }) });
      },
      exemples: function (q) {
        const l = g5.ecrireCm(q.millimetres[q.donne]), r = function (i, v) { const s = { c0: '', c1: '', c2: '' }; s['c' + i] = v; return s; }, autre = (q.donne + 1) % 3;
        return [[r(autre, l), 'cote'], [r(q.donne, '9,95'), 'valeur'], [r(autre, '9,95'), 'faux'], [{ c0: l, c1: l, c2: '' }, 'plusieurs'], [r(q.donne, ',,'), 'ecriture'], [r(q.donne, ''), 'vide']];
      },
      aide: function (zone) { g5.aideConserver(zone, true, false); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
