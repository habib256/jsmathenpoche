/*
 * 3G2s6ex3.js — « Applications »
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
    id: '3G2s6ex3',
    titre: 'Applications',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, sinus = numero % 2 === 1; // sin α donné aux questions impaires, cos α aux questions paires
      return R.nouveau(partie, function () {
        for (;;) {
          const n = alea.entier(10, 89), v = MEP.saisi(MEP.decimal(n, 2)), autre = '√(1−' + v + '²)';
          if (!R.net(autre, 2)) continue;
          const q = { cle: n, rang: numero, v: v, sinus: sinus, att: { n: K.nombre(v, 'Nombre donné'), g: K.resultat(autre, 2, sinus ? 'Cosinus' : 'Sinus') } };
          if (numero < 3) return q;
          const g = MEP.saisi(MEP.reel(autre).arrondi(2)), exact = sinus ? v + '/' + autre : autre + '/' + v, tan = sinus ? v + '/' + g : g + '/' + v; // avec la valeur exacte, ou avec l'arrondi
          if (!R.net(exact, 2) || !MEP.loinDuMilieu(tan, 2) || !MEP.reel(tan).arrondi(2).egale(MEP.reel(exact).arrondi(2))) continue;
          q.att.a = sinus ? K.nombre(v, 'Numérateur') : K.nombre(g, 'Numérateur');
          q.att.b = sinus ? K.nombre(g, 'Dénominateur') : K.nombre(v, 'Dénominateur');
          q.att.t = K.resultat(exact, 2, 'Tangente');
          return q;
        }
      });
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, connu = q.sinus ? 'sin α' : 'cos α', autre = q.sinus ? 'cos' : 'sin', bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); };
      const l = [R.p('α est un angle aigu et ' + connu + ' = ' + q.v + '. Calcule ' + autre + ' α' + (q.rang > 2 ? ' et tan α' : '') + ', au centième près.'),
        R.p('D’après la relation (sin α)² + (cos α)² = 1 :'), R.p(bloc(champ('n'), '² + (' + autre + ' α)² = 1')), R.p(bloc('donc ' + autre + ' α ≈ ', champ('g')))];
      if (q.rang > 2) l.push(R.p(bloc('tan α = ', frac('sin α', 'cos α'), ' ≈ ', frac(champ('a'), champ('b')))), R.p(bloc('donc tan α ≈ ', champ('t'))));
      return l;
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, s = R.solution(q), autre = q.sinus ? 'cos' : 'sin', l = [[R.f('(' + autre + '(α))² = 1−' + q.v + '²'), '. L’angle α est aigu, donc ' + autre + ' α est positif : ', R.f(autre + '(α) = √(1−' + q.v + '²) ≈ ' + s.g), '.']];
      if (q.rang > 2) l.push([R.f('tan(α) = sin(α)/cos(α) ≈ ' + s.a + '/' + s.b + ' ≈ ' + s.t), '.']);
      return R.lignes(l);
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      zone.append(R.p('Pour tout angle aigu α : (sin α)² + (cos α)² = 1 et ', R.f('tan(α) = sin(α)/cos(α)'), '.'));
      zone.append(R.p('Exemple : sin α = 0,28. Alors ', R.f('0,28²+(cos(α))² = 1'), ', donc ', R.f('(cos(α))² = 1−0,0784 = 0,9216'), '. Comme α est aigu, cos α est positif : ', R.f('cos(α) = √(0,9216) = 0,96'), '.'));
      zone.append(R.p('Ensuite, ', R.f('tan(α) = 0,28/0,96 ≈ 0,29'), ' au centième près.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
