/*
 * 5N2s6ex1.js — « Substituer »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; };
  // Pour chaque question : signes, rang du nombre remplacé par une lettre, tirage, conditions.
  const FORMES = [
    { s: ['×', '+'], place: 1, tirage: function (R) { return [R(2, 20), 1, R(2, 20), R(2, 20), R(2, 20), 1]; }, ok: function (e, f, g, h, m) { return un(e, h) && un(g, h) && e * g + m * h < 100; } },
    { s: ['−', '×'], place: 2, tirage: function (R) { return [R(2, 10), 1, R(2, 10), 1, R(2, 10), R(2, 10)]; }, ok: function (e, f, g, h, m, n) { return un(m, n) && un(g, n); } },
    { s: ['×', '−'], place: 1, tirage: function (R) { const h = R(2, 10); return [R(2, 10), R(2, 10), R(2, 10), h, R(2, 10), h]; }, ok: function (e, f, g, h, m, n, b) { return g > m && un(e, f) && un(g, h) && un(m, h) && e * g !== h * f && !un(b[0], b[1]) && e * g % (f * h) !== 0; } },
    { s: ['+', '×'], place: 2, tirage: function (R) { const f = R(2, 10); return [R(2, 10), f, R(2, 10), f, R(2, 10), R(2, 10)]; }, ok: function (e, f, g, h, m, n, b) { return un(e, f) && un(g, h) && un(m, n) && !un(b[0], b[1]) && g * m % (f * n) !== 0; } },
    { s: ['−', '×'], place: 1, tirage: function (R) { const f = R(2, 10); return [R(2, 10), f, R(2, 10), f, R(2, 10), R(2, 10)]; }, ok: function (e, f, g, h, m, n, b) { return un(e, f) && un(g, h) && un(m, n) && e > g && !un(b[0], b[1]) && g * m % (f * n) !== 0; } }
  ];
  const texte = function (q) { return MEP.simplif5.ecrireCalcul(q).map(function (x, i) { return i === 2 * q.place ? MEP.html('i', {}, q.x) : x; }); };

  const exo = {
    id: '5N2s6ex1',
    titre: 'Substituer',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['brouillon'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct ! Mais ta réponse n’est pas simplifiée le plus possible !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
    tirer: function (numero, alea) {
      const p = FORMES[numero - 1], en = function (t) { return { s: p.s, l: [[t[0], t[1]], [t[2], t[3]], [t[4], t[5]]] }; };
      const t = MEP.fractions.jusqua(function () { return p.tirage(alea.entier); }, function (t) { return MEP.simplif5.convient(en(t)) && p.ok.apply(null, t.concat([MEP.simplif5.detail(en(t)).brut])); });
      return Object.assign(en(t), { lettre: alea.un('DEFGHJKLMNPQRSTUVW'.split('')), x: alea.un(['a', 'b', 'c', 'x', 'y', 'z']), place: p.place });
    },
    verifier: function (q, r) { return MEP.simplif5.verifier(r, MEP.simplif5.detail(q).brut); },
    fautes: function (q, r) { const b = MEP.simplif5.detail(q).brut; return MEP.simplif5.fautes(r, [b[0], b[1]]); },
    solution: function (q) { return MEP.simplif5.solution(MEP.simplif5.detail(q).brut); },
    explication: function (q) { return ['On remplace ' + q.x + ' par sa valeur, puis on calcule en commençant par la multiplication :', MEP.simplif5.redaction(q)]; },
    consigne: function (q, champ) {
      return [MEP.fractions5.ligne(q.lettre, texte(q)),
        MEP.fractions.p(['Calcule la valeur de ' + q.lettre + ' sous la forme d’une fraction la plus simple possible, pour ', MEP.fractions.ensemble([MEP.html('i', {}, q.x), ' = ', MEP.simplif5.fr(q.l[q.place])]), '.']),
        MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { num: { max: 4, etiquette: 'Numérateur du résultat' }, den: { max: 4, etiquette: 'Dénominateur du résultat' } } },
    exemples: function (q) { return MEP.simplif5.exemples(MEP.simplif5.detail(q).brut); },
    aide: function (zone) {
      zone.append(MEP.fractions.p(['Exemple : calculer ', MEP.fractions.ensemble(['Z = 2 + 3 × ', MEP.html('i', {}, 't')]), ' pour ', MEP.fractions.ensemble([MEP.html('i', {}, 't'), ' = ', MEP.fractions.fr(5, 7)]), '. On remplace ', MEP.html('i', {}, 't'), ' par ', MEP.fractions.fr(5, 7), ' :']),
        MEP.simplif5.redaction({ lettre: 'Z', l: [[2, 1], [3, 1], [5, 7]], s: ['+', '×'] }),
        MEP.fractions.p('La multiplication est prioritaire. Pour additionner ou soustraire, on écrit les nombres avec le même dénominateur, puis on simplifie si c’est possible.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
