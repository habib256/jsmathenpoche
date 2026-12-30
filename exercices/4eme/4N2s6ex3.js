/*
 * 4N2s6ex3.js — « Calculs »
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
    id: '4N2s6ex3',
    titre: 'Calculs',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction', 'signe-fraction'] },
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais simplifie ce résultat !', entier: 'Correct, mais simplifie : ce résultat est un nombre entier !', moins_un: 'Correct, mais simplifie les signes !', denominateur: 'Correct, mais écris la fraction avec un dénominateur positif !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', signe: 'Attention au signe du résultat !', inverse: 'Tu as écrit l’inverse du résultat !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },
    outils: ['calculatrice'],

    calcul: function (n, v) {
      const E = MEP.etapes4N2, S = E.somme, P = E.produit, Q = E.quotient, a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], h = v[7];
      return [
        function () { return S([a, b], '+', P([c, b], S([d, e], '−', [f, g]))); },
        function () { return S(P([a, b], S([d, e], '−', [e, f])), '−', [c, b]); },
        function () { return S([a, 1], '−', P([b, 1], S([c, d], '+', [e, f]))); },
        function () { return S(Q(S([a, b], '−', [c, d]), [e, f]), '+', [g, f]); },
        function () { return S(Q(S([a, b], '+', [c, d]), [e, 1]), '−', [f, 1]); },
        function () { return S([a, b], '+', Q([c, 1], S([d, e], '−', [f, g]))); },
        function () { return Q(S([a, b], '−', [c, d]), S([e, f], '+', [g, h])); },
        function () { return E.barre(S([a, b], '−', [c, d]), S([a, b], '+', [c, d])); },
        function () { return E.barre(S([a, 1], '−', [b, 1]), S([c, d], '+', [e, f])); },
        function () { return S([a, 1], '+', E.barre(S([b, 1], '+', [c, d], '−', [e, f]), S([b, 1], '−', [c, d], '+', [e, f]))); }
      ][n - 1]();
    },
    // Conditions de l'original : elles gardent les calculs faisables à la main.
    convient: function (n, v) {
      const E = MEP.etapes4N2, D = MEP.divisions4N2, un = function (x, y) { return D.pgcd(x, y) === 1; }, m = Math.abs;
      const a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], h = v[7], x = b * d * f, y = c * f - d * e;
      return [
        function () { return un(a, b) && un(b, c) && un(d, e) && un(f, g) && b * e * g < 120 && m(d * g - e * f) < 12 && d * g !== f * e; },
        function () { return un(a, b) && un(b, c) && un(d, e) && un(f, e) && b * e * f < 120 && m(d * f - e * e) < 12 && d * f !== e * e; },
        function () { return un(d, c) && un(f, e) && m(a - b) > 1 && d !== f && c * f + d * e < 50 && m((a - b) * d * f) < 150; },
        function () { return un(a, b) && un(c, d) && un(f, e) && un(f, g) && a * d !== b * c && b !== d && E.ppcm(b * d * e, f) < 120 && m(a * d - b * c) < 13; },
        function () { return un(a, b) && un(c, d) && a * d !== b * c && b * d * e * f < 300 && E.ppcm(b * d, e) < 100; },
        function () { return un(a, b) && un(e, d) && un(f, g) && b * m(d * g - e * f) < 150 && b * c * e * g < 250 && d * g !== e * f; },
        function () { return un(a, b) && un(c, d) && un(f, e) && un(h, g) && b !== d && un(E.ppcm(b, d), E.ppcm(f, h)) && b * d * (e * h + f * g) < 500 && m((a * d - b * c) * f * h) < 500; },
        function () { return un(a, b) && un(c, d) && a * d !== b * c && b * d * e * f < 300 && E.ppcm(b * d, e) < 100; },
        function () { return un(d, c) && un(f, e) && m(a - b) > 1 && d !== f && c * f + d * e < 50 && m((a - b) * d * f) < 150; },
        function () { return un(c, d) && un(f, e) && x !== y && m(a * (x - y) + x + y) < 200 && m(a * (x - y)) < 200 && (x + y) % (x - y) !== 0; }
      ][n - 1]();
    },
    tirer: function (numero, alea) {
      const n = numero, max = n === 7 || n === 10 ? 9 : 11, bornes = n === 1 || n === 3 || n === 9 ? { 2: 10 } : n === 5 || n === 8 ? { 4: 8 } : n === 6 ? { 2: 9 } : {};
      if (n === 3 || n === 9) bornes[4] = 10;
      let v;
      do v = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return alea.entier(2, bornes[i] || max); }); while (!exo.convient(n, v));
      return { nom: MEP.divisions4N2.lettre(alea), numero: n, v: v, x: exo.calcul(n, v) };
    },
    consigne: function (q, champ) {
      const p = MEP.divisions4N2.p;
      return [p('Calcule et donne un résultat simplifié. Choisis d’abord la forme que tu souhaites donner à ta réponse.'), MEP.lignesFormules([[q.nom, MEP.etapes4N2.ecrire(q.x)]]), MEP.html('p', {}, [q.nom + ' = ', champ('reponse')])];
    },
    verifier: function (q, r) { return MEP.etapes4N2.verifier(q, r); },
    solution: function (q) { return MEP.etapes4N2.solution(q); },
    autresJustes: function (q) { return MEP.etapes4N2.autresJustes(q); },
    exemples: function (q) { return MEP.etapes4N2.exemples(q); },
    explication: function (q) { return [MEP.etapes4N2.lignes(q.nom, q.x)]; },
    aide: function (zone) { MEP.etapes4N2.aideCalculs(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
