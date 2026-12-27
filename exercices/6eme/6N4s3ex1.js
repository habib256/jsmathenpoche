/*
 * 6N4s3ex1.js — « Dans le langage courant »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // La réponse vaut num/den du nombre de départ, noté # dans le texte. reste : on demande ce qu'il reste.
  // dire(c, u) : la correction ; u est une part.
  const SITUATIONS = [
    { texte: 'J’ai # bonbons. J’en mange le quart. Combien de bonbons ai-je mangés ?', den: 4, num: 1, min: 2, max: 12, unite: 'bonbons', dire: function (c, u) { return 'Le quart de ' + c + ' : ' + c + ' ÷ 4 = ' + u + '. J’ai mangé ' + u + ' bonbons.'; } },
    { texte: 'J’ai # bonbons. J’en mange les trois quarts. Combien de bonbons ai-je mangés ?', den: 4, num: 3, min: 2, max: 12, unite: 'bonbons', dire: function (c, u) { return 'Un quart de ' + c + ' : ' + c + ' ÷ 4 = ' + u + '. Trois quarts : 3 × ' + u + ' = ' + 3 * u + '. J’ai mangé ' + 3 * u + ' bonbons.'; } },
    { texte: 'J’ai # bonbons. J’en mange le quart. Combien de bonbons me reste-t-il ?', den: 4, num: 3, min: 2, max: 12, unite: 'bonbons', reste: true, dire: function (c, u) { return 'J’en mange le quart : ' + c + ' ÷ 4 = ' + u + '. Il en reste ' + c + ' − ' + u + ' = ' + 3 * u + ', c’est-à-dire les trois quarts.'; } },
    { texte: 'J’ai # bonbons. J’en mange les trois quarts. Combien de bonbons me reste-t-il ?', den: 4, num: 1, min: 2, max: 12, unite: 'bonbons', reste: true, dire: function (c, u) { return 'Si j’en mange les trois quarts, il en reste le quart : ' + c + ' ÷ 4 = ' + u + '. Il me reste ' + u + ' bonbons.'; } },
    { texte: 'Calcule de tête le tiers de #.', den: 3, num: 1, min: 2, max: 20, dire: function (c, u) { return 'Le tiers de ' + c + ' : ' + c + ' ÷ 3 = ' + u + '.'; } },
    { texte: 'Calcule de tête les deux tiers de #.', den: 3, num: 2, min: 2, max: 20, dire: function (c, u) { return 'Un tiers de ' + c + ' : ' + c + ' ÷ 3 = ' + u + '. Deux tiers : 2 × ' + u + ' = ' + 2 * u + '.'; } },
    { texte: 'Un chaudron contient # litres quand il est plein. Combien de litres contient-il quand il est à moitié plein ?', den: 4, num: 2, min: 5, max: 20, unite: 'litres', dire: function (c) { return 'La moitié de ' + c + ' : ' + c + ' ÷ 2 = ' + c / 2 + '. Il contient ' + c / 2 + ' litres.'; } },
    { texte: 'Combien y a-t-il de minutes dans trois quarts d’heure ?', den: 4, num: 3, min: 15, max: 15, unite: 'minutes', dire: function () { return 'Une heure dure 60 minutes. Un quart d’heure : 60 ÷ 4 = 15. Trois quarts d’heure : 3 × 15 = 45. Il y a 45 minutes.'; } },
    { texte: 'Combien y a-t-il de secondes dans un tiers de minute ?', den: 3, num: 1, min: 20, max: 20, unite: 'secondes', dire: function () { return 'Une minute dure 60 secondes. Un tiers de minute : 60 ÷ 3 = 20. Il y a 20 secondes.'; } },
    { texte: 'Ce matin, j’avais # billes. À la récréation, j’en ai perdu le sixième. Combien me reste-t-il de billes ?', den: 6, num: 5, min: 4, max: 10, unite: 'billes', reste: true, dire: function (c, u) { return 'J’en ai perdu le sixième : ' + c + ' ÷ 6 = ' + u + '. Il en reste ' + c + ' − ' + u + ' = ' + 5 * u + '.'; } }
  ];

  const exo = {
    id: '6N4s3ex1',
    titre: 'Dans le langage courant',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    // c : le nombre de départ, multiple du dénominateur
    tirer: function (numero, alea) { const s = SITUATIONS[numero - 1]; return { numero: numero, c: s.den * alea.entier(s.min, s.max) }; },
    reponse: function (q) { const s = SITUATIONS[q.numero - 1]; return q.c / s.den * s.num; },
    verifier: function (q, r) {
      const s = SITUATIONS[q.numero - 1], code = MEP.fractions.verifierNombre(r, exo.reponse(q));
      if (code !== 'faux') return code;
      if (s.reste && MEP.nb(r).egale(q.c - exo.reponse(q))) return 'reste';
      return s.num > 1 && MEP.nb(r).egale(q.c / s.den) ? 'une' : 'faux';
    },
    messages: { faux: 'Faux !', reste: 'Faux ! Relis la question : on demande ce qu’il reste.', une: 'Faux ! Tu as calculé une seule part.' },
    solution: function (q) { return String(exo.reponse(q)); },
    explication: function (q) { return SITUATIONS[q.numero - 1].dire(q.c, q.c / SITUATIONS[q.numero - 1].den); },
    consigne: function (q, champ) {
      const s = SITUATIONS[q.numero - 1];
      return [MEP.fractions.p(s.texte.replace('#', q.c)), MEP.fractions.p(['Réponse : ', champ('reponse'), s.unite ? ' ' + s.unite : ''])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 },
    exemples: function (q) {
      const s = SITUATIONS[q.numero - 1], b = exo.reponse(q), l = [['0' + b, 'zeros'], [String(b + 1), 'faux']];
      if (s.reste && q.c - b !== b) l.push([String(q.c - b), 'reste']); else if (s.num > 1) l.push([String(q.c / s.den), 'une']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Prendre une fraction d’un nombre, c’est le partager en parts égales, puis prendre plusieurs de ces parts.'),
        F.liste(['Un demi de 70 : 70 ÷ 2 = 35.', 'Un cinquième de 70 : 70 ÷ 5 = 14.', 'Les quatre cinquièmes de 70 : 70 ÷ 5 = 14, puis 4 × 14 = 56.']),
        F.p('Attention : lis bien si l’on demande ce que l’on prend, ou ce qui reste. Si l’on prend les quatre cinquièmes de 70, il reste un cinquième : 14.'),
        F.p('Pour les durées : 1 heure = 60 minutes et 1 minute = 60 secondes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
