/*
 * 4N2s7ex2.js — « Calculer pour une fraction »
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
    id: '4N2s7ex2',
    titre: 'Calculer pour une fraction',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    essais: 2,
    saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction', 'signe-fraction'] },
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', entier: 'Correct, mais simplifie : ce résultat est un nombre entier !', moins_un: 'Correct, mais simplifie les signes !', denominateur: 'Correct, mais écris la fraction avec un dénominateur positif !' },
    messages: { non_simplifie: 'Faux ! Le résultat n’est pas simplifié !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', signe: 'Attention au signe du résultat !', inverse: 'Tu as écrit l’inverse du résultat !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },
    outils: ['calculatrice'],

    // [expression avec les lettres, expression où les lettres sont remplacées (ou null), arbre du calcul]. v : nombres, f : fractions données, l : lettres, s : signes.
    calcul: function (q) {
      const E = MEP.etapes4N2, D = MEP.divisions4N2, n = q.numero, l = q.l, v = q.v, f = q.f, s = q.s, S = E.somme, P = E.produit, k = function (x) { return [x, 1]; };
      if (n === 1) return [l[0] + s[0] + l[1] + s[1] + l[2], null, S(f[0], s[0], f[1], s[1], f[2])];
      if (n === 2) return [D.n(v[0]) + l[0] + s[0] + v[1] + l[1], null, S(P(k(v[0]), f[0]), s[0], P(k(v[1]), f[1]))];
      if (n === 3) return [v[0] + '(' + l[0] + s[0] + v[1] + l[1] + ')' + s[1] + l[2], null, S(P(k(v[0]), S(f[0], s[0], P(k(v[1]), f[1]))), s[1], f[2])];
      if (n === 4) return [l[0] + s[0] + l[1] + s[1] + l[2] + s[2] + l[3], null, S(f[0], s[0], f[1], s[1], f[2], s[2], f[3])];
      if (n === 5) return [l[0] + l[1] + s[1] + l[2] + l[3], null, S(P(f[0], f[1]), s[1], P(f[2], f[3]))];
      if (n === 6) return [D.n(v[0]) + l[0] + l[1] + s[1] + l[2] + l[3], null, S(P(P(k(v[0]), f[0]), f[1]), s[1], P(f[2], f[3]))];
      const g = n < 9 ? v.map(k) : q.g, x = f[0], t = function (c) { return D.simple(c); };
      const y = '(' + D.fr(x) + ')';
      return [t(g[0]) + l[0] + '²' + s[0] + t(g[1]) + l[0] + s[1] + t(g[2]), t(g[0]) + '×' + y + '²' + s[0] + t(g[1]) + '×' + D.fr(x) + s[1] + t(g[2]), S(P(g[0], [x[0] * x[0], x[1] * x[1]]), s[0], P(g[1], x), s[1], g[2])];
    },
    tirer: function (numero, alea) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, n = numero, r = function () { return alea.entier(2, 11); }, signe = function () { return alea.un(['+', '−']); };
      const fraction = function () { let x; do x = [r(), r()]; while (D.pgcd(x[0], x[1]) !== 1); return x; }, plusieurs = function (k) { const t = []; while (t.length < k) t.push(fraction()); return t; };
      const nb = n === 2 ? 2 : n === 1 || n === 3 ? 3 : n < 7 ? 4 : 1, q = { nom: D.lettre(alea), numero: n, l: alea.melange(['a', 'b', 'c', 'x', 'y', 'z']).slice(0, nb) };
      let v, x;
      do {
        q.s = [signe(), signe()];
        if (n === 4) q.s = alea.un([['+', '−', '+'], ['−', '+', '−']]);
        q.f = plusieurs(nb);
        q.v = n === 2 ? [r() * alea.signe(), r()] : n === 3 ? [r(), r()] : n === 6 ? [-r()] : n === 7 || n === 8 ? [r(), r(), r()] : [];
        if (n > 8) q.g = plusieurs(3);
        if (n === 8 || n === 10) q.f[0][0] *= -1;
        x = exo.calcul(q)[2];
        v = E.valeur(x);
      } while (Math.abs(v[0]) >= 100 || v[1] >= 100 || n === 2 && (q.v[0] % q.f[0][1] === 0 || q.v[1] % q.f[1][1] === 0));
      q.x = x;
      return q;
    },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, h = MEP.html, donnees = [];
      q.l.forEach(function (l, i) { donnees.push(i ? i === q.l.length - 1 ? ' et ' : ', ' : 'On donne ', D.ensemble(l + '=' + D.simple(q.f[i]))); });
      return [h('p', {}, donnees.concat('.')), D.p('Calcule ' + q.nom + ' et donne un résultat simplifié :'), MEP.lignesFormules([[q.nom, exo.calcul(q)[0]]]), h('p', {}, [q.nom + ' = ', champ('reponse')])];
    },
    explication: function (q) { const c = exo.calcul(q); return [MEP.divisions4N2.p('On remplace chaque lettre par sa valeur :'), MEP.etapes4N2.lignes(q.nom, q.x, c[1] ? [c[0], c[1]] : [c[0]])]; },
    aide: function (zone) {
      const p = MEP.divisions4N2.p;
      zone.append(p('Remplace chaque lettre par sa valeur. N’oublie pas les signes × qui n’étaient pas écrits, ni les parenthèses. Par exemple, pour t = −3/13 :'),
        MEP.lignesFormules([['K', '14t²+5t'], ['', '14×((−3)/13)²+5×(−3)/13'], ['', '14×9/169+5×(−3)/13']]));
      MEP.etapes4N2.aideCalculs(zone);
    },
    verifier: function (q, r) { return MEP.divisions4N2.strict(MEP.etapes4N2.verifier(q, r), r); },
    solution: function (q) { return MEP.etapes4N2.solution(q); },
    autresJustes: function (q) { return MEP.etapes4N2.autresJustes(q); },
    exemples: function (q) { return MEP.divisions4N2.exemplesStricts(MEP.etapes4N2.valeur(q.x)); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
