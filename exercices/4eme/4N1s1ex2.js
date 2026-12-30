/*
 * 4N1s1ex2.js — « Additions et soustractions »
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
    id: '4N1s1ex2',
    titre: 'Additions et soustractions',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', plus: 'Il faut utiliser l’écriture simplifiée : enlève le signe + !' },
    messages: { faux: 'Faux !' },
    // Entiers de 1 à 48 (questions 1 à 5), dixièmes de 0,1 à 9,8 (questions 6 à 10).
    preparer: function (alea) {
      const suite = function (max) { return alea.melange(Array.apply(null, { length: max }).map(function (x, i) { return i + 1; })).slice(0, 10); };
      return { a: [suite(48), suite(98)], b: [suite(48), suite(98)] };
    },
    tirer: function (numero, alea, partie) {
      const d = numero > 5 ? 1 : 0, i = numero - 1;
      const s1 = numero === 2 || numero === 7 ? -1 : numero === 4 || numero === 8 ? 1 : alea.signe(), s2 = numero === 4 || numero === 8 ? 1 : alea.signe();
      return { a: MEP.relatifs4N1.dec(partie.serie.a[d][i], d, s1 < 0), b: MEP.relatifs4N1.dec(partie.serie.b[d][i], d, s2 < 0) };
    },
    modele: function (q) { return { titre: 'Calcule mentalement.', virgule: true, lignes: [[MEP.ecrireSomme([q.a, q.b]) + ' = ', MEP.relatifs4N1.nombre('reponse', MEP.nb(q.a).plus(q.b))]] }; },
    verifier: function (q, r) { const c = MEP.relatifs4N1.verifier(exo.modele(q), r); return (c === 'juste' || c === 'faux') && r.charAt(0) === '+' ? 'plus' : c; },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    explication: function (q) {
      const S = MEP.sommesRelatifs;
      return MEP.relatifs4N1.para([MEP.ecrireSomme([q.a, q.b]) + ' est l’écriture simplifiée de ' + S.affiche(q.a) + ' + ' + S.affiche(q.b) + '.', S.expliquerDeux(q.a, q.b)]);
    },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)).map(function (e) { return e[1] === 'juste' ? [e[0], 'plus'] : e; }).concat([['+99', 'plus'], [MEP.saisi(MEP.nb(q.a).moins(q.b)), 'faux']]); },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Une écriture simplifiée cache une addition de deux relatifs : −60 − 12 veut dire (−60) + (−12), et 60 − 72 veut dire (+60) + (−72).']);
      MEP.sommesRelatifs.aideDeux(zone, ['−60 − 12 = −72 : deux nombres négatifs, on ajoute 60 et 12.', '−60 + 55 = −5 : signes contraires, 60 est plus grand que 55, et 60 − 55 = 5.', '20,5 − 12 = 8,5 : signes contraires, 20,5 est plus grand que 12, et 20,5 − 12 = 8,5.']);
      MEP.relatifs4N1.aide(zone, ['Un résultat positif s’écrit sans signe.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
