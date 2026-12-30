/*
 * 3G2s4ex6.js — « Calculs d’angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['demonstration', 'nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const exo = {
    id: '3G2s4ex6',
    titre: 'Calculs d’angles',
    questions: 5,
    essais: 2,
    modules: MODULES,
    styles: ['exercices/3eme/3Gcalculs'],
    pointParTemps: true,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    preparer: function (alea) { const f = alea.melange(['cos', 'sin', 'tan']), g = alea.melange(['cos', 'sin', 'tan']); return { fn: f.concat(g.slice(0, 2)) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4;
      return R.nouveau(partie, function () {
        const fn = R.serie(partie, 'fn', numero, alea, R.FONCTIONS), c = R.quotient(alea, fn, 10, 89);
        return R.poser({ cle: c.n + '/' + c.d, fn: fn, haut: c.n, bas: c.d, degres: c.m, ordre: alea.melange([0, 1, 2, 3]) }, alea);
      });
    },
    consigne: function (q) { return MEP.trigo3G2s4.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '. On cherche la mesure de l’angle ', MEP.trigo3G2s4.chapeau(q, 'ABC'), '.'); },
    temps: function (q) {
      const R = MEP.trigo3G2s4, haut = R.HAUT[q.fn], bas = R.BAS[q.fn], donnee = function (s, v) { return R.nom(q, s) + ' = ' + v + ' cm'; };
      return [
        R.temps(q, { titre: 'Choix de la formule', att: { fn: R.choixFonction(q.fn, true) }, remarques: { vide: 'Il faut choisir une réponse !' },
          consigne: function (x, champ) { return [R.p('Avec les données de la figure, quelle formule permet de calculer directement la mesure de cet angle ?'), R.p('La formule ', champ('fn'))]; },
          explication: function () { return R.lignes([['Pour l’angle ', R.chapeau(q, 'ABC'), ', on connaît ' + R.COTE[haut] + ' [' + R.nom(q, haut) + '] et ' + R.COTE[bas] + ' [' + R.nom(q, bas) + '].'], 'On utilise donc ' + R.LE[q.fn] + '.']); } }),
        R.tempsModele(q, { titre: 'Rédaction',
          consigne: function (x, champ) { return [R.p('On sait que ' + donnee(haut, q.haut) + ' et ' + donnee(bas, q.bas) + '. Calcule la mesure de l’angle, au degré près.'), R.modele(q).dessin(champ)]; },
          explication: function () { return R.lignes(R.expliquer(q, 'ABC', q.fn, { haut: q.haut, bas: q.bas }, R.modele(q).solution.r)); } })
      ];
    },
    figure: function (q, zone) { const R = MEP.trigo3G2s4, m = {}; m[R.HAUT[q.fn]] = MEP.cos4G4.cm(q.haut); m[R.BAS[q.fn]] = MEP.cos4G4.cm(q.bas); R.triangle(zone, q, { texte: '?', mesures: m }); },
    regles: function (zone) { zone.append(MEP.html('p', {}, 'Choisis d’abord la formule. Complète ensuite la première ligne avec les lettres de la figure, puis la deuxième avec les données. Choisis le calcul à faire à la calculatrice et écris le résultat. Chaque étape rapporte un point.')); },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      zone.append(R.p('Exemple : si DG = 11 cm et FG = 15 cm, on connaît le côté opposé à ', MEP.chapeau('DFG'), ' et l’hypoténuse. On utilise le sinus : ', R.f('sin(ang(DFG)) = 11/15'), ', donc ', R.f('ang(DFG) = asin(11/15) ≈ 47"°"'), '.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
