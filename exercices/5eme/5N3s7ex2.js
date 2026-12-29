/*
 * 5N3s7ex2.js — « Entre deux abscisses »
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
    id: '5N3s7ex2',
    titre: 'Entre deux abscisses',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s7distances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire les deux nombres !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { ordre: 'Faux ! Avec ce calcul, la distance serait négative !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const D = MEP.distances;
      if (numero < 4) return D.tirer(['zero', 'unites', 'dizaines'][numero - 1], numero, alea);
      if (numero === 4) { // un nombre négatif et un nombre positif, de quelques milliers
        const g = 1000 * alea.entier(1, 10), p = D.places(alea, 5);
        return { noms: D.noms(4), a: String(p[0] - g), b: String(g - p[1]) };
      }
      const g = alea.entier(1, 9) * 1000 + alea.entier(0, 1) * alea.entier(1, 9) + 1; // en centièmes : de 10,01 à 90,1
      let a, b;
      do { const p = D.places(alea, 0); a = -Math.round((100 * p[0] - g) / 10); b = Math.round((100 * p[1] - g) / 10); } while (a === b);
      return { noms: D.noms(5), a: MEP.decimal(a, 4).texte(0, false), b: MEP.decimal(b, 4).texte(0, false) };
    },
    verifier: function (q, r) {
      const D = MEP.distances, lu = MEP.sommesRelatifs.lireTout(r, ['grand', 'petit']), v = lu.valeurs, est = function (x, y) { return v.grand.egale(x) && v.petit.egale(y); };
      return lu.code || (est(D.grand(q), D.petit(q)) ? 'juste' : est(D.petit(q), D.grand(q)) ? 'ordre' : 'faux');
    },
    solution: function (q) { const S = MEP.sommesRelatifs, D = MEP.distances; return { grand: S.signe(D.grand(q)), petit: S.signe(D.petit(q)) }; },
    explication: function (q) {
      const D = MEP.distances;
      return D.abscisse(D.grand(q)) + ' est plus grand que ' + D.abscisse(D.petit(q)) + '. On calcule la plus grande abscisse moins la plus petite : ' + D.difference(q) + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs;
      return MEP.distances.enonce(q).concat([h('p', {}, 'Complète le calcul qui donne la distance ' + q.noms.join('') + ' (on ne demande pas le résultat).'),
        h('p', { 'class': 'bilan' }, [q.noms.join('') + ' = ', S.bloc(['( ', champ('grand'), ' )']), ' ', S.bloc(['− ( ', champ('petit'), ' )'])])]);
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−', ' ']), max: 10, champs: { grand: { etiquette: 'Premier nombre' }, petit: { etiquette: 'Nombre soustrait' } } },
    exemples: function (q) {
      const s = exo.solution(q), sans = s.grand.replace('+', '');
      return [[{ grand: s.petit, petit: s.grand }, 'ordre'], [{ grand: sans, petit: s.petit.replace('+', '') }, 'juste'], [{ grand: '99999', petit: s.petit }, 'faux'], [{ grand: s.grand, petit: '' }, 'incomplet'], [{ grand: '+−3', petit: s.petit }, 'ecriture'], [{ grand: '012', petit: s.petit }, 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, h('strong', {}, 'Distance = plus grande abscisse − plus petite abscisse.')), h('p', {}, 'Exemple : V a pour abscisse −0,8 et Y a pour abscisse +0,1. Pour trouver VY :'), h('ol', {}, [
        h('li', {}, 'On compare les abscisses : +0,1 est plus grand que −0,8.'), h('li', {}, 'On écrit la plus grande, puis on soustrait la plus petite : VY = (+0,1) − (−0,8).')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
