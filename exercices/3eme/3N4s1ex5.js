/*
 * 3N4s1ex5.js — « Couple solution (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s1ex5',
    titre: 'Couple solution (bis)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['nul', 'entier', 'non_simplifie', 'zeros', 'moins_un', 'denominateur']); },
    get messages() { return S().messages(['faux', 'signe', 'arrondi']); },
    // Questions 1 à 3 : le premier nombre du couple est inconnu ; questions 4 et 5 : le second.
    tirer: function (numero, alea) {
      const s = S(), premier = numero < 4, x = premier ? 'a' : 'b';
      const t = s.jusqua(function () {
        if (numero === 1) { const a = alea.entier(2, 6); return { a: a, n: alea.entier(-4, 4), b: alea.entier(3, 6) * a, c: alea.entier(6, 13) * a }; }
        if (numero === 2) return { a: Math.pow(2, alea.entier(1, 3)), n: alea.entier(-5, 5), b: alea.entier(-6, 6), c: alea.entier(-7, 7) };
        return { a: alea.entier(-7, 8), n: alea.entier(-6, 7), b: alea.entier(-6, 6), c: alea.entier(-9, 9) };
      }, function (u) { const k = premier ? u.b : u.a; return numero === 1 ? u.c !== u.b * u.n : u.c !== k * u.n && u.a && u.b && u.c && u.n && Math.abs(u.a) > 1 && Math.abs(u.b) > 1; });
      const k = premier ? t.b : t.a, d = premier ? t.a : t.b, num = t.c - k * t.n, e = s.eq(t.a, 'x', t.b, 'y', t.c), couple = premier ? 'a ; ' + s.n(t.n) : s.n(t.n) + ' ; b', v = {};
      v[premier ? 'y' : 'x'] = s.n(t.n); v[premier ? 'x' : 'y'] = x;
      const fin = s.ecrit(num, d), fraction = s.ecrit(num, d, true), lignes = [[null, MEP.substituer(e.split(' = ')[0], v).replace('×' + x, x) + ' = ' + s.n(t.c)]];
      if (t.n) lignes.push([null, s.mono(d, x) + ' = ' + s.n(t.c) + (k * t.n > 0 ? '−' : '+') + Math.abs(k * t.n) + ' = ' + s.n(num)]); else lignes.push([null, s.mono(d, x) + ' = ' + s.n(t.c)]);
      lignes.push([null, x + ' = (' + s.n(num) + ')/(' + s.n(d) + ')' + (fraction !== s.n(num) + '/' + s.n(d) ? ' = ' + fraction : '') + (fin !== fraction ? ' = ' + fin : '')]);
      return { lettres: [x], nombres: true, avec: [',', '/'], bas: ['Calcule le nombre $' + x + '$ pour que le couple $(' + couple + ')$ soit solution de l’équation :', { l: [[null, e]] }, '$' + x + ' =$ {r}', 'Donne la réponse sous sa forme la plus simple : un nombre entier, un nombre décimal ou une fraction.'],
        champs: [{ n: 'r', g: 'q', v: [num, d], e: 'Valeur de ' + x, f: 'faux', max: 8 }], corr: ['On remplace $x$ par $' + v.x + '$ et $y$ par $' + v.y + '$ :', { l: lignes }] };
    },
    aide: function (zone) {
      S().aide(zone, ['Le premier nombre du couple remplace $x$, le second remplace $y$. On obtient une équation à une seule inconnue.', 'Exemple : pour que $(a ; −1)$ soit solution de $9x+12y = −6$ :', { l: [[null, '9a+12×(−1) = −6'], [null, '9a = −6+12 = 6'], [null, 'a = 6/9 = 2/3']] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
