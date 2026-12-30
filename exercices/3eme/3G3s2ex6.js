/*
 * 3G3s2ex6.js — « Aire »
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
    id: '3G3s2ex6',
    titre: 'Aire',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/3G3s1calculs'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '³'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Tes calculs sont incorrects !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On demande une valeur arrondie, sans π !', diametre: 'As-tu confondu le rayon et le diamètre ?', autre: 'As-tu calculé un volume au lieu d’une aire ?', non_simplifie: 'Effectue le calcul !' },
    // Rayon (1, 3, 5) ou diamètre (2, 4) ; valeur exacte (1, 2), arrondie à l'unité (3, 4) puis au centième (5).
    tirer: function (numero, alea) {
      const q = { numero: numero };
      do q.r = numero < 3 ? 10 * alea.entier(5, 10) : alea.entier(50, 120); while (numero > 2 && MEP.ronds3G3.ambigu(exo.donnees(q)));
      return q;
    },
    donnees: function (q) {
      const K = MEP.ronds3G3, r = exo.rayon(q);
      return { coef: K.aire(r), exact: q.numero < 3, rang: q.numero < 5 ? 0 : 2, unite: 'cm²', erreurs: { diametre: K.aire('2×' + r), autre: K.volume(r) } };
    },
    exemples: function (q) { return MEP.ronds3G3.exemples(exo.donnees(q)); },
    rayon: function (q) { return MEP.ronds3G3.dix(q.r); },
    diametre: function (q) { return q.numero === 2 || q.numero === 4; },
    donne: function (q) { return MEP.decimal(exo.diametre(q) ? 2 * q.r : q.r, 1).texte() + ' cm'; },
    verifier: function (q, r) { return MEP.ronds3G3.verifier(exo.donnees(q), r); },
    solution: function (q) { return MEP.ronds3G3.solution(exo.donnees(q)); },
    autresJustes: function (q) { return MEP.ronds3G3.autresJustes(exo.donnees(q)); },
    consigne: function (q, champ) {
      const K = MEP.ronds3G3, exact = q.numero < 3;
      return [K.p(['Aire d’une sphère : ', MEP.formule('4×π×R²')]), K.p((exact ? 'Calcule la valeur exacte de l’aire' : 'Calcule l’aire') + ' d’une sphère de ' + (exo.diametre(q) ? 'diamètre ' : 'rayon ') + exo.donne(q) + '.' + (exact ? '' : ' Arrondis le résultat ' + K.RANGS[exo.donnees(q).rang] + '.')), K.p([exact ? 'A = ' : 'A ≈ ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, max: 9, etiquette: 'Aire en centimètres carrés' },
    explication: function (q) { return MEP.ronds3G3.explication(exo.donnees(q), 'A', exo.rayon(q), false, exo.diametre(q) ? ['Le rayon est la moitié du diamètre : ' + MEP.decimal(q.r, 1).texte() + ' cm.'] : []); },
    figure: function (q, zone) { MEP.ronds3G3.boule(zone, exo.donne(q), exo.diametre(q), 'Sphère'); },
    aide: function (zone) {
      const K = MEP.ronds3G3;
      zone.append(K.p(['L’aire d’une sphère de rayon R est ', MEP.formule('A = 4×π×R²'), '. R² signifie R × R.']), K.p('Si on te donne le diamètre, divise-le d’abord par 2 pour avoir le rayon.'),
        K.p('Exemple : une sphère de diamètre 8 cm a pour rayon 4 cm.'), K.p(['Valeur exacte : ', MEP.formule('A = 4×π×4² = 64π'), ' cm².']), K.p('Valeur arrondie : 64 × π ≈ 201,0619. À l’unité, 201 cm² ; au centième, 201,06 cm².'), K.p('La valeur exacte garde le nombre π.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
