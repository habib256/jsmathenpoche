/*
 * 5N3s1ex6.js — « Positifs ou négatifs »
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
    id: '5N3s1ex6',
    titre: 'Positifs ou négatifs',
    essais: 1,
    modules: ['choix', 'nombres'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    // signe : −1, 0 ou 1 ; texte : l'écriture du nombre ; num et den : fraction, écrite après le signe éventuel.
    tirer: function (numero, alea, partie) {
      let q;
      do q = exo.nombre(numero, alea); while (partie.precedentes.some(function (p) { return p.texte === q.texte && p.num === q.num && p.den === q.den; }));
      return q;
    },
    nombre: function (numero, alea) {
      if (numero < 4) {
        const n = alea.entier(-9, 15);
        return { signe: Math.sign(n), texte: (n > 0 ? '+' : '') + MEP.nb(n).texte() };
      }
      if (numero < 7) {
        const n = alea.entier(-299, 200);
        return { signe: Math.sign(n), texte: MEP.decimal(n, 2).texte() };
      }
      if (numero === 7) return { signe: 0, texte: alea.un(['+0', '−0']) };
      const s = alea.signe();
      return { signe: s, texte: s < 0 ? '−' : '', num: alea.entier(1, 500), den: alea.entier(57, 556) };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return ['negatif', 'deux', 'positif'][q.signe + 1]; },
    explication: function (q) {
      if (!q.signe) return 'Zéro est à la fois positif et négatif : 0 = +0 = −0.';
      if (q.signe < 0) return 'Ce nombre est écrit avec le signe moins et il est différent de zéro : il est négatif.';
      return 'Ce nombre est écrit ' + (q.texte[0] === '+' ? 'avec le signe plus' : 'sans signe') + ' et il est différent de zéro : il est positif.';
    },
    consigne: function (q) {
      const h = MEP.html, nombre = q.num ? [q.texte + (q.texte ? '\xa0' : ''), MEP.fraction(String(q.num), String(q.den))] : q.texte;
      return h('p', {}, ['Le nombre ', h('strong', { style: 'font-size:28px;white-space:nowrap' }, nombre), ' est un nombre :']);
    },
    saisie: { type: 'choix', choix: [['positif', 'positif'], ['negatif', 'négatif'], ['deux', 'à la fois positif et négatif']] },
    aide: function (zone) {
      const h = MEP.html, gras = function (t) { return h('strong', {}, t); };
      zone.append(h('ul', {}, [
        ['Un nombre négatif s’écrit avec le signe ', gras('moins'), ' : −18,5 est un nombre négatif.'],
        ['Un nombre positif s’écrit avec le signe ', gras('plus'), ', ou ', gras('sans signe'), ' : +20,17 et 125 sont des nombres positifs.'],
        ['C’est pareil pour les fractions : regarde seulement le signe écrit devant.'],
        ['Zéro est un cas particulier. On peut l’écrire avec les deux signes : 0 = +0 = −0.']
      ].map(function (l) { return h('li', {}, l); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
