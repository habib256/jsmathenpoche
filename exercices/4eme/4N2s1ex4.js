/*
 * 4N2s1ex4.js — « Signe d'une fraction »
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
    id: '4N2s1ex4',
    titre: 'Signe d\'une fraction',
    essais: 2,
    modules: ['deroulement', 'choix', 'nombres', 'nombres-reels', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    remarques: { vide: function (q) { return q.numero < 6 ? 'Il faut choisir une réponse !' : 'Il faut écrire une réponse !'; }, incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ta fraction est mal écrite !' },
    messages: { faux: 'Faux !', signe: 'Faux ! Regarde bien le signe !', denominateur: 'Faux ! Le dénominateur doit être positif !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !' },
    preparer: function (alea) { return { inverse: alea.entier(0, 1) === 1 }; },
    // g/h : la fraction ; moins : elle est précédée d'un signe « − ».
    tirer: function (numero, alea, partie) {
      const impair = numero % 2 === 1, moins = partie.serie.inverse ? impair || numero === 6 : !impair || numero === 7;
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 151), alea.entier(2, 151)]; }, function (c) { return MEP.fractions.pgcd(c[0], c[1]) === 1; });
      return { numero: numero, moins: moins, g: numero === 3 || numero === 8 ? t[0] : -t[0], h: [1, 2, 6, 7].indexOf(numero) >= 0 ? t[1] : -t[1], ordre: alea.melange(['positif', 'négatif']) };
    },
    haut: function (q) { return (q.moins ? -1 : 1) * q.g * Math.sign(q.h); }, // numérateur quand le dénominateur est positif
    ecrit: function (q) { return MEP.fractions.ensemble([q.moins ? '− ' : '', MEP.fractions4N2.fr([q.g, q.h])]); },
    temps: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, H = exo.haut(q), D = Math.abs(q.h), n = (q.moins ? 1 : 0) + (q.g < 0 ? 1 : 0) + (q.h < 0 ? 1 : 0);
      const compte = 'Il y a ' + n + ' signe' + (n > 1 ? 's' : '') + ' « − » : le nombre est ' + (H > 0 ? 'positif' : 'négatif') + '. ';
      const quotient = 'Le quotient de deux nombres ' + (q.g * q.h > 0 ? 'de même signe est positif' : 'de signes contraires est négatif');
      if (q.numero < 6) return [{
        essais: 1,
        consigne: function (q) { return [F.p('Choisis le bon signe.'), F.p(['Le nombre ', exo.ecrit(q), ' est :'])]; },
        saisie: function (q) { return { type: 'choix', colonnes: 2, choix: q.ordre.map(function (c) { return [c, c]; }) }; },
        verifier: function (q, r) { return !r ? 'vide' : r === (H > 0 ? 'positif' : 'négatif') ? 'juste' : 'faux'; },
        solution: function () { return H > 0 ? 'positif' : 'négatif'; },
        explication: function () { return quotient + (q.moins ? ', et le signe « − » devant la fraction donne l’opposé' : '') + '. ' + compte; }
      }];
      return [{
        consigne: function (q) { return [F.p('Réécris cette fraction avec un dénominateur positif. Choisis d’abord la forme de ta réponse.'), F.p([exo.ecrit(q), ' = …'])]; },
        saisie: { type: 'deroulement:forme', formes: [{ id: 'fraction', titre: 'Signe au numérateur' }, { id: 'signe-fraction', titre: 'Signe devant la fraction' }] },
        verifier: function (q, r) {
          if (!r) return 'vide';
          if (MEP.incomplet(r)) return 'incomplet';
          const lu = MEP.lireFraction(r), bon = MEP.quotient(H, D);
          if (lu.code) return lu.code;
          if (lu.valeur.egale(bon)) return lu.den.signe() < 0 ? 'denominateur' : 'juste';
          return lu.valeur.egale(bon.fois(-1)) ? 'signe' : 'faux';
        },
        solution: function () { return R.n(H) + '/' + D; },
        autresJustes: function () { return H < 0 ? ['−(' + -H + '/' + D + ')'] : []; },
        explication: function (q) { return [compte, F.ensemble([exo.ecrit(q), ' = ', R.fr([H, D])].concat(H < 0 ? [' = − ', R.fr([-H, D])] : [])), '.']; },
        exemples: function () { return [[R.n(-H) + '/' + D, 'signe'], [H < 0 ? -H + '/(−' + D + ')' : '−' + H + '/(−' + D + ')', 'denominateur'], [R.n(H) + '/0', 'denominateur_nul'], [R.n(H * D) + '/' + (Math.abs(H) + D), 'faux'], [R.n(H) + '/…', 'incomplet'], [R.n(H) + '/0' + D, 'zeros']]; }
      }];
    },
    aide: function (zone) {
      const F = MEP.fractions, R = MEP.fractions4N2;
      zone.append(F.p('Le quotient de deux nombres relatifs a le même signe que leur produit : il est positif si les deux nombres ont le même signe, négatif s’ils sont de signes contraires.'),
        F.liste([[R.fr([-3, 7]), ' est négatif ; ', R.fr([3, -7]), ' est négatif ; ', R.fr([-3, -7]), ' est positif.'],
          [F.ensemble([R.fr([-3, 7]), ' = ', R.fr([3, -7]), ' = − ', R.fr([3, 7])]), ' et ', F.ensemble([R.fr([-3, -7]), ' = ', R.fr([3, 7])]), '.'],
          ['Un signe « − » devant une fraction donne son opposé : ', F.ensemble(['− ', R.fr([-3, 7]), ' = ', R.fr([3, 7])]), '.']]),
        F.p('Pour connaître le signe, on peut compter les signes « − » : s’il y en a un nombre pair, le nombre est positif ; s’il y en a un nombre impair, il est négatif.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
