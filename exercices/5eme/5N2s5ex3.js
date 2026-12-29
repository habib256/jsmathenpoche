/*
 * 5N2s5ex3.js — « Problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Énoncés : {1} et {2} sont les fractions données, {3} la réponse de la première question ; {n} et {m} : un score.
  const PROBLEMES = [
    { texte: ['Brian a mangé les {1} d’une tarte aux pommes, et son frère les {2} du reste.'], demande: 'Quelle fraction de la tarte aux pommes le frère de Brian a-t-il mangée ?',
      suite: 'Le frère de Brian a donc mangé les {3} de la tarte aux pommes.', fin: 'Quelle fraction de la tarte aux pommes reste-t-il ?', reste: 'ce que Brian n’a pas mangé', ok: function (x, y) { return y >= .4; } },
    { texte: ['Marine passe les {1} de son année au collège.', 'Elle apprend ses leçons pendant les {2} du temps qu’il reste.'], demande: 'Pendant quelle fraction de l’année Marine apprend-elle ses leçons ?',
      suite: 'Marine passe donc les {3} de l’année à apprendre ses leçons.', fin: 'Quelle fraction de l’année lui reste-t-il, en dehors du collège et de ses leçons ?', reste: 'le temps passé hors du collège', ok: function (x, y) { return x >= .3288 && x <= .4384 && y <= .2; } },
    { texte: ['Les {1} des billes de Matthieu sont des agates, les autres sont des porcelaines.', 'Les {2} de ses porcelaines sont bleues.'], demande: 'Quelle fraction des billes de Matthieu représentent les porcelaines bleues ?',
      suite: 'Les {3} des billes de Matthieu sont donc des porcelaines bleues.', fin: 'Quelle fraction des billes de Matthieu représentent les porcelaines qui ne sont pas bleues ?', reste: 'les porcelaines', ok: function (x, y) { return x >= .3288 && x <= .4384 && y >= .6; } },
    { texte: ['Les {1} des électeurs ont voté lors des élections municipales de Mathenville.', 'Les {2} de ceux qui n’ont pas voté sont allés à la mer.'], demande: 'Quelle fraction des électeurs de Mathenville représentent ceux qui sont allés à la mer au lieu de voter ?',
      suite: 'Les {3} des électeurs sont donc allés à la mer au lieu de voter.', fin: 'Quelle fraction des électeurs n’ont pas voté et ne sont pas allés à la mer ?', reste: 'ceux qui n’ont pas voté', ok: function (x, y) { return x >= .6 && y >= .5; } },
    { texte: ['Les {1} des matches d’un championnat se sont terminés sur une égalité.', 'Les {2} des autres matches ont eu pour résultat {n} à {m}.'], demande: 'Quelle fraction des matches de ce championnat se sont terminés sur le score de {n} à {m} ?',
      suite: 'Les {3} des matches se sont donc terminés sur le score de {n} à {m}.', fin: 'Quelle fraction des matches se sont terminés sur une victoire, mais avec un autre score ?', reste: 'les matches qui ont un vainqueur', ok: function () { return true; } }
  ];

  const exo = {
    id: '5N2s5ex3',
    titre: 'Problèmes',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // Une situation sert à deux questions : e/f, puis g/h du reste.
    preparer: function (alea) {
      const F = MEP.fractions;
      return PROBLEMES.map(function (p) {
        const t = F.jusqua(function () { return [alea.entier(2, 10), alea.entier(3, 11), alea.entier(2, 15), alea.entier(6, 20)]; }, function (c) {
          const e = c[0], f = c[1], g = c[2], h = c[3];
          return e < f && g < h && !(f === 5 && h === 7) && f * h <= 100 && F.pgcd((f - e) * g, f * h) === 1 && p.ok(e / f, g / h);
        });
        return { e: t[0], f: t[1], g: t[2], h: t[3], buts: alea.parmi(2, [0, 1, 2, 3]).sort(function (a, b) { return b - a; }) };
      });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ cas: Math.floor((numero - 1) / 2), suite: numero % 2 === 0 }, partie.serie[Math.floor((numero - 1) / 2)]); },
    haut: function (q) { return (q.f - q.e) * (q.suite ? q.h - q.g : q.g); },
    verifier: function (q, r) { return MEP.fractions5.fraction.verifier(r, exo.haut(q), q.f * q.h); },
    fautes: function (q, r) { return MEP.fractions5.fin({ num: Number(r.num), den: Number(r.den) }, 'num', 'den', exo.haut(q), q.f * q.h); },
    solution: function (q) { return { num: String(exo.haut(q)), den: String(q.f * q.h) }; },
    explication: function (q) {
      const F = MEP.fractions, C = MEP.fractions5, d = q.f * q.h, un = q.f - q.e, a = function () { return F.fr(un, q.f); }, n = un * q.g;
      const debut = ['1 − ', F.fr(q.e, q.f), ' = ', a()];
      const l = ['On calcule d’abord ' + PROBLEMES[q.cas].reste + ' : ', F.ensemble(debut), '. '];
      if (!q.suite) return l.concat('On en prend les ', F.fr(q.g, q.h), ' : ', F.ensemble([a(), ' × ', F.fr(q.g, q.h), ' = ', F.fr(n, d)]), '.');
      return l.concat('On enlève la fraction déjà trouvée : ', F.ensemble([a(), ' − ', F.fr(n, d), ' = ', F.fr(un * q.h, d), ' − ', F.fr(n, d), ' = ', F.fr(exo.haut(q), d)].concat(C.simplifiee(exo.haut(q), d))), '.');
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, p = PROBLEMES[q.cas], f = [F.fr(q.e, q.f), F.fr(q.g, q.h), F.fr((q.f - q.e) * q.g, q.f * q.h)];
      const phrase = function (t) { return F.p(t.replace(/\{n\}/g, String(q.buts[0])).replace(/\{m\}/g, String(q.buts[1])).split(/\{(\d)\}/).map(function (m, i) { return i % 2 ? f[Number(m) - 1] : m; })); };
      return p.texte.map(phrase).concat(q.suite ? [phrase(p.suite), phrase(p.fin)] : [phrase(p.demande)], MEP.fractions5.ligne('', ['Réponse : ', MEP.fraction(champ('num'), champ('den'))]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } } },
    exemples: function (q) { return MEP.fractions5.fraction.exemples(exo.haut(q), q.f * q.h); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Exemple : Luc a lu les ', F.fr(2, 5), ' d’un livre lundi, et les ', F.fr(3, 7), ' du reste mardi.']),
        F.liste([['Le livre entier représente 1, ou ', F.fr(5, 5), '. Après lundi, il reste ', F.ensemble([F.fr(5, 5), ' − ', F.fr(2, 5), ' = ', F.fr(3, 5)]), ' du livre.'],
          ['Mardi, Luc a lu les ', F.fr(3, 7), ' de ces ', F.fr(3, 5), ' : on multiplie. ', F.ensemble([F.fr(3, 7), ' × ', F.fr(3, 5), ' = ', F.fr(9, 35)]), '.'],
          ['Pour savoir ce qu’il reste après mardi, on soustrait, avec le même dénominateur : ', F.ensemble([F.fr(3, 5), ' − ', F.fr(9, 35), ' = ', F.fr(21, 35), ' − ', F.fr(9, 35), ' = ', F.fr(12, 35)]), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
