/*
 * 5G2s1ex2.js — « Vocabulaire des triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Rangs des lettres : 0, le sommet où le triangle est isocèle ou rectangle.
  const TYPES = [
    { nature: 'isocèle', phrase: 'alors sa base est le côté {reponse}.', bon: '12', choix: 'cotes', dit: 'La base d’un triangle isocèle est le côté opposé au sommet principal.' },
    { nature: 'rectangle', phrase: 'alors son hypoténuse est le côté {reponse}.', bon: '12', choix: 'cotes', dit: 'L’hypoténuse est le côté opposé à l’angle droit.' },
    { nature: 'isocèle', phrase: 'alors son sommet principal est le point {reponse}.', bon: '0', choix: 'sommets', dit: 'Le sommet principal est le sommet commun aux deux côtés de même longueur.' },
    { nature: 'isocèle', phrase: 'alors le côté [12] est {reponse}.', bon: 'base', choix: 'mots', dit: 'La base d’un triangle isocèle est le côté opposé au sommet principal.' },
    { nature: 'isocèle', phrase: 'alors le point 0 est {reponse}.', bon: 'sommet', choix: 'mots', dit: 'Le sommet principal est le sommet commun aux deux côtés de même longueur.' },
    { nature: 'rectangle', phrase: 'alors le côté [12] est {reponse}.', bon: 'hypotenuse', choix: 'mots', dit: 'L’hypoténuse est le côté opposé à l’angle droit.' }
  ];
  const CHOIX = { cotes: ['12', '02', '01'], sommets: ['0', '1', '2'], mots: ['hypotenuse', 'sommet', 'base'] };
  const MOTS = { hypotenuse: 'son hypoténuse', sommet: 'son sommet principal', base: 'sa base' };
  const nommer = function (q, t) { return t.replace(/[012]/g, function (c) { return q.lettres[c]; }); };
  const libelle = function (q, c) { return MOTS[c] || (c.length === 2 ? '[' + nommer(q, c) + ']' : nommer(q, c)); };

  const exo = {
    id: '5G2s1ex2',
    titre: 'Vocabulaire des triangles particuliers',
    modules: ['figures', 'champs', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const l = alea.melange([0, 1, 2]); return l.concat(l.slice(0, 2), l.map(function (t) { return t + 3; }), l[0] + 3, l[1] + 3); },
    tirer: function (numero, alea, partie) { const t = partie.serie[numero - 1]; return { type: t, lettres: MEP.g3.lettres(alea, 3, 3), ordre: alea.melange(CHOIX[TYPES[t].choix]) }; },
    saisie: function (q) { return { type: 'champs', champs: { reponse: { choix: q.ordre.map(function (c) { return [c, libelle(q, c)]; }) } } }; },
    verifier: function (q, r) { return !r ? 'vide' : r === TYPES[q.type].bon ? 'juste' : 'faux'; },
    solution: function (q) { return TYPES[q.type].bon; },
    explication: function (q) { return TYPES[q.type].dit; },
    consigne: function (q, champ) {
      const t = TYPES[q.type];
      return [MEP.html('p', {}, 'Si un triangle ' + q.lettres.join('') + ' est ' + t.nature + ' en ' + q.lettres[0] + '…'), MEP.g3.phrase('… ' + nommer(q, t.phrase), champ)];
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 460, 175], 'Un triangle isocèle en M et un triangle rectangle en R', 'schema');
      MEP.g3.dessiner(svg, { points: { M: [110, 32], N: [55, 135], P: [165, 135] }, polygones: ['MNP'], marques: { MN: 1, MP: 1 }, mesures: { NP: 'base' } });
      MEP.g3.dessiner(svg, { points: { R: [280, 135], S: [280, 40], T: [410, 135] }, polygones: ['RST'], droits: ['SRT'], mesures: { ST: 'hypoténuse' } });
      zone.append(h('p', {}, 'Un triangle isocèle a deux côtés de même longueur. Leur sommet commun est le sommet principal ; le troisième côté, en face, est la base. « MNP est isocèle en M » : son sommet principal est M et sa base est [NP].'),
        h('p', {}, 'Dans un triangle rectangle, l’hypoténuse est le côté opposé à l’angle droit. C’est aussi le plus long des trois côtés. « RST est rectangle en R » : son hypoténuse est [ST].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
