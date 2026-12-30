/*
 * 3G2s4ex8.js — « Synthèse »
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
    id: '3G2s4ex8',
    titre: 'Synthèse',
    questions: 10,
    essais: 2,
    modules: MODULES,
    styles: ['exercices/3eme/3Gcalculs'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    // Jamais la même fonction que dans les deux questions précédentes ; un angle est cherché une fois sur trois environ.
    preparer: function (alea) { const l = alea.melange(['cos', 'sin', 'tan']); return { fn: l.concat(l, l, l).slice(0, 10), angle: alea.melange([true, true, true, false, false, false, false, false, false, false]) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4;
      return R.nouveau(partie, function () {
        const fn = R.serie(partie, 'fn', numero, alea, R.FONCTIONS), angle = R.serie(partie, 'angle', numero, alea, [true, false]), c = angle ? R.quotient(alea, fn, 2, 22) : R.produit(alea, fn, alea.entier(0, 1) === 1);
        const q = R.poser({ cle: fn + (angle ? c.n + '/' + c.d : c.m), fn: fn, m: angle ? 0 : c.m, haut: c.n || 0, bas: c.d || 0, degres: c.m }, alea);
        const jeu = function (f, roles, haut, bas) {
          const a = K.nomAngle(q, roles); a.noms.push(q.n[roles[1]]);
          return { fn: R.choixFonction(f), a: a, n: K.longueur(q, haut, 'Numérateur'), d: K.longueur(q, bas, 'Dénominateur'), x: K.resultat(R.calcul(q), angle ? 0 : 1) };
        };
        q.att = jeu(fn, 'ABC', R.HAUT[fn], R.BAS[fn]);
        q.variantes = [fn === 'tan' ? jeu('tan', 'BAC', 'BC', 'AC') : jeu(fn === 'cos' ? 'sin' : 'cos', 'BAC', R.HAUT[fn], 'AB')]; // avec l'autre angle aigu
        return q;
      });
    },
    cherche: function (q) { const R = MEP.trigo3G2s4; return q.haut ? R.BAS[q.fn] : R.HAUT[q.fn]; },
    connu: function (q) { const R = MEP.trigo3G2s4; return q.haut ? R.HAUT[q.fn] : R.BAS[q.fn]; },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, haut = R.HAUT[q.fn], bas = R.BAS[q.fn], donnee = function (s, v) { return R.nom(q, s) + ' = ' + v + ' cm'; }, x = R.nom(q, exo.cherche(q));
      return [
        R.p.apply(null, q.m ? ['Trouve la longueur du côté [' + x + '], au millimètre près.'] : ['Trouve la mesure de l’angle ', R.chapeau(q, 'ABC'), ', au degré près.']),
        R.p.apply(null, ['Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '. On donne '].concat(q.m ? [R.f(R.ang(q, 'ABC') + ' = ' + q.m + '"°"'), ' et ' + donnee(exo.connu(q), q.haut || q.bas) + '.'] : [donnee(haut, q.haut) + ' et ' + donnee(bas, q.bas) + '.'])),
        R.p('J’écris la relation :'), R.p(R.egaliteLongue(champ('fn'), champ('a'), champ('n'), champ('d'))),
        R.p('Après calculs : ', R.f((q.m ? x : R.ang(q, 'ABC')) + ' ≈ {x}' + (q.m ? ' "cm"' : '"°"'), champ))];
    },
    explication: function (q) { const R = MEP.trigo3G2s4; return R.lignes(R.expliquer(q, 'ABC', q.fn, { m: q.m, haut: q.haut, bas: q.bas }, R.solution(q).x, { unite: ' cm' })); },
    figure: function (q, zone) {
      const R = MEP.trigo3G2s4, m = {}, cm = MEP.cos4G4.cm;
      if (q.m) { m[exo.connu(q)] = cm(q.haut || q.bas); m[exo.cherche(q)] = '?'; } else { m[R.HAUT[q.fn]] = cm(q.haut); m[R.BAS[q.fn]] = cm(q.bas); }
      R.triangle(zone, q, { texte: q.m ? q.m + '°' : '?', mesures: m });
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      zone.append(R.p('Cherche d’abord quels côtés sont connus ou demandés : l’hypoténuse, le côté opposé ou le côté adjacent. Cela t’indique la relation à utiliser.'));
      R.puces(zone, [
        ['Pour un angle : si DF = 8 cm et DG = 5 cm, ', R.f('tan(ang(DFG)) = 5/8'), ', donc ', R.f('ang(DFG) = atan(5/8) ≈ 32"°"'), '.'],
        ['Pour une longueur : si ', R.f('ang(DFG) = 35"°"'), ' et FG = 9 cm, ', R.f('cos(35) = DF/9'), ', donc ', R.f('DF = 9×cos(35) ≈ 7,4'), ' cm.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
