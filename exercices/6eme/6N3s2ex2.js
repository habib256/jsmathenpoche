/*
 * 6N3s2ex2.js — « Poser des soustractions correctement »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pour chaque nombre : rang le plus petit et le plus grand du chiffre des unités (1 : entier), nombre de chiffres.
  const TIRAGES = [[1, 2, 1, 3], [1, 3, 2, 3], [2, 4, 2, 4], [2, 4, 2, 5], [2, 5, 2, 5]];

  const exo = {
    id: '6N3s2ex2',
    titre: 'Poser des soustractions correctement',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'operations-posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      const nombre = function (min, max) { // le premier et le dernier chiffre ne sont pas 0
        let n = alea.entier(1, 9);
        for (let i = 1; i < max; i++) n = 10 * n + alea.entier(i === max - 1 ? 1 : 0, 9);
        return MEP.decimal(n, alea.entier(min, max) - 1);
      };
      let a, b;
      do { a = nombre(t[0], t[1]); b = nombre(t[2], t[3]); } while (a.egale(b));
      const signe = a.compare(b);
      return { a: a.texte(0, false), b: b.texte(0, false), grand: signe > 0 ? 'a' : 'b', petit: signe > 0 ? 'b' : 'a' };
    },
    remarques: { vide: 'Il faut poser la soustraction !', incomplet: 'Il faut poser les deux nombres !' },
    messages: {
      ordre: 'Il faut écrire le plus grand nombre en haut !',
      aligne: 'Les chiffres des unités doivent être l’un sous l’autre !',
      deux: 'Le plus grand nombre doit être en haut, et les chiffres des unités l’un sous l’autre !'
    },
    verifier: function (q, r) {
      if (!r.haut || !r.bas) return r.haut || r.bas ? 'incomplet' : 'vide';
      const h = r.haut.split(':'), b = r.bas.split(':'), ordre = h[0] === q.grand, aligne = h[1] === b[1];
      return ordre && aligne ? 'juste' : aligne ? 'ordre' : ordre ? 'aligne' : 'deux';
    },
    fautes: function () { return ['haut', 'bas']; },
    solution: function (q) { return { haut: q.grand + ':4', bas: q.petit + ':4' }; },
    autresJustes: function (q) { return [{ haut: q.grand + ':3', bas: q.petit + ':3' }]; },
    explication: function (q) {
      const t = function (n) { return MEP.nb(n).texte(); };
      return t(q[q.grand]) + ' est plus grand que ' + t(q[q.petit]) + ' : on l’écrit en haut. Les chiffres des unités sont l’un sous l’autre.';
    },
    consigne: function (q, champ) {
      const t = function (n) { return MEP.nb(n).texte(); };
      return [MEP.html('p', {}, 'Pose la soustraction qui permet de calculer la différence entre ' + t(q.a) + ' et ' + t(q.b) + '. Ne la calcule pas.'), champ('alignement')];
    },
    saisie: function (q) { return { type: 'alignement', nombres: { a: q.a, b: q.b }, colonnes: 9, signe: '−' }; },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(p('Exemple : la différence entre 6,25 et 48,3.'), p('1. Compare les nombres. 48,3 est plus grand que 6,25 : il va en haut.'),
        p('2. Place les unités sous les unités, les dixièmes sous les dixièmes. Les virgules sont alors l’une sous l’autre.'),
        MEP.grille([{ cellules: ['', '4', '8,', '3', ''] }, { cellules: ['−', '', '6,', '2', '5'] }]),
        p('Dans un nombre entier, le chiffre des unités est le dernier chiffre à droite.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
