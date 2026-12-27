/*
 * 6N4s3ex7.js — « Petits problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Une situation pour deux questions ; min et max : le nombre dont on prend la fraction.
  const SITUATIONS = [
    { min: 2000, max: 4999, objets: ['romans français', 'romans étrangers', 'bandes dessinées', 'livres scolaires', 'dictionnaires'], de: 'de ces livres', texte: function (n) { return 'Au CDI du collège, il y a ' + n + ' livres.'; } },
    { min: 1000, max: 1999, objets: ['billes bleues', 'billes rouges', 'billes vertes', 'billes jaunes', 'billes violettes'], de: 'de ces billes', texte: function (n) { return 'Dans sa collection, Sébastien a ' + n + ' billes.'; } },
    { min: 250, max: 499, objets: ['poules', 'canards', 'dindons', 'pintades', 'lapins'], de: 'de ces animaux', texte: function (n) { return 'Dans sa basse-cour, Rafaël a ' + n + ' animaux.'; } },
    { min: 550, max: 949, objets: ['filles', 'garçons', 'demi-pensionnaires', 'élèves de sixième', 'externes'], de: 'de ces élèves', texte: function (n) { return 'Au collège Marcel Pagnol, il y a ' + n + ' élèves.'; } },
    { min: 550, max: 949, tout: true, objets: ['pommiers', 'poiriers', 'pêchers', 'cerisiers', 'pruniers'], de: 'des arbres fruitiers', texte: function (n, f) { return 'Dans le domaine du père Michel, il y a ' + n + ' arbres. Parmi ces arbres, il y a ' + f + ' arbres fruitiers.'; } }
  ];

  const exo = {
    id: '6N4s3ex7',
    titre: 'Petits problèmes',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', autres: 'Faux ! Relis bien l’énoncé : de quoi prend-on la fraction ?', reste: 'Faux ! Tu as calculé le nombre des autres.' },
    // num/den : fraction irréductible inférieure à 1/2 ; total : ce dont on prend la fraction ; tout : le nombre d'arbres (questions 9 et 10)
    tirer: function (numero, alea) {
      const F = MEP.fractions, s = SITUATIONS[Math.floor((numero - 1) / 2)];
      const f = F.jusqua(function () { return [alea.entier(numero % 2 ? 1 : 2, 10), alea.entier(2, 10)]; }, function (c) { return 2 * c[0] < c[1] && F.pgcd(c[0], c[1]) === 1; });
      const total = F.jusqua(function () { return alea.entier(s.min, s.max); }, function (n) { return n % f[1] === 0; });
      return { situation: Math.floor((numero - 1) / 2), num: f[0], den: f[1], total: total, tout: s.tout ? F.jusqua(function () { return alea.entier(950, 2949); }, function (n) { return n > total + 100; }) : 0, objet: alea.un(s.objets) };
    },
    reponse: function (q) { return q.total / q.den * q.num; },
    verifier: function (q, r) {
      const code = MEP.fractions.verifierNombre(r, exo.reponse(q));
      if (code !== 'faux') return code;
      const n = MEP.nb(r);
      return q.tout && n.fois(q.den).egale(q.tout * q.num) ? 'autres' : n.egale(q.total - exo.reponse(q)) ? 'reste' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.reponse(q)); },
    explication: function (q) {
      const F = MEP.fractions, t = F.texte(q.total), u = q.total / q.den;
      const l = q.tout ? ['On prend la fraction des arbres fruitiers, pas de tous les arbres. '] : [];
      return l.concat(q.num === 1 ? [t + ' ÷ ' + q.den + ' = ' + F.texte(u) + '. '] : [t + ' ÷ ' + q.den + ' = ' + F.texte(u) + ', puis ' + q.num + ' × ' + F.texte(u) + ' = ' + F.texte(exo.reponse(q)) + '. '], 'Il y a ' + F.texte(exo.reponse(q)) + ' ' + q.objet + '.');
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, s = SITUATIONS[q.situation], de = /^[aeiouyéh]/.test(q.objet) ? 'd’' : 'de ';
      const part = q.num === 1 ? 'Un ' + F.nommer(q.den) + ' ' : F.fr(q.num, q.den);
      return [F.p(s.texte(F.texte(q.tout || q.total), F.texte(q.total))), F.p([part, (q.num === 1 ? '' : ' ') + s.de + ' sont des ' + q.objet + '.']),
        F.p('Combien y a-t-il ' + de + q.objet + ' ?'), F.p([champ('reponse'), ' ' + q.objet])];
    },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 7 },
    exemples: function (q) {
      const b = exo.reponse(q), l = MEP.fractions.exemplesNombre(b).concat([[MEP.saisi(q.total - b), 'reste']]);
      if (q.tout && q.tout * q.num % q.den === 0 && q.tout * q.num / q.den !== q.total - b) l.push([MEP.saisi(q.tout * q.num / q.den), 'autres']);
      return l;
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Exemple : dans un parking, il y a 360 véhicules ; ', F.fr(2, 9), ' de ces véhicules sont des motos.']),
        F.liste(['On cherche de quoi on prend la fraction : ici, des 360 véhicules.', ['On calcule ', F.fr(2, 9), ' × 360. Un neuvième de 360 : 360 ÷ 9 = 40.'], 'Deux neuvièmes : 2 × 40 = 80. Il y a 80 motos.']),
        F.p('Un énoncé peut contenir un nombre qui ne sert pas. Tu peux utiliser la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
