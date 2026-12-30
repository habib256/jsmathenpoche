/*
 * 3N8s3ex1.js — « Reconnaître par le graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s3ex1',
    titre: 'Reconnaître par le graphique',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true, // comme l'original
    modules: ['choix', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut choisir une réponse !', precision: 'Réponse incomplète ! Il faut être plus précis !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    // Pentes en dixièmes, ordonnées et longueurs en demi-carreaux
    tirer: function (numero, alea, partie) {
      const cas = partie.serie[numero - 1], n = function (a, b) { return alea.entier(a, b); }, s = alea.signe(), q = { cas: cas };
      if (cas < 5) return Object.assign(q, { a: (cas % 2 ? 1 : -1) * n(cas < 3 ? 3 : 2, 20), b: cas < 3 ? 0 : s * n(2, 10) });
      if (cas === 5) { const x = n(-3, 3); return Object.assign(q, { h: s * n(4, 14), x: x, z: n(x + 2, Math.min(6, x + 6)) }); }
      if (cas === 6) return Object.assign(q, { l: n(4, 11), s: s });
      if (cas === 7) { const a = s * n(3, 20); let b; do b = alea.signe() * n(3, 20); while (Math.abs(a - b) < 6); return Object.assign(q, { a: a, b: b }); }
      if (cas === 8) return Object.assign(q, { h: s * n(5, 13), l: n(7, 14) });
      if (cas === 9) { const y = s * n(3, 9), x = n(2, 4); return Object.assign(q, { x: x, y: y, z: x + n(2, 3), t: s * n(Math.abs(y) + 3, 14) }); }
      return Object.assign(q, { a: n(3, 20) });
    },
    objet: function (q) {
      const style = function (de, a) { return { de: de, a: a, style: 1, lisse: false }; }, bout = function (a, x) { return Math.min(x, 7.3 / Math.abs(a)); };
      if (q.cas < 5) return ['droite', MEP.quotient(q.a, 10), MEP.quotient(q.b, 2), '', { style: 1 }];
      if (q.cas === 5) return ['courbe', [[-7.5, q.h / 2], [q.x, -q.h / 2], [q.z, -q.h / 2], [9.3, q.h / 2]], '', style(-7.5, 9.3)];
      if (q.cas === 6) return ['courbe', function (x) { return q.s * 7.3 * Math.pow(2 * x / q.l, 2); }, '', style(-q.l / 2, q.l / 2)];
      if (q.cas === 7) return ['courbe', function (x) { return (x < 0 ? q.a : q.b) * x / 10; }, '', style(-bout(q.a / 10, 7.4), bout(q.b / 10, 9.4))];
      if (q.cas === 8) return ['courbe', function (x) { return q.h / 2 * Math.sin(2 * Math.PI * x / q.l); }, '', style(-7.4, 9.4)];
      if (q.cas === 9) return ['courbe', [[0, 0], [q.x, q.y / 2], [q.z, q.y / 2], [9.3, q.t / 2]], '', style(0, 9.3)];
      return ['courbe', function (x) { return q.a * x / 10; }, '', style(0, bout(q.a / 10, 9.4))];
    },
    genre: function (q) { return q.cas < 3 || q.cas === 10 ? 'lineaire' : q.cas < 5 ? 'affine' : 'autre'; },
    verifier: function (q, r) { const g = exo.genre(q); return !r ? 'vide' : r === g ? 'juste' : g === 'lineaire' && r === 'affine' ? 'precision' : 'faux'; },
    solution: function (q) { return exo.genre(q); },
    exemples: function (q) { return exo.genre(q) === 'lineaire' ? [['affine', 'precision'], ['autre', 'faux']] : [['lineaire', 'faux']]; },
    explication: function (q) {
      return MEP.fonctions3N7.blocs(['La représentation graphique ' + (q.cas < 3 ? 'est une droite qui passe par l’origine du repère. Sa pente est ' + (q.a > 0 ? 'positive' : 'négative') + '. La fonction est linéaire.'
        : q.cas < 5 ? 'est une droite, mais elle ne passe pas par l’origine du repère. La fonction est affine.' : q.cas === 10 ? 'est une demi-droite d’extrémité l’origine du repère. C’est celle d’une fonction linéaire, dont on n’a représenté que les nombres positifs.' : 'n’est pas une droite. La fonction n’est ni linéaire ni affine.')]);
    },
    consigne: function (q) { return MEP.fonctions3N7.blocs(['Voici la représentation graphique d’une fonction $f$' + (q.cas > 8 ? ', pour les valeurs positives de $x$.' : '.'), 'La fonction $f$ est-elle linéaire, affine ou quelconque ?', 'Choisis la réponse la plus précise.']); },
    saisie: { type: 'choix', choix: [['lineaire', 'fonction linéaire'], ['affine', 'fonction affine'], ['autre', 'fonction quelconque (ni linéaire, ni affine)']] },
    figure: function (q, zone) { MEP.dessinerRepere(D().cadre(zone), D().repere([exo.objet(q)], { titre: 'Représentation graphique de la fonction f' })); },
    aide: function (zone) {
      D().blocs(zone, ['La représentation graphique d’une fonction affine est une droite.']);
      D().exemple(zone, '0.5', 2);
      D().blocs(zone, ['Si cette droite passe par l’origine du repère, la fonction affine est aussi linéaire.']);
      D().exemple(zone, '-0.5', 0);
      D().blocs(zone, ['Si la représentation graphique n’est pas une droite (ou une partie de droite), la fonction est quelconque.', 'Pour vérifier qu’un tracé est droit, tu peux poser une règle sur l’écran.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
