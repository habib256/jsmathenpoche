/*
 * 3G2s4ex5.js — « Utilisation de la calculatrice »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const exo = {
    id: '3G2s4ex5',
    titre: 'Utilisation de la calculatrice',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // cos⁻¹, sin⁻¹, tan⁻¹ et tangente, cosinus ou sinus : dans l'ordre d'origine, questions 1 à 5 : sin⁻¹, tan, cos⁻¹, sin, tan⁻¹.
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, fn = R.FONCTIONS[numero % 3];
      for (;;) {
        if (numero % 2) {
          const n = fn === 'tan' ? alea.entier(1, 100) : alea.entier(1, 999), v = MEP.saisi(MEP.decimal(n, fn === 'tan' ? 0 : 3)), rang = alea.entier(0, 2), calcul = 'a' + fn + '(' + v + ')';
          const degres = Number(MEP.reel(calcul).tronque(0).texte()); // ni 0° ni 90° : l'angle est aigu
          if (degres >= 1 && degres < 89 && R.net(calcul, rang)) return { fn: fn, v: v, rang: rang, att: { x: MEP.cos4G4.resultat(calcul, rang, 'Mesure de l’angle') } };
        } else {
          const m = alea.entier(1, 89), rang = alea.entier(1, 2), calcul = fn + '(' + m + ')', a = MEP.reel(calcul).arrondi(rang);
          if (R.net(calcul, rang) && a.texte() !== '0' && a.texte() !== '1') return { fn: fn, m: m, rang: rang, att: { x: MEP.cos4G4.resultat(calcul, rang) } };
        }
      }
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, rang = MEP.cos4G4.RANGS[q.rang];
      if (q.m) return [R.p('À l’aide de la calculatrice, calcule ' + R.LE[q.fn] + ' de l’angle, en arrondissant ' + rang + '.'), R.p(R.f(q.fn + '(' + q.m + ') ≈ {x}', champ))];
      return [R.p('On connaît ' + R.LE[q.fn] + ' d’un angle aigu. À l’aide de la calculatrice, calcule la mesure de cet angle, en arrondissant ' + rang + '.'), R.p('Si ', R.f(q.fn + '(a) = ' + q.v), ', alors ', R.f('a ≈ {x}"°"', champ))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, v = MEP.reel(q.att.x.calcul).tronque(q.rang + 2).texte(), x = R.solution(q).x;
      return R.lignes([[(q.m ? 'Touche ' + q.fn : 'Touche ' + q.fn + '⁻¹') + ' de la calculatrice : ', R.f(q.att.x.calcul), ' = ' + v + '…'], 'Arrondi ' + MEP.cos4G4.RANGS[q.rang] + ' : ' + x + (q.m ? '.' : '°.')]);
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.puces(zone, [
        ['On connaît l’angle : on utilise la touche cos, sin ou tan. Exemple : ', R.f('sin(35)'), ' = 0,573…, donc ', R.f('sin(35) ≈ 0,57'), ' au centième.'],
        ['On cherche l’angle : on utilise la touche cos⁻¹, sin⁻¹ ou tan⁻¹. Exemple : si ', R.f('cos(a) = 0,3'), ', alors ', R.f('a = acos(0,3)'), ' = 72,54…, donc ', R.f('a ≈ 72,5"°"'), ' au dixième.'],
        ['La calculatrice doit compter les angles en degrés.'],
        ['Pour arrondir, regarde le chiffre qui suit : à partir de 5, on augmente le dernier chiffre gardé de 1.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
