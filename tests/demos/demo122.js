/*
 * tests/demos/demo122.js — texte à compléter : mots en étiquettes, noms tapés, places échangeables
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = [['mediane', 'médiane'], ['hauteur', 'hauteur'], ['mediatrice', 'médiatrice'], ['milieu', 'milieu'], ['gravite', 'centre de gravité'], ['orthocentre', 'orthocentre']];
  const juger = (q, r) => MEP.fautesRedaction(r, exo.solution(q), { noms: { s1: 'segment', d1: 'droite', d2: 'droite', d3: 'droite' }, echangeables: [['d1', 'd2']] });
  const exo = {
    id: 'demo122',
    titre: 'Démontrer avec les médianes',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'etiquettes'],
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Il reste des places à compléter !' },
    messages: { faux: (q, r) => MEP.direFautes(juger(q, r).nombre) },
    tirer: (numero, alea) => { const l = alea.lettres(6); return { l: l.join ? l.join('') : l }; },
    verifier: (q, r) => juger(q, r).code,
    fautes: (q, r) => juger(q, r).fautes,
    solution: q => { const [A, B, C, I, J, G] = q.l; return { m1: 'milieu', s1: B + C, m2: 'mediane', d1: A + I, d2: B + J, m3: 'gravite', d3: C + G }; },
    explication: () => 'Deux médianes suffisent pour trouver le centre de gravité ; la troisième y passe aussi.',
    consigne: (q, champ) => { const [A, B, C, I, J, G] = q.l; return ['Dans le triangle ' + A + B + C + ', ' + I + ' est au milieu de [' + B + C + '] et ' + J + ' au milieu de [' + A + C + ']. Les droites (' + A + I + ') et (' + B + J + ') se coupent en ' + G + '. Complète :', MEP.redaction([
      { etape: 'Étape 1' },
      ['On sait que', I + ' est le {m1} de [ {s1} ] et ' + A + ' est un sommet du triangle.'],
      ['Donc', '(' + A + I + ') est une {m2} du triangle. C’est vrai aussi de (' + B + J + ').'],
      { etape: 'Étape 2' },
      ['On sait que', 'les médianes ( {d1} ) et ( {d2} ) se coupent en ' + G + '.'],
      ['Donc', [[G + ' est le {m3} du triangle.'], ['La troisième médiane est la droite ( {d3} ).']]]
    ], champ)]; },
    saisie: q => [{ type: 'etiquettes', etiquettes: MOTS, cibles: { m1: { classe: 'petite' }, m2: { classe: 'petite' }, m3: { classe: 'petite' } } }, { type: 'champs', touches: q.l.split('').sort(), majuscules: true, max: 2, champs: { s1: {}, d1: {}, d2: {}, d3: {} } }],
    exemples: q => [[Object.assign({}, exo.solution(q), { m1: 'hauteur', d3: exo.solution(q).s1 }), 'faux']],
    autresJustes: q => { const s = exo.solution(q); return [Object.assign({}, s, { d1: s.d2, d2: s.d1 })]; },
    aide: zone => { zone.append(MEP.html('p', {}, 'Une médiane passe par un sommet et par le milieu du côté opposé. Les trois médianes se coupent au centre de gravité.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
