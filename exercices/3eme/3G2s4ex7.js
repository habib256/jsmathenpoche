/*
 * 3G2s4ex7.js — « Calculs de côtés »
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
    id: '3G2s4ex7',
    titre: 'Calculs de côtés',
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
        const fn = R.serie(partie, 'fn', numero, alea, R.FONCTIONS), c = R.produit(alea, fn, alea.entier(0, 1) === 1);
        return R.poser({ cle: fn + c.m, fn: fn, m: c.m, haut: c.n, bas: c.d, degres: c.m, ordre: alea.melange([0, 1, 2, 3]) }, alea);
      });
    },
    // Côté cherché et côté connu.
    cherche: function (q) { const R = MEP.trigo3G2s4; return q.haut ? R.BAS[q.fn] : R.HAUT[q.fn]; },
    connu: function (q) { const R = MEP.trigo3G2s4; return q.haut ? R.HAUT[q.fn] : R.BAS[q.fn]; },
    consigne: function (q) { const R = MEP.trigo3G2s4; return R.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '. On cherche la longueur ' + R.nom(q, exo.cherche(q)) + '.'); },
    temps: function (q) {
      const R = MEP.trigo3G2s4, connu = exo.connu(q), cherche = exo.cherche(q);
      return [
        R.temps(q, { titre: 'Choix de la formule', att: { fn: R.choixFonction(q.fn, true) }, remarques: { vide: 'Il faut choisir une réponse !' },
          consigne: function (x, champ) { return [R.p('Avec les données de la figure, quelle formule permet de calculer directement cette longueur ?'), R.p('La formule ', champ('fn'))]; },
          explication: function () { return R.lignes([['Pour l’angle ', R.chapeau(q, 'ABC'), ', on connaît ' + R.COTE[connu] + ' [' + R.nom(q, connu) + '] et on cherche ' + R.COTE[cherche] + ' [' + R.nom(q, cherche) + '].'], 'On utilise donc ' + R.LE[q.fn] + '.']); } }),
        R.tempsModele(q, { titre: 'Rédaction',
          consigne: function (x, champ) { return [R.p('On sait que ', R.f(R.ang(q, 'ABC') + ' = ' + q.m + '"°"'), ' et ' + R.nom(q, connu) + ' = ' + (q.haut || q.bas) + ' cm. Calcule ' + R.nom(q, cherche) + ', au millimètre près.'), R.modele(q).dessin(champ)]; },
          explication: function () { return R.lignes(R.expliquer(q, 'ABC', q.fn, { m: q.m, haut: q.haut, bas: q.bas }, R.modele(q).solution.r, { unite: ' cm' })); } })
      ];
    },
    figure: function (q, zone) { const R = MEP.trigo3G2s4, m = {}; m[exo.connu(q)] = MEP.cos4G4.cm(q.haut || q.bas); m[exo.cherche(q)] = '?'; R.triangle(zone, q, { texte: q.m + '°', mesures: m }); },
    regles: function (zone) { zone.append(MEP.html('p', {}, 'Choisis d’abord la formule. Complète ensuite la première ligne avec les lettres de la figure, puis la deuxième avec les données (la longueur cherchée garde ses lettres). Choisis le calcul à faire à la calculatrice et écris le résultat. Chaque étape rapporte un point.')); },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      zone.append(R.p('Exemples avec ', R.f('ang(DFG) = 35"°"'), ' :'));
      R.puces(zone, [
        ['si DF = 8 cm, on trouve DG avec la tangente : ', R.f('tan(35) = DG/8'), ', donc ', R.f('DG = 8×tan(35) ≈ 5,6'), ' cm ;'],
        ['si DG = 8 cm, on trouve FG avec le sinus : ', R.f('sin(35) = 8/FG'), ', donc ', R.f('FG = 8/sin(35) ≈ 13,9'), ' cm.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
