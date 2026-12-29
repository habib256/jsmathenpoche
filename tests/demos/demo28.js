/*
 * tests/demos/demo28.js — choix qui commande un autre composant, choix emboîtés, mots et nombres dans la même question
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const SELON = { champ: 't', valeurs: { axiale: 'Son axe est la {mot} du segment qui joint un point et son image.', rotation: 'Angle : {angle} ° ; sens {sens}' } };
  const TRANSFORMATION = [
    { type: 'choix', groupes: { t: { choix: [['axiale', 'une symétrie axiale'], ['rotation', 'une rotation']], etiquette: 'Transformation' } } },
    { type: 'champs', max: 3, selon: SELON,
      champs: { angle: { etiquette: 'Angle' }, sens: { choix: [['direct', 'direct'], ['indirect', 'indirect']], boutons: true, etiquette: 'Sens' }, mot: { touches: function () { return MEP.TOUCHES.lettres; }, max: 15, classe: 'mot-libre', etiquette: 'Mot' } } }
  ];
  // Libellés faits avec ce que l'élève vient de taper : lu = les autres champs du même composant.
  const lire = function (t) { return t || '…'; };
  const CALCUL = { type: 'champs', max: 3, champs: { c: { etiquette: 'Longueur BC' }, a: { etiquette: 'Angle C' }, k: { boutons: true, etiquette: 'Calcul de AB', choix: [
    ['fois', function (lu) { return lire(lu.c) + ' × sin(' + lire(lu.a) + '°)'; }],
    ['par', function (lu) { return lire(lu.c) + ' ÷ sin(' + lire(lu.a) + '°)'; }]
  ] } } };
  const exo = {
    id: 'demo28',
    titre: 'Reconnaître une transformation',
    questions: 5,
    essais: 2,
    modules: ['deroulement'], // composants d'une liste : ceux dont le type est écrit ici se chargent seuls, mais ce fichier porte aussi MEP.comparerMot
    remarques: { rien: 'Il faut donner une réponse !', vide: 'Il faut choisir une transformation !', incomplet: 'Réponse incomplète !', accent: 'C’est le bon mot, mais vérifie les accents !' },
    messages: { calcul: 'Relis les données et choisis le bon calcul !', transformation: 'Ce n’est pas la bonne transformation !', faux: 'Faux !' },
    tirer: function (numero, alea) { if (numero === 3) return { genre: 'calcul', c: alea.entier(5, 14), a: alea.entier(20, 40) }; return { t: numero % 2 ? 'rotation' : 'axiale', angle: 10 * alea.entier(3, 17), sens: alea.un(['direct', 'indirect']) }; },
    verifier: function (q, r) {
      if (q.genre === 'calcul') {
        if (!r.c && !r.a && !r.k) return 'rien';
        if (!r.c || !r.a || !r.k) return 'incomplet';
        return Number(r.c) === q.c && Number(r.a) === q.a && r.k === 'fois' ? 'juste' : 'calcul';
      }
      const etat = !r.t ? 'vide' : MEP.etatSelon(SELON, r) && 'incomplet';
      if (etat) return etat;
      if (r.t !== q.t) return 'transformation';
      if (q.t === 'axiale') return MEP.comparerMot(r.mot, 'médiatrice');
      if (!r.sens) return 'incomplet';
      return Number(r.angle) === q.angle && r.sens === q.sens ? 'juste' : 'faux';
    },
    solution: function (q) { return q.genre === 'calcul' ? { c: String(q.c), a: String(q.a), k: 'fois' } : q.t === 'axiale' ? { t: 'axiale', angle: '', sens: '', mot: 'médiatrice' } : { t: 'rotation', angle: String(q.angle), sens: q.sens, mot: '' }; },
    exemples: function (q) {
      if (q.genre === 'calcul') return [[{ c: String(q.c), a: String(q.a), k: 'par' }, 'calcul'], [{ c: String(q.a), a: String(q.c), k: 'fois' }, 'calcul'], [{ c: String(q.c), a: '', k: 'fois' }, 'incomplet'], [{ c: '', a: '', k: '' }, 'rien']];
      return q.t === 'axiale'
        ? [[{ t: 'rotation', angle: '90', sens: 'direct', mot: '' }, 'transformation'], [{ t: 'axiale', angle: '', sens: '', mot: 'mediatrice' }, 'accent'], [{ t: 'axiale', angle: '', sens: '', mot: '' }, 'incomplet']]
        : [[{ t: 'rotation', angle: '5', sens: q.sens, mot: '' }, 'faux'], [{ t: 'axiale', angle: '', sens: '', mot: 'angle' }, 'transformation'], [{ t: 'rotation', angle: '5', sens: '', mot: '' }, 'incomplet']];
    },
    explication: function (q) { return q.genre === 'calcul' ? 'AB = BC × sin(angle C).' : q.t === 'axiale' ? 'L’axe est la médiatrice du segment qui joint un point et son image.' : 'La figure a tourné de ' + q.angle + '°.'; },
    consigne: function (q) { // sans {zone:t}, les champs viennent sous le choix
      if (q.genre === 'calcul') return 'ABC est rectangle en A, BC = ' + q.c + ' cm et l’angle C mesure ' + q.a + '°. BC = {c} cm ; angle C = {a} °. Alors AB = {k} cm';
      return q.t === 'axiale' ? 'Une figure est retournée par pliage. Quelle est la transformation ?' : 'Une figure tourne de ' + q.angle + '° autour d’un point O, dans le sens ' + (q.sens === 'direct' ? 'contraire des aiguilles d’une montre' : 'des aiguilles d’une montre') + '. Quelle est la transformation ?';
    },
    saisie: function (q) { return q.genre === 'calcul' ? CALCUL : TRANSFORMATION; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Une symétrie axiale retourne la figure ; une rotation la fait tourner autour de son centre. Dans un triangle rectangle, le sinus d’un angle est le côté opposé divisé par l’hypoténuse.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
