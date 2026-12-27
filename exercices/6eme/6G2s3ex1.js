/*
 * 6G2s3ex1.js — « La bonne figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages', 'exercices/communs/6G2proprietes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    // Nombre de figures de chaque sorte, question par question : [sans propriété, propriété 1, propriété 2, propriété 3]
    const NOMBRES = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 2, 1, 2], [1, 2, 2, 1], [1, 1, 2, 2], [2, 2, 1, 1], [2, 1, 2, 1], [2, 1, 1, 2], [0, 3, 1, 2]];
    const exo = {
      id: '6G2s3ex1',
      titre: 'La bonne figure',
      essais: 2,
      modules: MODULES.concat('choix'),
      remarques: { vide: function (q) { return q.choix.length < 6 ? 'Il faut sélectionner une figure !' : 'Il faut sélectionner une ou plusieurs figures !'; } },
      messages: { erreurs: 'Des erreurs !', incomplet: 'Oui, mais ta réponse est incomplète !', faux: 'Faux !' },
      tirer: function (numero, alea, partie) {
        const g2 = MEP.g2, avant = partie && partie.precedentes || [], pris = [], choix = [];
        const propriete = avant.length ? avant[avant.length - 1].propriete % 3 + 1 : alea.entier(1, 3);
        NOMBRES[numero - 1].forEach(function (n, p) {
          alea.parmi(n, g2.figuresDe(p).filter(function (f) { return pris.indexOf(f) < 0; })).forEach(function (f) { pris.push(f); choix.push([f, p, g2.variante(alea)]); });
        });
        return { propriete: propriete, choix: alea.melange(choix) };
      },
      solution: function (q) {
        const l = q.choix.map(function (c, i) { return c[1] === q.propriete ? 'f' + (i + 1) : ''; }).filter(Boolean);
        return q.choix.length < 6 ? l[0] : l;
      },
      verifier: function (q, reponse) {
        const r = [].concat(reponse).filter(Boolean), s = [].concat(exo.solution(q)), bons = r.filter(function (x) { return s.indexOf(x) >= 0; }).length;
        if (!r.length) return 'vide';
        if (bons === r.length) return bons === s.length ? 'juste' : 'incomplet';
        return bons ? 'erreurs' : 'faux';
      },
      exemples: function (q) {
        const s = [].concat(exo.solution(q)), autres = q.choix.map(function (c, i) { return 'f' + (i + 1); }).filter(function (x) { return s.indexOf(x) < 0; });
        if (q.choix.length < 6) return [[autres[0], 'faux'], [autres[1], 'faux']];
        return [[[autres[0]], 'faux'], [s.concat(autres[0]).sort(), 'erreurs']].concat(s.length > 1 ? [[[s[0]], 'incomplet']] : []);
      },
      consigne: function (q) {
        return [MEP.html('p', {}, q.choix.length < 6 ? 'Sélectionne la figure qui illustre cette propriété :' : 'Sélectionne la ou les figures qui illustrent cette propriété :'), MEP.g2.encadre(q.propriete), MEP.html('p', {}, MEP.html('em', {}, MEP.g2.LEGENDE))];
      },
      explication: function (q) {
        return ['', 'On cherche trois droites codées parallèles entre elles.', 'On cherche deux droites perpendiculaires à la même troisième : deux petits carrés sur une même droite.', 'On cherche deux droites codées parallèles, et une troisième perpendiculaire à l’une d’elles.'][q.propriete];
      },
      saisie: function (q) {
        return { type: q.choix.length < 6 ? 'choix' : 'cases', colonnes: q.choix.length < 6 ? 2 : 3, choix: q.choix.map(function (c, i) { return ['f' + (i + 1), MEP.g2.vignette(c[0], c[1], c[2])]; }) };
      },
      figure: function (q, zone, champ) { zone.append(champ('reponse')); },
      aide: function (zone) { MEP.g2.aideProprietes(zone, [1, 2, 3]); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
