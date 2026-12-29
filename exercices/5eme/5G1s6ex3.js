/*
 * 5G1s6ex3.js — « Symétries dans un repère »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const h = MEP.html, gc = MEP.gc;
    const SYM = { origine: [-1, -1], abscisses: [1, -1], ordonnees: [-1, 1] };
    const DIT = { origine: 'à l’origine du repère', abscisses: 'à l’axe des abscisses', ordonnees: 'à l’axe des ordonnées' };
    const POURQUOI = {
      origine: 'Par rapport à l’origine, l’abscisse et l’ordonnée changent toutes les deux de signe.',
      abscisses: 'Par rapport à l’axe des abscisses, l’abscisse ne change pas et l’ordonnée change de signe.',
      ordonnees: 'Par rapport à l’axe des ordonnées, l’ordonnée ne change pas et l’abscisse change de signe.'
    };
    const image = function (p, s) { return [p[0] * SYM[s][0], p[1] * SYM[s][1]]; };
    const ecrire = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
    const lire = function (t) { const u = t.replace(/\s/g, '').replace(/[-–]/g, '−'); return /^[+−]?\d+$/.test(u) ? Number(u.replace('−', '-')) : null; };
    const repere = function (q, objets) { return { x: { min: -8, max: 8, ecrire: [1], nom: 'x' }, y: { min: -5, max: 5, ecrire: [1], nom: 'y' }, origine: 'O', norme: true, objets: objets }; };
    const depart = function (q) { return [['point', q.A[0], q.A[1], q.noms[0]]]; };
    // Le point cherché, ses coordonnées et le trait qui le joint au point de départ.
    const corrige = function (q) { return [['segment', q.A[0], q.A[1], q.S[0], q.S[1], { style: 'tirets' }], ['pointilles', q.S[0], q.S[1], { valeurs: true }], ['point', q.S[0], q.S[1], q.noms[1]]]; };
    const donnee = function (q, r) { // réponse lue : [x, y], 'vide' ou 'ecriture'
      if (q.placer) return r[q.noms[1]] ? r[q.noms[1]].split(';').map(Number) : 'vide';
      if (!r.x || !r.y) return 'vide';
      const p = [lire(r.x), lire(r.y)];
      return p[0] === null || p[1] === null ? 'ecriture' : p;
    };
    const exo = {
      id: '5G1s6ex3',
      titre: 'Symétries dans un repère',
      essais: 2,
      modules: ['figures', 'champs', 'repere', 'exercices/communs/5G1'],
      remarques: { vide: function (q) { return q.placer ? 'Il faut d’abord placer le point !' : 'Il faut écrire les deux coordonnées !'; }, ecriture: 'Écris un nombre entier dans chaque case, avec un signe − devant s’il est négatif !' },
      messages: {
        inverse: 'Tu confonds abscisse et ordonnée !',
        autre: function (q) { return 'Ce point est bien un symétrique du point ' + q.noms[0] + ', mais pas par rapport ' + DIT[q.sym] + ' !'; },
        meme: function (q) { return q.placer ? 'Tu as marqué le point ' + q.noms[0] + ' lui-même !' : 'Ce sont les coordonnées du point ' + q.noms[0] + ' lui-même !'; },
        faux: 'Faux !'
      },
      // Q1-3 : placer le point ; Q4-6 : écrire ses coordonnées, avec le repère ; Q7-10 : sans repère.
      tirer: function (numero, alea) {
        const q = { sym: numero % 3 === 1 ? 'origine' : numero % 3 === 2 ? 'abscisses' : 'ordonnees', placer: numero < 4, cache: numero > 6 };
        do { q.noms = alea.lettres(2); } while (q.noms.indexOf('O') >= 0); // O : l'origine du repère
        do { q.A = [alea.entier(1, 7) * alea.signe(), alea.entier(1, 4) * alea.signe()]; } while (Math.abs(q.A[0]) === Math.abs(q.A[1]));
        q.S = image(q.A, q.sym);
        return q;
      },
      verifier: function (q, r) {
        const p = donnee(q, r), est = function (t) { return p[0] === t[0] && p[1] === t[1]; };
        if (typeof p === 'string') return p;
        if (est(q.S)) return 'juste';
        if (est([q.S[1], q.S[0]])) return 'inverse';
        if (est(q.A)) return 'meme';
        return Object.keys(SYM).some(function (s) { return est(image(q.A, s)); }) ? 'autre' : 'faux';
      },
      solution: function (q) { const s = {}; if (q.placer) s[q.noms[1]] = MEP.pointRepere(q.S); else { s.x = ecrire(q.S[0]); s.y = ecrire(q.S[1]); } return s; },
      autresJustes: function (q) { return q.placer ? [] : [{ x: (q.S[0] > 0 ? '+' : '') + ecrire(q.S[0]), y: (q.S[1] > 0 ? '+' : '') + ecrire(q.S[1]) }]; },
      exemples: function (q) {
        if (q.placer) return [];
        const e = function (p) { return { x: ecrire(p[0]), y: ecrire(p[1]) }; };
        return [[e([q.S[1], q.S[0]]), 'inverse'], [e(q.A), 'meme'], [{ x: '−', y: '2' }, 'ecriture'], [{ x: '3−', y: '2' }, 'ecriture'], [{ x: ecrire(q.S[0]), y: '' }, 'vide']]
          .concat(Object.keys(SYM).filter(function (s) { return s !== q.sym; }).map(function (s) { return [e(image(q.A, s)), 'autre']; }));
      },
      explication: function (q) { return POURQUOI[q.sym] + ' Le symétrique de ' + q.noms[0] + MEP.coordonnees(q.A) + ' est ' + q.noms[1] + MEP.coordonnees(q.S) + '.'; },
      consigne: function (q, champ) {
        if (q.placer) return 'Place le point ' + q.noms[1] + ', symétrique du point ' + q.noms[0] + ' par rapport ' + DIT[q.sym] + '.';
        return [h('p', {}, 'Écris les coordonnées du point ' + q.noms[1] + ', symétrique du point ' + q.noms[0] + MEP.coordonnees(q.A) + ' par rapport ' + DIT[q.sym] + '.'),
          h('p', { 'class': 'phrase' }, [q.noms[1] + ' ( ', champ('x'), ' ; ', champ('y'), ' )'])];
      },
      saisie: function (q) {
        if (q.placer) return { type: 'repere:points', points: [q.noms[1]], repere: repere(q, depart(q)), correction: corrige(q).slice(0, 2) };
        return { type: 'champs', touches: '1234567890−+'.split(''), champs: { x: { max: 3, etiquette: 'Abscisse' }, y: { max: 3, etiquette: 'Ordonnée' } } };
      },
      figure: function (q, zone, champ) {
        if (q.placer) { zone.append(champ('repere')); return null; }
        zone.hidden = q.cache;
        const d = q.cache ? null : MEP.dessinerRepere(zone, repere(q, depart(q)));
        return { lire: function (s) { return s; }, corriger: function () {
          zone.hidden = false;
          (d || MEP.dessinerRepere(zone, repere(q, depart(q)))).ajouter(corrige(q), 'correction');
        }, bloquer: function () {} };
      },
      aide: function (zone) {
        const o = [['point', -3, 2, 'K'], ['point', 3, -2, 'L'], ['point', -3, -2, 'M'], ['point', 3, 2, 'N']];
        MEP.dessinerRepere(zone, { x: { min: -5, max: 5, ecrire: [1], nom: 'x' }, y: { min: -3, max: 3, ecrire: [1], nom: 'y' }, origine: 'O', norme: true, objets: [['segment', -3, 2, 3, -2, { style: 'tirets' }], ['segment', -3, 2, -3, -2, { style: 'tirets' }], ['segment', -3, 2, 3, 2, { style: 'tirets' }]].concat(o) });
        zone.append(h('ul', {}, ['L’abscisse se lit sur l’axe horizontal, l’ordonnée sur l’axe vertical. On écrit l’abscisse en premier : K(−3 ; 2).', 'L est le symétrique de K par rapport à l’origine O : O est le milieu de [KL].', 'M est le symétrique de K par rapport à l’axe des abscisses : on plie le long de l’axe horizontal.', 'N est le symétrique de K par rapport à l’axe des ordonnées : on plie le long de l’axe vertical.', 'Compare les coordonnées de K à celles de L, de M et de N : lesquelles changent de signe ?'].map(function (t) { return h('li', {}, t); })));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
