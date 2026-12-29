/*
 * tests/demos/demo52.js — arrondi d’un cosinus, d’un angle, d’une longueur
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const montrer = function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); };
  const exo = {
    id: 'demo52',
    titre: 'Arrondir avec cos et cos⁻¹',
    questions: 8,
    essais: 2,
    modules: ['nombres-reels'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', inverse: 'Tu confonds cos et cos⁻¹ !', tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Regarde bien le rang demandé !', signe: 'Faux ! Il n’y a pas de signe « − » ici.', approche: 'Donne une valeur arrondie !' },
    tirer: function (numero, alea) {
      let q;
      do {
        const k = alea.entier(101, 989), d = alea.entier(12, 84), l = alea.entier(21, 99);
        q = [{ texte: 'cos(' + d + ')', rang: 2 }, { texte: 'acos(0,' + k + ')', rang: 0, confusion: 'cos(0,' + k + ')' }, { texte: MEP.saisi(MEP.decimal(l, 1)) + '/cos(' + d + ')', rang: 1 }, { texte: '√(' + l + '²+' + d + '²)', rang: 1 }][(numero - 1) % 4];
      } while (/,\d*0\)/.test(q.texte) || !MEP.loinDuMilieu(q.texte, q.rang));
      return q;
    },
    verifier: function (q, r) { return MEP.comparerReels(r, q.texte, { forme: 'arrondie', rang: q.rang, confusions: q.confusion ? { inverse: q.confusion } : {} }); },
    solution: function (q) { return MEP.saisi(MEP.arrondiReel(q.texte, q.rang)); },
    explication: function (q) { return [MEP.formule(q.texte), ' = ' + MEP.reel(q.texte).tronque(5).texte() + '… ≈ ' + MEP.arrondiReel(q.texte, q.rang).texte() + '.']; },
    consigne: function (q, champ) { return ['Calcule, avec un arrondi ' + ['à l’unité', 'au dixième', 'au centième'][q.rang] + ' (angles en degrés) : ', MEP.formule(q.texte + ' ≈ {reponse}', champ)]; },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(', −'); }, max: 8 },
    exemples: function (q) {
      const v = MEP.reel(q.texte), a = v.arrondi(q.rang), b = v.tronque(q.rang), l = [[q.texte.indexOf('√') < 0 ? '−' + MEP.saisi(a) : v.texte(), q.texte.indexOf('√') < 0 ? 'signe' : v.nombre() && v.nombre().egale(a) ? 'juste' : 'approche'], [',5', 'ecriture'], [MEP.saisi(a) + (a.decimales ? '' : ',') + '000', 'zeros']];
      if (!a.egale(b)) l.push([MEP.saisi(b), 'tronque']);
      if (q.confusion) l.push([MEP.saisi(MEP.arrondiReel(q.confusion, 0)), 'inverse']); else if (v.tronque(4).decimales > q.rang) l.push([MEP.saisi(v.tronque(4)), 'rang']);
      return l;
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'La calculatrice doit être en degrés. Pour arrondir au dixième, regarde le chiffre des centièmes : 7,46… ≈ 7,5 mais 7,43… ≈ 7,4.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
