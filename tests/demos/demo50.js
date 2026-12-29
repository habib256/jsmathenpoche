/*
 * tests/demos/demo50.js — valeur exacte avec π, puis arrondi ou troncature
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
    id: 'demo50',
    titre: 'Valeur exacte et valeur arrondie avec π',
    questions: 9,
    essais: 2,
    modules: ['nombres-reels'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais simplifie ton résultat !' },
    messages: {
      faux: 'Faux !', signe: 'Un volume est positif !', valeur_exacte: 'Faux ! La valeur exacte s’écrit avec π.', pi_oublie: 'Tu as oublié π !', approche: 'Tu as donné la valeur exacte : il faut l’arrondir !',
      tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', arrondi: 'Tu as arrondi le nombre au lieu de le tronquer !', rang: 'Regarde bien le rang demandé !', diametre: 'Tu as pris le diamètre pour le rayon !'
    },
    tirer: function (numero, alea) {
      const genre = ['exacte', 'arrondie', 'tronquee'][(numero - 1) % 3], rang = alea.entier(0, 2);
      let q;
      do {
        const r = alea.entier(2, 15);
        q = { genre: genre, rang: rang, r: r, calcul: '4×π×' + r + '^3/3', faux: '4×π×' + 2 * r + '^3/3' };
      } while (genre !== 'exacte' && !MEP.loinDuMilieu(q.calcul, rang, { tronque: true })); // l'arrondi et la troncature sont sans piège
      return q;
    },
    verifier: function (q, r) {
      return MEP.comparerReels(r, q.calcul, { forme: q.genre === 'exacte' ? 'simplifiee' : q.genre, rang: q.rang, confusions: { diametre: q.faux } });
    },
    solution: function (q) {
      const v = MEP.reel(q.calcul);
      return q.genre === 'exacte' ? v.texte() : MEP.saisi(q.genre === 'arrondie' ? v.arrondi(q.rang) : v.tronque(q.rang));
    },
    explication: function (q) {
      const v = MEP.reel(q.calcul);
      return ['V = ', MEP.formule('4/3×π×' + q.r + '^3 = ' + v.texte()), ' cm³ ≈ ' + v.tronque(4).texte() + '… cm³.'];
    },
    consigne: function (q) {
      const rang = ['à l’unité', 'au dixième', 'au centième'][q.rang];
      return 'Une boule a un rayon de ' + q.r + ' cm. ' + (q.genre === 'exacte' ? 'Donne la valeur exacte de son volume' : 'Donne son volume, ' + (q.genre === 'arrondie' ? 'arrondi ' : 'tronqué ') + rang) + ' : {reponse} cm³';
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',π/() '); }, max: 14, curseur: true, montrer: montrer },
    exemples: function (q) {
      const v = MEP.reel(q.calcul), t = function (n) { return MEP.saisi(n); };
      if (q.genre === 'exacte') return [[t(v.arrondi(2)), 'valeur_exacte'], [v.texte().replace('π', ''), 'pi_oublie'], [MEP.reel(q.faux).texte(), 'diametre'], ['−' + v.texte(), 'signe'], ['5π+', 'ecriture'], ['5,0π', 'zeros'], ['4×' + q.r + '^3×π/3', 'non_simplifie']];
      const a = v.arrondi(q.rang), b = v.tronque(q.rang), l = [[v.texte(), 'approche'], [t(v.tronque(q.rang + 2)), 'rang']];
      return a.egale(b) ? l : l.concat([q.genre === 'arrondie' ? [t(b), 'tronque'] : [t(a), 'arrondi']]);
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, ['Volume d’une boule de rayon r : ', MEP.formule('4/3×π×r^3'), '. Pour un rayon de 1 cm : ', MEP.formule('(4π)/3'), ' cm³ est la valeur exacte.']),
        MEP.html('p', {}, 'La calculatrice donne 4,188 7… : 4,2 est l’arrondi au dixième, 4,1 est la troncature au dixième.'));
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
