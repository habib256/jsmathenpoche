/*
 * 3G2s4ex4.js — « Sinus, cosinus ou tangente ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const exo = {
    id: '3G2s4ex4',
    titre: 'Sinus, cosinus ou tangente ?',
    questions: 5,
    essais: 2,
    modules: MODULES,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    // Comme dans l'original : un seul essai pour choisir la formule ; la bonne est ensuite donnée, il reste un essai pour la relation, qui seule rapporte le point.
    note: 'dernier',
    preparer: function (alea) { const f = alea.melange(['cos', 'sin', 'tan']); return { fn: f.concat(alea.melange(f).slice(0, 2)) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4;
      return R.poser({ fn: R.serie(partie, 'fn', numero, alea, R.FONCTIONS), degres: R.angleFigure(alea), envers: alea.entier(0, 1) === 1 }, alea);
    },
    consigne: function (q) {
      const R = MEP.trigo3G2s4, c = [R.HAUT[q.fn], R.BAS[q.fn]].map(function (s) { return '[' + R.nom(q, s) + ']'; });
      if (q.envers) c.reverse();
      return [R.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '.'), R.p('Quelle formule relie les longueurs des côtés ' + c[0] + ' et ' + c[1] + ' et la mesure de l’angle ', R.chapeau(q, 'ABC'), ' ?')];
    },
    temps: function (q) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, haut = R.HAUT[q.fn], bas = R.BAS[q.fn];
      return [
        R.temps(q, { titre: 'Choix de la formule', essais: 1, att: { fn: R.choixFonction(q.fn, true) }, remarques: { vide: 'Il faut choisir une réponse !' }, consigne: function (x, champ) { return ['Il faut utiliser : ', champ('fn')]; },
          explication: function () { return R.lignes([['Pour l’angle ', R.chapeau(q, 'ABC'), ', ces deux côtés sont ' + R.COTE[haut] + ' et ' + R.COTE[bas] + '.'], 'Il faut donc utiliser ' + R.LE[q.fn] + '.']); } }),
        R.temps(q, { titre: 'Relation', essais: function (x, reponses, etat) { return etat.echecs ? 1 : 2; }, att: { n: K.longueur(q, haut, 'Numérateur'), d: K.longueur(q, bas, 'Dénominateur') }, consigne: function (x, champ) { return ['Complète cette relation : ', R.egalite(q.fn, R.chapeau(q, 'ABC'), champ('n'), champ('d'))]; },
          explication: function () { return R.f(q.fn + '(' + R.ang(q, 'ABC') + ') = ' + R.quotientDe(q.fn, q)); } })
      ];
    },
    figure: function (q, zone) { const R = MEP.trigo3G2s4; return R.montrer(zone, function (z, o) { R.triangle(z, q, o); }, {}, { arc: true }); },
    aide: function (zone) { MEP.trigo3G2s4.aideRapports(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
