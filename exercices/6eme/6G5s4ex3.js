/*
 * 6G5s4ex3.js — « Longueurs et angles »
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
      id: '6G5s4ex3',
      titre: 'Longueurs et angles',
      essais: 2,
      modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G5', 'exercices/communs/6G5conserver'],
      remarques: {
        vide: 'Il faut corriger une donnée !', rien: 'Tu n’as rien changé : une des six données est fausse !', incomplet: 'Il manque une donnée dans une case !',
        unite: 'Une mesure d’angle est mal écrite ! N’oublie pas l’unité !', ecriture: 'Une longueur est mal écrite : utilise des chiffres et une virgule.'
      },
      messages: { valeur: 'Tu as trouvé l’erreur, mais ta correction est fausse !', autre: 'Tu as changé une donnée qui était juste !', faux: 'Faux !' },
      tirer: function (numero, alea) {
        const q = g5.tirerConserver(numero, alea, true, true);
        q.erreur = (alea.entier(0, 1) ? 'c' : 'a') + q.donne;
        if (q.erreur[0] === 'c') q.fausse = g5.ecrireCm(q.millimetres[q.donne] + 1); // un millimètre de trop, comme dans l'original
        else { let d; do { d = alea.entier(20, 89); } while (Math.abs(d - q.degres[q.donne]) < 5); q.fausse = d + '°'; }
        return q;
      },
      donnees: function (q) { return RANGS.reduce(function (s, i) { s['c' + i] = g5.ecrireCm(q.millimetres[i]); s['a' + i] = q.degres[i] + '°'; return s; }, {}); },
      verifier: function (q, r) {
        const s = exo.donnees(q), noms = Object.keys(s), affiche = Object.assign({}, s);
        affiche[q.erreur] = q.fausse;
        if (noms.every(function (n) { return !r[n]; })) return 'vide';
        if (noms.some(function (n) { return !r[n]; })) return 'incomplet';
        if (noms.some(function (n) { return n[0] === 'a' && !/^\d+°$/.test(r[n]); })) return 'unite';
        if (noms.some(function (n) { return n[0] === 'c' && !MEP.lireNombre(r[n]).valeur; })) return 'ecriture';
        const pareil = function (n, v) { return n[0] === 'a' ? Number(r[n].slice(0, -1)) === Number(v.slice(0, -1)) : MEP.lireNombre(r[n]).valeur.egale(MEP.lireNombre(v).valeur); };
        if (noms.every(function (n) { return pareil(n, affiche[n]); })) return 'rien';
        const abimes = noms.filter(function (n) { return n !== q.erreur && !pareil(n, s[n]); }).length;
        if (pareil(q.erreur, s[q.erreur])) return abimes ? 'autre' : 'juste';
        return abimes ? 'faux' : 'valeur';
      },
      solution: function (q) { return exo.donnees(q); },
      explication: function (q) {
        const i = q.donne;
        return q.erreur[0] === 'c' ? 'Les segments [' + g5.nomCote(q.noms, i) + '] et [' + g5.nomCote(q.nomsImages, i) + '] sont symétriques : ' + g5.nomCote(q.nomsImages, i) + ' = ' + g5.ecrireCm(q.millimetres[i]) + ' cm, et non ' + q.fausse + ' cm.'
          : 'Les angles de sommets ' + q.noms[i] + ' et ' + q.nomsImages[i] + ' sont symétriques : l’angle de sommet ' + q.nomsImages[i] + ' mesure ' + q.degres[i] + '°, et non ' + q.fausse + '.';
      },
      saisie: function (q) {
        const s = exo.donnees(q), c = {};
        s[q.erreur] = q.fausse;
        Object.keys(s).forEach(function (n) { const i = +n[1]; c[n] = { initial: s[n], etiquette: n[0] === 'c' ? 'Longueur ' + g5.nomCote(q.nomsImages, i) + ' en centimètres' : 'Mesure de l’angle de sommet ' + q.nomsImages[i] }; });
        return { type: 'champs', touches: MEP.TOUCHES.decimal.concat('°'), max: 5, champs: c };
      },
      consigne: function (q) {
        return [MEP.html('p', {}, 'Les deux triangles sont symétriques par rapport à l’axe (d). Une des six données encadrées du triangle ' + q.nomsImages.join('') + ' est fausse : corrige-la.'), MEP.html('p', {}, 'Les longueurs encadrées sont en centimètres.')];
      },
      figure: function (q, zone, champ) {
        const svg = g5.dessinerConserver(zone, q, { cotes: RANGS.map(function (i) { return g5.ecrireCm(q.millimetres[i]) + ' cm'; }), angles: RANGS.map(function (i) { return q.degres[i] + '°'; }) },
          { cotes: RANGS.map(function (i) { return champ('c' + i); }), angles: RANGS.map(function (i) { return champ('a' + i); }) }, { points: RANGS, images: RANGS });
        return { corriger: function () { g5.rangerBarrees(svg, q); } };
      },
      exemples: function (q) {
        const s = exo.donnees(q), avec = function (n, v) { const r = Object.assign({}, s); r[n] = v; return r; }, a = q.erreur[0] === 'a', autre = 'a' + (q.donne + 1) % 3, plus = {};
        plus[autre] = '3°';
        return [[avec(q.erreur, q.fausse), 'rien'], [avec(q.erreur, a ? '7°' : '9,95'), 'valeur'], [avec(autre, '3°'), 'autre'], [Object.assign(avec(q.erreur, q.fausse), plus), 'faux'], [avec(q.erreur, ''), 'incomplet'], [avec('a0', '40'), 'unite'], [avec('c0', ',,'), 'ecriture']];
      },
      aide: function (zone) { g5.aideConserver(zone, true, true); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
