/*
 * 4N5s3ex6.js — « Synthèse »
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
    id: '4N5s3ex6',
    titre: 'Synthèse',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut choisir une conclusion et compléter la zone de saisie !', incomplet: 'Il faut compléter la zone de saisie !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    verifier: function (q, r) { return MEP.resolution4N5.verifier(q.r, r); },
    fautes: function (q, r) { return MEP.resolution4N5.fautes(q.r, r); },
    solution: function (q) { return MEP.resolution4N5.solution(q.r); },
    explication: function (q) { return MEP.resolution4N5.explication(q.r); },
    exemples: function (q) { return MEP.resolution4N5.exemples(q.r); },
    autresJustes: function (q) { return MEP.resolution4N5.autresJustes(q.r); },
    saisie: function (q) { return MEP.resolution4N5.saisie(q.r); },
    consigne: function (q, champ) { return MEP.resolution4N5.consigne(q.r, champ); },
    figure: function (q, zone, champ) { MEP.resolution4N5.figure(q.r, zone, champ); },
    tirer: function (numero, alea) {
      const G = MEP.guide4N5, J = G.jusqua, p = G.pgcd, S = MEP.resolution4N5.somme, x = MEP.ineg.lettre(alea), e = function (min, max) { return alea.entier(min, max); }, ppcm = function (u, v) { return u * v / p(u, v); };
      // u, v : tirés de 2 à 10 ; w : de 1 à 9
      const u = function () { return e(2, 10); }, w = function () { return e(1, 9); };
      let q, P, m, eq, dev = '', avant = [];
      if (numero === 1) { q = { a: u(), b: w() }; m = [1, -q.a, 0, -q.b]; }
      else if (numero === 2) { q = J(function () { return { a: e(2, 99), b: e(1, 99) }; }, function (t) { return 10 * t.b < 101 * t.a; }); m = [-q.a, 0, 0, q.b]; }
      else if (numero === 3) { q = { a: u(), b: w(), c: u() }; m = [q.a, -q.b, 0, -q.c]; }
      else if (numero === 4) { q = J(function () { return { a: u(), b: w(), c: u(), d: w() }; }, function (t) { return t.a !== t.c; }); m = [q.a, q.b, q.c, -q.d]; }
      else if (numero === 5) { q = { a: u(), b: w(), c: u() }; m = [q.a, q.a * q.b, 1, q.c]; eq = q.a + '(' + x + '+' + q.b + ')=' + x + '+' + q.c; }
      else if (numero === 6) { q = J(function () { return { a: u(), b: u(), c: u(), d: u(), e: u(), f: w() }; }, function (t) { return t.a * t.b === t.d * t.e && t.a !== t.d; }); m = [q.a * q.b, q.a * q.c, q.d * q.e, -q.d * q.f]; eq = q.a + '(' + q.b + x + '+' + q.c + ')=' + q.d + '(' + q.e + x + '−' + q.f + ')'; }
      else if (numero === 7) { q = { a: u(), b: w(), c: w(), d: u() }; q.e = q.a * q.b + q.c; m = [q.a + q.d, -q.e, 0, -q.e]; eq = q.a + '(' + x + '−' + q.b + ')−(' + q.c + '−' + q.d + x + ')=−' + q.e; }
      else if (numero === 8) { q = J(function () { return { a: u(), b: w(), c: w(), d: u() }; }, function (t) { return p(t.a, t.d) !== 1 && p(t.c, t.d) === 1; }); P = ppcm(q.a, q.d); m = [P / q.a, q.b * P, 0, q.c * P / q.d]; eq = x + '/' + q.a + '+' + q.b + '=' + q.c + '/' + q.d; }
      else if (numero === 9) {
        q = J(function () { const t = { a: w(), b: u(), c: u(), d: w(), e: u(), f: w(), g: u() }; t.P = ppcm(ppcm(t.b, t.e), t.g); return t; }, function (t) { return t.P !== t.b * t.e * t.g && t.P < 100 && p(t.a, t.b) === 1 && p(t.f, t.g) === 1 && t.a * t.e - t.c * t.b * t.e !== t.b && t.e !== t.g; });
        P = q.P; m = [q.a * P / q.b - q.c * P, -q.d * P, P / q.e, q.f * P / q.g]; eq = q.a + '/' + q.b + x + '−' + q.c + x + '−' + q.d + '=' + x + '/' + q.e + '+' + q.f + '/' + q.g;
      } else {
        q = J(function () { return { a: w(), b: u(), c: u(), d: w(), e: u(), f: u() }; }, function (t) { return p(t.c, t.e) !== 1 && p(t.d, t.e) === 1 && t.f * t.c !== t.b && t.c !== t.e; });
        P = ppcm(q.c, q.e); m = [q.b * P / q.c, q.a * P - P / q.c, q.f * P, q.d * P / q.e]; eq = q.a + '−(1−' + q.b + x + ')/' + q.c + '=' + q.d + '/' + q.e + '+' + q.f + x;
      }
      const reduite = S([[m[0], x], [m[1]]]) + '=' + S([[m[2], x], [m[3]]]), k = m[0] - m[2], h = m[3] - m[1];
      if (eq) { dev = reduite; avant = [P ? 'On réduit tous les termes au même dénominateur ' + P + ', puis on multiplie les deux membres par ' + P + '. On obtient $' + dev + '$ après réduction.' : 'On développe chaque membre : on obtient $' + dev + '$ après réduction.']; }
      return { r: { libre: true, e: eq || reduite, dev: dev, avant: avant, s: k ? MEP.resolution4N5.quotient(h, k) : 'aucune' } };
    },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Méthode :'), I.liste(['s’il y a des parenthèses, on développe chaque membre ;', 's’il y a des fractions, on réduit tous les termes au même dénominateur, puis on multiplie les deux membres par ce dénominateur ;', 'on réduit chaque membre ;', 'on regroupe les termes qui contiennent l’inconnue dans un membre et les nombres dans l’autre ;', 'on conclut. Si l’inconnue disparaît, l’équation n’a pas de solution, ou bien tous les nombres sont solutions.'], true));
      MEP.resolution4N5.aide(zone, ['12x+1=7x+16']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
