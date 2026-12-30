/*
 * 3N4s3ex3.js — « Problèmes (niveau 1) »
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
    id: '3N4s3ex3',
    titre: 'Problèmes (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'systeme']); },
    preparer: function (alea) { return alea.melange(['pommes', 'cahiers', 'feutres', 'roses', 'croissants']); },
    tirer: function (numero, alea, partie) {
      const s = S(), A = s.achats[partie.serie[numero - 1]], l = s.lettres(alea), x = l[0], y = l[1], t = s.quatre(alea, 2, 7, function () { return { x: 10 * alea.entier(15, 25), y: 10 * alea.entier(15, 25) }; }), c = s.centimes(t, x, y), maj = function (m) { return m[0].toUpperCase() + m.slice(1); };
      const lot = function (a, b, p) { return a + ' ' + A[0] + ' et ' + b + ' ' + A[1] + ' coûtent ' + p + '.'; }, champs = s.champsCouple(x, y, c.x, c.y), prix = s.champsCouple(x, y, c.x, c.y, ['p1', 'p2']);
      champs.forEach(function (f) { f.f = 'systeme'; }); prix.forEach(function (f, i) { f.e = maj(A[2 + i]); });
      return { lettres: l, nombres: true, bas: ['Résous ce système :', { s: c.equations }, 'La solution du système est le couple ( {x} ; {y} ).', 'Utilise ce résultat pour résoudre le problème suivant.', lot(t.a1, t.b1, c.p1) + ' ' + lot(t.a2, t.b2, c.p2) + ' Calcule le ' + A[2] + ' et le ' + A[3] + '.', maj(A[2]) + ' : {p1} €', maj(A[3]) + ' : {p2} €'],
        champs: champs.concat(prix), textes: { systeme: 'La solution du système est fausse !', faux: 'La réponse au problème est fausse !' },
        corr: [{ e: [c.equations, { elimine: y }] }, 'Si on note $' + x + '$ le ' + A[2] + ' et $' + y + '$ le ' + A[3] + ', le problème se traduit par ce système. Donc : ' + A[2] + ' : ' + s.euros(t.x) + ' ; ' + A[3] + ' : ' + s.euros(t.y) + '.'] };
    },
    aide: function (zone) {
      S().aide(zone, ['Travaille au brouillon. Exemple par combinaison :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] }, 'Pour le problème, choisis ce que représente chaque lettre, puis traduis chaque phrase par une équation : tu dois retrouver le système.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
