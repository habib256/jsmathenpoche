/*
 * 4G6s1ex5.js — « Affirmation, réciproque, contraposée »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // sujet ; affirmation ; morceaux : [condition, conclusion] ; contraposée : [choix], rangs justes ; vérité de l'affirmation et de la réciproque, avec la raison.
  const AFFIRMATIONS = [
    { sujet: 'quadrilatère', texte: 'Un quadrilatère qui a deux axes de symétrie est un losange.', m: ['a deux axes de symétrie', 'est un losange'], choix: ['n’est pas un losange', 'n’a pas deux axes de symétrie'],
      vrai: [false, true], raison: ['Contre-exemple : un rectangle qui n’est pas un carré a deux axes de symétrie, et ce n’est pas un losange.', 'Les deux diagonales d’un losange sont des axes de symétrie.'] },
    { sujet: 'quadrilatère', texte: 'Un quadrilatère qui a un angle droit et ses diagonales qui se coupent en leur milieu est un rectangle.', m: ['a un angle droit et ses diagonales qui se coupent en leur milieu', 'est un rectangle'],
      choix: ['n’est pas un rectangle', 'n’a pas d’angle droit ou ses diagonales ne se coupent pas en leur milieu', 'n’a pas d’angle droit et ses diagonales ne se coupent pas en leur milieu', 'a un angle droit ou ses diagonales qui se coupent en leur milieu'],
      vrai: [true, true], raison: ['Ses diagonales se coupent en leur milieu, donc c’est un parallélogramme ; un parallélogramme qui a un angle droit est un rectangle.', 'Un rectangle a quatre angles droits, et ses diagonales se coupent en leur milieu.'] },
    { sujet: 'quadrilatère', texte: 'Un quadrilatère dont les diagonales ne sont pas perpendiculaires n’est pas un losange.', m: ['n’a pas ses diagonales perpendiculaires', 'n’est pas un losange'], choix: ['est un losange', 'a ses diagonales perpendiculaires'],
      vrai: [true, false], raison: ['Tous les losanges ont leurs diagonales perpendiculaires.', 'Contre-exemple : un cerf-volant peut ne pas être un losange, et ses diagonales sont pourtant perpendiculaires.'] },
    { sujet: 'quadrilatère', texte: 'Un quadrilatère qui a un angle droit et dont les diagonales ont la même longueur est un rectangle.', m: ['a un angle droit et ses diagonales de même longueur', 'est un rectangle'],
      choix: ['n’est pas un rectangle', 'n’a pas d’angle droit ou ses diagonales n’ont pas la même longueur', 'n’a pas d’angle droit et ses diagonales n’ont pas la même longueur', 'a un angle droit ou ses diagonales de même longueur'],
      vrai: [false, true], raison: ['Contre-exemple : un quadrilatère ABCD a un angle droit en A, avec AB = 4 cm et AD = 3 cm, donc BD = 5 cm. Il y a beaucoup de points C à 5 cm de A : ABCD n’est un rectangle que pour un seul d’entre eux.', 'Un rectangle a quatre angles droits, et ses diagonales ont la même longueur.'] },
    { sujet: 'point', texte: 'Un point à égale distance de A et de B est le milieu du segment [AB].', m: ['est à égale distance de A et de B', 'est le milieu du segment [AB]'], choix: ['n’est pas à égale distance de A et de B', 'n’est pas le milieu du segment [AB]'], ordre: [1, 0],
      vrai: [false, true], raison: ['Contre-exemple : tous les points de la médiatrice de [AB] sont à égale distance de A et de B, et un seul est le milieu.', 'Le milieu de [AB] est à égale distance de A et de B.'] },
    { sujet: 'nombre', texte: 'Tout nombre inférieur à 15 est inférieur à 13.', m: ['est inférieur à 15', 'est inférieur à 13'], choix: ['est supérieur ou égal à 13', 'est supérieur à 13', 'est supérieur ou égal à 15', 'est supérieur à 15'], ordre: [0, 2],
      vrai: [false, true], raison: ['Contre-exemple : 14 est inférieur à 15, mais pas à 13.', 'Un nombre inférieur à 13 est aussi inférieur à 15, car 13 est inférieur à 15.'] },
    { sujet: 'nombre', texte: 'Tout nombre inférieur à 3 a son carré inférieur à 9.', m: ['est inférieur à 3', 'a son carré inférieur à 9'], choix: ['est supérieur à 3', 'est supérieur ou égal à 3', 'a son carré supérieur à 9', 'a son carré supérieur ou égal à 9'], ordre: [3, 1],
      vrai: [false, true], raison: ['Contre-exemple : −5 est inférieur à 3, mais son carré est 25.', 'Un nombre supérieur ou égal à 3 a un carré supérieur ou égal à 9 : si le carré est inférieur à 9, le nombre est donc inférieur à 3.'] }
  ];
  const phrase = function (a, si, alors) { return 'Si un ' + a.sujet + ' ' + si + ', alors ce ' + a.sujet + ' ' + alors + '.'; };
  const choixDe = function (a) { return a.m.concat(a.choix); }; // rangs : 0 condition, 1 conclusion, puis les négations
  const contraposee = function (a) { return (a.ordre || [0, 1]).map(function (k) { return k + 2; }); };
  const bons = function (q) { return q.rang === 1 ? [0, 1] : q.rang === 2 ? [1, 0] : contraposee(AFFIRMATIONS[q.n]); };
  const exo = {
    id: '4G6s1ex5',
    titre: 'Affirmation, réciproque, contraposée',
    questions: 5,
    modules: ['champs', 'choix'],
    remarques: { vide: 'Tu dois répondre à la question !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: 'Non !', reciproque: 'Non ! Tu as écrit la réciproque !', directe: 'Non ! Tu as écrit l’affirmation de départ !' },
    preparer: function (alea) { return { n: alea.entier(0, AFFIRMATIONS.length - 1) }; }, // la même affirmation pour les cinq questions
    tirer: function (numero, alea, partie) {
      const n = partie.serie.n, rangs = numero === 5 ? choixDe(AFFIRMATIONS[n]).map(function (c, i) { return i; }) : [0, 1];
      return { n: n, rang: numero, ordre: alea.melange(rangs) };
    },
    verifier: function (q, r) {
      if (q.rang === 3 || q.rang === 4) return !r ? 'vide' : (r === 'vraie') === AFFIRMATIONS[q.n].vrai[q.rang - 3] ? 'juste' : 'faux';
      if (!r.si || !r.alors) return !r.si && !r.alors ? 'vide' : 'incomplet';
      const b = bons(q), lu = [Number(r.si), Number(r.alors)];
      if (lu[0] === b[0] && lu[1] === b[1]) return 'juste';
      return lu[0] === 1 && lu[1] === 0 ? 'reciproque' : lu[0] === 0 && lu[1] === 1 ? 'directe' : 'faux';
    },
    fautes: function (q, r) { if (typeof r === 'string') return []; const b = bons(q); return ['si', 'alors'].filter(function (n, i) { return Number(r[n]) !== b[i]; }); },
    solution: function (q) { const b = bons(q); return q.rang === 3 || q.rang === 4 ? AFFIRMATIONS[q.n].vrai[q.rang - 3] ? 'vraie' : 'fausse' : { si: String(b[0]), alors: String(b[1]) }; },
    exemples: function (q) {
      if (q.rang === 3 || q.rang === 4) return [[exo.solution(q) === 'vraie' ? 'fausse' : 'vraie', 'faux']];
      const l = [[{ si: '0', alors: '0' }, 'faux'], [{ si: '0', alors: '' }, 'incomplet']];
      if (q.rang !== 2) l.push([{ si: '1', alors: '0' }, 'reciproque']);
      if (q.rang !== 1) l.push([{ si: '0', alors: '1' }, 'directe']);
      return l;
    },
    explication: function (q) {
      const a = AFFIRMATIONS[q.n], c = choixDe(a), b = bons(q);
      if (q.rang === 3 || q.rang === 4) return a.raison[q.rang - 3];
      return (q.rang === 1 ? 'L’affirmation s’écrit : « ' : q.rang === 2 ? 'Pour la réciproque, on échange la condition et la conclusion : « ' : 'Pour la contraposée, on échange la condition et la conclusion, et on prend leur contraire : « ') + phrase(a, c[b[0]], c[b[1]]) + ' »';
    },
    consigne: function (q, champ) {
      const h = MEP.html, a = AFFIRMATIONS[q.n], p = function (c) { return h('p', {}, c); }, l = [p('Voici une affirmation ; elle peut être vraie ou fausse.'), p(h('strong', {}, '« ' + a.texte + ' »'))];
      if (q.rang === 3) return l.concat(p('c) « ' + phrase(a, a.m[0], a.m[1]) + ' »'), p('Cette affirmation est-elle vraie ou fausse ?'));
      if (q.rang === 4) return l.concat(p('d) Sa réciproque est : « ' + phrase(a, a.m[1], a.m[0]) + ' »'), p('Cette réciproque est-elle vraie ou fausse ?'));
      return l.concat(p(q.rang === 1 ? 'a) Rédige cette affirmation sous la forme « Si … alors … ».' : q.rang === 2 ? 'b) Rédige sa réciproque.' : 'e) Rédige sa contraposée.'),
        h('p', { style: 'line-height:2.8' }, ['Si un ' + a.sujet + ' ', champ('si')]), h('p', { style: 'line-height:2.8' }, ['alors ce ' + a.sujet + ' ', champ('alors'), '.']));
    },
    saisie: function (q) {
      if (q.rang === 3 || q.rang === 4) return { type: 'choix', choix: [['vraie', 'Vraie'], ['fausse', 'Fausse']], colonnes: 2 };
      const c = choixDe(AFFIRMATIONS[q.n]), l = q.ordre.map(function (i) { return [String(i), c[i]]; });
      return { type: 'champs', champs: { si: { choix: l, etiquette: 'Condition, après « Si »' }, alors: { choix: l, etiquette: 'Conclusion, après « alors »' } } };
    },
    aide: function (zone) {
      const h = MEP.html, p = function () { return h('p', {}, [].slice.call(arguments)); }, u = function (t) { return h('u', {}, t); }, s = function (t) { return h('strong', {}, t); };
      zone.append(p('Exemple : « Deux nombres impairs ont une somme paire. »'), p('• Forme « Si … alors … » : si ', u('deux nombres sont impairs'), ', alors ', s('leur somme est paire'), '.'),
        p('• Réciproque : on échange la condition et la conclusion. Si ', s('la somme de deux nombres entiers est paire'), ', alors ', u('ces deux nombres sont impairs'), '.'),
        p('• Contraposée : on échange, et on prend les contraires. Si ', s('la somme de deux nombres entiers n’est pas paire'), ', alors ', u('ces deux nombres ne sont pas tous les deux impairs'), '.'),
        p('Pour montrer qu’une affirmation est fausse, un seul contre-exemple suffit : 4 + 6 = 10 est pair, mais 4 et 6 ne sont pas impairs. Ici, la réciproque est donc fausse, alors que l’affirmation est vraie.'),
        p('Attention aux contraires : le contraire de « inférieur à 7 » est « supérieur ou égal à 7 » ; le contraire de « rouge et rond » est « pas rouge ou pas rond ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
