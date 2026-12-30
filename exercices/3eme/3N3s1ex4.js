/*
 * 3N3s1ex4.js — « Calculatrice et racines carrées »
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
    id: '3N3s1ex4',
    titre: 'Calculatrice et racines carrées',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', signe: 'Faux ! Vérifie le signe !', tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // Le nombre dont on cherche l'arrondi, et le rang de l'arrondi : 1, 2 ou 3.
    tirer: function (numero, alea) {
      const e = alea.entier, R = MEP.racines3N3, rang = e(1, 3);
      const calcul = function () {
        const a = numero < 3 || numero === 10 ? e(1, 10) : e(2, 9), b = e(2, numero < 3 || numero === 10 ? 10 : 9);
        if (numero < 3 || numero === 10) {
          const c = R.jusqua(function () { return e(2, 101); }, function (x) { return !R.racine(x); });
          return numero === 1 ? a + '+' + b + '√' + c : b + '√' + c + (numero === 2 ? '+' : '−') + a;
        }
        if (numero === 3) return '√(π−3)';
        if (numero === 4) { const f = R.jusqua(function () { return [e(1, 10), e(2, 10)]; }, function (x) { return R.pgcd(x[0], x[1]) === 1; }); return '√(' + f[0] + '/' + f[1] + ')'; }
        if (numero === 5) return '√' + a + '/' + b;
        if (numero === 6) return '(1+√5)/2';
        return a === b ? '1' : '√' + a + { 7: '+', 8: '−', 9: '×' }[numero] + '√' + b;
      };
      // Ni une valeur exacte trop courte, ni un arrondi douteux.
      return { calcul: R.jusqua(calcul, function (c) { const v = MEP.reel(c), n = v.nombre(); return !(n && n.decimales <= 3) && MEP.loinDuMilieu(c, rang); }), rang: rang };
    },
    dit: function (q) { return ['dixième', 'centième', 'millième'][q.rang - 1]; },
    verifier: function (q, r) { return MEP.comparerReels(r, q.calcul, { forme: 'arrondie', rang: q.rang, renommer: { approche: 'faux', valeur_exacte: 'faux' } }); },
    solution: function (q) { return MEP.saisi(MEP.arrondiReel(q.calcul, q.rang)); },
    exemples: function (q) {
      const v = MEP.reel(q.calcul), l = [['1000', 'faux'], ['7,', 'ecriture']], t = MEP.saisi(v.tronque(q.rang)), s = exo.solution(q), autre = MEP.saisi(v.arrondi(q.rang + 1));
      if (t !== s) l.push([t, 'tronque']);
      if (autre !== s) l.push([autre, 'rang']);
      l.push([s[0] === '−' ? s.slice(1) : '−' + s, 'signe']);
      return l;
    },
    consigne: function (q, champ) { return MEP.racines3N3.ps(['Donne, à l’aide de ta calculatrice, une valeur arrondie au ' + exo.dit(q) + ' du nombre suivant :', '$' + q.calcul + ' ≈ $ {reponse}'], champ); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 8 },
    explication: function (q) {
      const v = MEP.reel(q.calcul), long = v.tronque(6).texte();
      return MEP.racines3N3.ps(['La calculatrice affiche ' + long + '…', 'Arrondi au ' + exo.dit(q) + ' : $' + q.calcul + ' ≈ ' + exo.solution(q) + '$.']);
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Tape tout le calcul en une seule fois, avec la touche √. Un nombre écrit juste devant une racine carrée la multiplie : $5√7$ signifie $5×√7$.', 'Si le trait de la racine couvre un calcul, ou s’il y a une fraction, utilise des parenthèses.',
        'Exemple : pour $3+2√(11)$, la calculatrice affiche 9,633 249 5…', 'Arrondi au dixième : 9,6. Arrondi au centième : 9,63. Arrondi au millième : 9,633.', 'Regarde le chiffre qui suit le rang demandé : à partir de 5, on augmente d’une unité le chiffre du rang demandé.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
