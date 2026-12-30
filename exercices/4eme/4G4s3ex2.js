/*
 * 4G4s3ex2.js — « Calculer la mesure de l’angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const exo = {
    id: '4G4s3ex2',
    titre: 'Calculer la mesure de l’angle',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !', quotient: 'Faux ! Tu as dû arrondir le quotient !' },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, rang = numero % 2;
      return K.nouveau(partie, function () {
        let c, a, b;
        do {
          if (numero < 6) c = MEP.saisi(MEP.decimal(alea.entier(1, 999), 3));
          else { a = alea.entier(2, 22); b = alea.entier(2, 42); while (b <= a) b++; c = a + '/' + b; }
        } while (c === '0,5' || c === '0,453' || c === '4/11' || 2 * a === b || !K.net('acos(' + c + ')', rang));
        return { cle: c, c: c, rang: rang, n: {}, att: { x: K.resultat('acos(' + c + ')', rang, 'Mesure de l’angle') } };
      });
    },
    // Angles obtenus en arrondissant d'abord le quotient au dixième ou au centième.
    pieges: function (q) {
      if (q.c.indexOf('/') < 0) return [];
      return [1, 2].map(function (r) { return MEP.saisi(MEP.arrondiReel('acos(' + MEP.saisi(MEP.arrondiReel(q.c, r)) + ')', q.rang)); }).filter(function (x) { return x !== MEP.cos4G4.solution(q).x; });
    },
    verifier: function (q, r) { const c = MEP.cos4G4.verifier(q, r); return c !== 'juste' && r && exo.pieges(q).indexOf(r.x) >= 0 ? 'quotient' : c; },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { const p = exo.pieges(q); return p.map(function (x) { return [{ x: x }, 'quotient']; }).concat(MEP.cos4G4.exemples(q).filter(function (e) { return p.indexOf(e[0].x) < 0; })); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4;
      return [K.p('Avec la touche cos⁻¹ de la calculatrice, réglée en degrés, donne la valeur arrondie de la mesure de l’angle aigu a.'), K.p('Si ', K.f('cos(a) = ' + q.c), ', alors ', K.f('a ≈ {x}"°"', champ), K.arrondi(q.rang))];
    },
    explication: function (q) {
      const K = MEP.cos4G4;
      return [K.f('acos(' + q.c + ') ≈ ' + MEP.saisi(MEP.reel('acos(' + q.c + ')').tronque(5)) + '…'), ' ; mesure arrondie ' + K.RANGS[q.rang] + ' : ' + K.solution(q).x + '°.'];
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      zone.append(K.p('Quand on connaît le cosinus d’un angle aigu, la touche cos⁻¹ donne la mesure de cet angle.'));
      K.liste(zone, [
        ['Si ', K.f('cos(b) = 0,453'), ' : on tape cos⁻¹(0,453). La calculatrice affiche 63,063… Donc b ≈ 63° à l’unité.'],
        ['Si ', K.f('cos(b) = 4/11'), ' : on tape cos⁻¹(4 ÷ 11). La calculatrice affiche 68,676… Donc b ≈ 68,7° au dixième.'],
        ['N’arrondis pas le quotient avant d’utiliser cos⁻¹ : garde la fraction dans le calcul.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
