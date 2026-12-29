/*
 * 5N3s3ex1.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const AXES = [['texte', -9.7, .7, 'x’'], ['texte', .6, -6.7, 'y’']];
  const NOMS = { relatif: 'relatif(s)', repere: 'repère', abscisse: 'abscisse', origine: 'origine', coordonnee: 'coordonnée(s)', ordonnee: 'ordonnée' };
  const MOT = { relatif: 'relatif', repere: 'repère', abscisse: 'abscisse', origine: 'origine', coordonnee: 'coordonnée', ordonnee: 'ordonnée' };
  // Étiquette une fois posée, avec l'article ou l'adjectif que demande la phrase.
  const accorder = function (id, forme) {
    const m = MOT[id], voyelle = /^[ao]/.test(m), masculin = id === 'relatif' || id === 'repere', pluriel = m + 's';
    if (forme === 'le' || forme === 'Le') return voyelle ? forme[0] + '’' + m : (masculin ? forme : forme[0] + 'a') + ' ' + m;
    if (forme === 'ce') return (masculin ? 'ce ' : 'cette ') + m;
    if (forme === 'un') return (masculin ? 'un ' : 'une ') + m;
    if (forme === 'des') return 'des ' + pluriel;
    if (forme === 'de') return id === 'coordonnee' || id === 'relatif' ? 'de ' + pluriel : (voyelle ? 'd’' : 'de ') + m;
    if (forme === 'son') return id === 'coordonnee' ? 'ses ' + pluriel : 'son ' + m;
    return m;
  };
  const phrase = function (texte, a, formeA, b, formeB, explication, point) { return { texte: texte, attendu: { a: a, b: b }, formes: { a: formeA, b: formeB }, explication: explication, point: point }; };
  const PHRASES = [
    phrase('Le point O est {a} de {b}.', 'origine', 'le', 'repere', 'ce', 'Les deux axes du repère se coupent au point O : c’est l’origine du repère.'),
    phrase('Le nombre +7 est {a} du point B {b} (+7\xa0;\xa0−3).', 'abscisse', 'le', 'coordonnee', 'de', 'Les coordonnées de B sont (+7 ; −3). Le premier nombre, +7, est l’abscisse.', ['B', 7, -3]),
    phrase('La droite (y’y) est l’axe {a} de {b}.', 'ordonnee', 'des', 'repere', 'ce', 'La droite verticale (y’y) est l’axe des ordonnées.'),
    phrase('La droite (x’x) est l’axe {a} de {b}.', 'abscisse', 'des', 'repere', 'ce', 'La droite horizontale (x’x) est l’axe des abscisses.'),
    phrase('Le nombre −3 est {a} du point C {b} (−7\xa0;\xa0−3).', 'ordonnee', 'le', 'coordonnee', 'de', 'Les coordonnées de C sont (−7 ; −3). Le deuxième nombre, −3, est l’ordonnée.', ['C', -7, -3]),
    phrase('{a} est la première {b} d’un point.', 'abscisse', 'Le', 'coordonnee', '', 'On écrit toujours l’abscisse en premier, puis l’ordonnée.'),
    phrase('Dans {a}, {b} se lit sur l’axe (x’x).', 'repere', 'ce', 'abscisse', 'le', 'La droite (x’x) est l’axe des abscisses : on y lit l’abscisse d’un point.'),
    phrase('{a} est la deuxième {b} d’un point.', 'ordonnee', 'Le', 'coordonnee', '', 'On écrit toujours l’abscisse en premier, puis l’ordonnée.'),
    phrase('Dans {a}, {b} se lit sur l’axe (y’y).', 'repere', 'ce', 'ordonnee', 'le', 'La droite (y’y) est l’axe des ordonnées : on y lit l’ordonnée d’un point.'),
    phrase('Dans {a}, un point est situé par {b}.', 'repere', 'un', 'coordonnee', 'son', 'Les coordonnées d’un point, abscisse et ordonnée, donnent sa position dans le repère.')
  ];

  const exo = {
    id: '5N3s3ex1',
    titre: 'Vocabulaire',
    essais: 2,
    modules: ['etiquettes', 'nombres', 'repere', 'exercices/communs/5N3repere'],
    remarques: { vide: 'Ta réponse est incomplète !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !' },
    tirer: function (numero, alea) { return { numero: numero, ordre: alea.melange(Object.keys(NOMS)) }; },
    // L'original dit le nombre d'erreurs, sans montrer lesquelles : pas de champ « fautes ».
    verifier: function (q, r) {
      const b = PHRASES[q.numero - 1].attendu;
      if (!r.a || !r.b) return 'vide';
      return ['juste', 'une', 'deux'][(r.a !== b.a ? 1 : 0) + (r.b !== b.b ? 1 : 0)];
    },
    solution: function (q) { return PHRASES[q.numero - 1].attendu; },
    explication: function (q) { return PHRASES[q.numero - 1].explication; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Complète la phrase :'), h('p', { 'class': 'phrase' }, PHRASES[q.numero - 1].texte.split(/\{(\w+)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))];
    },
    saisie: function (q) {
      const f = PHRASES[q.numero - 1].formes;
      return { type: 'etiquettes', cibles: ['a', 'b'], etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }), libelle: function (id, cible) { return accorder(id, f[cible]); } };
    },
    figure: function (q, zone) {
      const p = PHRASES[q.numero - 1].point;
      MEP.dessinerRepere(zone, MEP.reperes5.repere('tous', (p ? [['point', p[1], p[2], p[0]]] : []).concat(AXES)));
    },
    exemples: function (q) {
      const b = PHRASES[q.numero - 1].attendu;
      return [[{ a: b.b, b: b.a }, 'deux'], [{ a: b.a, b: 'relatif' }, 'une'], [{ a: 'relatif', b: b.b }, 'une'], [{ a: b.a, b: '' }, 'vide']];
    },
    aide: function (zone) {
      const h = MEP.html, gras = function (t) { return h('strong', {}, t); };
      MEP.dessinerRepere(zone, MEP.reperes5.repere('tous', MEP.reperes5.traces({ nom: 'M', x: 6, y: -4 }).concat(AXES))).svg.setAttribute('class', 'schema');
      zone.append(h('ul', {}, [
        ['Un ', gras('repère'), ' est composé de deux droites graduées. La droite horizontale (x’x) s’appelle l’axe des abscisses. La droite verticale (y’y) s’appelle l’axe des ordonnées.'],
        ['Leur point d’intersection s’appelle l’', gras('origine'), ' du repère.'],
        ['Un point est repéré par deux nombres relatifs : ses ', gras('coordonnées'), '. Ici, on écrit M (+6 ; −4).'],
        ['Le premier nombre, +6, se lit sur l’axe horizontal : c’est l’', gras('abscisse'), ' de M.'],
        ['Le deuxième nombre, −4, se lit sur l’axe vertical : c’est l’', gras('ordonnée'), ' de M.']
      ].map(function (l) { return h('li', {}, l); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
