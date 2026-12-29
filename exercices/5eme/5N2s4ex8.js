/*
 * 5N2s4ex8.js — « Petits problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Énoncés : {1} et {2} sont les deux fractions, {n} un nombre de buts ; conditions sur les fractions.
  const PROBLEMES = [
    { texte: ['Brian a mangé les {1} des {2} de la tarte aux pommes.'], demande: 'Quelle fraction de la tarte aux pommes Brian a-t-il mangée ?', ok: function (x, y) { return y >= .4; } },
    { texte: ['Marine passe les {1} de son année au collège.', 'Elle travaille pendant les {2} du temps passé au collège.'], demande: 'Pendant quelle fraction de l’année Marine travaille-t-elle au collège ?', ok: function (x, y) { return x >= .3288 && x <= .4384 && y >= .6; } },
    { texte: ['Les {1} des billes de Matthieu sont des agates.', 'Les {2} de ses agates sont bleues.'], demande: 'Quelle fraction des billes de Matthieu représentent les agates bleues ?', ok: function (x, y) { return x >= .3288 && x <= .4384 && y >= .6; } },
    { texte: ['Les {1} des électeurs ont voté lors des élections municipales de Mathenville.', 'Les {2} des votants ont voté pour M. Matt Ematic.'], demande: 'Quelle fraction des électeurs a voté pour M. Matt Ematic ?', ok: function (x, y) { return x >= .6 && y >= .5; } },
    { texte: ['Les {1} des matches d’un championnat se sont terminés sur une égalité.', 'Les {2} de ces matches ont eu pour résultat {n} à {n}.'], demande: 'Quelle fraction des matches de ce championnat se sont terminés sur le score de {n} à {n} ?', ok: function () { return true; } }
  ];

  const exo = {
    id: '5N2s4ex8',
    titre: 'Petits problèmes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // les e/f des g/h
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = F.jusqua(function () { return [alea.entier(2, 10), alea.entier(3, 11), alea.entier(2, 15), alea.entier(6, 20)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3];
        return e < f && g < h && !(f === 5 && h === 7) && f * h <= 100 && F.pgcd(e * g, f * h) === 1 && PROBLEMES[numero - 1].ok(e / f, g / h);
      });
      return { numero: numero, e: t[0], f: t[1], g: t[2], h: t[3], buts: alea.entier(0, 3) };
    },
    verifier: function (q, r) { return MEP.fractions5.fraction.verifier(r, q.e * q.g, q.f * q.h); },
    fautes: function (q, r) { return MEP.fractions5.fin({ num: Number(r.num), den: Number(r.den) }, 'num', 'den', q.e * q.g, q.f * q.h); },
    solution: function (q) { return { num: String(q.e * q.g), den: String(q.f * q.h) }; },
    explication: function (q) {
      const F = MEP.fractions, a = F.fr(q.e, q.f), b = F.fr(q.g, q.h);
      return ['Prendre une fraction d’une autre fraction, c’est multiplier ces deux fractions : ', F.ensemble([a, ' × ', b, ' = ', F.produits(q.e, q.g, q.f, q.h), ' = ', F.fr(q.e * q.g, q.f * q.h)]), '.'];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, p = PROBLEMES[q.numero - 1];
      const phrase = function (t) { return F.p(t.replace(/\{n\}/g, String(q.buts)).split(/\{(\d)\}/).map(function (m, i) { return !(i % 2) ? m : m === '1' ? F.fr(q.e, q.f) : F.fr(q.g, q.h); })); };
      return p.texte.map(phrase).concat(phrase(p.demande), MEP.fractions5.ligne('', ['Réponse : ', MEP.fraction(champ('num'), champ('den'))]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } } },
    exemples: function (q) { return MEP.fractions5.fraction.exemples(q.e * q.g, q.f * q.h); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Prendre une fraction ', MEP.html('strong', {}, 'de'), ' quelque chose, c’est multiplier par cette fraction.']),
        F.p(['Exemple : les ', F.fr(2, 5), ' des élèves d’un collège sont demi-pensionnaires et les ', F.fr(3, 7), ' des demi-pensionnaires sont des filles.']),
        F.p(['Les filles demi-pensionnaires représentent les ', F.fr(3, 7), ' des ', F.fr(2, 5), ' des élèves : ', F.ensemble([F.fr(3, 7), ' × ', F.fr(2, 5), ' = ', F.produits(3, 2, 7, 5), ' = ', F.fr(6, 35)]), '.']),
        F.p('Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
