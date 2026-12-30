/*
 * 4N1s3ex1.js — « Signe d’un quotient »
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
    id: '4N1s3ex1',
    titre: 'Signe d’un quotient',
    essais: 1,
    modules: ['deroulement', 'champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut tout compléter !', ecriture: 'Écris + ou − !', accent: 'Vérifie les accents !' },
    messages: { faux: 'Faux !', e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !', e4: 'Faux ! Quatre erreurs !' },
    preparer: function (alea) { return { b: alea.melange([2, 3, 4, 5]), a: alea.melange([6, 7, 8, 9]) }; },
    // Questions 1 à 8 : quatre quotients a ÷ b, le signe puis la phrase ; questions 9 et 10 : quatre signes.
    tirer: function (numero, alea, partie) {
      const s = partie.serie, cas = [['+', '+'], ['-', '+'], ['+', '-'], ['-', '-']], n = function (signe, x) { return signe === '-' ? -x : x; };
      if (numero > 8) return { quotients: alea.melange(cas).map(function (c, i) { return [n(c[0], s.b[i]), n(c[1], s.a[i])]; }), fractions: numero === 10 };
      const i = (numero - 1) >> 1;
      return { a: n(cas[i][0], s.a[i]), b: n(cas[i][1], s.b[i]), phrase: numero % 2 === 0 };
    },
    modele: function (q) {
      const R = MEP.relatifs4N1;
      if (q.quotients) return { titre: 'Trouve le signe de ces quotients : + ou −.', lignes: q.quotients.map(function (c, i) {
        const x = R.avecSigne(c[0]), y = R.avecSigne(c[1]);
        return (q.fractions ? [{ haut: x, bas: y }] : [x + R.op('÷') + y]).concat(' : ', R.signe('s' + (i + 1), c[0] < 0 === c[1] < 0 ? '+' : '−', 'Signe du quotient ' + (i + 1)));
      }) };
      const plus = q.a < 0 === q.b < 0, t = MEP.nb(q.a).texte(), b = R.par(q.b), f = R.op('×'), egalite = '…' + f + b + ' = ' + b + f + '… = ' + t, mot = plus ? 'positif' : 'négatif';
      if (!q.phrase) return { titre: 'Le même nombre manque deux fois. Quel est son signe : + ou − ?', lignes: [[egalite], ['§', 'Le signe du nombre manquant est ', R.signe('reponse', plus ? '+' : '−', 'Signe du nombre manquant')]] };
      return { titre: 'Complète la phrase par un mot.', lignes: [[egalite], ['§', 'Le signe du nombre manquant est ' + (plus ? '+' : '−') + '. Ce nombre est ' + t + R.op('÷') + b + '.'],
        ['§', 'On remarque donc que le quotient d’un nombre ' + (q.a < 0 ? 'négatif' : 'positif') + ' par un nombre strictement ' + (q.b < 0 ? 'négatif' : 'positif') + ' est un nombre ', R.mot('reponse', [mot, mot + 's'])]] };
    },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const s = function (n) { return n < 0 ? 'négatif' : 'positif'; };
      if (q.quotients) return 'Le quotient de deux nombres de même signe est positif. Le quotient de deux nombres de signes contraires est négatif.';
      const n = q.a < 0 === q.b < 0 ? 1 : -1;
      return 'Le produit ' + MEP.nb(q.a).texte() + ' est ' + s(q.a) + ' et le facteur connu, ' + MEP.nb(q.b).texte() + ', est ' + s(q.b) + ' : le nombre manquant est ' + s(n) + '. Le signe du quotient de deux nombres est le même que le signe de leur produit.';
    },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Pour tous nombres a et b (b différent de 0), le quotient de a par b est le nombre qui, multiplié par b, donne a : c’est le nombre manquant dans … × b = b × … = a.', 'Exemples :', [
        '3 × … = 36 : comme 3 × 12 = 36, le nombre manquant est 36 ÷ 3 = 12.', '… × (−3) = 36 : comme (−12) × (−3) = 36, le nombre manquant est 36 ÷ (−3) = −12.', '3 × … = −36 : comme 3 × (−12) = −36, le nombre manquant est −36 ÷ 3 = −12.', '… × (−3) = −36 : comme 12 × (−3) = −36, le nombre manquant est −36 ÷ (−3) = 12.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
