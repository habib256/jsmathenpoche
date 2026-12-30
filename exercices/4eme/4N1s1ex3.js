/*
 * 4N1s1ex3.js — « Calculs à trous »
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
    id: '4N1s1ex3',
    titre: 'Calculs à trous',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: {
      vide: 'Il faut écrire une réponse !', simplifier: 'Utilise l’écriture simplifiée : pas de signe + au début d’un calcul ni devant un résultat positif !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ton nombre est mal écrit !',
      incomplet: function (q, r) { return r.nombre === '' ? 'Il faut écrire un nombre !' : 'Il faut un signe entre les deux nombres !'; }
    },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { a: R.permutation(alea, 19).slice(0, 10), b: R.permutation(alea, 19).slice(0, 10) }; },
    tirer: function (numero, alea, partie) {
      const a = partie.serie.a[numero - 1], b = partie.serie.b[numero - 1], cache = { s: 'signe1', d: null };
      const signe = function (n, op) { return n < 0 ? '−' : op ? '+' : ''; }, q = function (gauche, droite, sol) { return { gauche: gauche, droite: droite, sol: sol }; };
      const trou = function (n, op) { return { signe1: signe(n, op), nombre: String(Math.abs(n)) }; };
      if (numero === 1 || numero === 5) return q([cache, { v: -a }], { v: -b }, trou(a - b, false));
      if (numero === 2) return q([{ v: -a }, cache], { v: b }, trou(a + b, true));
      if (numero === 3) return q([cache, { v: a }], { v: -b }, trou(-a - b, false));
      if (numero === 4) return q([{ v: -a }, cache], { v: -b }, trou(a - b, true));
      const s = numero === 7 ? -1 : numero === 9 ? -1 : numero === 10 ? 1 : alea.signe(), t = numero === 9 ? 1 : alea.signe(), total = s * a + t * b;
      if (numero === 6 || numero === 8) return q([{ s: 'signe1', d: a }, { s: 'signe2', d: b }], { v: total }, { signe1: signe(s, false), signe2: signe(t, true) });
      const fin = { s: 'signe2', d: Math.abs(total) };
      return numero === 9 ? q([{ s: 'signe1', d: a }, { v: b }], fin, { signe1: '−', signe2: signe(total, false) }) : q([{ v: s * a }, { s: 'signe1', d: b }], fin, { signe1: signe(t, true), signe2: signe(total, false) });
    },
    verifier: function (q, r) { return MEP.relatifs4N1.trous.verifier(q, r); },
    solution: function (q) { return q.sol; },
    explication: function (q) {
      const R = MEP.relatifs4N1, i = q.gauche[0].d === null ? 0 : 1, fin = 'L’égalité est : ' + R.trous.egalite(q, q.sol) + '.';
      if (!('nombre' in q.sol)) return fin;
      const connu = q.gauche[1 - i].v, total = q.droite.v, n = total - connu, S = MEP.sommesRelatifs;
      return R.para(['En écriture non simplifiée, on cherche le nombre qui, ajouté à ' + S.affiche(connu) + ', donne ' + S.affiche(total) + '.', 'Ce nombre est ' + S.affiche(total) + ' − ' + S.affiche(connu) + ' = ' + MEP.ecrireSomme([total, -connu]) + ' = ' + MEP.nb(n).texte() + '.', fin]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = 'nombre' in q.sol;
      return [h('p', {}, n ? 'Trouve le signe et le nombre qui manquent.' : 'Trouve les signes qui manquent.'), h('p', {}, 'Si aucun signe n’est nécessaire au début, laisse la case vide.'), MEP.relatifs4N1.trous.consigne(q, champ)];
    },
    saisie: function (q) { return MEP.relatifs4N1.trous.saisie(q); },
    autresJustes: function (q) { return MEP.relatifs4N1.trous.autres(q); },
    exemples: function (q) { return MEP.relatifs4N1.trous.exemples(q); },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['En écriture simplifiée, le signe + n’est pas toujours écrit : 7 − 25 veut dire (+7) + (−25). On écrit donc 7, et pas +7, au début d’un calcul ou comme résultat.', 'Il manque un nombre :', [
        '… − 25 = −60 : le nombre cherché est (−60) − (−25) = −60 + 25 = −35. On vérifie : −35 − 25 = −60.', '−30 … = −50 : le nombre cherché est (−50) − (−30) = −50 + 30 = −20. On écrit −30 − 20 = −50.'],
      'Il manque des signes :', ['… 40 … 30 = −10 : on essaie les signes. −40 + 30 = −10 convient ; −40 − 30 = −70 ne convient pas.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
