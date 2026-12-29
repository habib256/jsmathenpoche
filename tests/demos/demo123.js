/*
 * tests/demos/demo123.js — organigramme à étiquettes, deux données dans un ordre libre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ETIQUETTES = [['para', 'ABCD est un parallélogramme'], ['angle', 'ABCD a un angle droit'], ['cotes', 'ABCD a deux côtés consécutifs de même longueur'], ['rect', 'ABCD est un rectangle'], ['diago', 'ABCD a ses diagonales qui se coupent en leur milieu'], ['los', 'ABCD est un losange']];
  const CHEMINS = [{ a: 'para', b: 'angle', c: 'rect', d: 'cotes' }, { a: 'para', b: 'cotes', c: 'los', d: 'angle' }];
  const juger = (q, r) => MEP.fautesRedaction(r, q.impose ? CHEMINS[q.impose - 1] : CHEMINS, { echangeables: [['a', 'b']] });
  const exo = {
    id: 'demo123',
    titre: 'Du parallélogramme au carré',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['demonstration', 'etiquettes'],
    remarques: { vide: 'Il faut placer des étiquettes !', incomplet: 'Il reste des cases vides !' },
    messages: { faux: (q, r) => MEP.direFautes(juger(q, r).nombre) },
    tirer: (numero, alea) => ({ impose: numero % 3, ordre: alea.melange(ETIQUETTES.map(e => e[0])) }),
    verifier: (q, r) => juger(q, r).code,
    fautes: (q, r) => juger(q, r).fautes,
    solution: q => CHEMINS[q.impose === 2 ? 1 : 0],
    explication: q => 'Un parallélogramme ' + (q.impose === 2 ? 'qui a deux côtés consécutifs de même longueur est un losange ; un losange qui a un angle droit est un carré.' : 'qui a un angle droit est un rectangle ; un rectangle qui a deux côtés consécutifs de même longueur est un carré.'),
    consigne: (q, champ) => ['Démontre que ABCD est un carré' + (q.impose ? ', en passant par le ' + (q.impose === 2 ? 'losange' : 'rectangle') : '') + '.', MEP.organigramme({
      boites: { a: { rang: 1, colonne: 1, genre: 'donnee', contenu: '{a}' }, b: { rang: 1, colonne: 2, genre: 'donnee', contenu: '{b}' }, c: { rang: 2, colonne: 1, largeur: 2, titre: 'Conclusion de l’étape 1', contenu: '{c}' }, d: { rang: 2, colonne: 3, genre: 'donnee', contenu: '{d}' }, fin: { rang: 3, colonne: 1, largeur: 3, genre: 'conclusion', contenu: 'ABCD est un carré.' } },
      liens: [['a', 'c'], ['b', 'c'], ['c', 'fin'], ['d', 'fin']]
    }, champ)],
    saisie: { type: 'etiquettes', etiquettes: q => q.ordre.map(id => ETIQUETTES.filter(e => e[0] === id)[0]), cibles: { a: { etiquette: 'Première donnée' }, b: { etiquette: 'Deuxième donnée' }, c: { etiquette: 'Conclusion de l’étape 1' }, d: { etiquette: 'Donnée de l’étape 2' } } },
    exemples: q => [[Object.assign({}, exo.solution(q), { c: 'diago' }), 'faux']],
    autresJustes: q => { const l = q.impose ? [CHEMINS[q.impose - 1]] : CHEMINS; return l.concat(l.map(s => Object.assign({}, s, { a: s.b, b: s.a }))); },
    aide: zone => { zone.append(MEP.html('p', {}, 'Pars de la conclusion et remonte les flèches : que faut-il savoir pour l’écrire ?')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
