/*
 * 5N4trous.js — opérations à trous sur des entiers et des décimaux (5N4, série 1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  MEP.trous5N4 = {
    // Un entier de 1 à max, divisé par 10, 100… (nombre de décimales tiré de min à plus).
    decimal: function (alea, max, min, plus) { return MEP.decimal(alea.entier(1, max), alea.entier(min, plus)); },
    // 9980,01 et 9 980,01 sont acceptés tous les deux ; une écriture incorrecte ne coûte pas d'essai.
    verifier: function (reponse, attendu) {
      const lu = MEP.lireNombre(reponse);
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur || lu.code === 'espaces') return 'ecriture';
      if (/^ *0[ \d]/.test(reponse) || /,.*0 *$/.test(reponse)) return 'zeros';
      return lu.valeur.egale(attendu) ? 'juste' : 'faux';
    },
    exemples: function (attendu, autre) { // autre : résultat de la mauvaise opération
      const n = MEP.nb(attendu), t = n.texte(0, false), l = [[MEP.saisi(n.plus(1)), 'faux'], ['0' + t, 'zeros'], [t.indexOf(',') < 0 ? t + ',0' : t + '0', 'zeros'], [',5', 'ecriture'], ['1  2', 'ecriture']];
      if (!MEP.nb(autre).egale(n)) l.push([MEP.saisi(autre), 'faux']);
      return l;
    },
    collee: function (attendu) { const t = MEP.nb(attendu).texte(0, false); return t === MEP.saisi(attendu) ? [] : [t]; },
    // gauche et droite : les deux nombres autour du signe ; null à la place du nombre cherché.
    consigne: function (phrase, gauche, signe, droite, resultat, champ) {
      const n = function (v) { return v === null ? champ('reponse') : MEP.nb(v).texte(); };
      return [MEP.html('p', {}, phrase), MEP.html('p', {}, [n(gauche), ' ' + signe + ' ', n(droite), ' = ' + MEP.nb(resultat).texte()])];
    },
    // exemples : [égalité à compléter, [phrases]], …
    aide: function (zone, debut, exemples) {
      const h = MEP.html;
      zone.append(h('p', {}, debut));
      exemples.forEach(function (e) { zone.append(h('p', {}, h('strong', {}, e[0]))); e[1].forEach(function (t) { zone.append(h('p', {}, t)); }); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
