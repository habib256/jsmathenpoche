/*
 * 3G3s2ex7.js — « Volume »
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
    id: '3G3s2ex7',
    titre: 'Volume',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/3G3s1calculs'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '³'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Tes calculs sont incorrects !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', non_decimal: 'La valeur exacte n’est pas un nombre décimal multiplié par π : écris une fraction !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On demande une valeur arrondie, sans π !', diametre: 'As-tu confondu le rayon et le diamètre ?', tiers: 'As-tu bien divisé par 3 ?', autre: 'As-tu calculé une aire au lieu d’un volume ?', denominateur_nul: 'On ne divise pas par zéro !' },
    // Valeur exacte décimale (1) ou non (2), arrondie à l'unité (3, 4) puis au millième (5).
    tirer: function (numero, alea) {
      const q = { numero: numero };
      if (numero === 1) q.r = alea.un([60, 75, 90, 105, 120]);
      else do q.r = alea.entier(50, 120); while (numero === 2 ? q.r % 3 === 0 : MEP.ronds3G3.ambigu(exo.donnees(q)));
      return q;
    },
    donnees: function (q) {
      const K = MEP.ronds3G3, r = exo.rayon(q);
      return { coef: K.volume(r), exact: q.numero < 3, rang: q.numero < 5 ? 0 : 3, unite: 'cm³', erreurs: { diametre: K.volume('2×' + r), tiers: '4×' + r + '³', autre: K.aire(r) } };
    },
    exemples: function (q) { return MEP.ronds3G3.exemples(exo.donnees(q), q.numero < 3); },
    rayon: function (q) { return MEP.ronds3G3.dix(q.r); },
    diametre: function (q) { return q.numero === 2 || q.numero === 4; },
    donne: function (q) { return MEP.decimal(exo.diametre(q) ? 2 * q.r : q.r, 1).texte() + ' cm'; },
    verifier: function (q, r) { return MEP.ronds3G3.verifier(exo.donnees(q), r); },
    solution: function (q) { return MEP.ronds3G3.solution(exo.donnees(q)); },
    autresJustes: function (q) { return MEP.ronds3G3.autresJustes(exo.donnees(q)); },
    consigne: function (q, champ) {
      const K = MEP.ronds3G3, exact = q.numero < 3;
      return [K.p(['Volume d’une boule : ', MEP.formule('(4×π×R³)/3')]), K.p((exact ? 'Calcule la valeur exacte du volume' : 'Calcule le volume') + ' d’une boule de ' + (exo.diametre(q) ? 'diamètre ' : 'rayon ') + exo.donne(q) + '.' + (exact ? '' : ' Arrondis le résultat ' + K.RANGS[exo.donnees(q).rang] + '.'))].concat(exact ? [] : [K.p(['V ≈ ', champ('reponse'), ' cm³'])]);
    },
    saisie: function (q) { return q.numero < 3 ? MEP.ronds3G3.formes(exo.donnees(q), 'V') : { type: 'champs', touches: MEP.touchesReel(',π'), max: 10, etiquette: 'Volume en centimètres cubes' }; },
    explication: function (q) { return MEP.ronds3G3.explication(exo.donnees(q), 'V', exo.rayon(q), false, exo.diametre(q) ? ['Le rayon est la moitié du diamètre : ' + MEP.decimal(q.r, 1).texte() + ' cm.'] : []); },
    figure: function (q, zone) { MEP.ronds3G3.boule(zone, exo.donne(q), exo.diametre(q), 'Boule'); },
    aide: function (zone) {
      const K = MEP.ronds3G3;
      zone.append(K.p(['Le volume d’une boule de rayon R est ', MEP.formule('V = (4×π×R³)/3'), '. R³ signifie R × R × R.']), K.p('Si on te donne le diamètre, divise-le d’abord par 2 pour avoir le rayon.'),
        K.p(['Exemple : boule de rayon 3 cm. ', MEP.formule('V = (4×π×3³)/3 = 36π'), ' cm³ : la division par 3 tombe juste.']), K.p(['Exemple : boule de diamètre 4 cm, donc de rayon 2 cm. ', MEP.formule('V = (4×π×2³)/3 = (32π)/3'), ' cm³ : 32 ÷ 3 ne tombe pas juste, on garde la fraction.']),
        K.p('Valeur arrondie : 32 × π ÷ 3 ≈ 33,51032. À l’unité, 34 cm³ ; au millième, 33,510 cm³.'), K.p('Pour une valeur arrondie, n’arrondis qu’à la fin du calcul.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
