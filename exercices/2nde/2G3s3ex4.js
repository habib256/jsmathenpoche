/*
 * 2G3s3ex4.js — « Relation de Chasles (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    return V.exercice({
      id: '2G3s3ex4',
      titre: 'Relation de Chasles (niveau 2)',
      questions: 10,
      preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).concat(10); },
      tirer: function (numero, alea, partie) { return { l: alea.parmi(5, 'ABCDEFGHIJ'.split('')), cas: partie.serie[numero - 1] }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, P = V.libres(q), eq = function (champs, somme, total, sol) { return [V.equation(P, champs, n(somme), n(total), sol.split('').map(n))]; };
        const c = q.cas, t = ['', 'vec(2{a})+vec(1{b}) = vec(13)', 'vec(13) = vec(2{a})+vec(1{b})', 'vec(12)+vec(21) = vec({a})', 'vec(1{a})+vec(2{b}) = vec(0)', 'vec(12)+vec(23)+vec(34) = vec({a})', 'vec(1{a})+vec(2{b})+vec(3{c}) = vec(14)', 'vec(3{a})+vec(2{b})+vec(1{c}) = vec(14)', 'vec(1{a})+vec(23)+vec(3{b}) = vec(0)', 'vec({a}2)+vec(21)+vec({b}3) = vec(0)', 'vec(34)+vec(12)+vec(45)+vec(23) = vec({a})'][c];
        const e = t.split(' = '), somme = c === 2 ? e[1] : e[0], total = c === 2 ? e[0] : e[1];
        return {
          texte: [n('Complète pour que l’égalité corresponde à une utilisation de la relation de Chasles :'), n('$' + t + '$')], zero: c === 3,
          items: c === 3 ? [V.vec(P, 'a', '0')] : c === 5 ? [V.vec(P, 'a', n('14'))] : c === 10 ? [V.vec(P, 'a', n('15'))] : eq(['a', 'b', 'c'].slice(0, c === 6 || c === 7 ? 3 : 2), somme, total, ['', '32', '32', '', '21', '', '234', '432', '21', '31'][c]),
          exp: [n(['', 'De 1 à 2, puis de 2 à 3 : $vec(23)+vec(12) = vec(12)+vec(23) = vec(13)$.', 'De 1 à 2, puis de 2 à 3 : $vec(23)+vec(12) = vec(12)+vec(23) = vec(13)$.', 'De 1 à 2, puis retour en 1 : $vec(12)+vec(21) = vec(11) = vec(0)$.', 'De 1 à 2, puis retour en 1 : $vec(12)+vec(21) = vec(11) = vec(0)$.',
            'De 1 à 2, de 2 à 3, puis de 3 à 4 : on va de 1 à 4.', 'De 1 à 2, de 2 à 3, puis de 3 à 4 : on va de 1 à 4.', 'De 1 à 2, de 2 à 3, puis de 3 à 4 : on va de 1 à 4. L’ordre des vecteurs dans la somme ne compte pas.', 'De 1 à 2, de 2 à 3, puis retour en 1 : $vec(12)+vec(23)+vec(31) = vec(11) = vec(0)$.',
            'De 3 à 2, de 2 à 1, puis retour en 3 : $vec(32)+vec(21)+vec(13) = vec(33) = vec(0)$.', 'On range les vecteurs bout à bout : $vec(12)+vec(23)+vec(34)+vec(45) = vec(15)$.'][c])]
        };
      },
      remarques: { vide: 'Il faut compléter l’égalité !' },
      aide: function (zone) { V.aideChasles(zone, ['On peut ranger les vecteurs d’une somme dans l’ordre que l’on veut : $vec(ST)+vec(RS) = vec(RS)+vec(ST)$.', 'Avec plusieurs vecteurs, suis le trajet étape par étape. Le vecteur nul se note $vec(0)$ (touche 0).']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
